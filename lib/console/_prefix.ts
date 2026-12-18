import { IOptions } from '../types';
import Console2 from '../node';
import { SYM_DATA } from '../val';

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
export function _prefix(this: Console2, data: Parameters<IOptions["labelFormatFn"]>[0])
{
	const prefix = this?.[SYM_DATA]?.prefix;

	if (typeof prefix === 'function')
	{
		return prefix(data) || undefined;
	}

	return prefix || undefined;
}
