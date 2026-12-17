/**
 * Logger 預設實例
 *
 * 預設配置的 Console2 實例，適用於一般日誌輸出
 *
 * @module debug-color2/logger
 * @created 2020/1/18
 */

import { Console2 } from './lib/auto';

/**
 * 預設 Logger 實例
 *
 * 配置包含：
 * - label: 顯示標籤
 * - time: 顯示時間戳
 * - colors: 啟用顏色輸出
 */
export const consoleLogger = new Console2(null, {
	label: true,
	time: true,
	inspectOptions: {
		colors: true,
	}
}) as Console2;

export default consoleLogger
