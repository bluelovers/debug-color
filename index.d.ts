/**
 * debug-color2 - 彩色化 Console 輸出的模組
 * Colorize console.log output with customizable styles
 *
 * @module debug-color2
 * @version 1.3.2
 * @author bluelovers
 * @license ISC
 */
export { InspectOptions } from 'util';
import { Console2 } from './lib/auto';
export * from './lib/types';
export { createChalkStyleLog, hasConsoleStream, isForceColor, isSupportsColor, createFnChalkByConsole, chalkByConsoleMaybe } from './lib/util';
export { Console2, Console2 as Console };
/**
 * 預設的彩色 Console 實例
 * Default colorized console instance
 */
export declare const console: Console2;
/**
 * 使用 Chalk 搭配 Console 的便捷函數
 * Convenience function to use Chalk with Console
 */
export declare const chalkByConsole: <R, C extends Console2 = Console2>(cb: (chalk: C["chalk"], _console: C) => R, _console?: C) => R;
declare const _default: Console2;
export default _default;
