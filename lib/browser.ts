/**
 * 瀏覽器 Console2 實作
 *
 * 專為瀏覽器環境設計的 Console2 子類
 */

import ConsoleNode from './node';
import { IOptions } from './types';

export * from './node';

/**
 * 瀏覽器專用的 Console2 類別
 *
 * 繼承自 ConsoleNode，但在瀏覽器中預設停用色彩輸出
 */
export class Console2 extends ConsoleNode
{

	/**
	 * @param target - 目標 Console 實例，預設為全域 console / Target Console instance, defaults to global console
	 * @param options - 選項設定 / Options configuration
	 */
	constructor(target = console, options?: IOptions)
	{
		super(target, options);

		this.enabledColor = false;
	}

}

export default Console2
