/**
 * debug-color2 - 彩色化 Console 輸出的模組
 *
 * @version 1.3.2
 * @author bluelovers
 * @license ISC
 */

import { createFnChalkByConsole } from './lib/util';

export { InspectOptions } from 'util';

import { Console2 } from './lib/auto';

export * from './lib/types';

export { createChalkStyleLog, hasConsoleStream, isForceColor, isSupportsColor, createFnChalkByConsole, chalkByConsoleMaybe } from './lib/util';

export { Console2, Console2 as Console }

/** 預設的彩色 Console 實例 */
export const console = new Console2();

/** 使用 Chalk 搭配 Console 的便捷函數 */
export const chalkByConsole = createFnChalkByConsole(console);

export default console as Console2;
