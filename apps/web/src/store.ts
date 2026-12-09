/**
 * Store Zustand — source of truth của editor.
 *
 * `spec` là project model, KHỚP 100% với @repo-1/video-spec (v0.1.0).
 * Mọi mutation đều giữ spec hợp lệ: thời gian >= 0, in/out nhất quán,
 * không clip chồng lấn nhau trên cùng track.
 */
import { create } from "zustand";
import type {
  AudioClip,
  Clip,
  TextClip,
  TextStyle,
  Track,
  TrackKind,
  VideoClip,
  VideoSpec,
} from "@repo-1/video-spec";
import { projectDuration, SPEC_VERSION } from "@repo-1/video-spec";
import type { Marker } from "@repo-1/video-spec";
import {
  addMarkerToList,
  removeMarkerFromList,
  updateMarkerInList,
} from "@repo-1/video-spec";
import {
  snapToFrame,
  snapToFrameFloor,
} from "@repo-1/video-spec";
import {
  CAPTION_DEFAULT_STYLE,
  segmentsToTextClips,
  type CaptionSegment,
  wordsForSegments,
} from "./lib/captions";
import {
  clampKaraoke,
  isLinkedCaption,
  isSourceClip,
  linkSegmentsToClips,
  refollowCaptionsInSpec,
  shiftCaptionsForMovedClips,
  shiftKaraoke,
  splitLinkedCaptionsInSpec,
  unlinkCaptionInSpec,
} from "./lib/captionFollow";
import { LoadSampleQueue } from "./lib/loadSampleQueue";
// Đợt 76 D8 — merge thay vì ghi đè khi loadSample resolve (đóng nợ race
// đợt 75 C6 §4 mục 7: xem lib/sampleLoadMerge76D8.ts).
import { mergeSampleLoad } from "./lib/sampleLoadMerge76D8";
import { markSaved } from "./lib/projectRepo";
// Đợt 63 R7 — projectId ổn định (module thuần; store sinh id mới khi
// tạo/mở project, xem newProject/replaceProject/loadSample).
import { generateProjectId, isValidProjectId } from "./lib/projectId63R7";
import {
  isSpeedable,
  maxTrimLeft,
  maxTrimRightDuration,
  splitSourceAt,
  trimLeftTo,
  trimRightTo,
} from "@repo-1/video-spec/speed";
import {
  outputDurationForSource,
  rampTrimLeftIn,
  rampTrimRightOut,
  sourcePosAt,
  speedAt,
  sliceSpeedKeyframes,
  splitSpeedKeyframes,
  trimSpeedKeyframes,
  type SpeedCurve,
  type TrimmedSpeedKeyframes,
} from "@repo-1/video-spec";
import { pushToast } from "./lib/toast";
import { t as i18nT } from "./i18n";
import {
  nestedSpeedRejectionFields,
  nestedSpeedRejectionMessageForClip,
  translateTwoLevelCheck,
  twoLevelReasonCodeKey,
} from "./components/nested/nestedRejection";
import type { MediaItem, MediaKind } from "./media";
import { fileToMediaItem } from "./media";
import { buildSampleProject } from "./sample";
import { clamp, uid } from "./lib";
import { findMissingAssets, relinkAsset, type MissingAsset } from "./lib/relink";
// Đợt 37 T3: ingest file import vào AssetStore để bền qua reload.
import { AssetStore } from "./lib/assetStore";
import type { StaleAliasReport } from "./lib/assetStore";
import { deleteOrphanBinBytes, planOrphanBytesDeletion } from "./lib/binOrphan60Q7";
// Đợt 61 R9 — duy trì refCount thật của AssetStore (đóng nợ 60 Q7 §5.5):
// đồng bộ từ spec + bin hiện tại để lưới `remove()` từ chối khi còn
// tham chiếu có tác dụng thật.
import { syncAssetRefCounts } from "./lib/idbCleanup61R9";
// Đợt 53 J5 — tách đường dẫn proxy từ URL đầy đủ để lưu bền vào manifest
// (xem setMediaProxy + assetStore.setProxy).
import { proxyPathFromUrl } from "./lib/proxy";
import { ingestImportedItem, ingestImportedItemWithProgress } from "./lib/importAsset37T3";
import { formatUnsupportedNameList, probeImportedFileCodec } from "./lib/codecProbe";
import type {
  ImportFileProgressCallback,
  IngestProgressCallback,
} from "./lib/ingestProgress39T5";
import {
  formatSanitizeSummary,
  sanitizeOneKeyframe,
  sanitizeOneSpeedCurve,
  sanitizeSpecSpeedCurves,
  type SanitizeSpecResult,
} from "./lib/curveFix";
import { CommandStack, type SpecCommand } from "./lib/commands";
import {
  isTrackLocked,
  toggleTrackFlag as flipTrackFlag,
  type TrackFlag,
} from "./lib/trackFlags";
import { rippleDelete, rippleTrimRight } from "./lib/ripple";
import { clampSplitOuterTransitions } from "./lib/splitTransitions";
import {
  removeSilenceFromClip,
  type LocalSilence,
} from "./lib/silence";
import {
  dedupeSelections,
  deleteClips,
  moveClipsBy,
  primarySelection,
  toggleSelection,
  type MoveItem,
  type Selection,
} from "./lib/multiselect";
import {
  copyClips,
  duplicateClips,
  pasteClips,
  type ClipboardContent,
} from "./lib/clipboard";
import {
  addAdjustmentLayer as addAdjustmentLayerPure,
  addSpecAdjustmentLayer as addSpecAdjustmentLayerPure,
  applyNestedCurveFixedTrim as applyNestedCurveFixedTrimPure,
  applyNestedSpeedDuration as applyNestedSpeedDurationPure,
  asNestedClip as asNestedClipPure,
  checkTwoLevelOuterCurve as checkTwoLevelOuterCurvePure,
  nestedCurveExpectedOut as nestedCurveExpectedOutPure,
  convertLegacyLayerToSpec as convertLegacyLayerToSpecPure,
  deleteAdjustmentLayer as deleteAdjustmentLayerPure,
  deleteSpecAdjustmentLayer as deleteSpecAdjustmentLayerPure,
  listNestedClips as listNestedClipsPure,
  moveAdjustmentLayer as moveAdjustmentLayerPure,
  moveNestedDeepInnerClips as moveNestedDeepInnerClipsPure,
  nestClips as nestClipsPure,
  nestedSplitOffset as nestedSplitOffsetPure,
  resolveDrillView as resolveDrillViewPure,
  setNestedClipBoundary as setNestedClipBoundaryPure,
  splitNestedClip as splitNestedClipPure,
  splitNestedDeepInnerClip as splitNestedDeepInnerClipPure,
  trimAdjustmentLayer as trimAdjustmentLayerPure,
  trimNestedClip as trimNestedClipPure,
  unnestClip as unnestClipPure,
  updateAdjustmentLayer as updateAdjustmentLayerPure,
  updateNestedDeepInnerClip as updateNestedDeepInnerClipPure,
  updateNestedDeepIntermediateClip as updateNestedDeepIntermediateClipPure,
  updateNestedInnerClip as updateNestedInnerClipPure,
  updateSpecAdjustmentLayer as updateSpecAdjustmentLayerPure,
  type NestedBoundaryPatch,
  type NestedDeepIntermediatePatch,
  type NestedDeepPatch,
  type TwoLevelCheck,
  type DrillStep,
  type NestedInnerPatch,
  type SpecAdjustmentPatch,
  type SpecAdjustmentScope,
} from "./components/nested/nestUtils";

export type { MoveItem, Selection } from "./lib/multiselect";

const IMAGE_CLIP_DEFAULT = 3; // ảnh thêm vào timeline dài mặc định 3s

let trackSeq = 0;
// Đợt 48 D6 + đợt 49 E6 — queue/retry của loadSample, nay nằm trong
// apps/web/src/lib/loadSampleQueue.ts (module thuần, test Node ở
// loadSampleQueue49E6.test.ts): chồng nhau thì ghi nhớ yêu cầu + thế hệ
// project lúc yêu cầu tới, không chạy song song; khi lượt đang bay xong,
// chỉ chạy lại MỘT lượt mới khi (a) lượt vừa xong KHÔNG set được (bị bỏ
// do đổi project, hoặc buildSampleProject ném lỗi) và (b) thế hệ không
// đổi kể từ khi yêu cầu chồng tới. Xem giải thích đầy đủ + bảng 4 case
// A/B/C/D trong loadSampleQueue.ts và
// docs/PHASE9_ROUND48_D6_LOADSAMPLE_LIMITS.md §1.
const loadSampleQueue = new LoadSampleQueue();

/**
 * Đợt 47 C1 — thế hệ project (generation counter) chống race loadSample:
 * mọi lần đổi project (newProject / replaceProject / loadSample set
 * thành công) tăng thế hệ lên 1. loadSample chụp thế hệ trước await
 * buildSampleProject rồi chỉ set khi thế hệ không đổi — nếu user đã mở
 * / tạo project khác trong lúc sample còn bay thì lệnh set cuối bị bỏ
 * qua thay vì revert project vừa mở về mẫu (bug đợt 46 B1 §6.2).
 * Module-level, không nằm trong state (không phải API công khai).
 */
let projectGeneration = 0;

/**
 * Command stack cho undo/redo (R1-050, R1-051). Module-level (không nằm trong
 * React state) vì chỉ depth/label cần reactive — xem syncHistory().
 */
const history = new CommandStack();
/**
 * K2 (Phase 6): clipboard nội bộ của editor (module-level, như history —
 * không nằm trong React state vì nội dung clip không cần reactive; chỉ
 * `clipboardSize` được đồng bộ vào state để bật/tắt nút Dán).
 */
let clipboard: ClipboardContent | null = null;
function nextTrackId(kind: TrackKind): string {
  trackSeq += 1;
  return `${kind[0]}${trackSeq}_${uid("t").slice(-4)}`;
}

/** Sắp xếp clip theo start để preview/draw nhất quán. */
function sortClips(track: Track): Track {
  return { ...track, clips: [...track.clips].sort((a, b) => a.start - b.start) };
}

/**
 * Gộp patch vào clip. Ép kiểu có kiểm soát: mọi caller trong file này chỉ
 * patch field hợp lệ với kind của clip (không patch `text` vào VideoClip...),
 * nên kết quả luôn là Clip hợp lệ đúng schema video-spec.
 */
function patchOne(c: Clip, patch: Partial<Clip>): Clip {
  return { ...c, ...patch } as Clip;
}

/** Nhãn tiếng Việt cho field clip thường chỉnh trong Inspector (dùng cho undo label). */
function patchLabel(key: keyof Clip): string {
  const map: Record<string, string> = {
    opacity: i18nT("timeline.field.opacity"),
    text: i18nT("timeline.field.text"),
    volume: i18nT("timeline.field.volume"),
    speed: i18nT("timeline.field.speed"),
    start: i18nT("timeline.field.start"),
    duration: i18nT("timeline.field.duration"),
    src: i18nT("timeline.field.src"),
  };
  return map[key as string] ?? i18nT("timeline.field.fallback");
}

function withTrack(spec: VideoSpec, trackId: string, fn: (t: Track) => Track): VideoSpec {
  return {
    ...spec,
    tracks: spec.tracks.map((t) => (t.id === trackId ? sortClips(fn(t)) : t)),
  };
}

function findClip(spec: VideoSpec, trackId: string, clipId: string): { track: Track; clip: Clip } | null {
  const track = spec.tracks.find((t) => t.id === trackId);
  if (!track) return null;
  const clip = track.clips.find((c) => c.id === clipId);
  if (!clip) return null;
  return { track, clip };
}

/**
 * Phase 9 đợt 19 G3 — Toast đúng thời điểm tách/trim nested bị từ chối.
 *
 * KHÔNG ĐỔI LOGIC TÁCH/TRIM: các hàm dưới chỉ là side-effect thông báo,
 * đặt tại điểm mà hàm thuần đã trả null / action đã trả false/0. Mọi
 * quyết định tách/trim, undo, validate vẫn y nguyên như trước.
 *
 * CHỐNG BÁO GIẢ (bài học đợt 16 + yêu cầu đợt 19):
 * - Chỉ báo khi detector chung (nestedRejection.ts, cùng điều kiện
 *   splitNestedClip/trimNestedClip) thấy field vi phạm trên clip nested.
 * - Thêm cổng pre-field: mirror đúng các check của hàm thuần TRƯỚC khi
 *   nó chạm tới check field (speed hữu hạn > 0, trim hữu hạn out > in,
 *   trim vắng mặt = phát toàn bộ subSpec). Nếu các check này đã fail
 *   thì hàm thuần trả null TRƯỚC check field — field không phải nguyên
 *   nhân đã chứng minh được nên im lặng, không đổ oan cho field.
 * - Chỉ báo tại điểm thất bại đã xác định (pair null sau khi target đã
 *   qua cổng khóa/margin, trimmed null sau khi đích trim đã đổi thật),
 *   nên trim no-op (delta 0), track khóa, playhead sát mép, clip
 *   thường mang curve đều KHÔNG báo.
 * - Chống spam khi kéo trim: Timeline gọi trimClip liên tục theo
 *   pointermove; cùng một (op, track, clip, tổ hợp field) chỉ báo lại
 *   sau 5s (toast tự đóng sau 4.5s nên cửa sổ này vừa đủ che 1 lần kéo).
 */
function nestedSplitTrimGatePasses(clip: Clip): boolean {
  const rec = clip as unknown as Record<string, unknown>;
  const speed = (rec["speed"] ?? 1) as number;
  if (!Number.isFinite(speed) || speed <= 0) return false;
  const sub = rec["subSpec"] as
    | { tracks?: { clips?: { start: number; duration: number }[] }[] }
    | undefined;
  let sourceDuration = 0;
  if (sub && Array.isArray(sub.tracks)) {
    for (const tr of sub.tracks) {
      if (!tr || !Array.isArray(tr.clips)) continue;
      for (const c of tr.clips) {
        if (Number.isFinite(c.start) && Number.isFinite(c.duration)) {
          sourceDuration = Math.max(sourceDuration, c.start + c.duration);
        }
      }
    }
  }
  const trim = rec["trim"] as { in?: unknown; out?: unknown } | undefined;
  const trimIn = trim === undefined ? 0 : (trim["in"] as number);
  const trimOut = trim === undefined ? sourceDuration : (trim["out"] as number);
  return (
    Number.isFinite(trimIn) && Number.isFinite(trimOut) && trimOut > trimIn
  );
}

let lastNestedRejectionToastKey = "";
let lastNestedRejectionToastAt = 0;

function notifyNestedSplitTrimRejection(
  clip: Clip,
  op: "split" | "trim",
  trackId: string,
  clipId: string,
): void {
  const fields = nestedSpeedRejectionFields(clip);
  if (fields.length === 0) return;
  if (!nestedSplitTrimGatePasses(clip)) return;
  const key = `${op}:${trackId}:${clipId}:${fields.join("+")}`;
  const now = Date.now();
  if (key === lastNestedRejectionToastKey && now - lastNestedRejectionToastAt < 5000) {
    return;
  }
  lastNestedRejectionToastKey = key;
  lastNestedRejectionToastAt = now;
  const rec = clip as unknown as Record<string, unknown>;
  const name = typeof rec["name"] === "string" ? (rec["name"] as string) : clipId;
  // Đợt 22 A: toast clip-aware — nêu đúng lý do từng case (rỗng / sai
  // hình / vượt biên / không tính được / lệch cửa sổ) thay vì lý do
  // chung của dạng fields-only. fields vẫn dùng cho key chống spam.
  const msg = nestedSpeedRejectionMessageForClip(i18nT, clip, name);
  if (msg === "") return;
  pushToast(msg, "error");
}

/**
 * Tách 1 clip thành 2 tại thời điểm t (timeline, giây).
 * Logic tách y hệt splitAtPlayhead (R1-014: video/audio dùng splitSourceAt
 * nên đúng với mọi speed/reverse).
 * Trả về null nếu t không nằm hẳn trong clip (cách mép < 0.05s) hoặc
 * kind không hỗ trợ.
 */
function splitClipAt(clip: Clip, t: number): [Clip, Clip] | null {
  if (t <= clip.start + 0.05 || t >= clip.start + clip.duration - 0.05) {
    return null;
  }
  const leftDur = t - clip.start;
  const rightDur = clip.start + clip.duration - t;
  // Phase 9 đợt 16 H2: tách nested clip ngoài cùng — trước đợt này nhánh
  // này rơi xuống cuối hàm và trả null (không tách được), vì splitClipAt
  // không có nhánh "nested". Tách chỉ chia cửa sổ trim ngoài tại điểm cắt
  // (cutSub = trim.in + leftDur × speed); clip lá bên trong giữ nguyên,
  // cửa sổ lá sâu sau tách được suy ra bằng composeNestedLeafWindow
  // (xem nestUtils + test nestedStore). Hai nửa giữ nguyên subSpec và
  // name; biên trong không có transition (NestedClip của spec không có
  // field transition) nên không cần kẹp transition như clip video.
  if (clip.kind === "nested") {
    const nested = asNestedClipPure(clip);
    if (!nested) return null;
    const pair = splitNestedClipPure(nested, t, () => uid("c"));
    if (!pair) return null;
    return pair as unknown as [Clip, Clip];
  }
  if (clip.kind === "text" || clip.kind === "sticker" || clip.kind === "image") {
    const left: Clip = { ...clip, duration: leftDur };
    const right: Clip = { ...clip, id: uid("c"), start: t, duration: rightDur };
    return [left, right];
  }
  if (clip.kind === "video") {
    // Phase 9 đợt 14 R5: clip có speed curve thì split theo ramp, không
    // theo tốc độ hằng. Điểm cắt nguồn = in + ∫speed trên nửa trái
    // (đúng với mọi curve, kể cả khi speed hằng vắng mặt); 2 nửa giữ
    // duration output cũ (leftDur/rightDur) và curve đã chia bởi
    // splitSpeedKeyframes (mọi keyframe nằm trong khoảng của nửa mình,
    // đánh giá đúng hệt như curve gốc — linear/ease-in/ease-out nhờ
    // bezier nâng bậc từ đợt 16 H3, bezier nhờ de Casteljau trừ đoạn
    // con suy biến fallback về bezier gốc, xem speedcurve.ts).
    // reverse + curve đã bị validator cấm nên giữ đường tốc độ hằng cũ.
    const curve = (clip as { speedKeyframes?: SpeedCurve }).speedKeyframes;
    if (curve && curve.keyframes.length > 0 && !clip.reverse) {
      const cutSrc = clip.in + sourcePosAt(curve, leftDur);
      const sp = splitSpeedKeyframes(curve.keyframes, leftDur, clip.duration);
      const left: Clip = {
        ...clip,
        duration: leftDur,
        in: clip.in,
        out: cutSrc,
        speedKeyframes: { keyframes: sp.left },
        transitionOut: { type: "none", duration: 0 },
      };
      const right: Clip = {
        ...clip,
        id: uid("c"),
        start: t,
        duration: rightDur,
        in: cutSrc,
        out: clip.out,
        speedKeyframes: { keyframes: sp.right },
        transitionIn: { type: "none", duration: 0 },
      };
      return [left, right];
    }
    const cut = splitSourceAt(clip, t);
    const lDur = (cut.leftOut - cut.leftIn) / (clip.speed ?? 1);
    const rDur = (cut.rightOut - cut.rightIn) / (clip.speed ?? 1);
    const left: Clip = {
      ...clip,
      duration: lDur,
      in: cut.leftIn,
      out: cut.leftOut,
      transitionOut: { type: "none", duration: 0 },
    };
    const right: Clip = {
      ...clip,
      id: uid("c"),
      start: t,
      duration: rDur,
      in: cut.rightIn,
      out: cut.rightOut,
      transitionIn: { type: "none", duration: 0 },
    };
    return [left, right];
  }
  if (clip.kind === "audio") {
    // Phase 9 đợt 14 R5: như nhánh video (không có transition).
    const curve = (clip as { speedKeyframes?: SpeedCurve }).speedKeyframes;
    if (curve && curve.keyframes.length > 0 && !clip.reverse) {
      const cutSrc = clip.in + sourcePosAt(curve, leftDur);
      const sp = splitSpeedKeyframes(curve.keyframes, leftDur, clip.duration);
      const left: Clip = {
        ...clip,
        duration: leftDur,
        in: clip.in,
        out: cutSrc,
        speedKeyframes: { keyframes: sp.left },
      };
      const right: Clip = {
        ...clip,
        id: uid("c"),
        start: t,
        duration: rightDur,
        in: cutSrc,
        out: clip.out,
        speedKeyframes: { keyframes: sp.right },
      };
      return [left, right];
    }
    const cut = splitSourceAt(clip, t);
    const lDur = (cut.leftOut - cut.leftIn) / (clip.speed ?? 1);
    const rDur = (cut.rightOut - cut.rightIn) / (clip.speed ?? 1);
    const left: Clip = { ...clip, duration: lDur, in: cut.leftIn, out: cut.leftOut };
    const right: Clip = {
      ...clip,
      id: uid("c"),
      start: t,
      duration: rDur,
      in: cut.rightIn,
      out: cut.rightOut,
    };
    return [left, right];
  }
  return null;
}

/** Kiểm tra đoạn [start, start+dur) có chồng clip khác trên track không. */
function overlaps(track: Track, ignoreId: string, start: number, dur: number): boolean {
  return track.clips.some(
    (c) => c.id !== ignoreId && start < c.start + c.duration && start + dur > c.start,
  );
}

function mediaKindForTrack(trackKind: TrackKind): MediaKind[] {
  if (trackKind === "video") return ["video", "image"];
  if (trackKind === "audio") return ["audio"];
  if (trackKind === "image") return ["image"];
  return [];
}

interface EditorState {
  spec: VideoSpec;
  media: MediaItem[];
  /**
   * Đợt 63 R7 — projectId ổn định của project hiện tại (UUID, xem
   * lib/projectId63R7.ts). Sinh lúc store khởi tạo (project trống đầu
   * phiên), xoay mới ở newProject/loadSample, đặt theo file ở
   * replaceProject(spec, projectId). Id này đi vào envelope lúc lưu +
   * autosave và là khóa sổ tham chiếu liên project (`id:<uuid>`) —
   * KHÔNG nằm trong spec (spec là VideoSpec dùng chung, validate bởi
   * @repo-1/video-spec) và KHÁC projectId lịch sử của
   * lib/projectHistory.ts (id đó gắn với tên/hash, không ổn định).
   */
  projectId: string;
  /**
   * Đợt 63 R7 — đặt projectId hiện tại (mở file/autosave/khôi phục
   * version). Id không hợp lệ (rỗng/lạ) → sinh id mới thay vì ghi
   * id rác vào state.
   */
  setProjectId: (id: string) => void;
  playhead: number;
  playing: boolean;
  /**
   * Đợt 27 K4: true = đang ở chế độ phát ngược toàn cục (playhead chạy
   * lùi theo từng frame, mọi element seek-stepping, audio mute). Cờ này
   * chỉ là HƯỚNG phát: Space/K (togglePlay) tạm dừng/tiếp tục theo đúng
   * hướng hiện tại; nút ▶ ở TopBar chuyển về phát xuôi; nút ◀ / phím J
   * bật phát ngược. Tắt cờ không tự dừng phát (xem toggleReversePlayback).
   */
  reversePlayback: boolean;
  /**
   * Đợt 60 Q1: true = preview áp xấp xỉ enhance (denoise → blur nhẹ,
   * stabilize → zoom crop gợi ý; deinterlace không có xấp xỉ). Cờ UI,
   * mặc định bật, KHÔNG nằm trong spec nên không ảnh hưởng render/export.
   */
  enhancePreviewEnabled: boolean;
  pxPerSec: number;
  selection: Selection[];
  /**
   * Đợt 241 P1 — drill-in timeline: chuỗi nested đang mở (ngoài → trong);
   * rỗng = timeline tầng ngoài. Đổi project thì reset [] (xem
   * replaceProject).
   */
  drillPath: DrillStep[];
  /** Mở 1 nested clip (thêm 1 bước drill); bước không hợp lệ thì bỏ qua. */
  enterDrill: (hostTrackId: string, nestedId: string) => void;
  /** Đóng 1 cấp drill (về tầng cha). */
  exitDrill: () => void;
  /** Về đúng cấp level (0 = tầng ngoài, n = mở tới bước thứ n). */
  drillToLevel: (level: number) => void;
  /** Thoát hết drill, về timeline tầng ngoài. */
  exitDrillAll: () => void;
  ready: boolean;

  setPlayhead: (t: number) => void;
  togglePlay: () => void;
  /** Đợt 27 K4: bật/tắt chế độ phát ngược (không đổi playhead). */
  setReversePlayback: (on: boolean) => void;
  /** Đợt 60 Q1: bật/tắt xem trước enhance (xấp xỉ) trong preview. */
  setEnhancePreviewEnabled: (on: boolean) => void;
  /** Đợt 27 K4: phát ngược / tạm dừng phát ngược (phím J, nút ◀). */
  toggleReversePlayback: () => void;
  stopPlayback: () => void;
  setZoom: (px: number) => void;
  /** Chọn 1 clip (thay thế selection hiện tại). Giữ chữ ký cũ để không vỡ caller. */
  select: (sel: Selection | null) => void;
  /** Thay thế toàn bộ selection bằng danh sách (loại trùng). */
  selectMany: (sels: Selection[]) => void;
  /** Thêm vào selection nếu chưa có (Shift+click). */
  addToSelection: (sel: Selection) => void;
  /** Bật/tắt một mục (Ctrl/Cmd+click). */
  toggleSelect: (sel: Selection) => void;
  /** Xoá toàn bộ selection. */
  clearSelection: () => void;
  setProjectName: (name: string) => void;

  /**
   * Đợt 40 V5 — tham số thứ hai tuỳ chọn: callback tiến trình ingest
   * theo từng file (dùng helper có tiến trình đợt 39 T5). Không truyền
   * callback thì giữ đường ingest cũ nhanh (WebCrypto, không tiến
   * trình) — mọi caller cũ không đổi hành vi. Khi có callback, pha
   * storing vẫn chỉ báo "đang ghi — không có %", không bịa %.
   */
  importFiles: (files: File[], onProgress?: ImportFileProgressCallback) => Promise<void>;
  addTrack: (kind: TrackKind) => string;
  removeTrack: (trackId: string) => void;
  /** Bật/tắt mute/lock/hide trên track (R1-054). */
  toggleTrackFlag: (trackId: string, flag: TrackFlag) => void;
  /** Phase 7 P3: sửa thuộc tính track (volume...) — 1 bước undo, tôn trọng track khóa. */
  patchTrack: (trackId: string, patch: Partial<Track>) => void;
  addMediaToTrack: (mediaId: string, trackId: string, at: number) => void;
  addMediaAtPlayhead: (mediaId: string) => void;
  /** Q8: gắn proxy cho 1 media (chỉ ảnh hưởng preview, không đổi spec/export). */
  setMediaProxy: (
    mediaId: string,
    proxyUrl: string,
    proxyHeight: number,
    proxySizeBytes?: number,
  ) => void;
  addTextClip: (trackId?: string) => void;
  /**
   * Chèn track "Phụ đề" mới từ segments auto-caption (R1-072).
   * Mỗi segment → 1 text clip; toàn bộ là 1 bước undo duy nhất.
   * Trả về id của track vừa tạo.
   */
  addCaptionTrack: (
    segments: CaptionSegment[],
    opts?: {
      label?: string;
      historyLabel?: string;
      /** Phase 7 P6: clip nguồn để phụ đề bám theo (trim/move/split). */
      source?: { trackId: string; clipId: string };
      /**
       * Phase 9 R4: word timestamps từ cùng lần caption (thời gian media).
       * Khi có, clip phụ đề được gắn karaoke (cả track thường lẫn track
       * linked). Track dịch không có words → không karaoke.
       */
      words?: { start: number; end: number; word: string }[];
      /** Phase 9 R4: ghi đè style caption (vd: màu highlight karaoke). */
      style?: Partial<TextStyle>;
    },
  ) => string;

  /**
   * Cắt các khoảng lặng khỏi 1 clip video/audio (R1-084).
   * `silences`: khoảng lặng theo THỜI GIAN LOCAL của clip (offset từ clip.start).
   * Toàn bộ (split + xóa + dồn) là 1 bước undo duy nhất.
   * Trả về {cutCount, removedTotal} hoặc null nếu không cắt được.
   */
  removeSilence: (
    trackId: string,
    clipId: string,
    silences: LocalSilence[]
  ) => { cutCount: number; removedTotal: number } | null;

  moveClip: (trackId: string, clipId: string, newStart: number) => void;
  /**
   * Di chuyển nhiều clip cùng một delta (giữ offset tương đối).
   * `items` mang origStart lúc bắt đầu kéo — tránh trôi số khi kéo liên tục.
   */
  moveSelectionBy: (items: MoveItem[], dxSec: number) => void;
  /** deltaSec: dịch chuyển mép (dương = kéo sang phải). */
  trimClip: (trackId: string, clipId: string, edge: "left" | "right", deltaSec: number) => void;
  patchClip: (trackId: string, clipId: string, patch: Partial<Clip>) => number;
  /**
   * Phase 9 đợt 27 K2 — Sửa mọi speedKeyframes vi phạm trong spec (cấp
   * cao + trong subSpec đệ quy) theo luật sanitize của lib/curveFix.
   * CHỈ chạy khi user bấm nút "Sửa curve vi phạm" (ExportPanel xin xác
   * nhận trước) — store không tự sửa lén. 1 bước undo duy nhất qua
   * execCommand (label "Sửa curve tốc độ vi phạm"). Trả về kết quả
   * sanitize để UI tóm tắt; không đổi gì thì trả changed=false và
   * không push entry undo.
   */
  fixSpeedCurveViolations: (summary?: string) => SanitizeSpecResult;
  /**
   * Phase 9 đợt 29 L4 — Sửa CHỈ curve của đúng một clip trong báo cáo
   * tải (path J5 của clip đó), theo luật sanitize của lib/curveFix.
   * CHỈ chạy khi user bấm nút "Sửa dòng này" trên đúng dòng đó trong
   * LoadReportPanel (App xin xác nhận trước). 1 bước undo duy nhất
   * qua execCommand (label riêng, phân biệt với sửa toàn spec).
   * `summary` (nếu App truyền) là tóm tắt đã dịch theo locale hiện
   * tại để toast hiện đúng ngôn ngữ; không truyền → tóm tắt tiếng
   * Việt mặc định của K2 (giữ tương thích ExportPanel). Trả về kết
   * quả sanitize; không đổi gì thì trả changed=false, không push
   * entry undo, không toast (giống action toàn spec).
   */
  fixOneSpeedCurveViolation: (path: string, summary?: string) => SanitizeSpecResult;
  /**
   * Phase 9 đợt 30 M4 — Sửa CHỈ keyframe `keyframeIndex` của đúng một
   * clip trong báo cáo tải (path J5), theo luật mức keyframe của
   * lib/curveFix. CHỈ chạy khi user bấm nút "Sửa keyframe này" trên
   * đúng dòng có chỉ số keyframe đó trong LoadReportPanel (App xin
   * xác nhận trước). 1 bước undo duy nhất qua execCommand (label
   * riêng). `summary` tùy chọn như hai action trên; không đổi gì thì
   * không push entry undo, không toast.
   */
  fixOneKeyframeViolation: (path: string, keyframeIndex: number, summary?: string) => SanitizeSpecResult;
  patchTextStyle: (trackId: string, clipId: string, style: Partial<TextStyle>) => void;
  splitAtPlayhead: () => boolean;
  /**
   * Phase 9: marker trên timeline (dữ liệu thuần, lưu trong spec.markers —
   * tự động survive save/load project JSON). Mỗi thao tác là 1 bước undo.
   * addMarkerAtPlayhead trả về marker vừa tạo, hoặc null nếu time không hợp lệ.
   */
  addMarkerAtPlayhead: (label?: string) => Marker | null;
  updateMarker: (id: string, patch: { label?: string; color?: string }) => void;
  deleteMarker: (id: string) => void;
  /** R1-085: tách 1 clip tại nhiều thời điểm trong 1 bước undo. */
  splitClipAtTimes: (trackId: string, clipId: string, times: number[]) => number;
  /** K2 (Phase 6): số clip trong clipboard nội bộ (reactive — dùng cho disabled nút Dán). */
  clipboardSize: number;
  /** K2: copy selection vào clipboard nội bộ. Trả về số clip đã copy. */
  copySelection: () => number;
  /** K2: dán clipboard tại playhead (1 bước undo). Không có gì để dán thì không làm gì. */
  pasteClipboard: () => void;
  /** K2: nhân bản từng clip đang chọn ngay sau clip gốc (1 bước undo). */
  duplicateSelection: () => void;
  /**
   * Phase 9 N4 (UI only): gộp selection thành 1 nested clip (compound clip).
   * Trả về false nếu không gộp được (xem nestUtils). 1 bước undo.
   */
  nestSelection: (name?: string) => boolean;
  /** Phase 9 N4: rã 1 nested clip về các clip gốc. 1 bước undo. */
  unnestClip: (trackId: string, clipId: string) => boolean;
  /**
   * Phase 9 N4: thêm adjustment layer (filter EFFECT_TYPES áp cho clip bên
   * dưới trong khoảng). Trả về false nếu không thêm được. 1 bước undo.
   */
  addAdjustmentLayer: (filterType: string, intensity: number, start: number, duration: number) => boolean;
  /** Phase 9 N4: xoá 1 adjustment layer (không ripple). 1 bước undo. */
  deleteAdjustmentLayer: (trackId: string, clipId: string) => void;
  /**
   * R5: dời / trim adjustment layer trên hàng FX (đích tuyệt đối, xem
   * nestUtils). Trả về false nếu không hợp lệ (đè layer khác, track khóa).
   * Dùng action riêng thay vì moveSelectionBy/trimClip vì layer được phép
   * đè clip thường. 1 bước undo (kéo gộp bằng mergeKey + history group).
   */
  moveAdjustmentLayer: (trackId: string, clipId: string, newStart: number) => boolean;
  trimAdjustmentLayer: (trackId: string, clipId: string, edge: "left" | "right", target: number) => boolean;
  /** R5: đặt lại start + duration của layer (panel sửa layer). 1 bước undo. */
  updateAdjustmentLayer: (trackId: string, clipId: string, start: number, duration: number) => boolean;
  /** R5: sửa 1 clip con trong compound clip (không cần rã). 1 bước undo.
   * Đợt 15 T6: trả về cả curveDropped (số keyframe tốc độ bị cắt
   * khỏi curve khi patch trim/split clip con) để panel hiển thị
   * cảnh báo cho user — trước đó hàm pure đã trả số này nhưng
   * store nuốt mất (chỉ trả boolean), panel không thấy được. */
  updateNestedInnerClip: (hostTrackId: string, nestedId: string, innerTrackId: string, innerClipId: string, patch: NestedInnerPatch) => { ok: boolean; curveDropped: number };
  /** Đợt 17 N3: sửa 1 clip lá ở cấp sâu (chainIds từ con trực tiếp của
   * top xuống nested chứa trực tiếp lá; chain rỗng = lá trực tiếp
   * trong top). 1 bước undo. Trả curveDropped như updateNestedInnerClip.
   * Đợt 23 G2: khi patch đặt curve lên lá mà cổng lá
   * (checkTwoLevelLeafCurve) từ chối, action trả thêm reason (câu toast
   * đã dịch theo locale hiện tại, key nested.deepLeafTwoLevel) +
   * reasonKey (key i18n nested.twoLevel* của nhánh bị chặn) và tự bắn
   * 1 toast error — trước đợt này action nuốt mất error của hàm thuần
   * nên không caller UI sống nào toast được 8 nhánh cổng lá. Lệnh bị
   * chặn vẫn không qua execCommand nên không đổi spec, không sinh
   * entry undo (quy ước guard đợt 18). Đợt 24 H2: action lấy nhánh từ
   * check object mà hàm thuần trả kèm (twoLevelCheck), dịch bằng
   * translateTwoLevelCheck + twoLevelReasonCodeKey — KHÔNG còn tách
   * reason khỏi chuỗi error bằng tiền tố (hợp đồng tiền tố của đợt 23
   * G2 đã chết; chuỗi error nay chỉ là thông báo hiển thị). Các lỗi
   * khác (không tìm thấy, track khóa, guard nguồn cha) giữ hành vi cũ:
   * ok:false, không reason, không toast — panel báo lỗi chung. */
  updateNestedDeepInnerClip: (hostTrackId: string, topId: string, chainIds: string[], innerTrackId: string, innerClipId: string, patch: NestedDeepPatch, opts?: { mergeKey?: string }) => { ok: boolean; curveDropped: number; reason?: string; reasonKey?: string; twoLevelCheck?: TwoLevelCheck };
  /** Đợt 242 P1 — kéo NHÓM clip lá khi drill-in (đóng nợ phase 2):
   * dời nhiều lá cùng một delta (giữ offset tương đối) qua hàm thuần
   * moveNestedDeepInnerClips. items dùng MoveItem (trackId/clipId là
   * track/clip CON trong drill view). 1 bước undo (mergeKey nhóm +
   * beginHistoryGroup của lần kéo). Bị chặn → ok:false, spec không đổi
   * (nguyên tử — cả nhóm đứng yên); cổng hai tầng thì trả thêm
   * twoLevelCheck + reason đã dịch + toast như hàm đơn. */
  moveNestedDeepInnerClipsBy: (hostTrackId: string, topId: string, chainIds: string[], items: MoveItem[], dxSec: number) => { ok: boolean; curveDropped: number; reason?: string; reasonKey?: string; twoLevelCheck?: TwoLevelCheck };
  /** Đợt 25 I3: sửa vị trí (start/duration) của 1 nested TRUNG GIAN ở
   * cấp sâu (parentChainIds = chain tới tầng chứa trực tiếp đích, xem
   * hàm thuần). 1 bước undo. Bị chặn (chain sai, hình học sai, guard
   * nguồn cha, cặp hai tầng của chính đích vi phạm R1) → ok:false,
   * không qua execCommand nên không đổi spec, không sinh undo. Khi
   * chặn ở cổng hai tầng thì trả thêm twoLevelCheck nguyên + reason
   * đã dịch + reasonKey để panel hiển thị đúng nhánh mà không tách
   * chuỗi; lỗi khác giữ hành vi cũ (không reason, không toast). */
  updateNestedDeepIntermediateClip: (hostTrackId: string, topId: string, parentChainIds: string[], innerTrackId: string, innerClipId: string, patch: NestedDeepIntermediatePatch) => { ok: boolean; curveDropped: number; reason?: string; reasonKey?: string; twoLevelCheck?: TwoLevelCheck };
  /** Đợt 17 N3: tách 1 clip lá ở cấp sâu tại splitTime (khung thời gian
   * của tầng cha trực tiếp, margin 0.05s). 1 bước undo. */
  splitNestedDeepInnerClip: (hostTrackId: string, topId: string, chainIds: string[], innerTrackId: string, innerClipId: string, splitTime: number) => boolean;
  /** Đợt 25 I2: tách 1 clip lá ở cấp sâu tại mốc NGOÀI (thời gian trên
   * timeline ngoài của nested cha, đã gồm top.start — cùng khung với
   * ComposedLeafWindow.absoluteStart). Action đổi mốc ngoài về thời
   * gian lá bằng nestedSplitOffset (đợt 24 H1, đảo chuỗi τ dưới ramp
   * tổ tiên) rồi gọi splitNestedDeepInnerClipPure với
   * leaf.start + leafLocalTime — KHÔNG đổi ngữ nghĩa tham số của
   * action cũ (nó vẫn nhận thời gian của tầng chứa lá). Bị chặn →
   * ok:false + reason/reasonKey đã dịch + (trừ lỗi lookup/khóa) 1
   * toast error, KHÔNG qua execCommand nên không đổi spec, không
   * sinh entry undo (quy ước guard đợt 18). Thành công → 1 bước
   * undo, trả leafLocalTime (thời gian output của lá) + splitTime
   * (thời gian tầng chứa lá đã truyền cho hàm thuần). */
  splitNestedDeepInnerClipAtOuterOffset: (hostTrackId: string, topId: string, chainIds: string[], innerTrackId: string, innerClipId: string, outerTime: number) => { ok: boolean; reason?: string; reasonKey?: string; leafLocalTime?: number; splitTime?: number };
  /** Đợt 19 G2: đặt speed curve lên nested clip theo chế độ
   * trim-cố-định (spec đợt 18 §2): giữ trim, tính lại duration bằng
   * đảo tích phân. 1 bước undo. Trả ok:false + reason khi: không phải
   * nested, track khóa, cây con đã có lá mang curve (fail-fast hợp
   * hai tầng), hoặc curve/trim không tính được duration. Chế độ mặc
   * định của patchClip vẫn là duration-cố-định (giữ duration, tính
   * lại trim.out); action này là đường vào tường minh cho chế độ còn
   * lại, panel chưa có nút gọi nó (xem LIMITS G2). Đợt 21 T3: khi từ
   * chối còn trả reasonKey (key i18n) kèm reason đã dịch theo locale
   * hiện tại, thay cho chuỗi tiếng Việt hardcode trước đây. */
  patchNestedCurveFixedTrim: (trackId: string, clipId: string, curve: SpeedCurve) => { ok: boolean; duration?: number; reason?: string; reasonKey?: string };
  /**
   * R7: thêm adjustment layer CHUẨN vào spec.adjustmentLayers (không tạo
   * clip kind:"adjustment" mới). Scope một track hiện bị chặn ở tầng pure
   * vì spec chưa có field scope (xem nestUtils). 1 bước undo.
   */
  addSpecAdjustmentLayer: (filterType: string, intensity: number, start: number, duration: number, scope: SpecAdjustmentScope) => boolean;
  /** R7: sửa layer chuẩn (thời gian + filter đơn; layer phức tạp chỉ sửa thời gian). 1 bước undo. */
  updateSpecAdjustmentLayer: (layerId: string, patch: SpecAdjustmentPatch) => boolean;
  /** R7: xoá layer chuẩn (không ripple). 1 bước undo. */
  deleteSpecAdjustmentLayer: (layerId: string) => void;
  /** R7: chuyển 1 layer legacy (kind:"adjustment" trong track) sang chuẩn spec. 1 bước undo. */
  convertLegacyLayerToSpec: (trackId: string, clipId: string) => boolean;
  /** R7: đặt/xoá opacity + transition (chỉ fade) qua biên trên nested clip. 1 bước undo. */
  setNestedClipBoundary: (hostTrackId: string, nestedId: string, patch: NestedBoundaryPatch) => boolean;
  /** K2: xoá clipboard (gọi khi đổi project — tránh dán clip của project cũ). */
  clearClipboard: () => void;
  deleteSelection: () => void;
  /** Ripple delete 1 clip cụ thể (không phụ thuộc selection). Trả về false nếu không tìm thấy. */
  deleteClipRipple: (trackId: string, clipId: string) => boolean;

  /** Ripple mode (R1-054): bật = delete/trim mép phải tự dồn gap. */
  rippleMode: boolean;
  toggleRipple: () => void;

  loadSample: () => Promise<void>;
  /**
   * Tạo project trống (xoá media phiên hiện tại — blob URL không bền vững).
   * Đợt 55 L5: undo 1 lần sau đó khôi phục project trước đó (1 entry
   * chuyển đổi "Dự án mới"); redo quay lại project trống. Lưu ý: entry
   * chỉ khôi phục spec + selection, KHÔNG khôi phục media bin.
   */
  newProject: () => void;
  /**
   * Thay toàn bộ spec (mở file / khôi phục autosave). Media bị xoá vì blob URL cũ đã chết; App khôi phục autosave sẽ nạp lại media bin bằng rehydrate (đợt 36 S5) trước khi checkMissingMedia.
   * Đợt 63 R7 — tham số thứ hai `projectId` (tùy chọn): id ổn định của
   * project vừa mở (từ envelope/autosave/version). Không truyền hoặc
   * không hợp lệ → sinh id MỚI (template/archive/sample là project
   * mới nên phải có id riêng, không được giữ id của project trước đó
   * — giữ id cũ sẽ làm hai project khác nhau chung một khóa sổ).
   */
  replaceProject: (spec: VideoSpec, projectId?: string) => void;
  /**
   * Đợt 36 S5 — nạp lại media bin sau reload (từ AssetStore): thêm các
   * item chưa có (khớp theo tên), KHÔNG đụng spec/history/selection.
   * Idempotent: gọi lại với cùng item không nhân đôi media.
   */
  restoreMediaBin: (items: MediaItem[]) => void;
  /**
   * Đợt 59 P1 — xóa media khỏi bin theo yêu cầu CHỦ ĐÍCH của user (nút
   * ✕ ở MediaBin). Đây là cách DUY NHẤT media rời khỏi bin mà không
   * qua xóa clip: xóa hết clip khỏi timeline KHÔNG xóa media khỏi bin
   * nữa (bin bền qua reload nhờ manifest binMedia trong autosave).
   * Trả `{ ok: true }` khi đã xóa; `{ ok: false, message }` khi không
   * xóa được: không tìm thấy item, hoặc còn clip đang dùng media này
   * (kèm số clip — xóa khỏi bin lúc đó sẽ làm clip thành "missing" và
   * hiện panel Relink oan nên phải chặn). Chỉ xóa khỏi bin trong phiên;
   * bytes trong IndexedDB giữ nguyên (mồ côi, không tự hiện lại) và
   * file gốc trên máy user không bị đụng tới. KHÔNG undo được (media
   * bin không nằm trong history của spec — như import).
   */
  removeMediaFromBin: (mediaId: string) => { ok: boolean; message?: string };
  duration: () => number;

  // ---- Relink (R1-033): media thiếu sau khi mở project ----
  /** null = chưa kiểm tra hoặc đã đóng panel; mảng rỗng = không thiếu gì. */
  missingAssets: MissingAsset[] | null;
  /** Quét spec hiện tại, mở panel nếu có asset thiếu. */
  checkMissingMedia: () => void;
  /**
   * Relink 1 asset: import file user chọn, verify đọc được, cập nhật clip.
   * Trả về {ok, message} để panel hiển thị lỗi nếu file không đọc được.
   */
  relinkMedia: (
    oldSrc: string,
    file: File,
    onProgress?: IngestProgressCallback,
  ) => Promise<{ ok: boolean; message: string }>;
  /**
   * Đợt 39 T5 — dọn alias thừa trong AssetStore (alias trùng tên thật,
   * tạo trước guard đợt 38 U3). Trả về báo cáo dọn; throw khi không mở
   * được AssetStore (panel bắt và hiển thị lỗi). Chỉ gọi khi không có
   * import/relink đang bay.
   */
  cleanupStaleAliases: () => Promise<StaleAliasReport>;
  /** Đóng panel relink (bỏ qua các asset còn thiếu). */
  dismissRelink: () => void;

  // ---- Undo/redo (R1-050, R1-051): command pattern ----
  /** Số bước có thể hoàn tác / làm lại (reactive — dùng cho disabled nút). */
  undoDepth: number;
  redoDepth: number;
  /** Nhãn thao tác gần nhất (hiển thị trong tooltip). */
  undoLabel: string | null;
  redoLabel: string | null;
  /** Hoàn tác / làm lại 1 bước (khôi phục cả selection). */
  undo: () => void;
  redo: () => void;
  /**
   * Bắt đầu gộp các mutation tiếp theo thành 1 entry duy nhất.
   * Dùng khi kéo-thả trên timeline (chỉ push khi thả chuột).
   */
  beginHistoryGroup: (label: string) => void;
  /** Kết thúc gộp. Không push nếu không có thay đổi thực sự. */
  endHistoryGroup: () => void;
}

const emptySpec = (): VideoSpec => ({
  version: SPEC_VERSION,
  meta: { name: "Dự án mới", width: 1280, height: 720, fps: 30 },
  tracks: [],
});

export const useStore = create<EditorState>()((set, get) => {
  /** Đồng bộ depth/label của history vào React state (để nút undo/redo reactive). */
  const syncHistory = () => ({
    undoDepth: history.undoDepth,
    redoDepth: history.redoDepth,
    undoLabel: history.undoLabel,
    redoLabel: history.redoLabel,
  });

  /**
   * Thực thi 1 command lên spec hiện tại (R1-050).
   * nextSelection: undefined = giữ nguyên selection.
   */
  const execCommand = (cmd: SpecCommand, nextSelection?: Selection[]): void => {
    const st = get();
    const after = history.execute(cmd, st.spec, st.selection, nextSelection ?? st.selection);
    if (after === null) return; // apply() không thay đổi gì
    set({
      spec: after,
      ...(nextSelection !== undefined ? { selection: nextSelection } : {}),
      ...syncHistory(),
    });
  };

  /** Xoá history khi đổi project (không undo xuyên qua project khác).
   * Ngoại lệ đợt 55 L5: newProject KHÔNG dùng hàm này nữa mà ghi 1 entry
   * chuyển đổi "Dự án mới" (xem newProject) để undo khôi phục project cũ. */
  const clearHistory = (): void => {
    history.clear();
    set(syncHistory());
  };

  return {
  spec: emptySpec(),
  media: [],
  projectId: generateProjectId(),
  setProjectId: (id) =>
    set({ projectId: isValidProjectId(id) ? id : generateProjectId() }),
  playhead: 0,
  playing: false,
  reversePlayback: false,
  enhancePreviewEnabled: true,
  pxPerSec: 60,
  selection: [],
  drillPath: [],
  clipboardSize: 0,
  ready: false,
  missingAssets: null,
  rippleMode: false,
  undoDepth: 0,
  redoDepth: 0,
  undoLabel: null,
  redoLabel: null,

  toggleRipple: () => set((s) => ({ rippleMode: !s.rippleMode })),

  setPlayhead: (t) => {
    const d = get().duration();
    const fps = get().spec.meta.fps;
    // R1-055: playhead luôn snap về frame gần nhất
    set({ playhead: snapToFrame(clamp(t, 0, Math.max(d, 0.001)), fps) });
  },

  togglePlay: () => {
    const { playing, playhead, duration, reversePlayback } = get();
    if (!playing && playhead >= duration() - 0.001) {
      set({ playhead: 0, playing: true }); // hết video -> phát lại từ đầu
    } else if (!playing && reversePlayback && playhead <= 0.001) {
      // Đợt 27 K4: đang ở chế độ ngược mà playhead đã về 0 thì phát
      // ngược lại từ cuối (đối xứng với nhánh phát xuôi ở trên).
      set({ playhead: duration(), playing: true });
    } else {
      set({ playing: !playing });
    }
  },

  setReversePlayback: (on) => set({ reversePlayback: on }),

  setEnhancePreviewEnabled: (on) => set({ enhancePreviewEnabled: on }),

  toggleReversePlayback: () => {
    // Đợt 27 K4: đang phát ngược thì chỉ tạm dừng (giữ cờ để Space/K
    // tiếp tục ngược); chưa phát ngược thì bật cờ + phát, và nếu
    // playhead đang ở 0 thì nhảy về cuối mới có gì để lùi.
    const { playing, playhead, duration, reversePlayback } = get();
    if (playing && reversePlayback) {
      set({ playing: false });
    } else if (playhead <= 0.001) {
      set({ reversePlayback: true, playhead: duration(), playing: true });
    } else {
      set({ reversePlayback: true, playing: true });
    }
  },

  stopPlayback: () => set({ playing: false, playhead: 0 }),

  setZoom: (px) => set({ pxPerSec: clamp(px, 8, 240) }),

  select: (sel) => set({ selection: sel ? [sel] : [] }),

  // ---- Drill-in timeline (Đợt 241 P1) ----
  enterDrill: (hostTrackId, nestedId) => {
    const st = get();
    const next = [...st.drillPath, { hostTrackId, nestedId }];
    // Bước không hợp lệ (nested đã xóa/đổi) thì bỏ qua, giữ nguyên tầng.
    if (!resolveDrillViewPure(st.spec, next)) return;
    set({ drillPath: next, selection: [] });
  },
  exitDrill: () => {
    const st = get();
    if (st.drillPath.length === 0) return;
    set({ drillPath: st.drillPath.slice(0, -1), selection: [] });
  },
  drillToLevel: (level) => {
    const st = get();
    const clamped = Math.max(0, Math.min(level, st.drillPath.length));
    if (clamped === st.drillPath.length) return;
    set({ drillPath: st.drillPath.slice(0, clamped), selection: [] });
  },
  exitDrillAll: () => {
    if (get().drillPath.length === 0) return;
    set({ drillPath: [], selection: [] });
  },

  selectMany: (sels) => set({ selection: dedupeSelections(sels) }),

  addToSelection: (sel) =>
    set((s) => ({ selection: dedupeSelections([...s.selection, sel]) })),

  toggleSelect: (sel) =>
    set((s) => ({ selection: toggleSelection(s.selection, sel) })),

  clearSelection: () => set({ selection: [] }),

  setProjectName: (name) =>
    set((s) => ({ spec: { ...s.spec, meta: { ...s.spec.meta, name } } })),

  setMediaProxy: (mediaId, proxyUrl, proxyHeight, proxySizeBytes) => {
    set((s) => ({
      media: s.media.map((m) => {
        if (m.id !== mediaId) return m;
        // Đợt 38 U2: chỉ ghi proxySizeBytes khi là số hợp lệ (> 0);
        // bridge cũ không trả trường này thì giữ nguyên (không xóa
        // size đã biết bằng undefined, không ghi size rác).
        // Đợt 54 K7: proxy mới tạo lại sau khi stale → xóa cờ proxyStale
        // (item hết stale ngay khi có proxy mới, MediaBin hết hiện
        // nút "Proxy mất, tạo lại").
        const patch: Partial<typeof m> = { proxyUrl, proxyHeight, proxyStale: false };
        if (
          typeof proxySizeBytes === "number" &&
          Number.isFinite(proxySizeBytes) &&
          proxySizeBytes > 0
        ) {
          patch.proxySizeBytes = proxySizeBytes;
        }
        return { ...m, ...patch };
      }),
    }));
    // Đợt 53 J5 — lưu bền proxy vào manifest (nợ I9 §5): tách đường dẫn
    // từ URL đầy đủ rồi ghi qua AssetStore.setProxy. Best-effort tuyệt
    // đối, không await, không chặn UI: item không có assetId (media chưa
    // ingest) hoặc path lạ thì chỉ mất bền vững — proxy trong phiên vẫn
    // dùng được, lần reload sau mất proxy như hành vi cũ.
    void (async () => {
      try {
        const item = get().media.find((m) => m.id === mediaId);
        const path = proxyPathFromUrl(proxyUrl);
        if (!item?.assetId || !path) return;
        const assetStore = new AssetStore();
        await assetStore.setProxy(item.assetId, {
          proxyPath: path,
          proxyHeight,
          proxySizeBytes,
        });
      } catch {
        // bỏ qua lặng lẽ như ingest: chỉ mất bền vững của proxy
      }
    })();
  },

  importFiles: async (files, onProgress) => {
    const items: MediaItem[] = [];
    // Đợt 74 B3 — codec-probe lúc import (đóng nợ đợt 73 §4 mục 7, A7 S5):
    // file VP9/WebM/AV1/HEVC có thể không phát được trên trình duyệt
    // hiện tại (đặc biệt Safari cũ) nhưng fileToMediaItem chỉ nuốt lỗi
    // probe → clip chết lặng lúc preview. Probe trước bằng canPlayType
    // (+ sniff header để biết codec thật); file nào verdict
    // "unsupported" thì gắn cờ lên item + báo toast ngay sau khi import
    // xong — file vẫn import được (export FFmpeg phía server không
    // ảnh hưởng). Probe không bao giờ throw nên không làm hỏng import.
    const unsupported: Array<{ id: string; name: string; codecLabel: string }> = [];
    for (const f of files) {
      try {
        const probe = await probeImportedFileCodec(f);
        const item = await fileToMediaItem(f);
        if (probe && probe.verdict === "unsupported") {
          item.unsupportedCodec = probe.codecLabel;
          unsupported.push({ id: item.id, name: item.name, codecLabel: probe.codecLabel });
        }
        items.push(item);
      } catch {
        // file không hỗ trợ -> bỏ qua lặng lẽ (đã lọc ở accept của input)
      }
    }
    if (items.length === 0) return;
    set((s) => {
      // đảm bảo tên duy nhất để `src` trong spec luôn trỏ đúng media
      const names = new Set(s.media.map((m) => m.name));
      for (const it of items) {
        let n = it.name;
        let i = 1;
        while (names.has(n)) {
          const dot = it.name.lastIndexOf(".");
          n = dot > 0 ? `${it.name.slice(0, dot)} (${i})${it.name.slice(dot)}` : `${it.name} (${i})`;
          i += 1;
        }
        it.name = n;
        names.add(n);
      }
      return { media: [...s.media, ...items] };
    });
    // Đợt 74 B3 — báo codec không phát được NGAY lúc import (tên đã
    // chốt duy nhất ở trên nên toast nêu đúng tên trong bin).
    // Đợt 75 C6 — gộp toast khi nhiều file cùng không hỗ trợ (đóng nợ
    // LIMITS đợt 74 B3 §4 mục 4: trước đây một toast mỗi file, import
    // nhiều file là toast chồng nhau): 1 file → toast cũ nêu tên +
    // codec; nhiều file → MỘT toast tổng nêu số lượng + tối đa 3 tên
    // đầu (+N). Badge trên thẻ media (MediaBin) vẫn đánh dấu từng file
    // nên gộp toast không làm mất thông tin từng file.
    if (unsupported.length === 1) {
      const finalNames = new Map(get().media.map((m) => [m.id, m.name]));
      const u = unsupported[0]!;
      pushToast(
        i18nT("mediabin.codecUnsupported", {
          name: finalNames.get(u.id) ?? u.name,
          codec: u.codecLabel,
        }),
        "error",
      );
    } else if (unsupported.length > 1) {
      const finalNames = new Map(get().media.map((m) => [m.id, m.name]));
      pushToast(
        i18nT("mediabin.codecUnsupportedMany", {
          count: String(unsupported.length),
          names: formatUnsupportedNameList(
            unsupported.map((u) => finalNames.get(u.id) ?? u.name),
          ),
        }),
        "error",
      );
    }
    // Đợt 37 T3: ingest bytes vào AssetStore SAU khi tên đã chốt duy
    // nhất (rehydrate khớp tên thô theo originalName) và SAU set() để
    // giữ nguyên tính nguyên tử của bước làm duy nhất tên ở trên.
    // Await đủ để khi importFiles resolve thì bytes đã bền: reload ngay
    // sau import vẫn khôi phục được qua rehydrate (đợt 36 S5). Từng
    // file best-effort (xem importAsset37T3): lỗi ingest không làm hỏng
    // import trong phiên, chỉ mất bền vững — panel Relink sau reload sẽ
    // báo như hành vi cũ thay vì crash lúc import.
    // Đợt 38 U3 (dedup cùng bytes khác tên): ingest lần 2 trả về manifest
    // cũ mang originalName khác tên item (nameMismatch) → ghi thêm tên
    // này làm alias của asset đó; lần reload sau rehydrate khớp qua alias
    // nên clip không còn Relink oan, mà KHÔNG cần đổi src clip sang
    // `asset:` (không chạm addMediaToTrack/export/render). Alias ghi
    // best-effort như ingest: lỗi thì bỏ qua, import trong phiên vẫn xong.
    // ROUND43-Y6 — `new AssetStore()` trước đây KHÔNG được bọc, trong
    // khi đường autosave (App.tsx), mở file (ProjectMenu.tsx) và relink
    // (store.ts dưới) đều đã bọc try/catch cho cùng constructor này.
    // Khi IndexedDB vắng mặt, constructor ném (xem defaultFactory ở
    // assetStore.ts) SAU khi media đã set() vào bin, làm importFiles
    // reject dù import trong phiên đã xong, và bước proxy tự động sau
    // đó của caller bị bỏ qua. Nay bọc toàn bộ khối ingest: lỗi ở đây
    // chỉ mất bền vững (reload sẽ hiện Relink như cũ), import trong
    // phiên vẫn resolve bình thường. Đường happy-path không đổi.
    try {
      const assetStore = new AssetStore();
      // Đợt 53 J5 — gom assetId theo id item để ghi lên MediaItem sau
      // ingest (setMediaProxy dùng nó nối proxy về đúng manifest).
      const assetIds = new Map<string, string>();
      // Đợt 40 V5 — importFiles thường nay cũng có % thật: dùng đường
      // có tiến trình đợt 39 T5 khi caller truyền callback (helper tự
      // fallback về ingest thường khi không có callback, nên đường cũ
      // không đổi). fileIndex/fileCount tính trên danh sách item đã
      // chốt tên (file không hỗ trợ đã bị loại ở bước fileToMediaItem).
      for (let idx = 0; idx < items.length; idx++) {
        const it = items[idx];
        const res = await ingestImportedItemWithProgress(
          assetStore,
          it,
          onProgress
            ? (ev) => {
                onProgress({
                  ...ev,
                  fileIndex: idx,
                  fileCount: items.length,
                  fileName: it.name,
                });
              }
            : undefined,
        );
        if (res.manifest) assetIds.set(it.id, res.manifest.assetId);
        if (res.manifest && res.nameMismatch) {
          try {
            await assetStore.addAlias(res.manifest.assetId, it.name);
          } catch {
            // bỏ qua lặng lẽ như ingest: chỉ mất bền vững của tên bí danh
          }
        }
      }
      if (assetIds.size > 0) {
        set((s) => ({
          media: s.media.map((m) => {
            const a = assetIds.get(m.id);
            return a ? { ...m, assetId: a } : m;
          }),
        }));
        // Đợt 61 R9 — item mới vào bin là một tham chiếu: đồng bộ
        // refCount ngay (best-effort, không làm hỏng import nếu IDB lỗi;
        // effect debounce ở App.tsx cũng sẽ đồng bộ lại sau đó).
        void syncAssetRefCounts(assetStore, get().spec, get().media).catch(() => {});
      }
    } catch {
      // IndexedDB không khả dụng -> chỉ mất bền vững, import trong
      // phiên vẫn xong (media đã set() ở trên, không rollback).
    }
  },

  addTrack: (kind) => {
    const id = nextTrackId(kind);
    const labels: Record<TrackKind, string> = { video: "Video", audio: i18nT("timeline.kind.audio"), text: i18nT("timeline.kind.text"), sticker: "Sticker", image: i18nT("timeline.kind.image") };
    const count = get().spec.tracks.filter((t) => t.kind === kind).length + 1;
    const track: Track = { id, kind, label: `${labels[kind]} ${count}`, clips: [] };
    execCommand({
      label: i18nT("timeline.histAddTrack", { kind: labels[kind] }),
      apply: (spec) => ({ ...spec, tracks: [...spec.tracks, track] }),
    });
    return id;
  },

  removeTrack: (trackId) => {
    const st = get();
    const track = st.spec.tracks.find((t) => t.id === trackId);
    if (!track) return;
    execCommand(
      {
        label: i18nT("timeline.histDeleteTrack", { name: track.label ?? track.kind }),
        apply: (spec) => ({ ...spec, tracks: spec.tracks.filter((t) => t.id !== trackId) }),
      },
      st.selection.filter((x) => x.trackId !== trackId),
    );
  },

  toggleTrackFlag: (trackId, flag) => {
    const track = get().spec.tracks.find((t) => t.id === trackId);
    if (!track) return;
    execCommand({
      label: i18nT("timeline.histToggleTrack"),
      apply: (spec) => ({
        ...spec,
        tracks: spec.tracks.map((t) => (t.id === trackId ? flipTrackFlag(t, flag) : t)),
      }),
    });
  },

  // Phase 7 P3: patchTrack — sửa thuộc tính track (hiện dùng cho volume).
  patchTrack: (trackId, patch) => {
    const st = get();
    const track = st.spec.tracks.find((t) => t.id === trackId);
    if (!track) return;
    if (isTrackLocked(track)) return; // track khóa → không sửa (giống patchClip)
    const rec = track as unknown as Record<string, unknown>;
    const prec = patch as unknown as Record<string, unknown>;
    const keys = Object.keys(patch);
    if (!keys.some((k) => rec[k] !== prec[k])) return; // không đổi → bỏ qua
    execCommand({
      label: keys.length === 1 && keys[0] === "volume" ? i18nT("timeline.histPatchTrackVolume") : i18nT("timeline.histPatchTrack"),
      mergeKey: `patchTrack:${trackId}`,
      apply: (spec) => withTrack(spec, trackId, (t) => ({ ...t, ...patch })),
    });
  },

  addMediaToTrack: (mediaId, trackId, at) => {
    const { spec, media } = get();
    const item = media.find((m) => m.id === mediaId);
    const track = spec.tracks.find((t) => t.id === trackId);
    if (!item || !track) return;
    if (isTrackLocked(track)) return; // R1-054: track khóa không nhận thêm clip
    if (!mediaKindForTrack(track.kind).includes(item.kind)) return;

    const dur =
      item.kind === "image" ? IMAGE_CLIP_DEFAULT : Math.max(0.5, item.duration || 5);
    // R1-055: vị trí thả clip snap về frame
    const start = snapToFrame(Math.max(0, at), get().spec.meta.fps);
    if (overlaps(track, "", start, dur)) return; // không cho chồng clip

    let clip: Clip;
    if (track.kind === "audio") {
      const ac: AudioClip = {
        kind: "audio", id: uid("c"), src: item.name,
        start, duration: dur, in: 0, out: dur, volume: 1,
      };
      clip = ac;
    } else {
      const vc: VideoClip = {
        kind: "video", id: uid("c"), src: item.name,
        start, duration: dur, in: 0, out: dur, opacity: 1,
      };
      clip = vc;
    }
    execCommand(
      {
        label: item.kind === "audio" ? i18nT("timeline.histAddAudio", { name: item.name }) : i18nT("timeline.histAddClip", { name: item.name }),
        apply: (s) => withTrack(s, trackId, (t) => ({ ...t, clips: [...t.clips, clip] })),
      },
      [{ trackId, clipId: clip.id }],
    );
  },

  addMediaAtPlayhead: (mediaId) => {
    const { spec, playhead } = get();
    const item = get().media.find((m) => m.id === mediaId);
    if (!item) return;
    const wantKind: TrackKind = item.kind === "audio" ? "audio" : "video";
    const dur = item.kind === "image" ? IMAGE_CLIP_DEFAULT : Math.max(0.5, item.duration || 5);
    const track = spec.tracks.find(
      (t) => t.kind === wantKind && !overlaps(t, "", playhead, dur),
    );
    // Gộp tạo track (nếu cần) + thêm clip thành 1 bước undo duy nhất.
    get().beginHistoryGroup(i18nT("timeline.histAddMediaToTimeline"));
    try {
      let trackId = track?.id;
      if (!trackId) trackId = get().addTrack(wantKind);
      get().addMediaToTrack(mediaId, trackId, playhead);
    } finally {
      get().endHistoryGroup();
    }
  },

  addTextClip: (trackId) => {
    // Gộp tạo track (nếu cần) + thêm chữ thành 1 bước undo duy nhất.
    get().beginHistoryGroup(i18nT("timeline.histAddText"));
    try {
      let tid = trackId;
      if (!tid) {
        const existing = get().spec.tracks.find((t) => t.kind === "text");
        tid = existing ? existing.id : get().addTrack("text");
      }
      // R1-054: không thêm chữ vào track khóa.
      if (isTrackLocked(get().spec.tracks.find((t) => t.id === tid))) return;
      const clip: TextClip = {
        kind: "text",
        id: uid("c"),
        text: i18nT("timeline.histTypeText"),
        start: get().playhead,
        duration: 3,
        style: {
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: 64,
          color: "#ffffff",
          bold: true,
          // Đợt 59 P1: phải có đủ field như DEFAULT_TEXT_STYLE
          // (normalizeTextStyle điền italic:false lúc load nên clip mới
          // tạo thiếu field này sẽ toast "đã điền style" ở lần reload
          // đầu — xem LIMITS đợt 59 P1 §2).
          italic: false,
          x: 0.5,
          y: 0.5,
          animation: "fadeUp",
        },
      };
      execCommand(
        {
          label: i18nT("timeline.histAddText"),
          apply: (s) => withTrack(s, tid as string, (t) => ({ ...t, clips: [...t.clips, clip] })),
        },
        [{ trackId: tid as string, clipId: clip.id }],
      );
    } finally {
      get().endHistoryGroup();
    }
  },

  addCaptionTrack: (segments, opts) => {
    // Phase 7 P6: nếu caller cho biết clip nguồn, sinh câu phụ đề CÓ LINK
    // (captionOf) để trim/move/split clip nguồn tự kéo phụ đề theo.
    // Không có source (vd: import SRT tay) thì giữ hành vi cũ: chữ tự do.
    const style = { ...CAPTION_DEFAULT_STYLE, ...opts?.style };
    let clips: TextClip[] = segmentsToTextClips(segments, style, opts?.words);
    if (opts?.source) {
      const srcFound = findClip(get().spec, opts.source.trackId, opts.source.clipId);
      if (srcFound && isSourceClip(srcFound.clip)) {
        const wordsBySeg = opts?.words
          ? wordsForSegments(segments, opts.words)
          : undefined;
        const linked = linkSegmentsToClips(
          segments,
          srcFound.clip,
          style,
          wordsBySeg
        );
        // Nếu mọi câu đều nằm ngoài clip nguồn (vd: caption file khác) thì
        // giữ hành vi cũ thay vì tạo track rỗng.
        if (linked.length > 0) clips = linked;
      }
    }
    const id = nextTrackId("text");
    const count = get().spec.tracks.filter((t) => t.kind === "text").length + 1;
    // R1-080: track dịch có label riêng (vd: "Phụ đề (EN)"); tránh trùng label.
    // Đợt 79 G9: track phụ đề thường cũng theo locale (key captions.trackLabel)
    // thay vì hardcode "Phụ đề N" mọi locale; nhận diện track vẫn khớp cả hai
    // tiền tố "Phụ đề"/"Subtitles" (xem subtitles.ts), hằng CAPTION_TRACK_LABEL
    // giữ nguyên làm label legacy + khóa test M4.
    let label = opts?.label ?? i18nT("captions.trackLabel", { n: String(count) });
    const taken = new Set(get().spec.tracks.map((t) => t.label));
    if (taken.has(label)) label = `${label} ${count}`;
    const track: Track = {
      id,
      kind: "text",
      label,
      clips,
    };
    const historyLabel = opts?.historyLabel ?? i18nT("caption.title");
    // Gộp tạo track + chèn toàn bộ câu thành 1 bước undo duy nhất.
    get().beginHistoryGroup(historyLabel);
    try {
      execCommand({
        label: historyLabel,
        apply: (s) => ({ ...s, tracks: [...s.tracks, track] }),
      });
    } finally {
      get().endHistoryGroup();
    }
    return id;
  },

  removeSilence: (trackId, clipId, silences) => {
    const oldSpec = get().spec;
    const res = removeSilenceFromClip(oldSpec, trackId, clipId, silences, (p) =>
      uid(p)
    );
    if (!res) return null;
    // Phase 8 Q3: caption bám theo sau khi cắt khoảng lặng (trước đây câu
    // link tới clip bị cắt bị bỏ rơi ở vị trí cũ).
    // - Câu link tới clip gốc được CHIA theo các đoạn giữ: đoạn giữ = clip
    //   trên track đích có id KHÔNG nằm trong track cũ (removeSilence cấp
    //   id mới cho mọi đoạn giữ); câu nằm gọn trong khoảng lặng bị cắt
    //   thì RỚT (không caption ma), câu cắt ngang khoảng lặng bị chẻ theo
    //   đoạn giữ (xem splitLinkedCaptionsMulti).
    // - Clip sau trên cùng track bị ripple trái → caption của chúng dịch
    //   theo qua shiftCaptionsForMovedClips (đoạn giữ là id mới nên bị
    //   bước shift bỏ qua đúng như ý; clip gốc đã biến mất cũng bị bỏ qua).
    const oldTrack = oldSpec.tracks.find((t) => t.id === trackId);
    const oldIds = new Set(oldTrack?.clips.map((c) => c.id) ?? []);
    const newTrack = res.spec.tracks.find((t) => t.id === trackId);
    // Đoạn giữ là clip nguồn (video/audio) nên lọc qua isSourceClip để
    // đúng kiểu SourceClip mà splitLinkedCaptionsInSpec yêu cầu.
    const pieces = (newTrack?.clips ?? [])
      .filter((c) => !oldIds.has(c.id))
      .filter(isSourceClip);
    let next = splitLinkedCaptionsInSpec(res.spec, clipId, pieces);
    next = shiftCaptionsForMovedClips(oldSpec, next);
    // 1 bước undo duy nhất cho toàn bộ thao tác cắt.
    get().beginHistoryGroup(i18nT("silence.title"));
    try {
      execCommand({
        label: i18nT("silence.title"),
        apply: () => next,
      });
    } finally {
      get().endHistoryGroup();
    }
    return { cutCount: res.cutCount, removedTotal: res.removedTotal };
  },

  moveClip: (trackId, clipId, newStart) => {
    const found = findClip(get().spec, trackId, clipId);
    if (!found) return;
    if (isTrackLocked(found.track)) return; // R1-054
    // R1-055: vị trí di chuyển snap về frame gần nhất
    const start = snapToFrame(Math.max(0, newStart), get().spec.meta.fps);
    if (start === found.clip.start) return;
    if (overlaps(found.track, clipId, start, found.clip.duration)) return;
    execCommand({
      label: i18nT("timeline.histMove"),
      // Gộp theo thời gian để phòng khi caller quên begin/endHistoryGroup.
      mergeKey: `move:${trackId}:${clipId}`,
      apply: (spec) => {
        const moved = withTrack(spec, trackId, (t) => ({
          ...t,
          clips: t.clips.map((c) => (c.id === clipId ? { ...c, start } : c)),
        }));
        const movedClip = findClip(moved, trackId, clipId)?.clip;
        if (!movedClip) return moved;
        // Phase 7 P6 (caption follow): user tự kéo chính câu phụ đề → huỷ
        // link, câu thành chữ tự do; kéo clip nguồn → phụ đề bám theo.
        if (isLinkedCaption(movedClip)) return unlinkCaptionInSpec(moved, clipId);
        if (isSourceClip(movedClip)) return refollowCaptionsInSpec(moved, movedClip);
        return moved;
      },
    });
  },

  moveSelectionBy: (items, dxSec) => {
    if (items.length === 0 || dxSec === 0) return;
    const { spec } = get();
    const fps = spec.meta.fps;
    // R1-055: không di chuyển clip trên track khóa; R1-056: snap về frame
    const allowed = items.filter(
      (m) => !isTrackLocked(spec.tracks.find((t) => t.id === m.trackId)),
    );
    if (allowed.length === 0) return;
    execCommand({
      label: allowed.length > 1 ? i18nT("timeline.histMoveMulti", { n: String(allowed.length) }) : i18nT("timeline.histMove"),
      mergeKey: `movesel:${allowed.map((m) => m.clipId).sort().join(",")}`,
      apply: (s) => {
        let out = moveClipsBy(s, allowed, dxSec, (t) => snapToFrame(t, fps));
        // Phase 7 P6 (caption follow): clip được kéo trực tiếp mà là câu
        // phụ đề → huỷ link trước; sau đó câu bám theo các clip nguồn vừa
        // kéo mới được tính lại (thứ tự này tránh kéo lại câu vừa huỷ link).
        for (const m of allowed) {
          const c = findClip(out, m.trackId, m.clipId)?.clip;
          if (c && isLinkedCaption(c)) out = unlinkCaptionInSpec(out, m.clipId);
        }
        for (const m of allowed) {
          const c = findClip(out, m.trackId, m.clipId)?.clip;
          if (c && isSourceClip(c)) out = refollowCaptionsInSpec(out, c);
        }
        return out;
      },
    });
  },

  trimClip: (trackId, clipId, edge, deltaSec) => {
    const { spec, media } = get();
    const found = findClip(spec, trackId, clipId);
    if (!found) return;
    if (isTrackLocked(found.track)) return; // R1-054
    const { track, clip } = found;

    // Phase 9 đợt 16 H2: trim nested clip ngoài cùng — CHẶN RIÊNG trước
    // đường generic, vì đường generic không hiểu trim/speed của nested:
    // mép trái generic chỉ đổi {start, duration} mà không dời trim.in,
    // mép phải generic chỉ đổi duration mà không dời trim.out — cả hai
    // đều phá bất biến duration = (trim.out − trim.in) / speed. Nhánh
    // này tính đích theo đúng quy ước generic (snap frame, chặn nguồn,
    // chặn đè clip khác khi không ripple, ripple dồn clip sau) rồi gọi
    // trimNestedClipPure để dời trim; clip lá bên trong không đụng tới.
    // Trim trái không kiểm tra đè clip trước (giống đường generic).
    // Caption/karaoke: nested clip không phải source/linked caption nên
    // không có bước follow nào ở đây. Curve: nested CÓ thể mang
    // speedKeyframes (từ đợt 18) nên đích trim cho nested có curve
    // KHÔNG tính theo speed hằng mà theo ánh xạ τ của curve (đợt 21
    // T2, đóng nợ R2 đợt 20 §3) — xem hai nhánh dưới.
    const nestedForTrim = asNestedClipPure(clip);
    if (nestedForTrim) {
      if (edge === "left") {
        const trimIn = nestedForTrim.trim?.in ?? 0;
        // Đợt 21 T2 — đích τ cho nested có curve: mở rộng sang trái
        // (shift < 0) được hàm thuần R2 thực hiện bằng đoạn hằng v0 =
        // speedAt(curve, 0) (newIn = in + v0·shift), nên giới hạn mở
        // rộng là trimIn / v0 — KHÔNG phải trimIn / speed hằng (speed
        // hằng bị render bỏ qua khi có curve, spec §1.5). Cắt đầu
        // (shift > 0) thì newIn theo ∫ nên không cần cap riêng ngoài
        // floor duration của hàm thuần. Curve không tính được thì rơi
        // về đường speed hằng cũ và hàm thuần sẽ trả null → toast từ
        // chối như trước (không im lặng).
        const nestedCurveLeft = (nestedForTrim as unknown as { speedKeyframes?: SpeedCurve }).speedKeyframes;
        let v0Left: number | null = null;
        if (nestedCurveLeft && Array.isArray(nestedCurveLeft.keyframes) && nestedCurveLeft.keyframes.length > 0) {
          try {
            const v = speedAt(nestedCurveLeft, 0);
            if (Number.isFinite(v) && v > 0) v0Left = v;
          } catch {
            v0Left = null;
          }
        }
        if (v0Left !== null) {
          const maxShift = Math.min(clip.start, trimIn / v0Left);
          const minStart = clip.start - maxShift;
          const maxStart = clip.start + clip.duration - 0.2;
          const newStart = snapToFrame(clamp(clip.start + deltaSec, minStart, maxStart), spec.meta.fps);
          if (newStart === clip.start) return;
          const trimmed = trimNestedClipPure(nestedForTrim, "left", newStart);
          if (!trimmed) {
            notifyNestedSplitTrimRejection(clip, "trim", trackId, clipId);
            return;
          }
          execCommand({
            label: i18nT("timeline.histTrim"),
            mergeKey: `trim:${trackId}:${clipId}`,
            apply: (s) => withTrack(s, trackId, (t) => ({
              ...t, clips: t.clips.map((c) => (c.id === clipId ? (trimmed as unknown as Clip) : c)),
            })),
          });
          return;
        }
        const speed = nestedForTrim.speed ?? 1;
        if (!Number.isFinite(speed) || speed <= 0) return;
        const maxShift = Math.min(clip.start, trimIn / speed);
        const minStart = clip.start - maxShift;
        const maxStart = clip.start + clip.duration - 0.2;
        const newStart = snapToFrame(clamp(clip.start + deltaSec, minStart, maxStart), spec.meta.fps);
        if (newStart === clip.start) return;
        const trimmed = trimNestedClipPure(nestedForTrim, "left", newStart);
        if (!trimmed) {
          // Đợt 19 G3: đích đã đổi thật mà hàm thuần vẫn null → báo đúng
          // thời điểm trim (notify tự cổng field + pre-field, no-op và
          // track khóa đã return trước đó nên không báo giả).
          notifyNestedSplitTrimRejection(clip, "trim", trackId, clipId);
          return;
        }
        execCommand({
          label: i18nT("timeline.histTrim"),
          mergeKey: `trim:${trackId}:${clipId}`,
          apply: (s) => withTrack(s, trackId, (t) => ({
            ...t, clips: t.clips.map((c) => (c.id === clipId ? (trimmed as unknown as Clip) : c)),
          })),
        });
        return;
      }
      // edge === "right"
      const trimInR = nestedForTrim.trim?.in ?? 0;
      const sourceDuration = nestedForTrim.subSpec.tracks.reduce(
        (m, tr) => Math.max(m, ...tr.clips.map((c) => c.start + c.duration)),
        0,
      );
      // Đợt 21 T2 — cap τ cho nested có curve: duration tối đa là thời
      // gian output cần để tiêu thụ hết nguồn còn lại
      // (sourceDuration − trimIn) qua curve, tức đảo tích phân
      // outputDurationForSource — KHÔNG phải (sourceDuration − trimIn)
      // / speed hằng (đường cũ chặn/kẹp sai khi curve ≠ speed hằng, nợ
      // R2 đợt 20 §3). Hàm thuần R2 mở rộng mép phải bằng đoạn hằng
      // vLast = speedAt(curve, D) nên cap τ này khớp đúng hàm thuần:
      // speedAt kẹp ngoài keyframe cuối về vLast nên đảo tích phân trên
      // curve gốc cho đúng duration mở rộng đó. Curve không tính được
      // thì rơi về cap speed hằng cũ (hàm thuần sẽ trả null → toast).
      const nestedCurveRight = (nestedForTrim as unknown as { speedKeyframes?: SpeedCurve }).speedKeyframes;
      let tauCapRight: number | null = null;
      if (nestedCurveRight && Array.isArray(nestedCurveRight.keyframes) && nestedCurveRight.keyframes.length > 0) {
        try {
          const cap = outputDurationForSource(nestedCurveRight, sourceDuration - trimInR);
          if (Number.isFinite(cap) && cap > 0) tauCapRight = cap;
        } catch {
          tauCapRight = null;
        }
      }
      let newDur = Math.max(0.2, clip.duration + deltaSec);
      if (tauCapRight !== null) {
        newDur = Math.min(newDur, tauCapRight);
      } else {
        const speedR = nestedForTrim.speed ?? 1;
        if (!Number.isFinite(speedR) || speedR <= 0) return;
        newDur = Math.min(newDur, (sourceDuration - trimInR) / speedR);
      }
      newDur = Math.max(0.2, snapToFrameFloor(newDur, spec.meta.fps));
      if (newDur === clip.duration) return;
      const trimmedR = trimNestedClipPure(nestedForTrim, "right", newDur);
      if (!trimmedR) {
        // Đợt 19 G3: như nhánh trái — báo đúng thời điểm trim phải.
        notifyNestedSplitTrimRejection(clip, "trim", trackId, clipId);
        return;
      }
      const patchedR = trimmedR as unknown as Clip;
      const ripple = get().rippleMode;
      if (!ripple) {
        const end = clip.start + newDur;
        const blocked = track.clips.some(
          (c) => c.id !== clipId && c.start >= clip.start && c.start < end,
        );
        if (blocked) return;
        execCommand({
          label: i18nT("timeline.histTrim"),
          mergeKey: `trim:${trackId}:${clipId}`,
          apply: (s) => withTrack(s, trackId, (t) => ({
            ...t, clips: t.clips.map((c) => (c.id === clipId ? patchedR : c)),
          })),
        });
        return;
      }
      execCommand({
        label: i18nT("timeline.histTrimRipple"),
        mergeKey: `trim:${trackId}:${clipId}`,
        apply: (s) => {
          const foundNow = findClip(s, trackId, clipId);
          if (!foundNow) return s;
          const r = rippleTrimRight(s, trackId, clipId, patchedR);
          if (!r) return s;
          return r.spec;
        },
      });
      return;
    }

    // Phase 9 đợt 13 C5: speedKeyframes đi theo trim (keyframe t là thời
    // gian OUTPUT tính từ đầu clip). curveAdjFor tính trước từ clip hiện
    // tại (mỗi lần trimClip gọi lại đều đọc spec mới nhất nên kéo trim
    // liên tục vẫn đúng từng bước); applyTrimmedCurve áp vào spec trong
    // apply (apply phải pure — commands.ts khôi phục bằng snapshot nên
    // undo/redo không chạy lại apply, nhưng kéo trim gọi apply liên tục);
    // notifyTrimmedCurve báo cho user khi có điểm bị cắt (không lặng lẽ
    // mất). Toast đặt SAU execCommand, không trong apply, để mỗi lần gọi
    // trimClip làm rớt điểm chỉ báo đúng một lần.
    const curveAdjFor = (shift: number, newDuration: number): TrimmedSpeedKeyframes | null => {
      const curve = (clip as { speedKeyframes?: SpeedCurve }).speedKeyframes;
      if (!isSpeedable(clip) || !curve || curve.keyframes.length === 0) return null;
      return trimSpeedKeyframes(curve.keyframes, shift, newDuration);
    };
    const applyTrimmedCurve = (s: VideoSpec, adj: TrimmedSpeedKeyframes | null): VideoSpec => {
      if (!adj || !adj.changed) return s;
      return withTrack(s, trackId, (t) => ({
        ...t,
        clips: t.clips.map((c) =>
          c.id === clipId
            ? {
                ...c,
                speedKeyframes:
                  adj.keyframes.length > 0 ? { keyframes: adj.keyframes } : undefined,
              }
            : c,
        ),
      }));
    };
    const notifyTrimmedCurve = (adj: TrimmedSpeedKeyframes | null): void => {
      if (adj && adj.dropped > 0) {
        pushToast(i18nT("speed.trimCurveDropped", { n: String(adj.dropped) }), "info");
      }
    };

    if (edge === "left") {
      const noIn = clip.kind === "text" || clip.kind === "sticker" || clip.kind === "image";
      // Phase 9 đợt 14 R5: curve của clip đang trim (dùng cho cả giới
      // hạn mở rộng lẫn in theo ramp bên dưới; reverse + curve đã bị
      // validator cấm nên giữ đường tốc độ hằng cũ cho reverse).
      const trimCurve = (clip as { speedKeyframes?: SpeedCurve }).speedKeyframes;
      const hasRamp =
        !!trimCurve && trimCurve.keyframes.length > 0 && isSpeedable(clip) &&
        !(clip as { reverse?: boolean }).reverse;
      // R1-014: giới hạn theo speed (và reverse) — dùng maxTrimLeft thay vì so đơn vị lẫn lộn
      let maxShift = clip.start; // mặc định cho text/sticker/image
      if (!noIn && isSpeedable(clip)) {
        const item = media.find((m) => m.name === (clip as { src: string }).src);
        const mediaDur = item && item.kind !== "image" ? item.duration : Infinity;
        maxShift = Math.min(clip.start, maxTrimLeft(clip, mediaDur));
      }
      // Phase 9 đợt 14 R5: clip có curve mà mở rộng sang trái thì đoạn
      // mở thêm tiêu thụ nguồn với tốc độ keyframe đầu (clamp, giống
      // speedAt ngoài khoảng) nên giới hạn mở rộng = in / speedAt(0),
      // thay cho in / speed hằng của maxTrimLeft.
      if (hasRamp && !noIn) {
        const v0 = speedAt(trimCurve, 0);
        if (v0 > 0) {
          maxShift = Math.min(clip.start, (clip as { in: number }).in / v0);
        }
      }
      const minStart = clip.start - maxShift;
      const maxStart = clip.start + clip.duration - 0.2;
      // R1-055: mép trim snap về frame gần nhất
      const newStart = snapToFrame(clamp(clip.start + deltaSec, minStart, maxStart), spec.meta.fps);
      const shift = newStart - clip.start;
      if (shift === 0) return;
      // R1-013: dùng trimLeftTo — đúng với mọi speed/reverse
      let patch: Partial<Clip> =
        noIn || !isSpeedable(clip)
          ? { start: newStart, duration: clip.duration - shift }
          : trimLeftTo(clip, newStart);
      // Phase 9 đợt 14 R5: in sau trim trái của clip có curve phải theo
      // tích phân ramp (rampTrimLeftIn), không phải tốc độ hằng của
      // trimLeftTo — nếu không in lệch khỏi nguồn thực tế mà curve tiêu thụ.
      if (hasRamp && !noIn) {
        patch = { ...patch, in: rampTrimLeftIn((clip as { in: number }).in, trimCurve as SpeedCurve, shift) };
      }
      // Phase 9 đợt 13 C5: trim trái dịch gốc output → dịch keyframe t.
      const curveAdjLeft = curveAdjFor(shift, clip.duration - shift);
      execCommand({
        label: i18nT("timeline.histTrim"),
        mergeKey: `trim:${trackId}:${clipId}`,
        apply: (spec) => {
          const trimmed = withTrack(spec, trackId, (t) => ({
            ...t, clips: t.clips.map((c) => (c.id === clipId ? patchOne(c, patch) : c)),
          }));
          const tc = findClip(trimmed, trackId, clipId)?.clip;
          if (!tc) return trimmed;
          // Phase 9 R4: trim mép trái clip chữ có karaoke → dịch từ theo
          // shift (từ rớt khỏi đầu thì bỏ). Áp trước các bước P6 bên dưới
          // (unlink vẫn giữ karaoke đã dịch qua spread).
          let out = applyTrimmedCurve(trimmed, curveAdjLeft);
          if (tc.kind === "text" && tc.karaoke) {
            const adj = shiftKaraoke(tc.karaoke, shift);
            out = withTrack(out, trackId, (t) => ({
              ...t,
              clips: t.clips.map((c) =>
                c.id === clipId ? { ...c, karaoke: adj } : c
              ),
            }));
          }
          // Phase 7 P6 (caption follow): trim trực tiếp câu phụ đề → huỷ
          // link; trim clip nguồn → phụ đề bám theo hình học mới.
          if (isLinkedCaption(tc)) return unlinkCaptionInSpec(out, clipId);
          if (isSourceClip(tc)) return refollowCaptionsInSpec(out, tc);
          return out;
        },
      });
      notifyTrimmedCurve(curveAdjLeft);
    } else {
      // Phase 9 đợt 14 R5: curve của clip đang trim (reverse + curve đã
      // bị validator cấm nên giữ đường tốc độ hằng cũ cho reverse).
      const trimCurveR = (clip as { speedKeyframes?: SpeedCurve }).speedKeyframes;
      const hasRampR =
        !!trimCurveR && trimCurveR.keyframes.length > 0 && isSpeedable(clip) &&
        !(clip as { reverse?: boolean }).reverse;
      let newDur = Math.max(0.2, clip.duration + deltaSec);
      if ((clip.kind === "video" || clip.kind === "audio") && isSpeedable(clip)) {
        const item = media.find((m) => m.name === clip.src);
        const mediaDur = item && item.kind !== "image" ? item.duration : Infinity;
        // R1-014: giới hạn duration theo speed/reverse — (mediaDur - in)/speed, không phải mediaDur - in
        newDur = Math.min(newDur, maxTrimRightDuration(clip, mediaDur));
        // Phase 9 đợt 14 R5: clip có curve thì chặn thêm bằng tích phân
        // ramp — duration output dài nhất mà in + ∫speed không vượt cuối
        // file nguồn (tốc độ hằng có thể ước lượng sai cả hai chiều).
        if (hasRampR && Number.isFinite(mediaDur) && mediaDur > (clip as { in: number }).in) {
          newDur = Math.min(
            newDur,
            outputDurationForSource(trimCurveR as SpeedCurve, mediaDur - (clip as { in: number }).in),
          );
        }
      }
      // R1-055: floor-snap để không bao giờ vượt giới hạn độ dài file nguồn
      newDur = Math.max(0.2, snapToFrameFloor(newDur, spec.meta.fps));
      const ripple = get().rippleMode;
      if (!ripple) {
        // không cho dài ra đè clip khác (ripple mode: clip sau tự dồn/đẩy nên không cần chặn)
        const end = clip.start + newDur;
        const blocked = track.clips.some(
          (c) => c.id !== clipId && c.start >= clip.start && c.start < end,
        );
        if (blocked) return;
      }
      // R1-013: dùng trimRightTo — đúng với mọi speed/reverse
      let patch: Partial<Clip> =
        clip.kind === "text" || clip.kind === "sticker" || clip.kind === "image" || !isSpeedable(clip)
          ? { duration: newDur }
          : trimRightTo(clip, newDur);
      // Phase 9 đợt 14 R5: out sau trim phải của clip có curve theo tích
      // phân ramp (rampTrimRightOut), không phải tốc độ hằng của
      // trimRightTo. Áp cho cả nhánh ripple lẫn không ripple vì patch
      // được tính chung trước khi rẽ nhánh.
      if (hasRampR && isSpeedable(clip)) {
        patch = { ...patch, out: rampTrimRightOut((clip as { in: number }).in, trimCurveR as SpeedCurve, newDur) };
      }
      // Phase 9 đợt 13 C5: trim phải giữ gốc output → chỉ cắt keyframe
      // có t vượt duration mới (không dịch điểm còn lại).
      const curveAdjRight = curveAdjFor(0, newDur);
      if (ripple) {
        // R1-054: ripple trim — áp patch rồi dồn/đẩy các clip sau theo delta duration
        execCommand({
          label: i18nT("timeline.histTrimRipple"),
          mergeKey: `trim:${trackId}:${clipId}`,
          apply: (spec) => {
            const foundNow = findClip(spec, trackId, clipId);
            if (!foundNow) return spec;
            const r = rippleTrimRight(spec, trackId, clipId, patchOne(foundNow.clip, patch));
            if (!r) return spec;
            // Phase 7 P6: câu của clip bị trim tính lại theo hình học mới;
            // câu của các clip bị dồn/đẩy chỉ dịch theo delta start.
            let out = r.spec;
            const tc = findClip(out, trackId, clipId)?.clip;
            out = applyTrimmedCurve(out, curveAdjRight);
            // Phase 9 R4: ripple trim mép phải clip chữ có karaoke → cắt từ
            // vượt duration mới (như nhánh không ripple).
            if (tc && tc.kind === "text" && tc.karaoke) {
              const adj = clampKaraoke(tc.karaoke, tc.duration);
              out = withTrack(out, trackId, (t) => ({
                ...t,
                clips: t.clips.map((c) =>
                  c.id === clipId ? { ...c, karaoke: adj } : c
                ),
              }));
            }
            if (tc && isSourceClip(tc)) out = refollowCaptionsInSpec(out, tc);
            else if (tc && isLinkedCaption(tc)) out = unlinkCaptionInSpec(out, clipId);
            return shiftCaptionsForMovedClips(spec, out, new Set([clipId]));
          },
        });
        notifyTrimmedCurve(curveAdjRight);
      } else {
        execCommand({
          label: i18nT("timeline.histTrim"),
          mergeKey: `trim:${trackId}:${clipId}`,
          apply: (spec) => {
            const trimmed = withTrack(spec, trackId, (t) => ({
              ...t, clips: t.clips.map((c) => (c.id === clipId ? patchOne(c, patch) : c)),
            }));
            const tc = findClip(trimmed, trackId, clipId)?.clip;
            if (!tc) return trimmed;
            // Phase 9 R4: trim mép phải clip chữ có karaoke → cắt từ vượt
            // duration mới (từ rớt hẳn thì bỏ field).
            let out = applyTrimmedCurve(trimmed, curveAdjRight);
            if (tc.kind === "text" && tc.karaoke) {
              const adj = clampKaraoke(tc.karaoke, newDur);
              out = withTrack(out, trackId, (t) => ({
                ...t,
                clips: t.clips.map((c) =>
                  c.id === clipId ? { ...c, karaoke: adj } : c
                ),
              }));
            }
            // Phase 7 P6 (caption follow) — như mép trái.
            if (isLinkedCaption(tc)) return unlinkCaptionInSpec(out, clipId);
            if (isSourceClip(tc)) return refollowCaptionsInSpec(out, tc);
            return out;
          },
        });
        notifyTrimmedCurve(curveAdjRight);
      }
    }
  },

  patchClip: (trackId, clipId, patch) => {
    // R1-054: track khóa không cho sửa thuộc tính clip (kể cả Inspector).
    const st = get();
    const track = st.spec.tracks.find((t) => t.id === trackId);
    if (isTrackLocked(track)) return 0;
    const clip = track?.clips.find((c) => c.id === clipId);
    if (!clip) return 0;
    // Bỏ qua nếu không có field nào thực sự đổi (tránh entry rác khi slider đứng yên).
    const keys = Object.keys(patch) as (keyof Clip)[];
    const rec = clip as unknown as Record<string, unknown>;
    const prec = patch as unknown as Record<string, unknown>;
    if (!keys.some((k) => rec[k] !== prec[k])) return 0;
    const label =
      keys.length === 1 ? i18nT("timeline.histPatch", { field: patchLabel(keys[0]) }) : i18nT("timeline.histPatchMulti");
    // Phase 9 đợt 16 H3: lát cắt curve tính TRƯỚC exec (theo mẫu trimClip
    // đợt 13 C5: apply dùng đúng lát cắt này, không tính lại trong
    // apply) để patchClip báo được số keyframe bị cắt — toast + giá trị
    // trả về — theo mẫu NestedClipPanel đợt 15 T6: user thấy ngay là
    // đổi duration đã cắt keyframe khỏi curve và dùng Undo để khôi phục.
    // null = patch này không cắt curve (điều kiện T4 bên dưới).
    const patchCurveSlice = (() => {
      const patchRec = patch as unknown as Record<string, unknown>;
      const oldCurve = (clip as { speedKeyframes?: SpeedCurve }).speedKeyframes;
      const newDur = patchRec["duration"];
      if (
        !("speedKeyframes" in patch) &&
        oldCurve &&
        oldCurve.keyframes.length > 0 &&
        !(clip as { reverse?: boolean }).reverse &&
        patchRec["reverse"] !== true &&
        typeof newDur === "number" &&
        Number.isFinite(newDur) &&
        newDur > 0 &&
        newDur < clip.duration - 1e-9
      ) {
        return sliceSpeedKeyframes(oldCurve.keyframes, 0, newDur);
      }
      return null;
    })();
    // Phase 9 đợt 19 G2 — nested curve (spec đợt 18 §1.3/§2/§5), tính
    // TRIỂN VỌNG trước exec (mẫu H3: toast chỉ bắn sau exec, một lần,
    // không bắn lại khi undo/redo):
    //  - Xung đột hai tầng (ĐỢT 21 T2 ĐÃ NỚI theo luật render R1 đợt 20):
    //    patch đặt curve lên nested mà cây con đã có lá mang curve
    //    nay CHỈ bị từ chối khi cặp đó vi phạm R1 (curve không hợp lệ,
    //    reverse, attachment thời gian, lá phi-media, tốc độ hợp vượt
    //    [0.25, 4]) — kiểm tra bằng checkTwoLevelOuterCurvePure; cặp
    //    hợp lệ được cho qua vì render đã hợp thật. Lệnh bị từ chối vẫn
    //    return 0 trước exec, không đổi spec, không entry undo, toast
    //    nói rõ lý do cụ thể (key nested.curveTwoLevelInvalid).
    //  - Patch tự đặt trim tường minh cùng curve: so trim.out với
    //    in + ∫curve; lệch > 1e-4s thì render sẽ fail nên toast error
    //    sau exec (store KHÔNG tự sửa trim do user đặt tường minh).
    //  - Không đặt trim tường minh: apply sẽ tính lại trim.out theo
    //    tích phân (chế độ duration-cố-định); cờ overSource để toast
    //    khi out mới vượt độ dài nguồn con (đuôi có thể không có hình).
    // Đợt 20 R4: 3 câu toast G2 nay qua i18n (key nested.curve*,
    // đủ vi/en, theo mẫu nested.speedRejected của G3) — không còn
    // hardcode tiếng Việt ở đường patchClip này. Đợt 22 A: reason chi
    // tiết của check hai tầng cũng qua i18n (đợt 23 G1: dịch theo
    // reasonCode trước, fallback mapper chuỗi, xem nestedRejection.ts) nên locale en
    // không còn lẫn đuôi tiếng Việt.
    type NestedG2Info =
      | { conflict: true; reason: string; reasonCode?: string; reasonVars?: Record<string, string | undefined> }
      | { mismatch: true; expectedOut: number; actualOut: number }
      | { overSource: true; expectedOut: number; sourceDuration: number }
      | null;
    const nestedG2: NestedG2Info = (() => {
      const patchRec2 = patch as unknown as Record<string, unknown>;
      const nestedOld = asNestedClipPure(clip);
      if (!nestedOld) return null;
      // Chỉ xét khi patch chạm curve/duration/trim: đổi start/text
      // không làm lệch tích phân nên không được toast thừa về trạng
      // thái vượt nguồn vốn đã có từ trước.
      if (!("speedKeyframes" in patch) && !("duration" in patch) && !("trim" in patch)) {
        return null;
      }
      const hasCurvePatch = "speedKeyframes" in patch;
      const patchCurve = patchRec2["speedKeyframes"] as SpeedCurve | undefined;
      if (hasCurvePatch && patchCurve && Array.isArray(patchCurve.keyframes) && patchCurve.keyframes.length > 0) {
        const check = checkTwoLevelOuterCurvePure(nestedOld, patchCurve);
        if (!check.ok) {
          // Đợt 23 G1: mang nguyên check sang toast để dịch theo code.
          return { conflict: true, reason: check.reason, reasonCode: check.reasonCode, reasonVars: check.reasonVars } as const;
        }
      }
      const oldCurve = (clip as { speedKeyframes?: SpeedCurve }).speedKeyframes;
      const finalCurve = hasCurvePatch
        ? patchCurve
        : patchCurveSlice
          ? { keyframes: patchCurveSlice.keyframes }
          : oldCurve;
      if (!finalCurve || !Array.isArray(finalCurve.keyframes) || finalCurve.keyframes.length === 0) {
        return null;
      }
      const finalDur =
        typeof patchRec2["duration"] === "number" && Number.isFinite(patchRec2["duration"])
          ? (patchRec2["duration"] as number)
          : clip.duration;
      const patchTrim = patchRec2["trim"] as { in?: number; out?: number } | undefined;
      const finalTrimIn =
        patchTrim && typeof patchTrim.in === "number" ? patchTrim.in : (nestedOld.trim?.in ?? 0);
      let expectedOut: number | null = null;
      try {
        const consumed = sourcePosAt(finalCurve, finalDur);
        if (Number.isFinite(consumed)) expectedOut = finalTrimIn + consumed;
      } catch {
        expectedOut = null;
      }
      if (expectedOut === null) return null;
      if (patchTrim && typeof patchTrim.out === "number") {
        const actualOut: number = patchTrim.out;
        return Math.abs(actualOut - expectedOut) > 1e-4
          ? { mismatch: true, expectedOut, actualOut } as const
          : null;
      }
      const sourceDuration = nestedOld.subSpec.tracks.reduce(
        (m, t) => Math.max(m, ...t.clips.map((c) => c.start + c.duration)),
        0,
      );
      return expectedOut > sourceDuration + 1e-9
        ? { overSource: true, expectedOut, sourceDuration } as const
        : null;
    })();
    if (nestedG2 && "conflict" in nestedG2) {
      const nestedName =
        (clip as unknown as { name?: string }).name ?? clip.id;
      pushToast(
        i18nT("nested.curveTwoLevelInvalid", {
          name: nestedName,
          reason: translateTwoLevelCheck(i18nT, nestedG2),
        }),
        "error",
      );
      return 0;
    }
    execCommand({
      label,
      // Gộp các lần kéo slider liên tiếp thành 1 entry.
      mergeKey: `patch:${trackId}:${clipId}`,
      apply: (spec) => {
        const patched = withTrack(spec, trackId, (t) => ({
          ...t,
          clips: t.clips.map((c) => (c.id === clipId ? patchOne(c, patch) : c)),
        }));
        let pc = findClip(patched, trackId, clipId)?.clip;
        if (!pc) return patched;
        let out = patched;
        // Phase 9 đợt 15 T4 (đóng nợ đợt 13 C5 / đợt 14 R5): đổi duration
        // trực tiếp qua patchClip (không qua trimClip) thì curve phải đi
        // theo duration mới, thay vì giữ nguyên gây lệch như trước.
        // Ngữ nghĩa (curve theo thời gian OUTPUT của clip, không theo start):
        //  - Thu ngắn (newDur < oldDur): cắt curve về [0, newDur) bằng
        //    sliceSpeedKeyframes — chèn đúng điểm biên v = speedAt(newDur)
        //    nên nửa còn lại đánh giá đúng như curve gốc (không dùng
        //    trimSpeedKeyframes ở đây vì nó chỉ rớt điểm vượt biên mà không
        //    chèn điểm biên, làm sai nội suy trên đoạn cuối).
        //  - Kéo dài (newDur > oldDur): giữ nguyên curve — ngoài keyframe
        //    cuối tốc độ clamp về giá trị biên nên đánh giá vẫn đúng, và
        //    mọi keyframe cũ đều nằm trong [0, newDur] nên validator pass.
        //  - Patch tự đặt speedKeyframes: dùng curve của patch nguyên vẹn,
        //    không cắt thêm (người gọi đang thay curve, không phải trim).
        //  - Clip không có curve: không làm gì (tương thích ngược project
        //    cũ); clip reverse + curve: giữ đường cũ (validator cấm kết
        //    hợp này nên không nhận thêm hành vi mới ở đây).
        //  - Chỉ đổi start mà không đổi duration: curve không đổi (curve
        //    gắn với thời gian output, không gắn vị trí timeline).
        //  Lát cắt đã tính sẵn trước exec (patchCurveSlice, đợt 16 H3) —
        //  apply chỉ áp nó, không tính lại, để toast + giá trị trả về
        //  khớp đúng với curve đã ghi (mẫu trimClip đợt 13 C5).
        const patchRec = patch as unknown as Record<string, unknown>;
        if (patchCurveSlice) {
          out = withTrack(out, trackId, (t) => ({
            ...t,
            clips: t.clips.map((c) =>
              c.id === clipId
                ? { ...c, speedKeyframes: { keyframes: patchCurveSlice.keyframes } }
                : c,
            ),
          }));
          pc = findClip(out, trackId, clipId)?.clip ?? pc;
        }
        // Phase 9 đợt 16 H2: đổi duration trực tiếp của nested clip qua
        // patchClip (không qua trimClip) thì trim.out phải đi theo, nếu
        // không duration mới phá bất biến (trim.out − trim.in) / speed
        // đúng như lỗi trimClip cũ đã sửa ở trên. Chỉ áp khi patch đổi
        // duration mà KHÔNG tự đặt trim (patch tự đặt trim thì trim của
        // patch thắng); đổi speed không kèm duration được nhánh N3 ngay
        // dưới đây tính lại (đóng nợ LIMITS H2).
        const nestedForPatch = asNestedClipPure(pc);
        const patchDur = patchRec["duration"];
        // Đợt 19 G2: nhánh này (trim.out theo speed hằng) KHÔNG áp cho
        // nested đã mang curve — với curve thì render bỏ qua speed
        // hằng (spec §1.5) nên trim.out phải đi theo tích phân curve,
        // xem nhánh G2 ngay dưới (duration-cố-định).
        if (
          nestedForPatch &&
          !("trim" in patch) &&
          (pc as unknown as Record<string, unknown>)["speedKeyframes"] === undefined &&
          typeof patchDur === "number" &&
          Number.isFinite(patchDur) &&
          patchDur > 0 &&
          patchDur !== clip.duration
        ) {
          const pSpeed = nestedForPatch.speed ?? 1;
          const pTrimIn = (pc as unknown as { trim?: { in: number; out: number } }).trim?.in ?? 0;
          if (Number.isFinite(pSpeed) && pSpeed > 0) {
            out = withTrack(out, trackId, (t) => ({
              ...t,
              clips: t.clips.map((c) =>
                c.id === clipId
                  ? { ...c, trim: { in: pTrimIn, out: pTrimIn + patchDur * pSpeed } }
                  : c,
              ),
            }));
            pc = findClip(out, trackId, clipId)?.clip ?? pc;
          }
        }
        // Phase 9 đợt 17 N3 (đóng nợ đợt 16 H2): patch đổi speed của
        // nested clip mà KHÔNG kèm duration thì duration phải tính lại
        // theo speed mới: duration = (trim.out − trim.in) / speed (trim
        // đã là giá trị mới sau patchOne — patch tự đặt trim thì trim
        // mới thắng, giống nhánh duration ở trên). Patch kèm duration
        // thì nhánh H2 ở trên đã xử lý (trim.out đi theo duration) nên
        // nhánh này bỏ qua. Speed ngoài [0.25, 4] hoặc nested đang mang
        // speedKeyframes thì giữ nguyên duration cũ, không tự kẹp/không
        // đoán — với curve thì render dùng curve và bỏ qua speed hằng
        // (spec đợt 18 §1.5; comment cũ ghi "render cấm" nay đã lỗi
        // thời, xem nestUtils header N3/G2).
        // Phase 9 đợt 19 G2 — nested có curve, chế độ duration-cố-định
        // (spec đợt 18 §2): giữ duration, tính lại trim.out := in +
        // ∫curve trên duration cuối (curve cuối = curve của patch, hoặc
        // lát cắt khi thu ngắn, hoặc curve cũ). Không áp khi patch tự
        // đặt trim (trim tường minh thắng — lệch tích phân khi đó được
        // báo bằng toast mismatch đã tính triển vọng trước exec, không
        // tự sửa). Nhánh này chạy sau H2/N3 nên trim speed-hằng (nếu có)
        // bị ghi đè đúng bằng trim tích phân; tính lũy thừa (idempotent)
        // nên undo/redo không làm lệch thêm.
        const nestedForSpeed = asNestedClipPure(pc);
        const patchSpeed = patchRec["speed"];
        if (
          nestedForSpeed &&
          !("duration" in patch) &&
          typeof patchSpeed === "number" &&
          Number.isFinite(patchSpeed) &&
          (pc as unknown as Record<string, unknown>)["speedKeyframes"] === undefined
        ) {
          const recomputed = applyNestedSpeedDurationPure(nestedForSpeed);
          if (recomputed) {
            out = withTrack(out, trackId, (t) => ({
              ...t,
              clips: t.clips.map((c) =>
                c.id === clipId ? (recomputed as unknown as Clip) : c,
              ),
            }));
            pc = findClip(out, trackId, clipId)?.clip ?? pc;
          }
        }
        // Đợt 19 G2 (tiếp): áp trim.out theo tích phân cho nested có curve.
        const nestedCurveForPatch = asNestedClipPure(pc);
        const finalCurveForPatch = (pc as unknown as { speedKeyframes?: SpeedCurve }).speedKeyframes;
        if (
          nestedCurveForPatch &&
          !("trim" in patch) &&
          finalCurveForPatch &&
          Array.isArray(finalCurveForPatch.keyframes) &&
          finalCurveForPatch.keyframes.length > 0
        ) {
          const expectedOut = nestedCurveExpectedOutPure(nestedCurveForPatch);
          if (expectedOut !== null) {
            const trimInForPatch = (
              pc as unknown as { trim?: { in: number; out: number } }
            ).trim?.in ?? 0;
            out = withTrack(out, trackId, (t) => ({
              ...t,
              clips: t.clips.map((c) =>
                c.id === clipId
                  ? { ...c, trim: { in: trimInForPatch, out: expectedOut } }
                  : c,
              ),
            }));
            pc = findClip(out, trackId, clipId)?.clip ?? pc;
          }
        }
        // Phase 7 P6 (caption follow): đổi speed/reverse của clip nguồn →
        // phụ đề co/giãn/đảo theo; sửa start/duration của chính câu phụ đề
        // qua Inspector → huỷ link (user tự định vị câu).
        if (isSourceClip(pc) && ("speed" in patch || "reverse" in patch)) {
          return refollowCaptionsInSpec(out, pc);
        }
        if (
          isLinkedCaption(pc) &&
          ("start" in patch || "duration" in patch)
        ) {
          return unlinkCaptionInSpec(out, clipId);
        }
        return out;
      },
    });
    // Phase 9 đợt 16 H3: báo rơi keyframe bằng toast SAU exec (như
    // trimClip: mỗi lần patch chỉ báo một lần, không báo lại khi undo/
    // redo vì apply không chạy lại) và trả về số lượng cho caller.
    if (patchCurveSlice && patchCurveSlice.dropped > 0) {
      pushToast(i18nT("speed.patchCurveDropped", { n: String(patchCurveSlice.dropped) }), "info");
    }
    // Đợt 19 G2: báo lệch tích phân / vượt nguồn SAU exec (đã tính triển
    // vọng ở nestedG2 — không báo lại khi undo/redo vì apply không toast).
    // Lệch trim tường minh = render sẽ fail nên là error; vượt nguồn chỉ
    // là cảnh báo đuôi (render vẫn qua §1.3) nên là info. Cả hai đều tới
    // được UI qua toast, không nuốt như curveDropped trước đợt 16.
    if (nestedG2 && "mismatch" in nestedG2) {
      const nestedName = (clip as unknown as { name?: string }).name ?? clip.id;
      const fmt = (x: number) => String(Math.round(x * 1000) / 1000);
      pushToast(
        i18nT("nested.curveIntegralMismatch", {
          name: nestedName,
          actualOut: fmt(nestedG2.actualOut),
          expectedOut: fmt(nestedG2.expectedOut),
        }),
        "error",
      );
    } else if (nestedG2 && "overSource" in nestedG2) {
      const nestedName = (clip as unknown as { name?: string }).name ?? clip.id;
      const fmt = (x: number) => String(Math.round(x * 1000) / 1000);
      pushToast(
        i18nT("nested.curveOverSource", {
          name: nestedName,
          expectedOut: fmt(nestedG2.expectedOut),
          sourceDuration: fmt(nestedG2.sourceDuration),
        }),
        "info",
      );
    }
    return patchCurveSlice?.dropped ?? 0;
  },

  // Phase 9 đợt 27 K2 — xem ghi chú ở interface. Chỉ ExportPanel gọi,
  // sau khi user xác nhận (confirm liệt kê từng thay đổi). Không tự
  // chạy ở load/save/render. Curve không cứu được / track khóa được
  // để nguyên (xem curveFix) nên hàm này không bao giờ làm mất clip.
  // Đợt 29 L4: thêm tham số summary tùy chọn (App truyền tóm tắt đã
  // dịch theo locale; ExportPanel không truyền nên vẫn toast vi cũ).
  fixSpeedCurveViolations: (summary?: string) => {
    const st = get();
    const res = sanitizeSpecSpeedCurves(st.spec);
    if (!res.changed) return res;
    execCommand({
      label: i18nT("timeline.histFixSpeedCurve"),
      apply: (spec) => sanitizeSpecSpeedCurves(spec).spec,
    });
    pushToast(summary ?? formatSanitizeSummary(res), "info");
    return res;
  },

  // Phase 9 đợt 30 M4 — xem ghi chú ở interface. Chỉ App (nút "Sửa
  // keyframe này" của LoadReportPanel) gọi, sau khi user xác nhận.
  fixOneKeyframeViolation: (path: string, keyframeIndex: number, summary?: string) => {
    const st = get();
    const res = sanitizeOneKeyframe(st.spec, path, keyframeIndex);
    if (!res.changed) return res;
    execCommand({
      label: i18nT("timeline.histFixSpeedKeyframe"),
      apply: (spec) => sanitizeOneKeyframe(spec, path, keyframeIndex).spec,
    });
    pushToast(summary ?? formatSanitizeSummary(res), "info");
    return res;
  },

  // Phase 9 đợt 29 L4 — xem ghi chú ở interface. Chỉ App (nút "Sửa
  // dòng này" của LoadReportPanel) gọi, sau khi user xác nhận.
  fixOneSpeedCurveViolation: (path: string, summary?: string) => {
    const st = get();
    const res = sanitizeOneSpeedCurve(st.spec, path);
    if (!res.changed) return res;
    execCommand({
      label: i18nT("timeline.histFixClipSpeedCurve"),
      apply: (spec) => sanitizeOneSpeedCurve(spec, path).spec,
    });
    pushToast(summary ?? formatSanitizeSummary(res), "info");
    return res;
  },

  patchTextStyle: (trackId, clipId, style) => {
    // R1-054: track khóa không cho kéo chữ trực tiếp trên preview.
    const st = get();
    const track = st.spec.tracks.find((t) => t.id === trackId);
    if (isTrackLocked(track)) return;
    const clip = track?.clips.find((c) => c.id === clipId);
    if (!clip || clip.kind !== "text") return;
    const keys = Object.keys(style) as (keyof TextStyle)[];
    const rec = clip.style as unknown as Record<string, unknown>;
    const srec = style as unknown as Record<string, unknown>;
    if (!keys.some((k) => rec[k] !== srec[k])) return;
    execCommand({
      label: i18nT("timeline.histEditText"),
      mergeKey: `textstyle:${trackId}:${clipId}`,
      apply: (spec) => withTrack(spec, trackId, (t) => ({
        ...t,
        clips: t.clips.map((c) =>
          c.id === clipId && c.kind === "text" ? { ...c, style: { ...c.style, ...style } } : c,
        ),
      })),
    });
  },

  splitAtPlayhead: () => {
    const { spec, playhead, selection } = get();
    // ưu tiên clip đang chọn (mục đầu tiên khi multi-select), nếu không thì clip trên cùng chứa playhead
    let target: { track: Track; clip: Clip } | null = null;
    const primary = primarySelection(selection);
    if (primary) {
      const f = findClip(spec, primary.trackId, primary.clipId);
      if (f && playhead > f.clip.start + 0.05 && playhead < f.clip.start + f.clip.duration - 0.05) {
        target = f;
      }
    }
    if (!target) {
      for (let i = spec.tracks.length - 1; i >= 0; i--) {
        const tr = spec.tracks[i];
        const c = tr.clips.find(
          (cl) => playhead > cl.start + 0.05 && playhead < cl.start + cl.duration - 0.05,
        );
        if (c) {
          target = { track: tr, clip: c };
          break;
        }
      }
    }
    if (!target) return false;
    if (isTrackLocked(target.track)) return false; // R1-054: không tách clip trên track khóa
    const { track, clip } = target;
    const pair = splitClipAt(clip, playhead);
    if (!pair) {
      // Đợt 19 G3: target đã qua cổng khóa + margin (xem phía trên) nên
      // pair null ở đây là thất bại tách thật — báo đúng thời điểm tách.
      // TopBar/App/Scene/Beat đều đi qua action này nên chỉ cần báo ở đây.
      notifyNestedSplitTrimRejection(clip, "split", track.id, clip.id);
      return false;
    }
    const [left, right] = pair;
    execCommand(
      {
        label: i18nT("timeline.histSplit"),
        apply: (spec) => {
          const split = withTrack(spec, track.id, (tr) => ({
            ...tr,
            clips: [...tr.clips.filter((c) => c.id !== clip.id), left, right],
          }));
          // Phase 9 đợt 15 T4: nửa mới ngắn hơn transition ngoài của nó thì
          // kẹp cả hai đầu của cặp (clip tách + clip kề) về duration của
          // nửa mới — nếu không cả cổng per-clip lẫn cổng ghép cặp của
          // validator đều bắt lỗi (xem lib/splitTransitions.ts). Biên trong
          // vốn đã là "none" nên không đụng tới. [left, right] truyền xuống
          // caption follow vẫn là bản trước kẹp vì kẹp không đổi id/start/
          // duration — chỉ đổi duration của field transition.
          const clamped = withTrack(split, track.id, (tr) => ({
            ...tr,
            clips: clampSplitOuterTransitions(tr.clips, left.id, right.id),
          }));
          // Phase 7 P6 (caption follow): tách clip nguồn → câu vắt qua
          // điểm cắt tách thành 2 theo từng nửa; tách trực tiếp câu phụ đề
          // → 2 nửa đều huỷ link (user tự chia câu).
          if (isSourceClip(left) && isSourceClip(right)) {
            return splitLinkedCaptionsInSpec(clamped, clip.id, [left, right]);
          }
          if (isLinkedCaption(clip)) {
            return unlinkCaptionInSpec(
              unlinkCaptionInSpec(clamped, left.id),
              right.id,
            );
          }
          return clamped;
        },
      },
      [{ trackId: track.id, clipId: right.id }],
    );
    return true;
  },

  // Phase 9: marker trên timeline — lưu trong spec.markers (JSON thuần,
  // save/load giữ nguyên). Mỗi thao tác là 1 bước undo qua execCommand.
  addMarkerAtPlayhead: (label) => {
    const st = get();
    const time = st.playhead;
    if (!Number.isFinite(time) || time < 0) return null;
    const marker: Marker = {
      id: uid("m"),
      time,
      label: label ?? `Marker ${(st.spec.markers ?? []).length + 1}`,
    };
    const res = addMarkerToList(st.spec.markers ?? [], marker);
    if ("error" in res) return null;
    execCommand({
      label: i18nT("timeline.histAddMarker"),
      apply: (spec) => ({ ...spec, markers: res.markers }),
    });
    return res.marker;
  },

  updateMarker: (id, patch) => {
    const st = get();
    const next = updateMarkerInList(st.spec.markers ?? [], id, patch);
    if (next === st.spec.markers) return;
    execCommand({
      label: i18nT("timeline.histEditMarker"),
      apply: (spec) => ({ ...spec, markers: next }),
    });
  },

  deleteMarker: (id) => {
    const st = get();
    const next = removeMarkerFromList(st.spec.markers ?? [], id);
    if (next === st.spec.markers) return;
    execCommand({
      label: i18nT("timeline.histDeleteMarker"),
      apply: (spec) => ({ ...spec, markers: next }),
    });
  },

  /**
   * R1-085: tách 1 clip tại NHIỀU thời điểm (timeline, giây) trong 1 bước undo.
   * Dùng cho scene detection: mỗi cảnh thành 1 clip riêng.
   * Trả về số điểm tách đã áp dụng (0 nếu không tách được điểm nào).
   */
  splitClipAtTimes: (trackId: string, clipId: string, times: number[]): number => {
    const st = get();
    const found = findClip(st.spec, trackId, clipId);
    if (!found) return 0;
    if (isTrackLocked(found.track)) return 0; // R1-054
    const sorted = [...times].sort((a, b) => a - b);
    let applied = 0;
    execCommand({
      label: i18nT("timeline.histSplitScene", { n: String(sorted.length) }),
      apply: (spec) => {
        const orig = findClip(spec, trackId, clipId)?.clip;
        if (!orig) return spec;
        let pieces: Clip[] = [orig];
        for (const t of sorted) {
          let done = false;
          const next: Clip[] = [];
          for (const p of pieces) {
            if (!done) {
              const pair = splitClipAt(p, t);
              if (pair) {
                next.push(pair[0], pair[1]);
                applied++;
                done = true;
                continue;
              }
            }
            next.push(p);
          }
          pieces = next;
        }
        if (applied === 0) return spec;
        const replaced = withTrack(spec, trackId, (tr) => ({
          ...tr,
          clips: [...tr.clips.filter((c) => c.id !== clipId), ...pieces],
        }));
        // Phase 9 đợt 15 T4: như splitAtPlayhead — kẹp transition ngoài của
        // mảnh đầu/mảnh cuối (mảnh giữa vốn không mang transition ngoài).
        const clamped = withTrack(replaced, trackId, (tr) => ({
          ...tr,
          clips: clampSplitOuterTransitions(
            tr.clips,
            pieces[0].id,
            pieces[pieces.length - 1].id,
          ),
        }));
        // Phase 7 P6 (caption follow): tách clip nguồn tại nhiều điểm →
        // câu vắt qua nhiều mảnh tách theo từng mảnh; tách câu phụ đề →
        // mọi mảnh huỷ link.
        if (pieces.every((p) => isSourceClip(p))) {
          return splitLinkedCaptionsInSpec(
            clamped,
            clipId,
            pieces as (VideoClip | AudioClip)[],
          );
        }
        if (isLinkedCaption(orig)) {
          let out = clamped;
          for (const p of pieces) out = unlinkCaptionInSpec(out, p.id);
          return out;
        }
        return clamped;
      },
    });
    if (applied === 0) {
      // Đợt 19 G3: tách nhiều điểm (Scene/Beat modal) — chỉ báo khi có
      // ít nhất 1 điểm nằm hẳn trong clip (qua margin của splitClipAt),
      // tức điểm đó đã được thử tách thật mà thất bại; điểm ngoài clip
      // vốn không tách được nên không báo giả. Notify tự cổng field.
      const attempted = sorted.some(
        (t) =>
          t > found.clip.start + 0.05 &&
          t < found.clip.start + found.clip.duration - 0.05,
      );
      if (attempted) {
        notifyNestedSplitTrimRejection(found.clip, "split", trackId, clipId);
      }
    }
    return applied;
  },

  // ---- Clipboard: copy/paste/duplicate (K2, Phase 6) ----
  copySelection: () => {
    const { spec, selection } = get();
    clipboard = copyClips(spec, selection);
    const n = clipboard ? clipboard.clips.length : 0;
    set({ clipboardSize: n });
    return n;
  },

  pasteClipboard: () => {
    if (!clipboard) return;
    const st = get();
    // Playhead đã snap về frame (R1-055); neo khối paste ở playhead.
    const at = snapToFrame(Math.max(0, st.playhead), st.spec.meta.fps);
    const result = pasteClips(st.spec, clipboard, at, () => uid("c"));
    if (!result) return;
    const n = result.pasted.length;
    execCommand(
      {
        label: n > 1 ? i18nT("timeline.histPasteMulti", { n: String(n) }) : i18nT("timeline.histPaste"),
        apply: () => result.spec,
      },
      result.pasted,
    );
  },

  duplicateSelection: () => {
    const st = get();
    const result = duplicateClips(st.spec, st.selection, () => uid("c"));
    if (!result) return;
    const n = result.duplicated.length;
    execCommand(
      {
        label: n > 1 ? i18nT("timeline.histDuplicateMulti", { n: String(n) }) : i18nT("timeline.histDuplicate"),
        apply: () => result.spec,
      },
      result.duplicated,
    );
  },

  // ---- Nested clip + adjustment layer (Phase 9 N4, UI only) ----
  nestSelection: (name) => {
    const st = get();
    const displayName =
      name?.trim() || `Compound clip ${listNestedClipsPure(st.spec).length + 1}`;
    const res = nestClipsPure(st.spec, st.selection, () => uid("c"), displayName);
    if ("error" in res) return false;
    execCommand(
      {
        label: i18nT("timeline.histNest", { name: res.nested.name ?? "compound clip" }),
        apply: () => res.spec,
      },
      [{ trackId: res.nestedTrackId, clipId: res.nested.id }],
    );
    return true;
  },

  unnestClip: (trackId, clipId) => {
    const res = unnestClipPure(get().spec, trackId, clipId, () => uid("c"));
    if ("error" in res) return false;
    execCommand(
      {
        label: i18nT("timeline.histUnnest"),
        apply: () => res.spec,
      },
      [],
    );
    return true;
  },

  addAdjustmentLayer: (filterType, intensity, start, duration) => {
    const res = addAdjustmentLayerPure(get().spec, filterType, intensity, start, duration, () => uid("c"));
    if ("error" in res) return false;
    execCommand(
      {
        label: i18nT("timeline.histAddFx", { kind: filterType }),
        apply: () => res.spec,
      },
      [{ trackId: res.hostTrackId, clipId: res.layer.id }],
    );
    return true;
  },

  deleteAdjustmentLayer: (trackId, clipId) => {
    const next = deleteAdjustmentLayerPure(get().spec, trackId, clipId);
    if (!next) return;
    const st = get();
    execCommand(
      {
        label: i18nT("timeline.histDeleteFx"),
        apply: () => next,
      },
      st.selection.filter((x) => x.clipId !== clipId),
    );
  },

  // ---- R5: tương tác hàng FX + sửa clip con (qua nestUtils, xem header R5) ----
  moveAdjustmentLayer: (trackId, clipId, newStart) => {
    const res = moveAdjustmentLayerPure(get().spec, trackId, clipId, newStart);
    if ("error" in res) return false;
    execCommand(
      {
        label: i18nT("timeline.fxMove"),
        mergeKey: `fxmove:${trackId}:${clipId}`,
        apply: () => res.spec,
      },
      get().selection,
    );
    return true;
  },

  trimAdjustmentLayer: (trackId, clipId, edge, target) => {
    const res = trimAdjustmentLayerPure(get().spec, trackId, clipId, edge, target);
    if ("error" in res) return false;
    execCommand(
      {
        label: i18nT("timeline.fxTrim"),
        mergeKey: `fxtrim:${trackId}:${clipId}`,
        apply: () => res.spec,
      },
      get().selection,
    );
    return true;
  },

  updateAdjustmentLayer: (trackId, clipId, start, duration) => {
    const res = updateAdjustmentLayerPure(get().spec, trackId, clipId, start, duration);
    if ("error" in res) return false;
    execCommand(
      {
        label: i18nT("timeline.histEditFx"),
        apply: () => res.spec,
      },
      get().selection,
    );
    return true;
  },

  // ---- R7: layer chuẩn spec + boundary nested (qua nestUtils, xem header R7) ----
  addSpecAdjustmentLayer: (filterType, intensity, start, duration, scope) => {
    const res = addSpecAdjustmentLayerPure(
      get().spec,
      { filterType, intensity, start, duration, scope },
      () => uid("c"),
    );
    if ("error" in res) return false;
    execCommand(
      {
        label: i18nT("timeline.histAddStdFx", { kind: filterType }),
        apply: () => res.spec,
      },
      get().selection,
    );
    return true;
  },

  updateSpecAdjustmentLayer: (layerId, patch) => {
    const res = updateSpecAdjustmentLayerPure(get().spec, layerId, patch);
    if ("error" in res) return false;
    execCommand(
      {
        label: i18nT("timeline.histEditStdFx"),
        apply: () => res.spec,
      },
      get().selection,
    );
    return true;
  },

  deleteSpecAdjustmentLayer: (layerId) => {
    const next = deleteSpecAdjustmentLayerPure(get().spec, layerId);
    if (!next) return;
    execCommand(
      {
        label: i18nT("timeline.histDeleteStdFx"),
        apply: () => next,
      },
      get().selection,
    );
  },

  convertLegacyLayerToSpec: (trackId, clipId) => {
    // Giữ ngữ nghĩa legacy (chỉ áp track host): convert sang spec phải mang
    // scope = chỉ số track host, không phải "all" (parent tích hợp đợt 7).
    const hostIdx = get().spec.tracks.findIndex((t) => t.id === trackId);
    const scope = hostIdx >= 0 ? { trackIndices: [hostIdx] } : ("all" as const);
    const res = convertLegacyLayerToSpecPure(get().spec, trackId, clipId, scope, () => uid("c"));
    if ("error" in res) return false;
    execCommand(
      {
        label: i18nT("timeline.histConvertFx"),
        apply: () => res.spec,
      },
      get().selection.filter((x) => x.clipId !== clipId),
    );
    return true;
  },

  setNestedClipBoundary: (hostTrackId, nestedId, patch) => {
    const res = setNestedClipBoundaryPure(get().spec, hostTrackId, nestedId, patch);
    if ("error" in res) return false;
    execCommand(
      {
        label: i18nT("timeline.histSetNestedFx"),
        apply: () => res.spec,
      },
      get().selection,
    );
    return true;
  },

  updateNestedInnerClip: (hostTrackId, nestedId, innerTrackId, innerClipId, patch) => {
    // Phase 9 đợt 18 — guard nguồn của cha cho tầng 1 (R5), áp đúng ngữ
    // nghĩa guard của hàm deep đợt 17 N3 (updateNestedDeepInnerClip):
    // sửa clip con không được phá bất biến duration của cha. Cha là
    // nested clip ngoài cùng này (không phải tầng cha sâu hơn — R5 chỉ
    // sửa clip con trực tiếp). Độ dài nguồn = clip kết thúc muộn nhất
    // trên mọi track của subSpec cha (định nghĩa nestedSourceDuration
    // của spec, tính lại tại đây để không đụng nestUtils.ts):
    // - Cha ghi trim tường minh: chỉ cấm nguồn mới co dưới trim.out
    //   (nguồn dài thêm thì trim vẫn nằm trong nguồn, cha vẫn hợp lệ).
    // - Cha không ghi trim (= "phát toàn bộ", duration cha bằng đúng
    //   độ dài nguồn / speed): nguồn đổi theo hướng nào cũng lệch
    //   duration cha nên đều bị từ chối.
    // Guard tính TRIỂN VỌNG từ patch (chưa qua làm tròn 2 chữ số của
    // hàm thuần R5) rồi mới gọi hàm thuần: patch chỉ đổi text thì
    // newEnd bằng end cũ nên luôn qua; lookup thất bại thì bỏ qua
    // guard và để hàm thuần trả error như cũ. Bị chặn → trả ok:false
    // TRƯỚC execCommand nên spec không đổi và không sinh entry undo.
    const guardParent = (() => {
      const hostTrack = get().spec.tracks.find((t) => t.id === hostTrackId);
      const hostClip = hostTrack?.clips.find((c) => c.id === nestedId);
      return hostClip ? asNestedClipPure(hostClip) : null;
    })();
    if (guardParent) {
      const guardTrack = guardParent.subSpec.tracks.find((t) => t.id === innerTrackId);
      const guardInner = guardTrack?.clips.find((c) => c.id === innerClipId);
      if (guardTrack && guardInner) {
        const guardEps = 1e-9;
        const guardNewEnd =
          (patch.start ?? guardInner.start) + (patch.duration ?? guardInner.duration);
        let guardOldSource = 0;
        let guardNewSource = 0;
        for (const t of guardParent.subSpec.tracks) {
          for (const c of t.clips) {
            guardOldSource = Math.max(guardOldSource, c.start + c.duration);
            guardNewSource = Math.max(
              guardNewSource,
              t.id === innerTrackId && c.id === innerClipId ? guardNewEnd : c.start + c.duration,
            );
          }
        }
        if (guardParent.trim !== undefined) {
          if (guardParent.trim.out > guardNewSource + guardEps) {
            return { ok: false, curveDropped: 0 };
          }
        } else if (Math.abs(guardNewSource - guardOldSource) > guardEps) {
          return { ok: false, curveDropped: 0 };
        }
      }
    }
    const res = updateNestedInnerClipPure(get().spec, hostTrackId, nestedId, innerTrackId, innerClipId, patch);
    if ("error" in res) return { ok: false, curveDropped: 0 };
    execCommand(
      {
        label: i18nT("timeline.histEditNestedChild"),
        apply: () => res.spec,
      },
      get().selection,
    );
    return { ok: true, curveDropped: res.curveDropped ?? 0 };
  },

  updateNestedDeepInnerClip: (hostTrackId, topId, chainIds, innerTrackId, innerClipId, patch, opts) => {
    const res = updateNestedDeepInnerClipPure(get().spec, hostTrackId, topId, chainIds, innerTrackId, innerClipId, patch);
    if ("error" in res) {
      // Đợt 24 H2 — nhận diện nhánh bị chặn từ check object hàm thuần
      // trả kèm (res.twoLevelCheck), dịch theo reasonCode. KHÔNG tách
      // chuỗi error bằng tiền tố nữa (hợp đồng tiền tố đợt 23 G2 đã
      // chết cùng format error mới của hàm thuần). Không có check
      // (lỗi không phải cổng lá) thì giữ hành vi cũ: không reason,
      // không toast. Không qua execCommand → không đổi spec, không
      // sinh entry undo.
      if (res.twoLevelCheck) {
        const translated = translateTwoLevelCheck(i18nT, res.twoLevelCheck);
        const topClip = get().spec.tracks
          .find((t) => t.id === hostTrackId)
          ?.clips.find((c) => c.id === topId);
        const topName =
          (topClip as unknown as { name?: string } | undefined)?.name ?? topId;
        const msg = i18nT("nested.deepLeafTwoLevel", {
          name: topName,
          reason: translated,
        });
        pushToast(msg, "error");
        return {
          ok: false,
          curveDropped: 0,
          reason: msg,
          reasonKey: twoLevelReasonCodeKey(res.twoLevelCheck.reasonCode) ?? undefined,
          // Đợt 25 I3: trả kèm check nguyên để panel (DeepInnerLevel)
          // hiển thị từ check object thay vì phụ thuộc chuỗi reason;
          // reason/reasonKey giữ nguyên để caller cũ + test H6/G2
          // không đổi hành vi.
          twoLevelCheck: res.twoLevelCheck,
        };
      }
      return { ok: false, curveDropped: 0 };
    }
    execCommand(
      {
        label: i18nT("timeline.histEditDeepChild"),
        // Đợt 241 P1: mergeKey tùy chọn để kéo chuột (vd: kéo chữ trong
        // nested) gộp thành 1 entry undo như patchTextStyle; không truyền
        // thì hành vi cũ (mỗi lần gọi 1 entry).
        ...(opts?.mergeKey ? { mergeKey: opts.mergeKey } : {}),
        apply: () => res.spec,
      },
      get().selection,
    );
    return { ok: true, curveDropped: res.curveDropped ?? 0 };
  },

  // Đợt 242 P1 — kéo NHÓM clip lá khi drill-in (xem interface):
  // cùng delta cho cả nhóm, nguyên tử (hàm thuần trả error → không
  // execCommand, spec giữ nguyên). Label undo: nhóm (> 1 clip) dùng
  // key riêng nested.histMoveGroupDeep, 1 clip dùng lại key của hàm đơn
  // để lịch sử undo của kéo đơn trong drill không đổi so với đợt 241.
  moveNestedDeepInnerClipsBy: (hostTrackId, topId, chainIds, items, dxSec) => {
    const fps = get().spec.meta.fps;
    const res = moveNestedDeepInnerClipsPure(
      get().spec, hostTrackId, topId, chainIds,
      items.map((m) => ({ innerTrackId: m.trackId, innerClipId: m.clipId, origStart: m.origStart })),
      dxSec,
      (t) => snapToFrame(t, fps),
    );
    if ("error" in res) {
      if (res.twoLevelCheck) {
        const translated = translateTwoLevelCheck(i18nT, res.twoLevelCheck);
        const topClip = get().spec.tracks
          .find((t) => t.id === hostTrackId)
          ?.clips.find((c) => c.id === topId);
        const topName =
          (topClip as unknown as { name?: string } | undefined)?.name ?? topId;
        const msg = i18nT("nested.deepLeafTwoLevel", {
          name: topName,
          reason: translated,
        });
        pushToast(msg, "error");
        return {
          ok: false,
          curveDropped: 0,
          reason: msg,
          reasonKey: twoLevelReasonCodeKey(res.twoLevelCheck.reasonCode) ?? undefined,
          twoLevelCheck: res.twoLevelCheck,
        };
      }
      return { ok: false, curveDropped: 0 };
    }
    execCommand(
      {
        label: items.length > 1 ? i18nT("nested.histMoveGroupDeep") : i18nT("timeline.histEditDeepChild"),
        mergeKey: `movesel-nested:${topId}:${items.map((m) => m.clipId).sort().join(",")}`,
        apply: () => res.spec,
      },
      get().selection,
    );
    return { ok: true, curveDropped: res.curveDropped ?? 0 };
  },

  // Đợt 25 I3 — sửa vị trí nested trung gian sâu (đóng nợ H6 §1.4).
  // Bị chặn → trả ok:false TRƯỚC execCommand nên spec không đổi và
  // không sinh entry undo (quy ước guard đợt 18). Cổng hai tầng trả
  // kèm check nguyên + reason đã dịch + reasonKey (không toast ở
  // đây để tránh thêm key i18n mới trong đợt có nhiều luồng cùng
  // chạm i18n — panel hiển thị msg từ check/reason trả về).
  updateNestedDeepIntermediateClip: (hostTrackId, topId, parentChainIds, innerTrackId, innerClipId, patch) => {
    const res = updateNestedDeepIntermediateClipPure(get().spec, hostTrackId, topId, parentChainIds, innerTrackId, innerClipId, patch);
    if ("error" in res) {
      if (res.twoLevelCheck) {
        const translated = translateTwoLevelCheck(i18nT, res.twoLevelCheck);
        return {
          ok: false,
          curveDropped: 0,
          reason: translated,
          reasonKey: twoLevelReasonCodeKey(res.twoLevelCheck.reasonCode) ?? undefined,
          twoLevelCheck: res.twoLevelCheck,
        };
      }
      return { ok: false, curveDropped: 0 };
    }
    execCommand(
      {
        label: i18nT("timeline.histEditMidNested"),
        apply: () => res.spec,
      },
      get().selection,
    );
    return { ok: true, curveDropped: res.curveDropped ?? 0 };
  },

  // Đợt 19 G2: chế độ trim-cố-định cho curve của nested clip (xem
  // interface). Fail-fast trước exec nên lệnh bị từ chối không đổi
  // spec và không sinh entry undo (mẫu guard đợt 18). reason trả về
  // để caller (panel tương lai) hiển thị được, không nuốt như
  // curveDropped trước đợt 16.
  // Đợt 21 T3: reason KHÔNG còn hardcode tiếng Việt — mỗi lần từ chối
  // trả kèm reasonKey (key i18n nested.fixedTrim*, đủ vi/en) và reason
  // là chuỗi đã dịch theo ngôn ngữ hiện tại (i18nT tại thời điểm gọi,
  // giống toast store). Caller cũ chỉ đọc reason (string) vẫn chạy y
  // nguyên; caller mới muốn tự dịch lại thì dùng reasonKey. Câu tiếng
  // Việt giữ đúng từng ký tự bản hardcode cũ (test khóa).
  patchNestedCurveFixedTrim: (trackId, clipId, curve) => {
    const track = get().spec.tracks.find((t) => t.id === trackId);
    if (isTrackLocked(track)) {
      return { ok: false, reason: i18nT("nested.fixedTrimLocked"), reasonKey: "nested.fixedTrimLocked" };
    }
    const clip = track?.clips.find((c) => c.id === clipId);
    const nested = clip ? asNestedClipPure(clip) : null;
    if (!nested) {
      return { ok: false, reason: i18nT("nested.fixedTrimNotNested"), reasonKey: "nested.fixedTrimNotNested" };
    }
    // Đợt 21 T2: nới như patchClip — chỉ từ chối khi cặp hai tầng vi
    // phạm luật render R1 (checkTwoLevelOuterCurvePure); cặp hợp lệ
    // được cho qua vì render đã hợp thật. reasonKey giữ nguyên key
    // của T3 (caller cũ vẫn nhận diện được loại từ chối), reason gắn
    // thêm lý do cụ thể của check để không nuốt thông tin. Đợt 22 A:
    // lý do cụ thể đó qua i18n (đợt 23 G1: translateTwoLevelCheck) nên locale en
    // không còn lẫn đuôi tiếng Việt như nợ T3 R3.
    const twoLevelCheck = checkTwoLevelOuterCurvePure(nested, curve);
    if (!twoLevelCheck.ok) {
      return {
        ok: false,
        reason: `${i18nT("nested.fixedTrimTwoLevel")} ${translateTwoLevelCheck(i18nT, twoLevelCheck)}`,
        reasonKey: "nested.fixedTrimTwoLevel",
      };
    }
    const next = applyNestedCurveFixedTrimPure(nested, curve);
    if (!next) {
      return {
        ok: false,
        reason: i18nT("nested.fixedTrimUncomputable"),
        reasonKey: "nested.fixedTrimUncomputable",
      };
    }
    execCommand(
      {
        label: i18nT("timeline.histSetNestedCurve"),
        apply: (spec) =>
          withTrack(spec, trackId, (t) => ({
            ...t,
            clips: t.clips.map((c) => (c.id === clipId ? (next as unknown as Clip) : c)),
          })),
      },
      get().selection,
    );
    return { ok: true, duration: next.duration };
  },

  splitNestedDeepInnerClip: (hostTrackId, topId, chainIds, innerTrackId, innerClipId, splitTime) => {
    const res = splitNestedDeepInnerClipPure(get().spec, hostTrackId, topId, chainIds, innerTrackId, innerClipId, splitTime, () => uid("c"));
    if ("error" in res) return false;
    execCommand(
      {
        label: i18nT("timeline.histSplitDeepChild"),
        apply: () => res.spec,
      },
      get().selection,
    );
    return true;
  },

  // Đợt 25 I2: nối nestedSplitOffset (đợt 24 H1) vào store — caller sống
  // đầu tiên của helper ngoài test. Đường đi: resolve cây bằng id từ
  // spec hiện tại (không tin bản copy caller truyền vào — helper cũng
  // khớp chain theo id trong cây) → nestedSplitOffset đổi mốc ngoài
  // về leafLocalTime (fail-fast throw khi curve sai hình dạng, null
  // khi mốc ngoài cửa sổ khả kiến) → kẹp margin → gọi hàm thuần cũ
  // với leaf.start + leafLocalTime. Lỗi lookup/khóa trả ok:false +
  // reason nhưng KHÔNG toast (quy ước lỗi chain của đợt 24 H6);
  // các nhánh chặn do user gây ra (curve lỗi, ngoài miền, sát mép,
  // hàm trong từ chối) toast 1 lần + trả reason để panel giữ dòng
  // msg bền vững. Mọi nhánh chặn đều return trước execCommand nên
  // không đổi spec, không sinh entry undo.
  // Margin 0.05s là mirror của N3_SPLIT_MARGIN (private trong
  // nestUtils, cùng giá trị với phép kiểm của hàm thuần): kiểm tra
  // trước để trả reasonKey riêng sạch locale; nếu margin của hàm
  // thuần đổi sau này, nhánh innerFailed vẫn chặn (không tách sai).
  // Bất biến trim: phép tách chỉ viết lại track chứa lá trong tầng
  // sâu nhất (rebuildDeepLevels của hàm thuần) nên trim/curve của
  // top và các tầng trung gian giữ nguyên — trim.out = in + ∫ của
  // chúng không bị đụng tới (test khóa bằng trim không đổi + ∫ tính
  // tay ở fixture ramp).
  splitNestedDeepInnerClipAtOuterOffset: (hostTrackId, topId, chainIds, innerTrackId, innerClipId, outerTime) => {
    const SPLIT_OFFSET_EDGE_MARGIN = 0.05;
    const blocked = (reasonKey: string, toast: boolean) => {
      const reason = i18nT(reasonKey);
      if (toast) pushToast(reason, "error");
      return { ok: false as const, reason, reasonKey };
    };
    const spec = get().spec;
    const host = spec.tracks.find((t) => t.id === hostTrackId);
    if (!host) return blocked("nested.splitOffsetNotFound", false);
    if (host.locked) return blocked("nested.splitOffsetLocked", false);
    const topFound = host.clips.find((c) => c.id === topId);
    const top = topFound ? asNestedClipPure(topFound) : null;
    if (!top) return blocked("nested.splitOffsetNotFound", false);
    const chain: Array<NonNullable<ReturnType<typeof asNestedClipPure>>> = [];
    let curSpec = top.subSpec;
    for (const id of chainIds) {
      const found = curSpec.tracks.flatMap((t) => t.clips).find((c) => c.id === id);
      const nested = found ? asNestedClipPure(found) : null;
      if (!nested) return blocked("nested.splitOffsetNotFound", false);
      chain.push(nested);
      curSpec = nested.subSpec;
    }
    const parentTrack = curSpec.tracks.find((t) => t.id === innerTrackId);
    if (!parentTrack) return blocked("nested.splitOffsetNotFound", false);
    const leaf = parentTrack.clips.find((c) => c.id === innerClipId);
    if (!leaf) return blocked("nested.splitOffsetNotFound", false);
    let point: ReturnType<typeof nestedSplitOffsetPure>;
    try {
      point = nestedSplitOffsetPure(top, chain, leaf, outerTime);
    } catch {
      // Helper fail-fast khi curve sai hình dạng (message chứa
      // speedKeyframes, tiếng Việt nội bộ): KHÔNG lộ message gốc vào
      // toast để locale en không rò tiếng Việt — reason là câu i18n
      // chung, chi tiết nằm trong LIMITS I2.
      return blocked("nested.splitOffsetCurveInvalid", true);
    }
    if (!point) return blocked("nested.splitOffsetOutOfRange", true);
    const leafLocalTime = point.leafLocalTime;
    if (
      leafLocalTime <= SPLIT_OFFSET_EDGE_MARGIN ||
      leafLocalTime >= leaf.duration - SPLIT_OFFSET_EDGE_MARGIN
    ) {
      return blocked("nested.splitOffsetTooCloseToEdge", true);
    }
    const splitTime = leaf.start + leafLocalTime;
    const res = splitNestedDeepInnerClipPure(spec, hostTrackId, topId, chainIds, innerTrackId, innerClipId, splitTime, () => uid("c"));
    if ("error" in res) return blocked("nested.splitOffsetInnerFailed", true);
    execCommand(
      {
        label: i18nT("timeline.histSplitDeepOuter"),
        apply: () => res.spec,
      },
      get().selection,
    );
    return { ok: true as const, leafLocalTime, splitTime };
  },

  clearClipboard: () => {
    clipboard = null;
    set({ clipboardSize: 0 });
  },

  deleteSelection: () => {
    const { selection, rippleMode, spec } = get();
    if (selection.length === 0) return;
    // R1-055 (track controls): không xóa clip trên track khóa.
    const unlocked = selection.filter(
      (s) => !isTrackLocked(spec.tracks.find((t) => t.id === s.trackId)),
    );
    if (unlocked.length === 0) return;
    if (rippleMode) {
      // R1-054: ripple delete từng clip — dồn các clip sau lên trước, không để lại gap.
      execCommand({
        label: unlocked.length > 1 ? i18nT("timeline.histDeleteRippleMulti", { n: String(unlocked.length) }) : i18nT("timeline.histDeleteRipple"),
        apply: (s) => {
          let cur = s;
          for (const x of unlocked) {
            const r = rippleDelete(cur, x.trackId, x.clipId);
            if (r) cur = r.spec;
          }
          // Phase 7 P6: câu bám theo các clip bị dồn dịch theo delta start;
          // câu của clip vừa bị xoá thành mồ côi (đứng yên, không bị xoá).
          return shiftCaptionsForMovedClips(s, cur);
        },
      }, []);
      return;
    }
    execCommand(
      {
        label: unlocked.length > 1 ? i18nT("timeline.histDeleteMulti", { n: String(unlocked.length) }) : i18nT("timeline.histDelete"),
        apply: (s) => deleteClips(s, unlocked).spec,
      },
      [],
    );
  },

  deleteClipRipple: (trackId, clipId) => {
    // R1-054 (track controls): không xóa clip trên track khóa.
    if (isTrackLocked(get().spec.tracks.find((t) => t.id === trackId))) return false;
    const found = findClip(get().spec, trackId, clipId);
    if (!found) return false;
    const st = get();
    execCommand(
      {
        label: i18nT("timeline.histDeleteRipple"),
        apply: (s) => {
          const r = rippleDelete(s, trackId, clipId);
          // Phase 7 P6: như deleteSelection ripple — dịch câu theo clip bị dồn.
          return r ? shiftCaptionsForMovedClips(s, r.spec) : s;
        },
      },
      st.selection.filter((x) => x.clipId !== clipId),
    );
    return true;
  },

  loadSample: async () => {
    if (!loadSampleQueue.begin()) {
      // Đợt 48 D6: chồng nhau → không chạy song song, ghi nhớ yêu cầu để
      // xét retry khi lượt đang bay xong (xem loadSampleQueue.ts).
      loadSampleQueue.noteOverlapping(projectGeneration);
      return;
    }
    // Đợt 47 C1: chụp thế hệ trước await — set cuối chỉ chạy khi không
    // có lần đổi project nào xen vào trong lúc buildSampleProject bay.
    const genAtStart = projectGeneration;
    // Đợt 76 D8 — chụp spec trước await để merge thay vì ghi đè (đóng
    // nợ race đợt 75 C6 §4 mục 7: buildSampleProject bay ~8 s ghi 2
    // clip mẫu; user import trong lúc đó thì set() cuối của lượt này
    // xóa file vừa import khỏi bin, kéo clip lên timeline thì mất cả
    // clip — guard thế hệ không cứu được vì import không tăng
    // projectGeneration). Xem mergeSampleLoad (lib/sampleLoadMerge76D8).
    const specAtStart = get().spec;
    // Đợt 48 D6: lượt này có set thành công không (để quyết định retry).
    let didSet = false;
    try {
      const { spec, media } = await buildSampleProject();
      if (genAtStart !== projectGeneration) return; // project đã đổi → bỏ set stale, giữ nguyên project hiện tại
      projectGeneration += 1; // set này tự nó là một lần đổi project
      trackSeq = 10; // tránh trùng id track mẫu (v1, t1)
      clipboard = null; // K2: đổi project -> clipboard cũ không còn ý nghĩa
      // Đợt 76 D8 — merge thay vì ghi đè: media mẫu + item user thêm
      // lúc bay (import trong lúc mẫu đang build được giữ lại); spec
      // chỉ thay bằng mẫu khi user không sửa timeline lúc bay, còn
      // không thì giữ nguyên spec/projectId/playhead/history của họ.
      const merged = mergeSampleLoad({
        sampleSpec: spec,
        sampleMedia: media,
        specAtStart,
        curSpec: get().spec,
        curMedia: get().media,
      });
      if (merged.specPreserved) {
        // Chỉ gộp media mẫu vào bin — KHÔNG markSaved (spec của user
        // chưa lưu, autosave sẽ ghi sau) và KHÔNG clearHistory (undo
        // của user còn nguyên). NHƯNG vẫn phải bật ready: true — lượt
        // mẫu đã xong, không thì splash "Đang mở dự án..." đè màn hình
        // mãi (ready khởi đầu false) và WelcomeModal không bao giờ
        // hiện (nó chỉ render khi ready). Lỗi này đã bắt được ở lần
        // headed đầu (screenshot R2 chỉ có splash).
        set({ media: merged.media, ready: true });
      } else {
        set({
          spec: merged.spec,
          // Đợt 63 R7 — project mẫu vừa load là một project mới (không
          // phải file user đã lưu): sinh id riêng để sổ tham chiếu của
          // phiên mẫu không đè lên bản ghi của project user cùng tên.
          projectId: generateProjectId(),
          media: merged.media,
          playhead: 0,
          playing: false,
          selection: [],
          drillPath: [],
          ready: true,
          clipboardSize: 0,
        });
        // ROUND54-K2: project mẫu vừa load chưa có thay đổi nào của user —
        // đánh dấu đã-lưu để isDirty() = false. Trước đây lastSavedHash còn
        // null nên isDirty() trả true (sample có tracks) ngay từ lúc sinh ra,
        // khiến mọi lần mở file ngoài (double-click .vcut / recent / argv)
        // đều bật window.confirm chặn renderer (xem D4c đợt 53). Autosave
        // vẫn chạy như cũ (subscribe theo spec-thay-đổi, không phụ thuộc
        // lastSavedHash); user sửa gì thì hash lệch → dirty trở lại.
        markSaved(merged.spec);
        clearHistory(); // đổi project -> không undo xuyên project
      }
      didSet = true;
    } finally {
      // Đợt 47 C1: guard chỉ chống gọi trùng, không phải cờ một-lần:
      // trước đây sampleLoading không bao giờ reset nên nút "Dự án mẫu"
      // chết sau lần tải đầu (kể cả khi buildSampleProject ném lỗi);
      // reset ở finally để bấm lại vẫn chạy được (nay nằm trong
      // loadSampleQueue.finish — xem loadSampleQueue.ts).
      // Đợt 48 D6: retry có điều kiện — finish() trả true chỉ khi có yêu
      // cầu chờ + lượt này KHÔNG set được + thế hệ không đổi; queue đã
      // xóa trước khi trả về nên không có vòng lặp vô hạn. Gọi qua get()
      // để đi đúng hàm loadSample hiện tại; chạy fire-and-forget như mọi
      // caller UI (void ...), không await trong finally.
      if (loadSampleQueue.finish(didSet, projectGeneration)) {
        void get().loadSample();
      }
    }
  },

  newProject: () => {
    // Đợt 55 L5 (nợ M10 đợt 54 K4 §3): chụp spec/selection TRƯỚC khi
    // đổi — newProject cũ gọi clearHistory() nên undoDepth về 0 và
    // Undo sau "Dự án mới" là no-op (clip không khôi phục). Nay ghi 1
    // entry chuyển đổi "Dự án mới" (before = project cũ, after =
    // project trống) rồi mới xoá history cũ hơn: undo 1 lần khôi phục
    // đúng project trước đó, redo quay lại project trống. Chỉ ghi
    // entry khi spec cũ còn clip — project đã trống thì clear thường
    // để nút Undo không bật vì một entry rỗng.
    const prevSpec = get().spec;
    const prevSelection = get().selection;
    const hadClips = prevSpec.tracks.some((t) => t.clips.length > 0);
    projectGeneration += 1; // Đợt 47 C1: đổi project → thế hệ mới
    trackSeq = 0;
    clipboard = null; // K2: đổi project -> clipboard cũ không còn ý nghĩa
    const nextSpec = emptySpec();
    set({
      spec: nextSpec,
      // Đợt 63 R7 — project trống mới = project mới: xoay id để sổ
      // tham chiếu không nhầm với project vừa đóng (cùng tên "Dự án mới").
      projectId: generateProjectId(),
      media: [],
      playhead: 0,
      playing: false,
      selection: [],
      drillPath: [],
      ready: true,
      clipboardSize: 0,
    });
    if (hadClips) {
      history.resetWithTransition("Dự án mới", prevSpec, nextSpec, prevSelection, []);
    } else {
      clearHistory();
    }
    set(syncHistory());
  },

  replaceProject: (spec, projectId) => {
    projectGeneration += 1; // Đợt 47 C1: đổi project → thế hệ mới
    trackSeq = 100; // tránh trùng id khi thêm track mới sau khi mở file
    clipboard = null; // K2: đổi project -> clipboard cũ không còn ý nghĩa
    set({
      spec,
      // Đợt 63 R7 — id của project vừa thay vào: mở file/autosave thì
      // giữ id trong envelope; template/archive/khôi phục không truyền
      // thì sinh mới (không giữ id project cũ).
      projectId: isValidProjectId(projectId) ? projectId : generateProjectId(),
      media: [],
      playhead: 0,
      playing: false,
      selection: [],
      drillPath: [], // Đợt 241 P1: đổi project → drill cũ không còn ý nghĩa
      ready: true,
      missingAssets: null, // reset; caller gọi checkMissingMedia() sau
      clipboardSize: 0,
    });
    clearHistory();
  },

  duration: () => projectDuration(get().spec),

  // ---- Relink (R1-033) ----
  // Đợt 36 S5: nạp lại media bin sau reload (xem App.tsx + rehydrate36S5.ts).
  restoreMediaBin: (items) => {
    if (items.length === 0) return;
    const existing = new Set(get().media.map((m) => m.name));
    const fresh = items.filter((it) => !existing.has(it.name));
    if (fresh.length > 0) set((s) => ({ media: [...s.media, ...fresh] }));
  },

  // Đợt 59 P1 — xóa media khỏi bin theo yêu cầu chủ đích của user.
  // Chặn khi còn clip dùng tên này: findMissingAssets với tập tên đã
  // trừ item này sẽ liệt kê đúng các clip còn trỏ tới nó (quét cả
  // nested, cùng luật với checkMissingMedia) — clipCount > 0 thì từ
  // chối kèm số clip để UI báo rõ. Xóa xong thì revoke blob: URL của
  // item để khỏi rò rỉ (chỉ revoke URL blob:, URL http/data không đụng).
  // Autosave sau đó (effect ở App.tsx, kích hoạt khi media đổi) sẽ ghi
  // manifest bin mới không còn entry này nên reload không hồi lại item.
  removeMediaFromBin: (mediaId) => {
    const { spec, media } = get();
    const item = media.find((m) => m.id === mediaId);
    if (!item) return { ok: false };
    const others = new Set(media.map((m) => m.name));
    others.delete(item.name);
    const used = findMissingAssets(spec, others).find((m) => m.src === item.name);
    if (used && used.clipCount > 0) {
      return {
        ok: false,
        message: i18nT("store.toastMediaInUse", { name: item.name, count: String(used.clipCount) }),
      };
    }
    // Đợt 60 Q7 — dọn bytes IndexedDB mồ côi (nợ đợt 59 P1 §5.2): xóa
    // khỏi bin mà bytes còn trong AssetStore thì kho phình dần. Chỉ xóa
    // bytes khi plan cho phép; hai chặn mà chặn theo tên trên đây không
    // thấy: (1) còn clip dùng asset qua src `asset:<id>` (file .vcut có
    // thể mang dạng src này) → chặn luôn việc xóa khỏi bin, như chặn
    // theo tên; (2) còn item khác trong bin dùng chung assetId (dedup)
    // → chỉ xóa khỏi bin, giữ bytes cho item kia.
    const orphanPlan = planOrphanBytesDeletion(spec, media, mediaId);
    if (orphanPlan.action === "block-removal") {
      return {
        ok: false,
        message: i18nT("store.toastMediaInUse", {
          name: item.name,
          count: String(orphanPlan.clipCount),
        }),
      };
    }
    if (item.url.startsWith("blob:")) {
      try {
        URL.revokeObjectURL(item.url);
      } catch {
        // revoke lỗi thì bỏ qua — chỉ rò rỉ 1 URL, không làm hỏng xóa
      }
    }
    set((s) => ({ media: s.media.filter((m) => m.id !== mediaId) }));
    // Đợt 61 R9 — cổng refCount (đóng nợ 60 Q7 §5.5): đồng bộ refCount
    // từ spec/bin SAU khi item đã rời bin — LUÔN chạy, kể cả nhánh
    // keep-bytes (item chung assetId còn lại vẫn giữ tham chiếu nên
    // refCount phải giảm, vd 2 → 1; không sync thì số kẹt ở 2). Chỉ
    // xóa bytes khi plan cho phép VÀ refCount tươi == 0. Lưới thứ hai:
    // `remove()` trong deleteOrphanBinBytes tự nó cũng từ chối khi
    // refCount > 0. Vẫn fire-and-forget best-effort như cũ: AssetStore()
    // ném khi IndexedDB không khả dụng và sync/delete tự nuốt mọi lỗi
    // — không được làm hỏng thao tác xóa khỏi bin. Autosave sau đó
    // (effect App.tsx, debounce 5s) ghi manifest bin mới không còn
    // entry này nên reload không hồi lại item (xem LIMITS về cửa sổ
    // nhỏ giữa hai lần ghi).
    void (async () => {
      try {
        const assetStore = new AssetStore();
        const cur = get();
        await syncAssetRefCounts(assetStore, cur.spec, cur.media);
        if (orphanPlan.action !== "delete-bytes") return;
        const fresh = await assetStore.get(orphanPlan.assetId);
        if (fresh && fresh.refCount > 0) return; // còn tham chiếu — giữ bytes
        await deleteOrphanBinBytes(assetStore, orphanPlan.assetId);
      } catch {
        // bỏ qua lặng lẽ — chỉ mất dọn bytes, item vẫn đã xóa khỏi bin
      }
    })();
    return { ok: true };
  },

  checkMissingMedia: () => {
    const { spec, media } = get();
    const names = new Set(media.map((m) => m.name));
    const missing = findMissingAssets(spec, names);
    set({ missingAssets: missing.length > 0 ? missing : null });
  },

  relinkMedia: async (oldSrc, file, onProgress) => {
    // 1. Đọc + probe file user chọn (verify thật, không chỉ tin extension).
    let item: MediaItem;
    try {
      item = await fileToMediaItem(file);
    } catch {
      return { ok: false, message: i18nT("store.toastUnsupported", { name: file.name }) };
    }
    // 2. Verify: video/audio phải có duration, ảnh phải có kích thước.
    const looksBroken =
      (item.kind === "video" && !(item.duration > 0)) ||
      (item.kind === "audio" && !(item.duration > 0)) ||
      (item.kind === "image" && !(item.width && item.height));
    if (looksBroken) {
      return {
        ok: false,
        message: i18nT("store.toastEmptyMeta", { name: file.name }),
      };
    }
    // 3. Thêm vào media (tên duy nhất như importFiles) + cập nhật clip src.
    const { spec, media, missingAssets } = get();
    const names = new Set(media.map((m) => m.name));
    let n = item.name;
    let i = 1;
    const dot = item.name.lastIndexOf(".");
    while (names.has(n)) {
      n = dot > 0 ? `${item.name.slice(0, dot)} (${i})${item.name.slice(dot)}` : `${item.name} (${i})`;
      i += 1;
    }
    item.name = n;
    // ROUND44-Z3: trường hợp chọn lại đúng file gốc (n === oldSrc) KHÔNG
    // phải thất bại. relinkAsset cố tình trả updatedCount = 0 khi tên
    // không đổi (semantics thuần đã khóa bằng test relinkNested) vì spec
    // không cần sửa — nhưng relinkMedia trước đây coi 0 là "không còn
    // clip nào dùng", nên user chọn lại đúng file gốc (trường hợp thường
    // gặp nhất, kể cả file > 128 MiB) sẽ kẹt panel vĩnh viễn với thông
    // báo sai, và ingest bền vững không bao giờ chạy. Sửa ở đây: khi
    // tên không đổi, lấy số clip từ entry missing đang hiện (spec đã
    // đúng tên, việc còn lại là ingest + đóng panel); chỉ báo thất bại
    // khi thật sự không còn entry nào dùng oldSrc. execCommand sau đó
    // vẫn an toàn: apply trả đúng ref spec cũ → history.execute trả
    // null, không push entry undo rỗng.
    let next = spec;
    let updatedCount = 0;
    if (n === oldSrc) {
      updatedCount = (missingAssets ?? []).find((m) => m.src === oldSrc)?.clipCount ?? 0;
      if (updatedCount === 0) {
        return { ok: false, message: i18nT("store.toastUnusedMedia", { name: oldSrc }) };
      }
    } else {
      const r = relinkAsset(spec, oldSrc, n);
      next = r.spec;
      updatedCount = r.updatedCount;
      if (updatedCount === 0) {
        return { ok: false, message: i18nT("store.toastUnusedMedia", { name: oldSrc }) };
      }
    }
    // Đợt 38 U3 — ingest đường relink tay (nợ đợt 37 T3 §4): relinkMedia
    // trước đây chỉ thêm item vào phiên, không ingest nên lần reload sau
    // lại hiện Relink cho đúng clip vừa relink. Nay ingest sau khi tên đã
    // chốt (n) và TRƯỚC khi resolve, cùng helper importFiles dùng (đợt 37
    // T3): await đủ để reload ngay sau relink vẫn bền; best-effort tuyệt
    // đối — lỗi ingest chỉ mất bền vững, relink trong phiên vẫn thành công.
    // Dedup cùng bytes khác tên: ingest trả manifest cũ (nameMismatch) →
    // ghi alias cho tên n để reload sau khớp lại qua alias, không đổi src.
    // Đợt 39 T5 — (a) có onProgress thì ingest bằng đường băm tăng dần
    // (ingestWithProgress) để panel hiện %/byte thật thay vì spinner mù;
    // không có onProgress thì giữ đường ingest cũ (WebCrypto nhanh hơn).
    // (b) Đường relink một lần cho project cũ (ingest trước đợt 38):
    // ngoài alias cho tên mới n, ghi thêm alias cho tên cũ oldSrc khi
    // khác n — project khác dùng chung kho mà vẫn trỏ tên cũ cùng bytes
    // cũng bền từ lần relink này (guard từ chối nếu oldSrc là tên thật
    // của asset khác, nên không che tên thật).
    let dedupNote = "";
    try {
      const assetStore = new AssetStore();
      const res = onProgress
        ? await ingestImportedItemWithProgress(assetStore, item, onProgress)
        : await ingestImportedItem(assetStore, item);
      // Đợt 53 J5 — ghi assetId lên item (item chưa vào state nên gán
      // trực tiếp an toàn) để setMediaProxy nối proxy về đúng manifest.
      if (res.manifest) item.assetId = res.manifest.assetId;
      if (res.manifest && res.nameMismatch) {
        try {
          await assetStore.addAlias(res.manifest.assetId, n);
        } catch {
          // bỏ qua lặng lẽ như ingest
        }
        dedupNote = i18nT("store.toastDedupNote", { name: res.manifest.originalName });
      }
      if (res.manifest && oldSrc !== n) {
        try {
          await assetStore.addAlias(res.manifest.assetId, oldSrc);
        } catch {
          // best-effort: chỉ tăng bền cho project cũ, không ảnh hưởng relink
        }
      }
    } catch {
      // ingestImportedItem vốn không throw; lưới an toàn ngoài cùng
    }
    const rest = (missingAssets ?? []).filter((m) => m.src !== oldSrc);
    // Ghi nhận đổi src clip vào history (undo được).
    execCommand({ label: "Relink media", apply: () => next });
    set({
      media: [...media, item],
      missingAssets: rest.length > 0 ? rest : null, // hết thiếu → tự đóng panel
    });
    if (dedupNote) pushToast(`${i18nT("store.toastRelinked", { name: n })}${dedupNote}`, "info");
    return { ok: true, message: `${i18nT("store.toastRelinkedMulti", { n: String(updatedCount), name: n })}${dedupNote}` };
  },

  dismissRelink: () => set({ missingAssets: null }),

  // Đợt 39 T5 — dọn alias thừa (xem AssetStore.cleanupStaleAliases).
  cleanupStaleAliases: async () => {
    const assetStore = new AssetStore();
    const report = await assetStore.cleanupStaleAliases();
    if (report.removed.length > 0) {
      pushToast(
        i18nT("store.toastAliasCleaned", { n: String(report.removed.length), m: String(report.cleaned) }),
        "info",
      );
    } else {
      pushToast(i18nT("store.toastAliasClean", { n: String(report.scanned) }), "info");
    }
    return report;
  },

  // ---- Undo/redo (R1-050, R1-051) ----
  undo: () => {
    const entry = history.undo();
    if (!entry) return;
    set({ spec: entry.before, selection: entry.selBefore, ...syncHistory() });
  },

  redo: () => {
    const entry = history.redo();
    if (!entry) return;
    set({ spec: entry.after, selection: entry.selAfter, ...syncHistory() });
  },

  beginHistoryGroup: (label) => {
    const st = get();
    history.beginGroup(label, st.spec, st.selection);
  },

  endHistoryGroup: () => {
    const st = get();
    const entry = history.endGroup(st.spec, st.selection);
    if (entry) set(syncHistory());
  },
  };
});
