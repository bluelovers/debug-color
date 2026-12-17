"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports._log = _log;
const val_1 = require("../val");
const _logArgv_1 = require("./_logArgv");
const _get_enabled_1 = require("./_get_enabled");
/**
 * 執行日誌輸出
 *
 * 根據 debug 啟用狀態，決定是否執行日誌輸出
 * 若啟用，則呼叫 _logArgv 處理參數並透過原始 Console 輸出
 *
 * @param this - Console2 實例
 * @param name - 日誌類型名稱
 * @param argv - 參數陣列
 * @param failBack - 備用方法名稱
 * @returns 日誌輸出結果
 *
 * @example
 * // _log 由 Console2 內部自動調用，不需要手動調用
 *
 * // 內部流程：
 * // 1. 檢查 this.enabled 是否 !== false
 * // 2. 調用 _logArgv 處理參數（格式化、色彩、標籤等）
 * // 3. 透過原始 console[name](...args) 輸出
 *
 * @example
 * // 備用方法邏輯：
 * // 如果指定的方法（如 'debug'）不存在於原始 console，
 * // 則會使用 failBack（預設為 'log'）作為替代
 */
function _log(name, argv, failBack = 'log') {
    var _a;
    if ((0, _get_enabled_1._get_enabled)(this.enabled)) {
        let data = ((_a = this._logArgv) !== null && _a !== void 0 ? _a : _logArgv_1._logArgv).call(this, argv, name, failBack);
        return this[val_1.SYM_CONSOLE][data.name](...data.arr);
    }
}
//# sourceMappingURL=_log.js.map