/**
 * psolaWorkletSource.ts — AudioWorklet processor TD-PSOLA cho preview (đợt 196 P1).
 *
 * Mã processor nằm trong 1 chuỗi JS thuần (không import) để nạp bằng Blob URL
 * — chạy giống hệt trong app Vite, bundle esbuild đo headed, và test Node
 * (không phụ thuộc hệ build). Toán hạt = Y HỆT psola.ts (cửa sổ Hann dài
 * T0+T_s, chuẩn hoá tổng cửa sổ, neo mark theo đỉnh tín hiệu làm mịn, ước
 * lượng chu kỳ bằng tự tương quan trên tín hiệu decimate x6 + quy tắc
 * "lag nhỏ nhất ≥ 0,9×max" chống nhảy quãng 8) — chỉ khác: chạy streaming
 * (ring buffer + lookahead ~1 hạt) thay vì offline toàn clip.
 *
 * Luồng: input 128 mẫu → ring input (16k) + decimate x6 (MA-12) + làm mịn
 * MA-129 → ước lượng chu kỳ mỗi 1024 mẫu vào → đặt mark phân tích (bước
 * theo T, neo đỉnh làm mịn ±T/4) → đặt hạt tổng hợp (cách nhau T/r) vào
 * bộ tích OLA → phát 128 mẫu ra (chia tổng cửa sổ, sàn 0,5). Trước khi hạt
 * đầu tiên sẵn sàng: passthrough khô + crossfade 128 mẫu sang PSOLA.
 *
 * Đợt 203 P1 — HAI LANE TRONG MỘT NODE (two-stage, pitch ≈ −12): lớp
 * `PsolaPitchLane` (class THƯỜNG — KHÔNG extends AudioWorkletProcessor)
 * chứa toàn bộ logic 1 tầng; lớp đăng ký `PsolaPitchProcessor extends
 * AudioWorkletProcessor` sở hữu 2 lane (lane 1 + lane 2) và chạy 2 tầng
 * trong 1 node. LANE KHÔNG ĐƯỢC `new` TRỰC TIẾP TỪ AudioWorkletProcessor:
 * repro headed đợt 203 chứng minh `new` một subclass AudioWorkletProcessor
 * trong worklet thread cho ra instance CÂM (node tạo OK, output peak 0 —
 * process() không chạy, không ném lỗi); chỉ processor do worklet thread
 * tự tạo mới chạy được. Lane 2 KHÔNG tự ước lượng chu kỳ trên tín hiệu
 * trung gian đã smeared (nguyên nhân lệch cao độ 1,21 st đợt 202 — chẩn
 * đoán diagB: tầng 2 track từ tầng 1 cho |errSt| med 0,106 st) mà KẾ THỪA
 * `lane2.period = lane1.period / r1`, `lane2.confidence = lane1.confidence`
 * mỗi block. Message port {ratio} ở chế độ two-stage là TỈ LỆ TỔNG —
 * processor tự tách r1 = √ratio, r2 = ratio/r1 cho 2 lane. Không twoStage:
 * đúng 1 lane như cũ. `placeMarks`/`marks`/`inPos` được ủy thác qua
 * processor để test cũ (`ProcClass.prototype.placeMarks`) vẫn hoạt động.
 */
export const PSOLA_WORKLET_SOURCE = `
class PsolaPitchLane {
  constructor(options) {
    // Lane là class thường (KHÔNG extends AudioWorkletProcessor — xem đầu
    // file: 'new' trực tiếp subclass worklet trong worklet thread cho ra
    // instance câm). 'sampleRate' là global của AudioWorkletGlobalScope.
    // Port stub để code lane dùng chung không đổi (chỉ processor đăng ký
    // mới có port thật; handler dưới đây không bao giờ nhận message ở lane 2).
    this.port = { onmessage: null, postMessage: () => {} };
    this.sr = sampleRate;
    this.decim = 6;
    this.srDec = this.sr / this.decim;
    // Tỉ lệ MỞ ĐẦU qua processorOptions (đồng bộ lúc tạo node) — BẮT BUỘC
    // cho OfflineAudioContext: port message post trước startRendering có thể
    // chỉ được xử lý SAU KHI render xong (worklet thread render offline
    // back-to-back không nhường cho message queue) nên worklet sẽ chạy cả
    // clip với ratio=1 nếu chỉ dựa vào port. Port chỉ dùng cho đổi tỉ lệ
    // runtime (preview real-time, message xen kẽ được với process()).
    this.ratio = 1;
    if (options && options.processorOptions && typeof options.processorOptions.ratio === "number") {
      const rr = options.processorOptions.ratio;
      if (rr > 0 && isFinite(rr)) this.ratio = rr;
    }
    // Ring input (mẫu tuyệt đối qua inPos).
    this.RING = 16384;
    this.ring = new Float32Array(this.RING);
    this.inPos = 0;
    // Decimate: MA-12 trượt + lấy mỗi 6 mẫu.
    this.maAcc = 0;
    this.maBuf = new Float32Array(12);
    this.maIdx = 0;
    this.decRing = new Float32Array(2048);
    this.decPos = 0;
    this.decCount = 0;
    // Neo mark: trung bình trượt thích ứng (cửa sổ T/2) tính ngay trên ring
    // input trong localPeak — KHÔNG dùng MA cố định (W=129 > T ở f0 cao
    // sẽ san phẳng cả hài cơ bản, mark nhảy lung tung → AM 0,5-0,9).
    // Ước lượng chu kỳ.
    this.period = this.sr / 220;
    this.confidence = 0;
    // Đợt 201 P1: gate confidence + trung vị (như core) + mở fMin.
    // fMin/confGate/grainWindow qua processorOptions (mặc định fMin 50 Hz,
    // gate 0,5, cửa sổ Hann) — xem estimatePeriod()/placeGrains().
    this.fMin = 50;
    this.confGate = 0.5;
    this.grainWindow = "hann";
    // Đợt 202 P1 — notch H3 (post-filter trên output PSOLA, xem §notch):
    // processorOptions notchH3=true bật; notchSigDb = mức chữ ký H3−H1
    // mà two-stage áp đặt (mặc định −0,5 dB — đo trên sine thuần P1-201
    // §5; hiệu chuẩn trên giọng thật xem LIMITS 202 P1 §4). notchFixedDb
    // (thí nghiệm): độ sâu cố định thay cho thích ứng (harness 201 dùng
    // −12 dB cố định — chỉ dùng để đối chứng, không phải mặc định sản phẩm).
    // notchDeboost (thí nghiệm): input node đã mang H3 do tầng trước áp đặt
    // — trừ phần chữ ký (cộng công suất) trước khi tính độ sâu, để không
    // đánh giá thấp phần H3 cần cắt. Chỉ đúng cho node tầng 2 trở đi.
    // Đợt 203 P1 — notchMaxDb (mặc định 15, như cap core): cap độ sâu 12 dB
    // cũ là điểm nghẽn — dH3 med worklet 4,0 (bar ≤ 3) trong khi excess H3
    // tới ~15 dB (Mai Anh không notch 15,5); cùng bài học cap core 12 → 15
    // đợt 202 (dH3 3,8 → 2,3).
    this.notchMaxDb = 15;
    this.notchH3 = false;
    this.notchSigDb = -0.5;
    this.notchFixedDb = 0;
    this.notchDeboost = false;
    // Đợt 203 P1 — periodExternal: lane KHÔNG tự ước lượng chu kỳ (bỏ qua
    // estimatePeriod trong process) — chu kỳ + confidence do chủ sở hữu
    // đặt mỗi block (lane 2 của two-stage kế thừa từ lane 1 — xem cuối file).
    this.periodExternal = false;
    if (options && options.processorOptions) {
      const po = options.processorOptions;
      if (typeof po.fMin === "number" && po.fMin >= 30 && po.fMin <= 200) this.fMin = po.fMin;
      if (typeof po.confGate === "number" && po.confGate >= 0 && po.confGate <= 1) this.confGate = po.confGate;
      if (po.grainWindow === "blackman" || po.grainWindow === "hann") this.grainWindow = po.grainWindow;
      if (po.notchH3 === true) this.notchH3 = true;
      if (typeof po.notchSigDb === "number" && po.notchSigDb <= 0 && po.notchSigDb >= -20) this.notchSigDb = po.notchSigDb;
      if (typeof po.notchFixedDb === "number" && po.notchFixedDb > 0 && po.notchFixedDb <= 15) this.notchFixedDb = po.notchFixedDb;
      if (po.notchDeboost === true) this.notchDeboost = true;
      if (typeof po.notchMaxDb === "number" && po.notchMaxDb >= 5 && po.notchMaxDb <= 20) this.notchMaxDb = po.notchMaxDb;
      if (po.periodExternal === true) this.periodExternal = true;
    }
    // Trạng thái notch H3 (đợt 202 P1): biquad peaking state + hệ số +
    // độ sâu + gain bù đã làm mượt. Chỉ notch khi confidence ≥ confGate
    // (gate — f0 không tin cậy thì không cắt, giữ hệ số cũ / bypass).
    this.nB0 = 1; this.nB1 = 0; this.nB2 = 0; this.nA1 = 0; this.nA2 = 0;
    this.nZ1 = 0; this.nZ2 = 0;
    this.nDepth = 0; this.nHas = false;
    this.nMakeup = 1; this.nActive = false;
    this.blkPsola = new Float32Array(512);
    this.blkDry = new Float32Array(512);
    this.blkT = new Float32Array(512);
    // Lịch sử chu kỳ đã chấp nhận (≤3, cho trung vị như core).
    this.periodHist = [];
    this.nextEstDec = 512;
    // Mark phân tích (vị trí tuyệt đối theo input).
    this.marks = [];
    this.nextMark = -1;
    // Tổng hợp.
    this.nextSynth = -1;
    this.warmedUp = false;
    this.xfadeLeft = 0;
    // Bộ tích OLA (ring, vị trí tuyệt đối qua outPos).
    this.OUT_RING = 8192;
    this.outAcc = new Float32Array(this.OUT_RING);
    this.winAcc = new Float32Array(this.OUT_RING);
    // Trễ lookahead cố định 2048 mẫu ≈ 43 ms (bằng trễ trung bình của
    // shifter cũ W/2). Đợt 201 P1 — fMin mở xuống 50 Hz: hạt dài nhất
    // (50 Hz, r=0,5) có L = 1440 mẫu; chuỗi thật dùng r1 = 0,7071 nên
    // L ≤ 1158, đuôi Hann trái bị cắt ≤ 140 mẫu (trọng số ≤ 0,036) —
    // không đáng kể nên GIỮ LAG 2048 (không tăng trễ preview lên 75 ms).
    // Chỉ node đơn r=0,5 với f0 vào < 66 Hz mới cắt đáng kể — cấu hình
    // này không xuất hiện trong sản phẩm (preview 2 node r1, core đệ quy
    // twostage). Xem LIMITS đợt 201 P1 §2.
    this.LAG = 2048;
    this.outPos = -this.LAG;
    this.port.onmessage = (ev) => {
      const d = ev.data || {};
      if (typeof d.ratio === "number" && d.ratio > 0 && isFinite(d.ratio)) {
        this.ratio = d.ratio;
      }
      if (d.reset) this.resetState();
    };
  }

  resetState() {
    this.ring.fill(0);
    this.inPos = 0;
    this.decRing.fill(0);
    this.decPos = 0;
    this.decCount = 0;
    this.marks.length = 0;
    this.nextMark = -1;
    this.nextSynth = -1;
    this.warmedUp = false;
    this.xfadeLeft = 0;
    this.outAcc.fill(0);
    this.winAcc.fill(0);
    this.outPos = -this.LAG;
    this.period = this.sr / 220;
    this.confidence = 0;
    this.periodHist = [];
    this.nextEstDec = 512;
    this.nB0 = 1; this.nB1 = 0; this.nB2 = 0; this.nA1 = 0; this.nA2 = 0;
    this.nZ1 = 0; this.nZ2 = 0;
    this.nDepth = 0; this.nHas = false;
    this.nMakeup = 1; this.nActive = false;
  }

  ringAt(pos) {
    return this.ring[((pos % this.RING) + this.RING) % this.RING];
  }
  sampleAt(pos) {
    const i0 = Math.floor(pos);
    const frac = pos - i0;
    const a = this.ringAt(i0);
    const b = this.ringAt(i0 + 1);
    return a * (1 - frac) + b * frac;
  }

  estimatePeriod() {
    // Tự tương quan trên 512 mẫu decimate gần nhất.
    const N = 512;
    const end = this.decPos; // vị trí decimate tuyệt đối (đã ghi tới đây)
    const tauMin = Math.max(2, Math.floor(this.srDec / 800));
    const tauMax = Math.min(Math.floor(this.srDec / this.fMin), N - 2);
    if (tauMax <= tauMin) return;
    let mean = 0;
    for (let i = 0; i < N; i++) mean += this.decRing[((end - N + i) % 2048 + 2048) % 2048];
    mean /= N;
    let e0 = 0;
    for (let i = 0; i < N; i++) {
      const d = this.decRing[((end - N + i) % 2048 + 2048) % 2048] - mean;
      e0 += d * d;
    }
    if (e0 < 1e-12) { this.confidence = 0; return; }
    const nTau = tauMax - tauMin + 1;
    let bestR = -Infinity;
    let r0 = 0;
    // Chỉ cần R tại các lag; lưu vào mảng nhỏ trên stack.
    const rVals = new Float64Array(nTau);
    for (let t = 0; t < nTau; t++) {
      const tau = tauMin + t;
      let r = 0;
      for (let i = 0; i + tau < N; i++) {
        const a = this.decRing[((end - N + i) % 2048 + 2048) % 2048] - mean;
        const b = this.decRing[((end - N + i + tau) % 2048 + 2048) % 2048] - mean;
        r += a * b;
      }
      r /= e0;
      rVals[t] = r;
      if (r > bestR) bestR = r;
    }
    const thresh = 0.9 * bestR;
    let pick = 0;
    while (pick < nTau - 1 && rVals[pick] < thresh) pick++;
    while (pick + 1 < nTau && rVals[pick + 1] > rVals[pick]) pick++;
    let delta = 0;
    if (pick > 0 && pick < nTau - 1) {
      const rm = rVals[pick - 1], r0v = rVals[pick], rp = rVals[pick + 1];
      const den = rm - 2 * r0v + rp;
      if (Math.abs(den) > 1e-12) delta = 0.5 * (rm - rp) / den;
      if (!isFinite(delta) || Math.abs(delta) > 1) delta = 0;
    }
    const periodDec = tauMin + pick + delta;
    const period = periodDec * this.decim;
    this.confidence = rVals[pick];
    r0 = rVals[pick];
    if (isFinite(period) && period > 20 && period < this.sr / this.fMin) {
      // Đợt 201 P1 — GATE CONFIDENCE + TRUNG VỊ (như core estimatePitchTrack):
      // chỉ chấp nhận chu kỳ khi confidence ≥ confGate (mặc định 0,5 =
      // voicedThreshold của core); chu kỳ dùng = trung vị ≤3 lần chấp nhận
      // gần nhất (khử nhảy quãng 8 / chạy theo nhiễu formant trên giọng
      // chạy). Khung không đạt gate → GIỮ chu kỳ cũ (không cập nhật) —
      // khác bản cũ (cập nhật bất kể confidence, rồi làm mượt 0,5/0,5).
      if (this.confidence >= this.confGate) {
        this.periodHist.push(period);
        if (this.periodHist.length > 3) this.periodHist.shift();
        const srt = [...this.periodHist].sort((a, b) => a - b);
        this.period = srt[Math.floor(srt.length / 2)];
      }
    }
  }

  localPeak(center, half) {
    // Đỉnh |trung bình trượt| quanh center, cửa sổ làm mịn = T/2 (nửa cửa
    // sổ w = T/4) — bám hài cơ bản, không nhảy theo hài cao; tính ngay trên
    // ring input (cần lookahead w: đã có nhờ điều kiện đặt mark).
    const w = Math.max(4, Math.floor(this.period / 4));
    const lo = Math.max(0, Math.floor(center - half));
    const hi = Math.min(this.inPos - 1 - w, Math.ceil(center + half));
    let best = lo, bestAbs = -1;
    for (let i = lo; i <= hi; i++) {
      let sm = 0;
      for (let k = -w; k <= w; k++) sm += this.ringAt(i + k);
      const a = Math.abs(sm / (2 * w + 1));
      if (a > bestAbs) { bestAbs = a; best = i; }
    }
    return best;
  }

  placeMarks() {
    const T = this.period;
    const L = Math.max(8, (T + T / this.ratio) / 2);
    if (this.nextMark < 0) this.nextMark = T;
    let guard = 0;
    while (this.nextMark + L <= this.inPos && guard++ < 64) {
      const m = this.localPeak(this.nextMark, Math.max(4, T / 4));
      this.marks.push(m);
      if (this.marks.length > 256) this.marks.splice(0, this.marks.length - 256);
      // Đợt 198 P1 (F-197-P1-3): reset tâm tìm kiếm về mark vừa neo
      // (kiểu core — core bước từ mark đã neo nên tự hiệu chỉnh).
      // Bản cũ nextMark += T tự chạy: T ước lượng (≈108,99) lệch
      // T0 thật (109,09) ~0,1 mẫu/chu kỳ nên tâm trôi dần vào vùng
      // mơ hồ giữa đỉnh/đáy của localPeak(|x|); mark lật đáy↔đỉnh
      // (nhảy nửa chu kỳ, 22 lần/4 s ở sine 440) gây burst smeared
      // phổ mỗi ~1,16 s — tầng 2 cascade đọc tín hiệu đã smeared nên
      // hài 3 của đích trội (fail wide 3 điểm −12). Reset về m+T
      // giữ tâm luôn cách lưới mark thật < ~0,1 mẫu, không còn lật.
      this.nextMark = m + T;
    }
  }

  nearestMark(s) {
    // marks đã sắp xếp tăng dần; tìm mark gần s nhất (tìm tuyến tính từ cuối
    // vì s tăng đơn điệu — giữ con trỏ trong this.markIdx).
    if (this.markIdx === undefined) this.markIdx = 0;
    const ms = this.marks;
    while (this.markIdx + 1 < ms.length && Math.abs(ms[this.markIdx + 1] - s) < Math.abs(ms[this.markIdx] - s)) this.markIdx++;
    while (this.markIdx > 0 && Math.abs(ms[this.markIdx - 1] - s) < Math.abs(ms[this.markIdx] - s)) this.markIdx--;
    return ms[this.markIdx];
  }

  placeGrains() {
    const T = this.period;
    const r = this.ratio;
    const Ts = T / r;
    const L = Math.max(8, (T + Ts) / 2);
    if (this.nextSynth < 0) {
      if (this.marks.length === 0) return;
      this.nextSynth = this.marks[0];
      this.markIdx = 0;
    }
    let guard = 0;
    while (guard++ < 64) {
      const s = this.nextSynth;
      if (this.marks.length === 0) break;
      const lastMark = this.marks[this.marks.length - 1];
      // KHÔNG tổng hợp vượt quá mark phân tích mới nhất (cộng nửa chu kỳ):
      // nếu s chạy trước mark thì mark gần nhất đã cũ (stale) — đặt hạt từ
      // mark cũ = sai pha hoàn toàn. Đây là bug ở bản worklet đầu: vòng lặp
      // chỉ dừng khi a+L > inPos; a stale thì điều kiện luôn đúng nên vòng
      // lặp đặt 64 hạt/call, nextSynth chạy trước inPos tới 6000 mẫu, hạt
      // đặt sai vị trí/pha → AM 0,5-0,9 + điểm trũng RMS ~0 (đo Node 196).
      if (s > lastMark + T / 2) break;
      const a = this.nearestMark(s);
      if (a === undefined || a + L > this.inPos) break;
      if (s - L > this.outPos + this.OUT_RING) break;
      const p0 = Math.ceil(s - L);
      const p1 = Math.floor(s + L);
      for (let p = p0; p <= p1; p++) {
        if (p < this.outPos) continue;
        const u = (p - s) / L;
        // Đợt 201 P1 — grainWindow: "hann" (mặc định) hoặc "blackman"
        // (thí nghiệm triệt H3: sidelobe −58 dB vs Hann −31 dB).
        let w;
        if (this.grainWindow === "blackman") {
          const x = (u + 1) / 2;
          w = 0.42 - 0.5 * Math.cos(2 * Math.PI * x) + 0.08 * Math.cos(4 * Math.PI * x);
        } else {
          w = 0.5 * (1 + Math.cos(Math.PI * u));
        }
        const idx = ((p % this.OUT_RING) + this.OUT_RING) % this.OUT_RING;
        this.outAcc[idx] += w * this.sampleAt(a + (p - s));
        this.winAcc[idx] += w;
      }
      if (!this.warmedUp) { this.warmedUp = true; this.xfadeLeft = 128; }
      this.nextSynth += Ts;
    }
    // Dọn mark cũ (quá xa phía sau outPos).
    while (this.marks.length > 2 && this.marks[0] < this.outPos - 2 * L) {
      this.marks.shift();
      if (this.markIdx > 0) this.markIdx--;
    }
  }

  // Đợt 202 P1 — notch H3 cho preview (worklet): post-filter peaking cut
  // tại 3×f0_out = 3×ratio×f0_in của node, Q=4, độ sâu thích ứng theo
  // H3−H1 đầu vào của node (Goertzel trên 2048 mẫu ring gần nhất):
  //   depth = clamp(notchSigDb − (H3−H1)_in, 0, notchMaxDb) dB (mặc định 15
  //   — đợt 203 P1, như cap core; trước đây 12 là điểm nghẽn)
  // (chỉ cắt phần vượt mức chữ ký — khi H3 tự nhiên đã mạnh thì không cắt,
  // tránh over-correct như độ sâu cố định −12 dB của harness P1-201).
  // GATE CONFIDENCE: chỉ cập nhật/áp notch khi confidence ≥ confGate
  // (f0 tin cậy); không đạt gate → BYPASS hoàn toàn (xóa state biquad,
  // gain bù trôi về 1) — notch lệch tần khi f0 sai còn tệ hơn không notch.
  // Bù gain theo RMS từng block 128 mẫu (gain = rms(trước)/rms(sau),
  // kẹp [1; 1,8], làm mượt) — streaming nên không đo được toàn clip như core.
  goertzelRing(f) {
    const N = 2048;
    const w = (2 * Math.PI * f) / this.sr, cw = Math.cos(w), coeff = 2 * cw;
    let s1 = 0, s2 = 0;
    for (let k = 0; k < N; k++) {
      const s = this.ringAt(this.inPos - N + k) + coeff * s1 - s2;
      s2 = s1; s1 = s;
    }
    const re = s1 - s2 * cw, im = s2 * Math.sin(w);
    return (2 * Math.sqrt(re * re + im * im)) / N;
  }

  updateNotch() {
    if (!this.notchH3) { this.nActive = false; return; }
    if (this.confidence < this.confGate || !isFinite(this.period) || this.period <= 0) {
      // Không đạt gate → bypass: xóa state để khi engage lại không transient.
      this.nActive = false;
      this.nZ1 = 0; this.nZ2 = 0;
      return;
    }
    const f0in = this.sr / this.period;
    const fc = 3 * this.ratio * f0in;
    if (!isFinite(fc) || fc < 100 || fc > 3000) { this.nActive = false; this.nZ1 = 0; this.nZ2 = 0; return; }
    const h1 = this.goertzelRing(f0in);
    const h3 = this.goertzelRing(3 * f0in);
    const dH3in = 20 * Math.log10((h3 + 1e-9) / (h1 + 1e-9));
    // Deboost (chỉ node tầng 2): H3 đo được = H3 gốc (đã dịch) + chữ ký tầng
    // 1 cộng công suất → H3 gốc ≈ 10·log10(10^(dMeas/10) − 10^(C/10)); nếu
    // đo được ≤ mức chữ ký thì coi như toàn bộ là chữ ký → cắt tối đa.
    let dRef = dH3in;
    if (this.notchDeboost) {
      const pOrig = Math.pow(10, dH3in / 10) - Math.pow(10, this.notchSigDb / 10);
      dRef = pOrig > 1e-9 ? 10 * Math.log10(pOrig) : -90;
    }
    const target = this.notchFixedDb > 0
      ? this.notchFixedDb
      : Math.max(0, Math.min(this.notchMaxDb, this.notchSigDb - dRef));
    this.nDepth += 0.25 * (target - this.nDepth);
    const w0 = (2 * Math.PI * fc) / this.sr, cw = Math.cos(w0);
    const alpha = Math.sin(w0) / (2 * 4); // Q=4
    const A = Math.pow(10, -this.nDepth / 40);
    const nb0 = 1 + alpha * A, nb1 = -2 * cw, nb2 = 1 - alpha * A;
    const na0 = 1 + alpha / A, na1 = -2 * cw, na2 = 1 - alpha / A;
    const k = this.nHas ? 0.25 : 1;
    this.nB0 = this.nB0 * (1 - k) + (nb0 / na0) * k;
    this.nB1 = this.nB1 * (1 - k) + (nb1 / na0) * k;
    this.nB2 = this.nB2 * (1 - k) + (nb2 / na0) * k;
    this.nA1 = this.nA1 * (1 - k) + (na1 / na0) * k;
    this.nA2 = this.nA2 * (1 - k) + (na2 / na0) * k;
    this.nHas = true;
    this.nActive = true;
  }

  process(inputs, outputs) {
    const input = inputs[0] && inputs[0][0];
    const output = outputs[0] && outputs[0][0];
    if (!input || !output) return true;
    const N = input.length;
    for (let i = 0; i < N; i++) {
      const v = input[i];
      this.ring[this.inPos % this.RING] = v;
      // Decimate x6: MA-12 trượt, lấy mỗi mẫu thứ 6.
      this.maAcc += v - this.maBuf[this.maIdx];
      this.maBuf[this.maIdx] = v;
      this.maIdx = (this.maIdx + 1) % 12;
      if (this.inPos % 6 === 5) {
        this.decRing[this.decPos % 2048] = this.maAcc / 12;
        this.decPos++;
        this.decCount++;
      }
      this.inPos++;
      if (this.decCount >= 128) {
        this.decCount = 0;
        // Đợt 203 P1: lane periodExternal (lane 2 two-stage) bỏ qua bước này
        // — chu kỳ do chủ sở hữu đặt (kế thừa từ lane 1), không ước lượng
        // trên tín hiệu trung gian đã smeared.
        if (!this.periodExternal) this.estimatePeriod();
      }
    }
    this.placeMarks();
    this.placeGrains();
    // Đợt 202 P1 — notch H3 áp lên thành phần PSOLA (không chạm dry):
    // tính cả block vào bộ đệm trước để đo RMS trước/sau notch cho bù gain.
    if (this.blkPsola.length < N) {
      this.blkPsola = new Float32Array(N);
      this.blkDry = new Float32Array(N);
      this.blkT = new Float32Array(N);
    }
    const dryPart = this.blkDry;
    const tFac = this.blkT;
    for (let i = 0; i < N; i++) {
      const p = this.outPos + i;
      const idx = ((p % this.OUT_RING) + this.OUT_RING) % this.OUT_RING;
      let psola = 0;
      const ws = this.winAcc[idx];
      if (ws > 1e-6) psola = this.outAcc[idx] / Math.max(ws, 0.5);
      let dry = 0;
      if (!this.warmedUp || this.xfadeLeft > 0) dry = this.ringAt(p);
      let t = 1;
      if (!this.warmedUp) t = 0;
      else if (this.xfadeLeft > 0) {
        t = 1 - this.xfadeLeft / 128;
        this.xfadeLeft--;
      }
      this.blkPsola[i] = psola;
      dryPart[i] = dry * (1 - t);
      tFac[i] = t;
      this.outAcc[idx] = 0;
      this.winAcc[idx] = 0;
    }
    // Cập nhật hệ số notch 1 lần/block (gate confidence trong updateNotch).
    this.updateNotch();
    let gTarget = 1;
    if (this.nActive) {
      let ssIn = 0, ssOut = 0;
      for (let i = 0; i < N; i++) {
        const x0 = this.blkPsola[i];
        const y0 = this.nB0 * x0 + this.nZ1;
        this.nZ1 = this.nB1 * x0 - this.nA1 * y0 + this.nZ2;
        this.nZ2 = this.nB2 * x0 - this.nA2 * y0;
        this.blkPsola[i] = y0;
        ssIn += x0 * x0;
        ssOut += y0 * y0;
      }
      if (ssOut > 1e-12 && ssIn > 1e-9) gTarget = Math.max(1, Math.min(1.8, Math.sqrt(ssIn / ssOut)));
    }
    this.nMakeup += 0.25 * (gTarget - this.nMakeup);
    // Đợt 202 P1 — peak guard streaming: đỉnh block sau gain không vượt
    // 0,98 (tránh clip khi phát/encode). Gain hiệu dụng = min(gain đã làm
    // mượt, 0,98/đỉnh-block-chưa-gain). (Phát hiện khi đo: notch node 1
    // đẩy peak cascade lên 1,17–1,19 vì node 2 khuếch đại tiếp.)
    let peakPre = 0;
    for (let i = 0; i < N; i++) {
      const v = Math.abs(dryPart[i] + this.blkPsola[i] * tFac[i]);
      if (v > peakPre) peakPre = v;
    }
    let gEff = this.nMakeup;
    if (peakPre > 1e-9) gEff = Math.min(gEff, 0.98 / peakPre);
    for (let i = 0; i < N; i++) {
      output[i] = dryPart[i] + this.blkPsola[i] * tFac[i] * gEff;
    }
    this.outPos += N;
    return true;
  }
}

// Đợt 203 P1 — processor đăng ký: sở hữu 2 lane THƯỜNG (PsolaPitchLane
// không extends AudioWorkletProcessor — repro headed chứng minh 'new' trực
// tiếp subclass worklet cho ra instance câm, peak 0, không ném lỗi).
// Không twoStage: chỉ lane 1 (đúng như bản cũ). TwoStage: lane 1
// (r1 = √ratio) → lane 2 (r2 = ratio/r1); lane 2 kế thừa chu kỳ từ lane 1
// mỗi block (diagB đợt 203: |errSt| med 1,189 → 0,106 st; tầng 2 tự ước
// lượng trên tín hiệu trung gian đã smeared là nguyên nhân lệch — không phải
// do trễ, vì glide split của diagB phẳng 0,05–0,15 st ở mọi dải glide, còn
// oracle cả 2 tầng lại tệ hơn (0,598 st): chu kỳ phải khớp LƯỚI HẠT THỰC TẾ
// của tầng 1, không phải chu kỳ lý tưởng từ track gốc). Tổng trễ 2×2048 mẫu
// = 85,33 ms, bằng chuỗi 2 node cũ. Message {ratio} là TỈ LỆ TỔNG (tự tách
// 2 tầng). 'placeMarks'/'marks'/'inPos' ủy thác sang lane 1 để test cũ
// ('ProcClass.prototype.placeMarks' — F-197-P1-3) vẫn hoạt động.
class PsolaPitchProcessor extends AudioWorkletProcessor {
  constructor(options) {
    super();
    const po = (options && options.processorOptions) || {};
    this.twoStage = po.twoStage === true;
    this.totalRatio = typeof po.ratio === "number" && po.ratio > 0 && isFinite(po.ratio) ? po.ratio : 1;
    this.stageRatio1 = this.totalRatio;
    const baseOpts = { ...po };
    if (this.twoStage) {
      const r1 = Math.sqrt(this.totalRatio);
      const r2 = this.totalRatio / r1;
      this.stageRatio1 = r1;
      // Đợt 204 P1 — TÁCH cap notch theo lane (diag204, 243 khung giọng thật):
      // lane 1 notch SÂU là nguồn méo cao độ chính (l2only: |errSt| chung
      // 0,117 st vs ship 0,161 — bỏ notch lane 1 thì cao độ tốt lên nhưng
      // dH3 vọt 2,0 → 7,3: notch lane 1 vẫn cắt được H3 cuối qua hạt trung
      // gian); lane 2 notch SÂU mới cắt H3 cuối tại đúng 3×f0out. Ship:
      // lane 1 cap 8 dB, lane 2 cap = notchMaxDb (mặc định 20 khi two-stage;
      // caller truyền notchMaxDb thì lane 2 theo đó, lane 1 vẫn 8).
      // Kết quả ship (split8-20): dH3 med theo clip 2,38/−0,94/−1,96 (bar
      // ≤3 — Mai Anh 4,59 → 2,38), pooled 0,20; |errSt| med pooled 0,145
      // (bar ≤0,2 — TỐT HƠN ship15 0,161); H2−H1 −4,07 (bar ≥−6).
      // Single-stage (n ≠ −12) không đổi: lane 1 = lane duy nhất, cap
      // mặc định 15 của lane.
      const lane2Cap = typeof po.notchMaxDb === "number" && po.notchMaxDb >= 5 && po.notchMaxDb <= 20 ? po.notchMaxDb : 20;
      this.lane1 = new PsolaPitchLane({ processorOptions: { ...baseOpts, ratio: r1, notchMaxDb: 8 } });
      this.lane2 = new PsolaPitchLane({ processorOptions: {
        ...baseOpts,
        ratio: r2,
        notchMaxDb: lane2Cap,
        notchDeboost: po.notchDeboost === true,
        periodExternal: true,
      }});
    } else {
      this.lane1 = new PsolaPitchLane({ processorOptions: { ...baseOpts, ratio: this.totalRatio } });
      this.lane2 = null;
    }
    // Đợt 203 P1 — placeMarks của lane 1 đi qua prototype của processor để
    // test F-197-P1-3 có thể patch ProcClass.prototype.placeMarks (lane là
    // class thường, không nằm trên chuỗi prototype của processor; không nối
    // thì test đó pass RỖNG vì markLog không ghi được mark nào). Arrow đóng
    // qua wrapper nên patch (gắn trước khi dựng node) vẫn chặn được; khi
    // không patch thì gọi đúng delegating method dưới đây.
    const self = this;
    this.lane1.placeMarks = function () { return self.placeMarks(); };
    this.port.onmessage = (ev) => {
      const d = ev.data || {};
      if (typeof d.ratio === "number" && d.ratio > 0 && isFinite(d.ratio)) {
        this.totalRatio = d.ratio;
        if (this.twoStage) {
          const a = Math.sqrt(d.ratio);
          this.stageRatio1 = a;
          this.lane1.ratio = a;
          this.lane2.ratio = d.ratio / a;
        } else {
          this.lane1.ratio = d.ratio;
        }
      }
      if (d.reset) this.resetState();
    };
  }

  resetState() {
    this.lane1.resetState();
    if (this.lane2) this.lane2.resetState();
  }

  // Ủy thác cho test F-197-P1-3 (monkey-patch ProcClass.prototype.placeMarks
  // + đọc this.marks/this.inPos — đều là trạng thái của lane 1). Gọi TRỰC
  // TIẾP PsolaPitchLane.prototype.placeMarks (không qua this.lane1.placeMarks
  // — lane 1 mang arrow instance property nối về đây, gọi qua nó sẽ đệ quy
  // vô hạn khi test patch prototype).
  placeMarks() {
    return PsolaPitchLane.prototype.placeMarks.call(this.lane1);
  }
  get marks() {
    return this.lane1.marks;
  }
  get inPos() {
    return this.lane1.inPos;
  }

  process(inputs, outputs) {
    if (!this.twoStage) return this.lane1.process(inputs, outputs);
    const input = inputs[0] && inputs[0][0];
    const output = outputs[0] && outputs[0][0];
    if (!input || !output) return true;
    const mid = new Float32Array(input.length);
    this.lane1.process(inputs, [[mid]]);
    // Tầng 2 kế thừa chu kỳ + confidence từ tầng 1 (đo diagB đợt 203).
    this.lane2.period = this.lane1.period / this.stageRatio1;
    this.lane2.confidence = this.lane1.confidence;
    this.lane2.process([[mid]], outputs);
    return true;
  }
}
registerProcessor("psola-pitch", PsolaPitchProcessor);
`;
