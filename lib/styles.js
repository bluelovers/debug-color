"use strict";
/**
 * 樣式模組
 *
 * 定義 Chalk 樣式名稱和相關類型
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.styleNamesWithoutFn = exports.styleNamesFn = exports.styleNames = void 0;
exports.getStyleNamesByChalk = getStyleNamesByChalk;
const tslib_1 = require("tslib");
const chalk_1 = tslib_1.__importDefault(require("chalk"));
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
function getStyleNamesByChalk(chalk) {
    const prototype = chalk.constructor.prototype;
    return Object
        .getOwnPropertyNames(prototype)
        .filter(v => v != 'constructor');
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
exports.styleNames = getStyleNamesByChalk(chalk_1.default);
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
exports.styleNamesFn = [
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
exports.styleNamesWithoutFn = exports.styleNames.filter(name => !exports.styleNamesFn.includes(name));
//# sourceMappingURL=styles.js.map