"use strict";
/**
 * 平台資訊工具
 *
 * 取得目前執行環境的平台資訊
 *
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.processPlatform = processPlatform;
/**
 * 取得目前執行平台
 *
 * @returns 平台名稱（如 'win32', 'linux', 'darwin'）
 */
function processPlatform() {
    if (typeof process !== 'undefined') {
        return process.platform;
    }
}
//# sourceMappingURL=processPlatform.js.map