"use strict";
/**
 * 類型定義模組
 *
 * @created 2020/6/11
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnumPrefixPosition = void 0;
/**
 * prefix 輸出位置
 *
 * 決定前綴相對於時間戳與標籤的輸出時機
 */
var EnumPrefixPosition;
(function (EnumPrefixPosition) {
    /** 時間戳之前 */
    EnumPrefixPosition["beforeTime"] = "before-time";
    /** 時間戳之後、標籤之前（預設） */
    EnumPrefixPosition["afterTime"] = "after-time";
    /** 標籤之後、訊息之前 */
    EnumPrefixPosition["afterLabel"] = "after-label";
})(EnumPrefixPosition || (exports.EnumPrefixPosition = EnumPrefixPosition = {}));
//# sourceMappingURL=types.js.map