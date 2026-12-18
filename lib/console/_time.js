"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports._time = _time;
const val_1 = require("../val");
const dayjs_tz_helper_1 = require("dayjs-tz-helper");
/**
 * 格式化時間戳
 *
 * 根據自訂時間格式化函式產生時間戳，若無自訂函式則產生預設格式
 *
 * 處理流程：
 * 1. 檢查是否存在自訂時間格式化函式 (timeFormatFn)
 * 2. 若有自訂函式，則傳遞相關資料並呼叫該函式
 * 3. 若無自訂函式，則使用 Dayjs 產生預設格式的時間戳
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
 *   timeFormat: '[YYYY-MM-DD HH:mm:ss]',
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
 *     // data.date = Dayjs 實例
 *     // data.failBackTimeFormat = 預設格式字串
 *     // data.name = 方法名稱（如 'log'）
 *     return `[${data.date.format('YYYY-MM-DD')}]`;
 *   },
 * });
 * console2.log('test');
 * // Output: [2024-01-15] test
 */
/** 預設時間格式 */
const DEFAULT_TIME_FORMAT = '[HH:mm:ss.SSS]';
/**
 * 以 Dayjs 格式化時間戳
 *
 * dayjs 將 ` [...] ` 視為跳脫字元且不輸出方括號，與既有「方括號原樣輸出」行為不同，
 * 故還原最外層 `[...]` 包裝、僅格式化內層後再包回，維持既有輸出形態
 *
 * @param date - 時間實例
 * @param timeFormat - dayjs 格式字串
 * @returns 格式化後的時間字串
 */
function _formatTime(date, timeFormat) {
    /** 最外層 [...] 包裝：方括號保留輸出，內層交給 dayjs 格式化 */
    const matched = /^\[([\s\S]*)]$/.exec(timeFormat);
    if (matched) {
        return `[${date.format(matched[1])}]`;
    }
    return date.format(timeFormat);
}
function _time(data) {
    var _a, _b;
    /** 檢查是否有自訂時間格式化函式 */
    if ((_a = this === null || this === void 0 ? void 0 : this[val_1.SYM_DATA]) === null || _a === void 0 ? void 0 : _a.timeFormatFn) {
        let data2 = {
            ...data,
            failBackTimeFormat: this[val_1.SYM_DATA].timeFormat || DEFAULT_TIME_FORMAT,
            date: (0, dayjs_tz_helper_1.tzDayjsSafeParse)(),
        };
        return this[val_1.SYM_DATA].timeFormatFn(data2);
    }
    /** 使用預設格式產生時間戳 */
    return _formatTime((0, dayjs_tz_helper_1.tzDayjsSafeParse)(), ((_b = this === null || this === void 0 ? void 0 : this[val_1.SYM_DATA]) === null || _b === void 0 ? void 0 : _b.timeFormat) || DEFAULT_TIME_FORMAT);
}
//# sourceMappingURL=_time.js.map