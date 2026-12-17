/**
 * 樣式複製工具模組
 *
 * 用於將來源 console 的顏色設定複製到目標 console 上
 *
 * @module debug-color2/lib/util/style-clone
 * @created 2026/4/1
 */

import { Console2 } from '../node';
import { IChalk, IChalkRuntime } from '../types';
import { SYM_CHALK, SYM_CONSOLE, SYM_DATA } from '../val';
import { _chalkByConsoleMaybeCore } from '../util';
import { bindBaseMethods } from './bindBaseMethods';
import chalk from 'chalk';
import { applyStyle } from './chalk-core';

/**
 * 建立 Console2 實例的克隆
 *
 * 此函數複製 Console2 實例，建立一個新的可呼叫物件
 *
 * @param self - 要克隆的 Console2 實例
 * @returns 新的 Console2 克隆實例
 *
 * @example
 * ```typescript
 * import { Console2 } from 'debug-color2';
 * import { _cloneConsole } from 'debug-color2/lib/util/style-clone';
 *
 * const console = new Console2();
 * const clone = _cloneConsole(console);
 * clone('hello');
 * ```
 */
export function _cloneConsole<T extends Console2 = Console2>(self: T): T
{
	let o = function Console2Method(...argv)
	{
		// @ts-ignore
		return o.log(...argv);
	};

	/**
	 * allow hacking parent object
	 */
	// @ts-ignore
	// o.__proto__ = this.__proto__.constructor.prototype;
	// @ts-ignore
	o.__proto__ = self;

	// @ts-ignore
	o[SYM_CONSOLE] = self[SYM_CONSOLE];
	// @ts-ignore
	o[SYM_DATA] = self[SYM_DATA];
	/**
	 * 注意：不複製 SYM_CHALK，讓 _chalkStyleProp 等方法在克隆後設置正確的樣式
	 */

	// @ts-ignore
	bindBaseMethods(o);

	// @ts-ignore
	return o;
}

/**
 * 將來源 Chalk 的樣式套用到目標 Chalk
 *
 * 此函數會將來源 Chalk 的所有樣式追加到目標 Chalk 的 _styles 陣列
 *
 * @param targetChalk - 目標 Chalk 實例
 * @param sourceChalk - 來源 Chalk 實例
 * @returns 套用樣式後的目標 Chalk
 *
 * @example
 * ```typescript
 * import chalk from 'chalk';
 * import { _applyChalkStyleCore2 } from 'debug-color2/lib/util/style-clone';
 *
 * const target = chalk.green;
 * const source = chalk.red.bold;
 * const result = _applyChalkStyleCore2(target, source);
 * result('hello'); // 輸出綠色 + 紅色 + 粗體的 hello
 * ```
 */
export function _applyChalkStyleCore2(
	targetChalk: IChalkRuntime,
	sourceChalk: IChalkRuntime
): IChalk
{
	/**
	 * 檢查來源 Chalk 是否有樣式存在
	 */
	// @ts-ignore
	if (sourceChalk?._styles?.length)
	{
		/**
		 * 將來源樣式展開並追加到目標樣式陣列
		 */
		// @ts-ignore
		targetChalk._styles.push(...sourceChalk._styles);
	}

	return targetChalk
}

/**
 * 樣式 combinator 函數
 *
 * 將多個 Console2 樣式組合為單一樣式
 *
 * @param styles - 要組合的 Console2 樣式（可變數量）
 * @returns 新的 Console2 實例
 *
 * @example
 * ```typescript
 * import { Console2 } from 'debug-color2';
 * import { styleCombinator } from 'debug-color2/lib/util/style-clone';
 *
 * const console = new Console2();
 *
 * // 組合多個樣式
 * const styled = styleCombinator(console.red, console.bold, console.bgWhite);
 * styled('多種樣式組合');
 * ```
 */
export function _consoleStyleMerge<T extends Console2 = Console2>(
	...styles: Console2[]
): T
{
	if (styles.length === 0)
	{
		throw new Error('At least one style is required');
	}

	if (styles.length === 1)
	{
		return styles[0] as T;
	}

	/**
	 * 使用 _cloneConsole 來建立克隆
	 */
	let result = _cloneConsole(styles[0]) as T;

	result[SYM_CHALK] = _cloneChalk2(result[SYM_CHALK]);

	/**
	 * 依序套用每個樣式（最後一個樣式會覆蓋前面的）
	 */
	for (let i = 1; i < styles.length; i++)
	{
		_applyChalkStyleCore2(result[SYM_CHALK], styles[i][SYM_CHALK]);
	}

	return result;
}

/**
 * @fixme: 這個函數目前沒有被實作完成，但是保留它，因為它可能在將來可以作為參考
 * @deprecated
 */
function _cloneChalk(target: IChalk): IChalk 
{
	// @ts-ignore
  const stylesA = target._styles || [];

  const constructor = chalk.constructor;
  const newInstance = new constructor(target);

  const merged = newInstance;
	// @ts-ignore
  merged._styles = [...stylesA];

  return merged;
}


/**
 * 使用新實作方式克隆 Chalk 實例
 *
 * 此函數會建立一個新的 Chalk 函式，複製目標的所有樣式並保持原型鏈
 *
 * 重要：使用展開運算子 [...target._styles] 建立新的陣列，確保克隆後的樣式修改不會影響原始 Chalk
 *
 * @param target - 要克隆的 Chalk 實例
 * @returns 新的 Chalk 克隆實例
 *
 * @example
 * ```typescript
 * import chalk from 'chalk';
 * import { _cloneChalk2 } from 'debug-color2/lib/util/style-clone';
 *
 * const source = chalk.red.bold;
 * const cloned = _cloneChalk2(source);
 *
 * // 修改克隆的樣式不會影響原始
 * cloned._styles.push({ open: '\\x1b[34m', close: '\\x1b[39m', closeRe: /\\x1b[39m/ });
 * console.log(source._styles.length); // 2（原始未變）
 * console.log(cloned._styles.length); // 3（克隆已修改）
 * ```
 */
export function _cloneChalk2(target: IChalkRuntime): IChalk 
{
	/**
	 * 建立新的 builder 函式，用於套用樣式
	 */
	const builder = (...arguments_) => applyStyle(builder, arguments_);

	/**
	 * 設定原型鏈，使克隆的 Chalk 擁有目標 Chalk 的屬性和方法
	 * builder.prototype = target;
	 */
	Object.setPrototypeOf(builder, target);
	// @ts-ignore
	if (target.__proto__) builder.__proto__ = target.__proto__;

	/**
	 * 使用展開運算子複製樣式陣列，建立新的陣列實例（不共享參考）
	 */
	builder._styles = [...target._styles];

	return builder as any;
}

/**
 * 比較兩個 Chalk 樣式陣列是否相同（核心函式）
 *
 * 此函式是樣式比較的核心，透過長度和 JSON 字串化進行比對
 *
 * @param a_styles - 第一個 Chalk 樣式陣列
 * @param b_styles - 第二個 Chalk 樣式陣列
 * @returns 樣式是否相同
 *
 * @example
 * ```typescript
 * import chalk from 'chalk';
 * import { _isChalkSameStyleCore } from 'debug-color2/lib/util/style-clone';
 *
 * const styles1 = chalk.red._styles;
 * const styles2 = chalk.red._styles;
 * const styles3 = chalk.blue._styles;
 *
 * _isChalkSameStyleCore(styles1, styles2); // true（樣式相同）
 * _isChalkSameStyleCore(styles1, styles3); // false（樣式不同）
 * ```
 */
export function _isChalkSameStyleCore(a_styles: IChalkRuntime["_styles"], b_styles: IChalkRuntime["_styles"]): boolean
{
	return a_styles.length === b_styles.length && JSON.stringify(a_styles) === JSON.stringify(b_styles);
}

/**
 * 比較兩個 Chalk 實例的樣式是否相同
 *
 * @param a - 第一個 Chalk 實例
 * @param b - 第二個 Chalk 實例
 * @returns 樣式是否相同
 *
 * @example
 * ```typescript
 * import chalk from 'chalk';
 * import { _isChalkSameStyle } from 'debug-color2/lib/util/style-clone';
 *
 * _isChalkSameStyle(chalk.red, chalk.red); // true
 * _isChalkSameStyle(chalk.red, chalk.blue); // false
 * _isChalkSameStyle(chalk.red.bold, chalk.red.bold); // true
 * _isChalkSameStyle(chalk.red.bold, chalk.red.italic); // false
 * ```
 */
export function _isChalkSameStyle(a: IChalkRuntime, b: IChalkRuntime): boolean
{
	return _isChalkSameStyleCore(a._styles, b._styles);
}

/**
 * 彈性比較 Chalk 或 Console2 實例的樣式是否相同
 *
 * 此函式支援 Chalk 和 Console2 兩種實例，自動處理 SYM_CHALK 符號
 *
 * @param a - 第一個 Chalk 或 Console2 實例
 * @param b - 第二個 Chalk 或 Console2 實例
 * @returns 樣式是否相同
 *
 * @example
 * ```typescript
 * import { console as console2 } from 'debug-color2';
 * import chalk from 'chalk';
 * import { _isChalkSameStyleLazy, _chalkByConsoleMaybeCore } from 'debug-color2/lib/util/style-clone';
 *
 * const consoleRed = console2.red;
 * const chalkRed = chalk.red;
 * _isChalkSameStyleLazy(consoleRed, chalkRed); // true
 * ```
 */
export function _isChalkSameStyleLazy(a: IChalkRuntime | Console2, b: IChalkRuntime | Console2): boolean
{
	return _isChalkSameStyleCore((a[SYM_CHALK] || a)._styles, (b[SYM_CHALK] || b)._styles);
}

/**
 * 比較兩個 Chalk 實例是否完全相同
 *
 * 比較項目包含：level（顏色深度）、enabled（是否啟用）、hasGrey（是否有灰階）、styles（樣式陣列）
 *
 * @param a - 第一個 Chalk 實例
 * @param b - 第二個 Chalk 實例
 * @returns 所有屬性是否都相同
 *
 * @example
 * ```typescript
 * import chalk from 'chalk';
 * import { _isChalkSame } from 'debug-color2/lib/util/style-clone';
 *
 * const chalk1 = chalk.red;
 * const chalk2 = chalk.red;
 * const chalk3 = chalk.blue;
 *
 * _isChalkSame(chalk1, chalk2); // true（完全相同）
 * _isChalkSame(chalk1, chalk3); // false（樣式不同）
 * ```
 */
export function _isChalkSame(a: IChalkRuntime, b: IChalkRuntime): boolean
{
	return a.level === b.level && a.enabled === b.enabled && a.hasGrey === b.hasGrey && _isChalkSameStyle(a, b);
}

/**
 * 彈性比較兩個 Chalk 或 Console2 實例是否完全相同
 *
 * 此函式支援 Chalk 和 Console2 兩種實例，自動處理 SYM_CHALK 符號
 *
 * @param a - 第一個 Chalk 或 Console2 實例
 * @param b - 第二個 Chalk 或 Console2 實例
 * @returns 所有屬性是否都相同
 *
 * @example
 * ```typescript
 * import { console as console2 } from 'debug-color2';
 * import chalk from 'chalk';
 * import { _isChalkSameLazy } from 'debug-color2/lib/util/style-clone';
 *
 * _isChalkSameLazy(console2.red, chalk.red); // true
 * ```
 */
export function _isChalkSameLazy(a: IChalkRuntime | Console2, b: IChalkRuntime | Console2): boolean
{
	/**
	 * 如果是 Console2，則取出其 SYM_CHALK；如果是 Chalk，則直接使用
	 */
	// @ts-ignore
	return _isChalkSame(a[SYM_CHALK] || a, b[SYM_CHALK] || b);
}
