"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isForceColor = isForceColor;
exports.isNoColor = isNoColor;
exports.isSupportsColor = isSupportsColor;
exports.createFnChalkByConsole = createFnChalkByConsole;
exports.chalkByConsoleMaybe = chalkByConsoleMaybe;
exports._chalkByConsoleMaybeCore = _chalkByConsoleMaybeCore;
exports.createChalkStyleLog = createChalkStyleLog;
exports.hasConsoleStream = hasConsoleStream;
exports.arrayIncludes = arrayIncludes;
const tslib_1 = require("tslib");
const chalk_1 = tslib_1.__importDefault(require("chalk"));
const env_bool_1 = require("env-bool");
const val_1 = require("./val");
/**
 * 檢查是否強制啟用顏色輸出
 *
 * @param env - 環境變數物件
 * @returns 強制顏色等級
 */
function isForceColor(env) {
    if (typeof env === 'undefined' && typeof process !== 'undefined') {
        env = process.env;
    }
    let forceColor = env && (0, env_bool_1.envBool)(env.FORCE_COLOR, true);
    return forceColor;
}
/**
 * 檢查是否依 `NO_COLOR` 停用顏色輸出 (No Color)
 *
 * 環境變數 `NO_COLOR` 經 `env-bool` 解析為真值（如 `1`、`true`、`yes`、`on`）即停用顏色；
 * `FORCE_COLOR` 屬開發端覆寫，優先於 `NO_COLOR`
 *
 * @param env - 環境變數物件，預設取 `process.env`
 * @returns 是否應停用顏色輸出
 *
 * @example
 * ```typescript
 * import { isNoColor } from 'debug-color2/lib/util';
 *
 * isNoColor({ NO_COLOR: '1' }); // true
 * isNoColor({ NO_COLOR: '0' }); // false
 * ```
 */
function isNoColor(env) {
    if (typeof env === 'undefined' && typeof process !== 'undefined') {
        env = process.env;
    }
    let noColor = env && (0, env_bool_1.envBool)(env.NO_COLOR, true);
    return !!noColor;
}
/**
 * 檢查終端機是否支援顏色
 *
 * @returns 顏色支援等級
 */
function isSupportsColor() {
    return chalk_1.default.supportsColor.level;
}
/**
 * 建立一個回調函數，可存取 Console 的 Chalk 實例
 *
 * 此函數返回一個高階函數，用於在回調中存取 Console2 實例的 Chalk 實例
 *
 * @param console - Console2 實例
 * @returns 回調函數
 *
 * @example
 * ```typescript
 * import { createFnChalkByConsole } from 'debug-color2/lib/util';
 * import { Console2 } from 'debug-color2/lib/node';
 *
 * const console2 = new Console2();
 * const chalkFn = createFnChalkByConsole(console2);
 *
 * // 在回調中存取 chalk 和 console2
 * const result = chalkFn((chalk, _console) => {
 *     return chalk.red('Hello World');
 * });
 * ```
 */
function createFnChalkByConsole(console) {
    return function chalkByConsole(cb, 
    // @ts-ignore
    _console = console) {
        return cb(_chalkByConsoleMaybeCore(_console), _console);
    };
}
/**
 * 取得 Chalk 實例，若無 Console2 實例則回退到預設 chalk
 *
 * 此函數提供了一個安全取得 Chalk 實例的方式，若傳入的 Console2 實例不存在 Chalk，則使用預設的 chalk
 *
 * @param console - Console2 實例（可選）
 * @returns Chalk 實例
 *
 * @example
 * ```typescript
 * import { chalkByConsoleMaybe } from 'debug-color2/lib/util';
 * import { Console2 } from 'debug-color2/lib/node';
 *
 * // 有 Console2 實例的情況
 * const console2 = new Console2();
 * const chalk1 = chalkByConsoleMaybe(console2); // 使用 console2.chalk
 *
 * // 沒有 Console2 實例的情況
 * const chalk2 = chalkByConsoleMaybe(); // 使用預設的 chalk
 * ```
 */
function chalkByConsoleMaybe(console) {
    var _a;
    return (_a = _chalkByConsoleMaybeCore(console)) !== null && _a !== void 0 ? _a : chalk_1.default;
}
/**
 * 嘗試從 Console2 實例取得 Chalk 實例（核心函式）
 *
 * 此函式嘗試從 Console2 實例中取得關聯的 Chalk 實例，
 * 若 Console2 沒有設定 Chalk，則嘗試取得其 chalk 屬性
 *
 * 處理流程：
 * 1. 嘗試從 SYM_CHALK 符號取得 Chalk 實例
 * 2. 若無，則嘗試從 console.chalk 屬性取得
 * 3. 若都沒有，回傳 undefined
 *
 * @param console - Console2 實例
 * @returns Chalk 實例（若存在）
 *
 * @example
 * ```typescript
 * import { Console2 } from 'debug-color2';
 * import { _chalkByConsoleMaybeCore } from 'debug-color2/lib/util';
 *
 * const console = new Console2();
 * const chalk = _chalkByConsoleMaybeCore(console);
 * // 取得與 console 關聯的 Chalk 實例
 * ```
 */
function _chalkByConsoleMaybeCore(console) {
    var _a;
    return (_a = console === null || console === void 0 ? void 0 : console[val_1.SYM_CHALK]) !== null && _a !== void 0 ? _a : console === null || console === void 0 ? void 0 : console.chalk;
}
/**
 * 建立一個具有 Chalk 風格的日誌函數
 *
 * @param console - Console2 實例
 * @param name - 方法名稱
 * @param failBack - 失敗時回退的方法名稱
 * @returns 風格化日誌函數
 */
function createChalkStyleLog(console, name, failBack = 'log') {
    if (!name || typeof name !== 'string' || name in console) {
        throw TypeError(`name is not allow in target console`);
    }
    if (!failBack || typeof failBack !== 'string' || failBack in console) {
        throw TypeError(`failBack is not allow in target console`);
    }
    // @ts-ignore
    if (typeof console._log !== 'function') {
        throw TypeError(`input console not a Console2 like object`);
    }
    return function chalkStyleLog(...argv) {
        // @ts-ignore
        return console._log(name, argv, failBack);
    };
}
/**
 * 檢查目標物件是否具有 Console 串流（_stdout, _stderr）
 *
 * @param target - 目標物件
 * @returns 是否具有串流
 */
function hasConsoleStream(target) {
    return !!(target._stdout && target._stderr);
}
/**
 * 檢查陣列是否包含指定值
 *
 * @param arr - 陣列
 * @param value - 要檢查的值
 * @returns 是否包含
 */
function arrayIncludes(arr, value) {
    return arr.includes(value);
}
//# sourceMappingURL=util.js.map