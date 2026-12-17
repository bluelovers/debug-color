/**
 * 屬性填充模組
 *
 * 定義 Console 方法列表和屬性填充函式
 */
import { IFillProperty, IValueOfArray } from './types';
import { IMethods } from './types/CrossConsole';
/**
 * stdout 方法列表
 *
 * 輸出到標準輸出串流的方法
 */
export declare const methods_stdout: readonly ["debug", "info", "log"];
/**
 * 輸出方法列表
 *
 * 格式化輸出方法（如 table, dir）
 */
export declare const methods_output: readonly ["table", "dir", "dirxml"];
/**
 * 其他方法列表
 *
 * 輔助功能方法（如 group, time）
 */
export declare const methods_other: readonly ["clear", "group", "groupCollapsed", "groupEnd", "time", "timeEnd", "count"];
/**
 * 檢視器專用方法列表
 *
 * 僅在檢視器中可用的方法
 */
export declare const methods_inspector: readonly ["profile", "profileEnd", "timeStamp", "markTimeline", "timeline", "timelineEnd"];
/**
 * stderr 方法列表
 *
 * 輸出到標準錯誤串流的方法
 */
export declare const methods_stderr: readonly ["assert", "error", "trace", "warn", "exception"];
/**
 * 所有 Console 方法的合併列表
 */
export declare const methods: IMethods[];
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
export declare function fillProperty<T extends object = Console, P extends string[] = IMethods[], U extends (...argv: any) => any = (...argv: any) => void>(target?: T, ls?: P, fn?: U): T & IFillProperty<T, IValueOfArray<P>, U>;
export default fillProperty;
