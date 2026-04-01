"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports._cloneConsole = _cloneConsole;
exports._applyChalkStyleCore2 = _applyChalkStyleCore2;
exports._consoleStyleMerge = _consoleStyleMerge;
exports._cloneChalk2 = _cloneChalk2;
exports._isChalkSameStyleCore = _isChalkSameStyleCore;
exports._isChalkSameStyle = _isChalkSameStyle;
exports._isChalkSameStyleLazy = _isChalkSameStyleLazy;
exports._isChalkSame = _isChalkSame;
exports._isChalkSameLazy = _isChalkSameLazy;
const tslib_1 = require("tslib");
const val_1 = require("../val");
const bindBaseMethods_1 = require("./bindBaseMethods");
const chalk_1 = tslib_1.__importDefault(require("chalk"));
const chalk_core_1 = require("./chalk-core");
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
function _cloneConsole(self) {
    let o = function Console2Method(...argv) {
        // @ts-ignore
        return o.log(...argv);
    };
    /**
     * allow hacking parent object
     */
    // @ts-ignore
    //o.__proto__ = this.__proto__.constructor.prototype;
    // @ts-ignore
    o.__proto__ = self;
    // @ts-ignore
    o[val_1.SYM_CONSOLE] = self[val_1.SYM_CONSOLE];
    // @ts-ignore
    o[val_1.SYM_DATA] = self[val_1.SYM_DATA];
    // 注意：不复制 SYM_CHALK，让 _chalkStyleProp 等方法在克隆后设置正确的样式
    // Note: Do not copy SYM_CHALK, let _chalkStyleProp set the correct style after cloning
    // @ts-ignore
    (0, bindBaseMethods_1.bindBaseMethods)(o);
    // @ts-ignore
    return o;
}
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
function _applyChalkStyleCore2(targetChalk, sourceChalk) {
    var _a;
    // 檢查來源 Chalk 是否有樣式存在
    // Check if source Chalk has styles
    // @ts-ignore
    if ((_a = sourceChalk === null || sourceChalk === void 0 ? void 0 : sourceChalk._styles) === null || _a === void 0 ? void 0 : _a.length) {
        // 將來源樣式展開並追加到目標樣式陣列
        // Spread and append source styles to target styles array
        // @ts-ignore
        targetChalk._styles.push(...sourceChalk._styles);
    }
    return targetChalk;
}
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
function _consoleStyleMerge(...styles) {
    if (styles.length === 0) {
        throw new Error('At least one style is required');
    }
    if (styles.length === 1) {
        return styles[0];
    }
    // 使用 _cloneConsole 來建立克隆
    let result = _cloneConsole(styles[0]);
    result[val_1.SYM_CHALK] = _cloneChalk2(result[val_1.SYM_CHALK]);
    // 依序套用每個樣式（最後一個樣式會覆蓋前面的）
    for (let i = 1; i < styles.length; i++) {
        _applyChalkStyleCore2(result[val_1.SYM_CHALK], styles[i][val_1.SYM_CHALK]);
    }
    return result;
}
/**
 * @fixme: 這個函數目前沒有被實作完成，但是保留它，因為它可能在將來可能可以作為參考
 * @deprecated
 */
function _cloneChalk(target) {
    // @ts-ignore
    const stylesA = target._styles || [];
    const constructor = chalk_1.default.constructor;
    const newInstance = new constructor(target);
    const merged = newInstance;
    // @ts-ignore
    merged._styles = [...stylesA];
    return merged;
}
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
function _cloneChalk2(target) {
    // 建立新的 builder 函式，用於套用樣式
    // Create new builder function to apply styles
    const builder = (...arguments_) => (0, chalk_core_1.applyStyle)(builder, arguments_);
    // 設定原型鏈，使克隆的 Chalk 擁有目標 Chalk 的屬性和方法
    // Set prototype chain so cloned Chalk has target Chalk's properties and methods
    // builder.prototype = target;
    Object.setPrototypeOf(builder, target);
    // @ts-ignore
    if (target.__proto__)
        builder.__proto__ = target.__proto__;
    // 使用展開運算子複製樣式陣列，建立新的陣列實例（不共享參考）
    // Use spread operator to copy styles array, creating new array instance (no shared reference)
    builder._styles = [...target._styles];
    return builder;
}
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
function _isChalkSameStyleCore(a_styles, b_styles) {
    // 比較陣列長度相同且 JSON 字串化後內容相同
    // Compare array length same and JSON stringification content same
    return a_styles.length === b_styles.length && JSON.stringify(a_styles) === JSON.stringify(b_styles);
}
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
function _isChalkSameStyle(a, b) {
    return _isChalkSameStyleCore(a._styles, b._styles);
}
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
function _isChalkSameStyleLazy(a, b) {
    return _isChalkSameStyleCore((a[val_1.SYM_CHALK] || a)._styles, (b[val_1.SYM_CHALK] || b)._styles);
}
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
function _isChalkSame(a, b) {
    return a.level === b.level && a.enabled === b.enabled && a.hasGrey === b.hasGrey && _isChalkSameStyle(a, b);
}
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
function _isChalkSameLazy(a, b) {
    // 如果是 Console2，則取出其 SYM_CHALK；如果是 Chalk，則直接使用
    // If Console2, extract its SYM_CHALK; if Chalk, use directly
    // @ts-ignore
    return _isChalkSame(a[val_1.SYM_CHALK] || a, b[val_1.SYM_CHALK] || b);
}
//# sourceMappingURL=style-clone.js.map