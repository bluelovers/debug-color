
/**
 * 環境檢查模組
 *
 * 檢測執行環境是否為 Node.js
 */

/**
 * 檢查是否在 Node.js 環境中執行
 *
 * @returns 是否為 Node.js 環境 / Whether is Node.js environment
 */
export function isNodeJs()
{
	try
	{
		require('console');

		// @ts-ignore
		if (console._stdout && console._stderr)
		{
			return true
		}
	}
	catch (e)
	{

	}

	return false
}

export default isNodeJs
