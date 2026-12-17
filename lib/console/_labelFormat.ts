import { IOptions } from '../types';
import Console2 from '../node';
import { SYM_DATA } from '../val';

/**
 * 格式化日誌標籤
 *
 * 根據自訂標籤格式化函式產生標籤，若無自訂函式則產生預設格式
 *
 * @param this - Console2 實例
 * @param data - 標籤資料
 * @returns 格式化後的標籤字串
 */
export function _labelFormat(this: Console2, data: Parameters<IOptions["labelFormatFn"]>[0])
{
	if (this?.[SYM_DATA]?.labelFormatFn)
	{
		return this[SYM_DATA].labelFormatFn(data);
	}

	return `[${data.name.toString().toUpperCase()}]`
}
