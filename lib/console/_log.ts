import Console2 from '../node';
import { SYM_CONSOLE } from '../val';
import { _logArgv } from './_logArgv';
import { _get_enabled } from './_get_enabled';

/**
 * 執行日誌輸出
 *
 * 根據 debug 啟用狀態，決定是否執行日誌輸出
 * 若啟用，則呼叫 _logArgv 處理參數並透過原始 Console 輸出
 *
 * @param this - Console2 實例 / Console2 instance
 * @param name - 日誌類型名稱 / Log type name
 * @param argv - 參數陣列 / Arguments array
 * @param failBack - 備用方法名稱 / Fallback method name
 * @returns 日誌輸出結果 / Log output result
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
export function _log(this: Console2, name: string, argv: any[], failBack = 'log')
{
	if (_get_enabled(this.enabled))
	{
		let data = (this._logArgv ?? _logArgv).call(this, argv, name, failBack);

		return this[SYM_CONSOLE][data.name](...data.arr);
	}
}
