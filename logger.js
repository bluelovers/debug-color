"use strict";
/**
 * Logger 預設實例
 *
 * 預設配置的 Console2 實例，適用於一般日誌輸出
 *
 * @created 2020/1/18
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.consoleLogger = void 0;
const auto_1 = require("./lib/auto");
/**
 * 預設 Logger 實例
 *
 * 配置包含：
 * - label: 顯示標籤
 * - time: 顯示時間戳
 * - colors: 啟用顏色輸出
 */
exports.consoleLogger = new auto_1.Console2(null, {
    label: true,
    time: true,
    inspectOptions: {
        colors: true,
    }
});
exports.default = exports.consoleLogger;
//# sourceMappingURL=logger.js.map