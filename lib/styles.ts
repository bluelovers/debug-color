/**
 * 樣式模組
 *
 * 定義 Chalk 樣式名稱和相關類型
 */

import chalk from 'chalk';
import { IStyles, IStylesFnNames, IStylesNamesWithoutFn } from './types';

/**
 * 從 Chalk 實例取得樣式名稱列表
 *
 * 透過取得 Chalk 建構函式的 prototype，並過濾出所有可用的樣式方法名稱
 *
 * @param chalk - Chalk 實例 / Chalk instance
 * @returns 樣式名稱陣列 / Array of style names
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
export function getStyleNamesByChalk(chalk): (keyof IStyles)[]
{
	const prototype = chalk.constructor.prototype;

	return Object
		.getOwnPropertyNames(prototype)
		.filter(v => v != 'constructor') as (keyof IStyles)[]
		;
}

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
export const styleNames = getStyleNamesByChalk(chalk);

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
export const styleNamesFn: IStylesFnNames[] = [
	'rgb',
	'hsl',
	'hsv',
	'hwb',
	'bgHex',
	'bgKeyword',
	'bgRgb',
	'bgHsl',
	'bgHsv',
	'bgHwb',
	'hex',
	'keyword',
];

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
export const styleNamesWithoutFn = styleNames.filter(name => !styleNamesFn.includes(name as any)) as IStylesNamesWithoutFn


