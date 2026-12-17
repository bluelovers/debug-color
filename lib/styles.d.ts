/**
 * 樣式模組
 *
 * 定義 Chalk 樣式名稱和相關類型
 */
import { IStyles, IStylesFnNames, IStylesNamesWithoutFn } from './types';
/**
 * 從 Chalk 實例取得樣式名稱列表
 *
 * 透過取得 Chalk 建構函式的 prototype，並過濾出所有可用的樣式方法名稱
 *
 * @param chalk - Chalk 實例
 * @returns 樣式名稱陣列
 *
 * @example
 * ```typescript
 * import chalk from 'chalk';
 * import { getStyleNamesByChalk } from 'debug-color2/lib/styles';
 *
 * const names = getStyleNamesByChalk(chalk);
 * // ['bold', 'italic', 'underline', 'inverse', 'white', 'grey', 'black', ...]
 * ```
 */
export declare function getStyleNamesByChalk(chalk: any): (keyof IStyles)[];
/**
 * 所有樣式名稱
 *
 * 從 Chalk Prototype 取得的樣式名稱列表
 *
 * @example
 * ```typescript
 * import { styleNames } from 'debug-color2/lib/styles';
 * console.log(styleNames);
 * // ['bold', 'italic', 'underline', 'inverse', 'hidden', 'visible', 'black', ...]
 * ```
 */
export declare const styleNames: (keyof IStyles)[];
/**
 * 函式型樣式名稱
 *
 * 需要傳入參數的樣式（如顏色值）
 *
 * @example
 * ```typescript
 * import { styleNamesFn } from 'debug-color2/lib/styles';
 * console.log(styleNamesFn);
 * // ['rgb', 'hsl', 'hsv', 'hwb', 'bgHex', 'bgKeyword', 'bgRgb', 'bgHsl', 'bgHsv', 'bgHwb', 'hex', 'keyword']
 * ```
 */
export declare const styleNamesFn: IStylesFnNames[];
/**
 * 非函式型樣式名稱
 *
 * 不需要傳入參數的樣式（如 bold, italic）
 *
 * @example
 * ```typescript
 * import { styleNamesWithoutFn } from 'debug-color2/lib/styles';
 * console.log(styleNamesWithoutFn);
 * // ['bold', 'italic', 'underline', 'inverse', 'hidden', 'visible', 'black', 'red', ...]
 * ```
 */
export declare const styleNamesWithoutFn: IStylesNamesWithoutFn;
