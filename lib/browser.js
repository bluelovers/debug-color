"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Console2 = void 0;
const tslib_1 = require("tslib");
const node_1 = tslib_1.__importDefault(require("./node"));
tslib_1.__exportStar(require("./node"), exports);
/**
 * 瀏覽器專用的 Console2 類別
 *
 * 繼承自 ConsoleNode，但在瀏覽器中預設停用色彩輸出
 */
class Console2 extends node_1.default {
    /**
     * @param target - 目標 Console 實例，預設為全域 console
     * @param options - 選項設定
     */
    constructor(target = console, options) {
        super(target, options);
        this.enabledColor = false;
    }
}
exports.Console2 = Console2;
exports.default = Console2;
//# sourceMappingURL=browser.js.map