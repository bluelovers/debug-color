/// <reference types="node" />
import { snapshot } from 'node:test';
import { inspect } from 'node:util';
import { setGlobalSnapshotSerializersWithInspect } from '@lazy-assert/node-snapshot-serializers';
import type { IChalkRuntime } from '../../lib/types';

/**
 * chalk 於模組載入時讀取 env 並快取顏色等級；未設定時非 TTY 環境輸出無色字串，
 * 會使含 ANSI 的快照與顏色差異斷言失敗。此模組須作為測試檔的第一個 import 才能及時生效
 */
process.env.FORCE_COLOR ??= '3';

/**
 * inspect 形式原生支援 symbol 鍵、RegExp、循環引用與 Map，鍵名排序使快照穩定
 */
const { inspectFn } = setGlobalSnapshotSerializersWithInspect({ snapshot, inspect });

/**
 * blue 的 ANSI 開啟碼 (open) 屬環境相依值：chalk 於模組載入時，若平台為 Windows 且 `TERM` 不以 `xterm` 開頭，
 * 即將共用樣式物件的 `open` 改寫為亮藍 (`\x1B[94m`)，其餘環境維持標準藍 (`\x1B[34m`)，
 * 故同一份快照會隨啟動測試的終端機在兩個值之間跳動
 */
const BLUE_OPEN_PLACEHOLDER = '<blue.open: env-dependent>';

/**
 * 以佔位符改寫序列化後的快照字串，使快照不含環境相依值；
 * 執行期樣式物件與實際輸出一律不更動
 *
 * @param value - 待序列化的快照值
 * @returns 置換後的快照字串，非 blue 樣式則原樣回傳 `inspect` 結果
 */
function _inspectWithEnvPlaceholder(value: unknown): string
{
	/**
	 * chalk 與樣式符號 (Symbol) 須延遲載入，避免早於上方的 `FORCE_COLOR` 設定而快取到錯誤的顏色等級
	 */
	const blue = (require('chalk').blue as unknown as IChalkRuntime)._styles[0];
	const { SYM_CHALK } = require('../../lib/val') as typeof import('../../lib/val');
	const builder = (value as Record<symbol, unknown> | null | undefined)?.[SYM_CHALK] as IChalkRuntime | undefined;

	const text = inspectFn(value);

	/**
	 * 僅快照根值本身即為 blue 樣式時置換：
	 * 其他樣式（如恆為亮藍的 blueBright）不含環境相依值，維持原樣輸出
	 */
	if (builder?._styles?.[0] !== blue)
	{
		return text;
	}

	return text.replace(`open: ${inspect(blue.open)}`, `open: ${inspect(BLUE_OPEN_PLACEHOLDER)}`);
}

snapshot.setDefaultSnapshotSerializers([_inspectWithEnvPlaceholder]);
