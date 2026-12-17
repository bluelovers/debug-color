
/**
 * 平台資訊工具
 *
 * 取得目前執行環境的平台資訊
 *
 * @module debug-color2/lib/util/processPlatform
 */

/**
 * 取得目前執行平台
 *
 * @returns 平台名稱（如 'win32', 'linux', 'darwin'）
 */
export function processPlatform()
{
	if (typeof process !== 'undefined')
	{
		return process.platform
	}
}
