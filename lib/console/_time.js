"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports._time = _time;
const val_1 = require("../val");
const luxon_1 = require("luxon");
/**
 * 格式化時間戳
 *
 * 根據自訂時間格式化函式產生時間戳，若無自訂函式則產生預設格式
 *
 * 處理流程：
 * 1. 檢查是否存在自訂時間格式化函式 (timeFormatFn)
 * 2. 若有自訂函式，則傳遞相關資料並呼叫該函式
 * 3. 若無自訂函式，則使用 Luxon 產生預設格式的時間戳
 *
 * @param this - Console2 實例
 * @param data - 時間資料
 * @returns 格式化後的時間字串
 *
 * @example
 * // 預設格式（timeFormat: '[HH:mm:ss.SSS]'）
 *
 * const console2 = new Console2({ time: true });
 * console2.log('test');
 * // Output: [14:30:25.123] test
 *
 * @example
 * // 自訂時間格式
 *
 * const console2 = new Console2({
 *   time: true,
 *   timeFormat: '[yyyy-MM-dd HH:mm:ss]',
 * });
 * console2.log('test');
 * // Output: [2024-01-15 14:30:25] test
 *
 * @example
 * // 自訂時間格式化函式
 *
 * const console2 = new Console2({
 *   time: true,
 *   timeFormatFn: (data) => {
 *     // data.date = DateTime 實例
 *     // data.failBackTimeFormat = 預設格式字串
 *     // data.name = 方法名稱（如 'log'）
 *     return `[${data.date.toFormat('yyyy-MM-dd')}]`;
 *   },
 * });
 * console2.log('test');
 * // Output: [2024-01-15] test
 */
function _time(data) {
    var _a, _b;
    /** 檢查是否有自訂時間格式化函式 */
    if ((_a = this === null || this === void 0 ? void 0 : this[val_1.SYM_DATA]) === null || _a === void 0 ? void 0 : _a.timeFormatFn) {
        let data2 = {
            ...data,
            failBackTimeFormat: this[val_1.SYM_DATA].timeFormat || '[HH:mm:ss.SSS]',
            date: luxon_1.DateTime.local(),
        };
        return this[val_1.SYM_DATA].timeFormatFn(data2);
    }
    /** 使用預設格式產生時間戳 */
    return luxon_1.DateTime.local().toFormat(((_b = this === null || this === void 0 ? void 0 : this[val_1.SYM_DATA]) === null || _b === void 0 ? void 0 : _b.timeFormat) || '[HH:mm:ss.SSS]');
}
//# sourceMappingURL=_time.js.map