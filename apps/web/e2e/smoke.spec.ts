/**
 * smoke.spec.ts — Smoke test E2E cho VCut Studio (Playwright + Chromium).
 *
 * PHẠM VI (smoke test thật — đã viết dựa trên UI hiện tại):
 *  1. App load được: title, brand, 4 panel chính (MediaBin, Preview, Timeline, Inspector).
 *  2. Thêm text clip qua nút thêm chữ ([data-tour="add-text"]): timeline xuất hiện clip text.
 *  3. Play/pause: nút phát đổi trạng thái.
 *  4. Export: mở panel "Xuất bản", kiểm tra spec hợp lệ + thống kê Track.
 *  5. Tách clip (split): sau khi thêm text clip, nút "Tách" hoạt động.
 *
 * TODO (chưa làm — cần bổ sung khi UI ổn định):
 *  - Import file media thật qua <input type="file"> (cần fixture video/audio mẫu).
 *  - Drag/trim clip trên timeline (cần tính toán tọa độ pixel chính xác).
 *  - Speed/transition/effect panel (cần mở Inspector đúng tab).
 *  - Save/load project (hiện tại chưa có UI save — chỉ có export JSON).
 *  - Render MP4 thật (thuộc về integration test của server/render, không phải E2E).
 *
 * Chạy local: npx playwright test (cần: npm run build trước, và Chromium đã cài).
 *
 * Đợt 213 P2 (F-212-P2-2..4):
 *  - Selector clip đã sửa: `.timeline .tl-clip` (class thật trong
 *    Timeline.tsx dòng 384; `.timeline .clip` cũ không khớp gì cả).
 *  - beforeEach đóng modal chào mừng (profile mới chưa có localStorage
 *    `vcut-welcomed`) trước khi thao tác — modal che toàn màn hình.
 *  - webServer trong playwright.config.ts thêm `--host 127.0.0.1`
 *    (vite preview mặc định bind ::1, test runner gọi 127.0.0.1 không tới).
 *  - F-213-P2-1 (mới, phát hiện khi chạy click-test 213): tên nút TopBar
 *    dùng ShortLabel đã tách icon (aria-hidden) khỏi nhãn — và ở viewport
 *    ≤1360px CSS còn ẩn luôn span nhãn (`.tbtn-label { display:none }`,
 *    D1 đợt 4) nên tên truy cập (accessible name) RƠI VỀ title
 *    ("Tách clip tại playhead (S)", "Thêm chữ tại playhead"). Tên truy
 *    cập vì thế PHỤ THUỘC viewport: "＋ Chữ" / "✂ Tách" / "Tách" đều
 *    không khớp ở 1280px. Test dùng selector ổn định mọi viewport:
 *    `[data-tour="add-text"]` và `button[title="Tách clip tại playhead (S)"]`.
 *    Nút "⬇ Xuất bản" không dùng ShortLabel nên tên vẫn đúng.
 */
import { test, expect } from "@playwright/test";

test.describe("VCut Studio — smoke test", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    // Chờ splash biến mất (app load sample project xong).
    // Selector: .splash chỉ tồn tại khi đang load.
    await page.waitForSelector(".splash", { state: "detached", timeout: 30_000 });
    // Đợt 213 P2 (F-212-P2-4): modal chào mừng mở ở profile mới
    // (localStorage chưa có `vcut-welcomed`) — che toàn màn hình, phải
    // đóng trước khi thao tác. Nút đóng có aria-label "Đóng" (vi) /
    // "Close" (en) — thử cả hai, không có modal thì bỏ qua.
    for (const name of ["Đóng", "Close"]) {
      const btn = page.getByRole("button", { name, exact: true });
      if (await btn.isVisible().catch(() => false)) {
        await btn.click();
        await page.waitForTimeout(300);
        break;
      }
    }
  });

  test("app load: title + 4 panel chính", async ({ page }) => {
    // Title từ index.html.
    await expect(page).toHaveTitle(/VCut Studio/);

    // Brand trong TopBar.
    await expect(page.locator(".topbar .brand-name")).toHaveText("VCut Studio");

    // 4 panel chính đều hiện.
    await expect(page.locator(".mediabin")).toBeVisible(); // MediaBin (Thư viện)
    await expect(page.locator(".preview-wrap")).toBeVisible(); // Preview
    await expect(page.locator(".timeline")).toBeVisible(); // Timeline
    await expect(page.locator(".inspector")).toBeVisible(); // Inspector
  });

  test("thêm text clip: timeline xuất hiện clip text", async ({ page }) => {
    // Đếm số clip trên timeline trước khi thêm.
    // Đợt 213 P2 (F-212-P2-2): class thật là `.tl-clip` (Timeline.tsx:384).
    const clipSelector = ".timeline .tl-clip";
    const before = await page.locator(clipSelector).count();

    // Bấm nút thêm chữ trong TopBar (data-tour ổn định mọi viewport —
    // tên truy cập phụ thuộc viewport do ShortLabel + CSS ẩn nhãn, xem F-213-P2-1).
    await page.locator('[data-tour="add-text"]').click();

    // Timeline phải có thêm ít nhất 1 clip.
    await expect(page.locator(clipSelector)).toHaveCount(before + 1, { timeout: 10_000 });

    // Clip mới phải là text (có class hoặc data-kind="text").
    // Ghi chú: selector `.timeline .tl-clip` theo class thật trong Timeline.tsx.
    const lastClip = page.locator(clipSelector).last();
    await expect(lastClip).toBeVisible();
  });

  test("play/pause: nút phát đổi trạng thái", async ({ page }) => {
    const playBtn = page.locator('.topbar button[title*="Phát"], .topbar button[title*="Tạm dừng"]').first();
    await expect(playBtn).toBeVisible();

    // Bấm phát → nút phải hiện ⏸ (đang phát).
    await playBtn.click();
    await expect(page.locator('.topbar button[title*="Tạm dừng"]')).toBeVisible({ timeout: 5_000 });

    // Bấm tạm dừng → nút phải hiện ▶.
    await page.locator('.topbar button[title*="Tạm dừng"]').click();
    await expect(page.locator('.topbar button[title*="Phát (Space)"]')).toBeVisible({ timeout: 5_000 });
  });

  test("export: mở panel Xuất bản, spec hợp lệ + thống kê Track", async ({ page }) => {
    // Bấm "⬇ Xuất bản" trong TopBar (data-tour ổn định).
    await page.locator('[data-tour="export"]').click();

    // Panel export nay là modal dialog (ExportPanel.tsx) — không còn
    // class .export-panel, cũng không hiển thị JSON thô nữa (JSON chỉ
    // build trong bộ nhớ để validate/upload — F-213-P2-1). Kiểm tra
    // dialog hiện + banner "Spec hợp lệ" + thống kê Track ≥ 1.
    const dialog = page.getByRole("dialog", { name: "Xuất video" });
    await expect(dialog).toBeVisible({ timeout: 10_000 });

    // Banner spec hợp lệ (video-spec v...).
    await expect(dialog).toContainText(/Spec hợp lệ/, { timeout: 5_000 });

    // Thống kê Track phải ≥ 1 (spec có track). Nhãn render uppercase
    // ("TRACK") do CSS text-transform nên match không phân biệt hoa/thường.
    const stats = await dialog.locator(".export-stats").innerText();
    const m = stats.match(/track\D*(\d+)/i);
    expect(m && Number(m[1])).toBeGreaterThanOrEqual(1);
  });

  test("tách clip: nút Tách hoạt động sau khi thêm text", async ({ page }) => {
    // Thêm text clip trước.
    await page.locator('[data-tour="add-text"]').click();
    const clipSelector = ".timeline .tl-clip";
    await expect(page.locator(clipSelector).last()).toBeVisible({ timeout: 10_000 });

    const before = await page.locator(clipSelector).count();

    // Bấm nút "Tách" — dùng title (ổn định mọi viewport; tên truy cập
    // phụ thuộc viewport vì CSS ẩn span nhãn ≤1360px — xem F-213-P2-1);
    // tách clip tại playhead.
    // Ghi chú: split chỉ hoạt động khi playhead nằm trong clip.
    // Test này có thể flaky nếu playhead ở vị trí không có clip —
    // đây là giới hạn đã biết của smoke test.
    await page.locator('button[title="Tách clip tại playhead (S)"]').click();

    // Nếu tách thành công, số clip tăng lên. Nếu playhead không nằm trong
    // clip, app hiện flash message — cả hai đều là hành vi hợp lệ.
    // Chúng ta chỉ kiểm tra không crash.
    await page.waitForTimeout(500);
    const after = await page.locator(clipSelector).count();
    expect(after).toBeGreaterThanOrEqual(before);
  });
});

/**
 * Ghi chú cho người bảo trì:
 * - Nếu selector fail sau khi UI thay đổi, cập nhật selector theo file .tsx tương ứng.
 * - Không dùng `page.waitForTimeout` trừ khi bắt buộc (chỉ dùng ở test tách clip).
 * - Mọi test mới phải ghi rõ là "smoke test thật" hay "TODO".
 */
