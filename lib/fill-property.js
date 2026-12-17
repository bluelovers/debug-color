"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.methods = exports.methods_stderr = exports.methods_inspector = exports.methods_other = exports.methods_output = exports.methods_stdout = void 0;
exports.fillProperty = fillProperty;
/**
 * 空函式
 *
 * 用於填充不存在的 Console 方法
 */
function noop(...argv) { }
/**
 * stdout 方法列表
 *
 * 輸出到標準輸出串流的方法
 */
exports.methods_stdout = [
    "debug",
    "info",
    "log",
];
/**
 * 輸出方法列表
 *
 * 格式化輸出方法（如 table, dir）
 */
exports.methods_output = [
    "table",
    "dir",
    "dirxml",
];
/**
 * 其他方法列表
 *
 * 輔助功能方法（如 group, time）
 */
exports.methods_other = [
    "clear",
    "group",
    "groupCollapsed",
    "groupEnd",
    "time",
    "timeEnd",
    "count",
];
/**
 * 檢視器專用方法列表
 *
 * 僅在檢視器中可用的方法
 */
exports.methods_inspector = [
    "profile",
    "profileEnd",
    "timeStamp",
    "markTimeline",
    "timeline",
    "timelineEnd",
];
/**
 * stderr 方法列表
 *
 * 輸出到標準錯誤串流的方法
 */
exports.methods_stderr = [
    "assert",
    "error",
    "trace",
    "warn",
    "exception",
];
/**
 * 所有 Console 方法的合併列表
 */
exports.methods = [].concat(exports.methods_stdout, exports.methods_stderr, exports.methods_inspector, exports.methods_other, exports.methods_output);
/**
 * 填充目標物件的 Console 方法
 *
 * 為目標物件填入缺失的 Console 方法，若目標、方法列表或預設函式未提供，則使用預設值
 *
 * @param target - 目標物件，預設為 console
 * @param ls - 方法名稱列表，預設為所有 Console 方法
 * @param fn - 預設函式，預設為空函式
 * @returns 填充後的目標物件
 *
 * @example
 * // 基本用法：填充 console 的所有方法
 * import { fillProperty } from 'debug-color2';
 *
 * const myConsole = {};
 * const result = fillProperty(myConsole);
 * // myConsole now has all Console methods (log, info, error, warn, etc.)
 *
 * @example
 * // 指定特定方法列表
 * import { fillProperty, methods_stdout } from 'debug-color2';
 *
 * const customConsole = {};
 * fillProperty(customConsole, methods_stdout);
 * // customConsole only has: debug, info, log
 *
 * @example
 * // 自定義預設函式
 * import { fillProperty, methods_stderr } from 'debug-color2';
 *
 * const loggedConsole = {};
 * const logger = (msg) => console.log('[LOGGED]', msg);
 * fillProperty(loggedConsole, methods_stderr, logger);
 * // error, warn, trace, assert will use logger when called
 */
function fillProperty(target, ls, fn) {
    // @ts-ignore
    target !== null && target !== void 0 ? target : (target = console);
    // @ts-ignore
    ls !== null && ls !== void 0 ? ls : (ls = exports.methods);
    // @ts-ignore
    fn !== null && fn !== void 0 ? fn : (fn = noop);
    ls.forEach(function (method) {
        if (!(method in target)) {
            target[method] = fn;
        }
    });
    return target;
}
exports.default = fillProperty;
//# sourceMappingURL=fill-property.js.map