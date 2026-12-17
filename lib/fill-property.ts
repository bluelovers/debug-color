/**
 * 屬性填充模組
 *
 * 定義 Console 方法列表和屬性填充函式
 */
import { IFillProperty, IFillPropertyAuto, IValueOfArray } from './types';
import { IMethods } from './types/CrossConsole';

/**
 * 空函式
 *
 * 用於填充不存在的 Console 方法
 */
function noop(...argv): void {}

/**
 * stdout 方法列表
 *
 * 輸出到標準輸出串流的方法
 */
export const methods_stdout = [

	"debug",

	"info",
	"log",

] as const;

/**
 * 輸出方法列表
 *
 * 格式化輸出方法（如 table, dir）
 */
export const methods_output = [

	"table",

	"dir",
	"dirxml",

] as const;

/**
 * 其他方法列表
 *
 * 輔助功能方法（如 group, time）
 */
export const methods_other = [

	"clear",

	"group",
	"groupCollapsed",
	"groupEnd",

	"time",
	"timeEnd",

	"count",

] as const;

/**
 * 檢視器專用方法列表
 *
 * 僅在檢視器中可用的方法
 */
export const methods_inspector = [
	"profile",
	"profileEnd",
	"timeStamp",
	"markTimeline",

	"timeline",
	"timelineEnd",
] as const;

/**
 * stderr 方法列表
 *
 * 輸出到標準錯誤串流的方法
 */
export const methods_stderr = [
	"assert",
	"error",
	"trace",
	"warn",

	"exception",
] as const;

/** 取得物件值的類型 */
type ValueOf<T> = Exclude<T[keyof T], number | Function>;

/**
 * 所有 Console 方法的合併列表
 */
export const methods = [].concat(
		methods_stdout,
		methods_stderr,
		methods_inspector,
		methods_other,
		methods_output,
	) as (
		ValueOf<typeof methods_stdout>
		| ValueOf<typeof methods_stderr>
		| ValueOf<typeof methods_inspector>
		| ValueOf<typeof methods_other>
		| ValueOf<typeof methods_output>
		)[] as IMethods[]
;

/**
 * 填充目標物件的 Console 方法
 *
 * 為目標物件填入缺失的 Console 方法，若目標、方法列表或預設函式未提供，則使用預設值
 *
 * @param target - 目標物件，預設為 console / Target object, defaults to console
 * @param ls - 方法名稱列表，預設為所有 Console 方法 / List of method names, defaults to all Console methods
 * @param fn - 預設函式，預設為空函式 / Default function, defaults to noop
 * @returns 填充後的目標物件 / Filled target object
 *
 * @example
 * // 基本用法：填充 console 的所有方法
 * // Basic usage: fill all console methods
 * import { fillProperty } from 'debug-color2';
 *
 * const myConsole = {};
 * const result = fillProperty(myConsole);
 * // myConsole now has all Console methods (log, info, error, warn, etc.)
 *
 * @example
 * // 指定特定方法列表
 * // Specify specific method list
 * import { fillProperty, methods_stdout } from 'debug-color2';
 *
 * const customConsole = {};
 * fillProperty(customConsole, methods_stdout);
 * // customConsole only has: debug, info, log
 *
 * @example
 * // 自定義預設函式
 * // Custom default function
 * import { fillProperty, methods_stderr } from 'debug-color2';
 *
 * const loggedConsole = {};
 * const logger = (msg) => console.log('[LOGGED]', msg);
 * fillProperty(loggedConsole, methods_stderr, logger);
 * // error, warn, trace, assert will use logger when called
 */
export function fillProperty<T extends object = Console, P extends string[] = IMethods[], U extends (...argv: any) => any = (...argv: any) => void>(target?: T,
	ls?: P,
	fn?: U,
): T & IFillProperty<T, IValueOfArray<P>, U>
{
	// @ts-ignore
	target ??= console;
	// @ts-ignore
	ls ??= methods;
	// @ts-ignore
	fn ??= noop;

	ls.forEach(function (method)
	{
		if (!(method in target))
		{
			target[method as string] = fn;
		}
	});

	return target as any
}

export default fillProperty;
