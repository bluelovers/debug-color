/**
 * 樣式複製工具模組
 * Style copy utility module
 *
 * 用於將來源 console 的顏色設定複製到目標 console 上
 * Used to copy color settings from source console to target console
 *
 * @module debug-color2/lib/util/style-clone
 * @created 2026/4/1
 */
import { Console2 } from '../node';
import { IChalk, IChalkRuntime } from '../types';
/**
 * 建立 Console2 實例的克隆
 * Create a clone of Console2 instance
 *
 * 此函數複製 Console2 實例，建立一個新的可呼叫物件
 * This function clones Console2 instance, creating a new callable object
 *
 * @param self - 要克隆的 Console2 實例
 * Console2 instance to clone
 * @returns 新的 Console2 克隆實例
 * New Console2 clone instance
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
export declare function _cloneConsole<T extends Console2 = Console2>(self: T): T;
/**
 * 將來源 Chalk 的樣式套用到目標 Chalk
 * Apply source Chalk styles to target Chalk
 *
 * 此函數會將來源 Chalk 的所有樣式追加到目標 Chalk 的 _styles 陣列
 * This function appends all styles from source Chalk to target Chalk's _styles array
 *
 * @param targetChalk - 目標 Chalk 實例 / Target Chalk instance
 * @param sourceChalk - 來源 Chalk 實例 / Source Chalk instance
 * @returns 套用樣式後的目標 Chalk / Target Chalk with styles applied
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
export declare function _applyChalkStyleCore2(targetChalk: IChalkRuntime, sourceChalk: IChalkRuntime): IChalk;
/**
 * 樣式 combinator 函數
 * Style combinator function
 *
 * 將多個 Console2 樣式組合為單一樣式
 * Combine multiple Console2 styles into a single style
 *
 * @param styles - 要組合的 Console2 樣式（可變數量）/ Console2 styles to combine (variadic)
 * @returns 新的 Console2 實例 / New Console2 instance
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
export declare function _consoleStyleMerge<T extends Console2 = Console2>(...styles: Console2[]): T;
/**
 * 使用新實作方式克隆 Chalk 實例
 * Clone Chalk instance using new implementation
 *
 * 此函數會建立一個新的 Chalk 函式，複製目標的所有樣式並保持原型鏈
 * This function creates a new Chalk function, copies all styles from target and preserves prototype chain
 *
 * 重要：使用展開運算子 [...target._styles] 建立新的陣列，確保克隆後的樣式修改不會影響原始 Chalk
 * Important: Use spread operator [...target._styles] to create new array, ensuring cloned style modifications don't affect original Chalk
 *
 * @param target - 要克隆的 Chalk 實例 / Chalk instance to clone
 * @returns 新的 Chalk 克隆實例 / New Chalk clone instance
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
export declare function _cloneChalk2(target: IChalkRuntime): IChalk;
/**
 * 比較兩個 Chalk 樣式陣列是否相同（核心函式）
 * Compare if two Chalk styles arrays are the same (core function)
 *
 * 此函式是樣式比較的核心，透過長度和 JSON 字串化進行比對
 * This function is the core of style comparison, comparing via length and JSON stringification
 *
 * @param a_styles - 第一個 Chalk 樣式陣列 / First Chalk styles array
 * @param b_styles - 第二個 Chalk 樣式陣列 / Second Chalk styles array
 * @returns 樣式是否相同 / Whether styles are the same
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
export declare function _isChalkSameStyleCore(a_styles: IChalkRuntime["_styles"], b_styles: IChalkRuntime["_styles"]): boolean;
/**
 * 比較兩個 Chalk 實例的樣式是否相同
 * Compare if two Chalk instances have the same styles
 *
 * @param a - 第一個 Chalk 實例 / First Chalk instance
 * @param b - 第二個 Chalk 實例 / Second Chalk instance
 * @returns 樣式是否相同 / Whether styles are the same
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
export declare function _isChalkSameStyle(a: IChalkRuntime, b: IChalkRuntime): boolean;
/**
 * 彈性比較 Chalk 或 Console2 實例的樣式是否相同
 * Flexible compare if Chalk or Console2 instances have the same styles
 *
 * 此函式支援 both Chalk 和 Console2 實例，自動處理 SYM_CHALK 符號
 * This function supports both Chalk and Console2 instances, automatically handles SYM_CHALK symbol
 *
 * @param a - 第一個 Chalk 或 Console2 實例 / First Chalk or Console2 instance
 * @param b - 第二個 Chalk 或 Console2 實例 / Second Chalk or Console2 instance
 * @returns 樣式是否相同 / Whether styles are the same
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
export declare function _isChalkSameStyleLazy(a: IChalkRuntime | Console2, b: IChalkRuntime | Console2): boolean;
/**
 * 比較兩個 Chalk 實例是否完全相同
 * Compare if two Chalk instances are completely the same
 *
 * 比較項目包含：level（顏色深度）、enabled（是否啟用）、hasGrey（是否有灰階）、styles（樣式陣列）
 * Comparison includes: level (color level), enabled (whether enabled), hasGrey (has grey), styles (styles array)
 *
 * @param a - 第一個 Chalk 實例 / First Chalk instance
 * @param b - 第二個 Chalk 實例 / Second Chalk instance
 * @returns 所有屬性是否都相同 / Whether all properties are the same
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
export declare function _isChalkSame(a: IChalkRuntime, b: IChalkRuntime): boolean;
/**
 * 彈性比較兩個 Chalk 或 Console2 實例是否完全相同
 * Flexible compare if two Chalk or Console2 instances are completely the same
 *
 * 此函式支援 both Chalk 和 Console2 實例，自動處理 SYM_CHALK 符號
 * This function supports both Chalk and Console2 instances, automatically handles SYM_CHALK symbol
 *
 * @param a - 第一個 Chalk 或 Console2 實例 / First Chalk or Console2 instance
 * @param b - 第二個 Chalk 或 Console2 實例 / Second Chalk or Console2 instance
 * @returns 所有屬性是否都相同 / Whether all properties are the same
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
export declare function _isChalkSameLazy(a: IChalkRuntime | Console2, b: IChalkRuntime | Console2): boolean;
