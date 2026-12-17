/**
 * 樣式複製工具模組
 *
 * 用於將來源 console 的顏色設定複製到目標 console 上
 *
 * @created 2026/4/1
 */
import { Console2 } from '../node';
import { IChalk, IChalkRuntime } from '../types';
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
export declare function _cloneConsole<T extends Console2 = Console2>(self: T): T;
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
export declare function _applyChalkStyleCore2(targetChalk: IChalkRuntime, sourceChalk: IChalkRuntime): IChalk;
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
export declare function _consoleStyleMerge<T extends Console2 = Console2>(...styles: Console2[]): T;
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
export declare function _cloneChalk2(target: IChalkRuntime): IChalk;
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
export declare function _isChalkSameStyleCore(a_styles: IChalkRuntime["_styles"], b_styles: IChalkRuntime["_styles"]): boolean;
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
export declare function _isChalkSameStyle(a: IChalkRuntime, b: IChalkRuntime): boolean;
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
export declare function _isChalkSameStyleLazy(a: IChalkRuntime | Console2, b: IChalkRuntime | Console2): boolean;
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
export declare function _isChalkSame(a: IChalkRuntime, b: IChalkRuntime): boolean;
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
export declare function _isChalkSameLazy(a: IChalkRuntime | Console2, b: IChalkRuntime | Console2): boolean;
