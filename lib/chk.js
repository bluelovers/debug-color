"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isNodeJs = isNodeJs;
/**
 * 檢查是否在 Node.js 環境中執行
 *
 * @returns 是否為 Node.js 環境
 */
function isNodeJs() {
    try {
        require('console');
        // @ts-ignore
        if (console._stdout && console._stderr) {
            return true;
        }
    }
    catch (e) {
    }
    return false;
}
exports.default = isNodeJs;
//# sourceMappingURL=chk.js.map