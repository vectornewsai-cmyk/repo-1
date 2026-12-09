<!-- STAGE LAI DOT 229 (P4-229): ban sao NGUYEN VEN spec H3 cua P4-228
(hidden_files/round228-p4/H3-D-san12-228.md, 4.512 B / md5 f8ed5460).
Ly do stage lai: 3 entry hidden_files/round228-p4/... trong paths-228 KHONG ton tai
duoi repo-1 nen T10-228 khong tinh vao paths/file moi; dot 229 stage lai spec nay
dung vi tri duoi repo-1 de paths-229 tinh duoc that. NOI DUNG SPEC KHONG DOI so voi 228;
so lieu pool moi nhat (208-229) nam trong docs/PHASE9_ROUND229_P4_LIMITS.md §11. -->
# QUY TẮC LỊCH SỬ D-sàn12 — H3 (THỬ NGHIỆM từ đợt 228) + H2 (dự phòng)

P4-228 cung cấp cho P3-228. Quyết parent §14.2-227: **D-sàn12 GIỮ sàn 12 s;
H3 làm quy tắc lịch sử từ 228 (thử nghiệm), H2 dự phòng.** P4 không sửa code app;
việc áp dụng H3 vào driver/probe thuộc P3-228 (thử nghiệm, đo lại J live + r2p ở 228).

## §1. Định nghĩa (đơn vị: giây; sàn 12 s GIỮ NGUYÊN; trần 25 s)

- `hist` = danh sách các thời gian decode đã quan sát trong pass hiện tại,
  theo thứ tự thời gian (decode đầu của pass là `hist[0]`; mỗi rebuild thêm
  một giá trị decode-sau vào cuối). `last` = phần tử cuối của `hist`
  (= decode gần nhất). `max(hist)` = giá trị lớn nhất trong `hist`.
- **D (hiện tại, đối chiếu):** `preload_D = min(25, max(12, 2*last + 1))`
- **H3 (CHÍNH — thử nghiệm từ 228):**
  - Nếu `max(hist) < 8` → `preload_H3 = min(25, max(12, 3*max(hist) + 1))`
  - Ngược lại → `preload_H3 = preload_D`
  - Hệ quả: một khi trong pass đã thấy một decode ≥ 8 s, H3 tự tắt vĩnh viễn
    trong pass đó (max(hist) chỉ tăng) và D áp dụng trở lại.
- **H2 (DỰ PHÒNG):**
  - Nếu `len(hist) < 8` → `preload_H2 = min(25, max(12, 3*max(hist) + 1))`
  - Ngược lại → `preload_H2 = preload_D`
- **J (tham chiếu, không đổi):** `preload_J = min(25, max(12, 3*last + 1))`
- KHÔNG đổi sàn 12 s thành 15 s (parent đã GIỮ sàn 12 ở (a)-226).

## §2. Bằng chứng offline (pool 208–227, 512 rebuild — P4-227 §11, r2p227-p4-full.log)

| Quy tắc | Miss | Nâng preload vs D | Tăng thêm vs D (trung vị / max) | Biên nhỏ nhất khi đủ |
|---|---|---|---|---|
| D hiện tại | 2/512 | — | — | 0,391 s |
| **H3** | **0/512** | 161 rebuild (31%) | +5,909 s / +12,628 s | 0,639 s |
| **H2** | **0/512** | 305 rebuild (60%) | +6,619 s / +13,000 s | 1,086 s |
| H1 (loại) | 1/512 | 92 rebuild | +5,990 s / +13,000 s | 0,639 s |
| H4 (loại) | 1/512 | 89 rebuild | +4,891 s / +7,937 s | 0,639 s |
| J (tham chiếu) | 0/512 | 512 (mọi rebuild) | — | 0,318 s |

Hai miss D mà H3/H2 đều sửa được:
- **224-a rebuild#1:** decode-sau 12,484 s; preload-D 12,000 s (thiếu 0,484 s);
  hist `['4,99']`, max(hist)=4,992 s → H3 preload 15,976 s (đủ, biên 3,492 s).
- **226-c rebuild#7:** decode-sau 17,497 s; preload-D 12,210 s (thiếu 5,287 s);
  hist 7 giá trị, max(hist)=7,933 s → H3 preload 24,799 s (đủ, biên 7,302 s).
  H1/H4 trượt đúng miss này vì len(hist)=7 ≥ 3 nên quy tắc không kích hoạt.

## §3. Tham chiếu triển khai (P3-228 dùng trực tiếp)

```js
// hist: number[] — decode (s) đã quan sát trong pass, theo thứ tự thời gian.
// last = hist[hist.length - 1]; m = Math.max(...hist)
function preloadD(hist)  { const last = hist[hist.length - 1]; return Math.min(25, Math.max(12, 2 * last + 1)); }
function preloadH3(hist){ const m = Math.max(...hist); return m < 8 ? Math.min(25, Math.max(12, 3 * m + 1)) : preloadD(hist); }
function preloadH2(hist){ return hist.length < 8 ? Math.min(25, Math.max(12, 3 * Math.max(...hist) + 1)) : preloadD(hist); }
function preloadJ(hist)  { const last = hist[hist.length - 1]; return Math.min(25, Math.max(12, 3 * last + 1)); }
```

```python
def preload_D(hist):  return min(25, max(12, 2*hist[-1] + 1))
def preload_H3(hist): return min(25, max(12, 3*max(hist) + 1)) if max(hist) < 8 else preload_D(hist)
def preload_H2(hist): return min(25, max(12, 3*max(hist) + 1)) if len(hist) < 8 else preload_D(hist)
def preload_J(hist):  return min(25, max(12, 3*hist[-1] + 1))
```

## §4. P3-228 ghi lại gì (để P4-228 đối chiếu H3 vs H2 vs D)

- Mỗi rebuild của mỗi pass 228: `hist` trước rebuild, `max(hist)`, `len(hist)`,
  `preload_H3`, `preload_H2`, `preload_D`, `decode-sau` thực tế,
  và miss hay không dưới từng quy tắc (decode-sau > preload → miss).
- J live pha1 vẫn đo như cũ (J = max(12, 3*last+1)); J15 offline tính thêm
  theo H3 nếu được (preload H3 thay J trong phép thử offline).
- Nếu H3 gây chậm/kẹt bất thường trong lúc chạy live, P3 ghi rõ và quay về D
  cho pass đó, báo parent — không tự đổi sàn, không tự sửa H3.
- Nguồn: P4-227 §11 + `hidden_files/round227-p4/scratch/r2p227-p4-full.log`
  (dòng 892–893, 897–899). File này: `hidden_files/round228-p4/H3-D-san12-228.md`.
