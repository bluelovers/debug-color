"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports._prefix = _prefix;
const val_1 = require("../val");
/**
 * 解析日誌前綴
 *
 * 依 prefix 設定回傳前綴字串：字串直接輸出、函式則以日誌上下文呼叫；
 * 未設定或回傳空字串時回傳 undefined（不輸出前綴）
 *
 * @param this - Console2 實例
 * @param data - 前綴資料（與 labelFormatFn 相同的日誌上下文）
 * @returns 前綴字串，無前綴時為 undefined
 *
 * @example
 * const console2 = new Console2(console, { prefix: 'MY_APP' });
 * _prefix.call(console2, { name: 'log', failBack: 'log' });  // 'MY_APP'
 */
function _prefix(data) {
    var _a;
    const prefix = (_a = this === null || this === void 0 ? void 0 : this[val_1.SYM_DATA]) === null || _a === void 0 ? void 0 : _a.prefix;
    if (typeof prefix === 'function') {
        return prefix(data) || undefined;
    }
    return prefix || undefined;
}
//# sourceMappingURL=_prefix.js.map