// launch-test-webkit-226t8.mjs — T8-197: kiem chung co che debroot cho pha WebKit
// tren boot #125 (cell moi, libs he thong 6/6 THIEU). Dung dung playwright-core
// + webkit-2388 nhu script harness; chay headless (khong can Xvfb/vite) —
// chi kiem lib load + launch + evaluate. Video decode se do chinh pha harness kiem.
import { createRequire } from "node:module";
const req = createRequire(import.meta.url);
const { webkit } = req("/home/hatch/scratch-round63-r4/node_modules/playwright-core");
const t0 = Date.now();
console.log("DISPLAY=" + (process.env.DISPLAY || "<rong>"));
console.log("LD_LIBRARY_PATH=" + (process.env.LD_LIBRARY_PATH || "<rong>"));
console.log("GST_PLUGIN_PATH=" + (process.env.GST_PLUGIN_PATH || "<rong>"));
// HEADED (headless:false) — DUNG nhu script harness (84l10 dong 389-392);
// headless WPE khong dai dien (pw_run.sh chon minibrowser-wpe, loi lib khac).
const browser = await webkit.launch({ headless: false });
console.log("webkit launched version=" + browser.version() + " +" + (Date.now() - t0) + "ms");
const page = await browser.newPage();
await page.goto("about:blank");
const v = await page.evaluate(() => 1 + 1);
console.log("evaluate 1+1=" + v + " +" + (Date.now() - t0) + "ms");
await browser.close();
console.log("LAUNCH-TEST PASS");
