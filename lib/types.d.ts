/**
 * 類型定義模組
 *
 * @created 2020/6/11
 */
import { Chalk, Level, ChalkOptions, Chalk as IChalk, Level as ILevel, ChalkOptions as IChalkOptions } from 'chalk';
import { Dayjs } from 'dayjs';
import { InspectOptions } from "util";
export type { InspectOptions } from 'util';
/** Chalk 類型 */
export type { Chalk, Level, ChalkOptions };
/** Chalk 介面 */
export type { IChalk, ILevel, IChalkOptions };
import IWriteStream = NodeJS.WriteStream;
import { ICrossConsole, IMethods } from './types/CrossConsole';
/** 寫入串流介面 */
export type { IWriteStream };
/**
 * 僅用於避開 TypeScript 型別錯誤（補齊執行期屬性）
 */
export interface IChalkRuntime extends IChalk {
    _styles?: {
        open: string;
        close: string;
        closeRe: RegExp;
    }[];
    hasGrey?: boolean;
}
/**
 * 選項顏色屬性名稱
 */
export type IOptionsColorsProp = 'debug' | 'error' | 'info' | 'log' | 'trace' | 'warn' | 'success' | 'ok' | 'exception' | 'fail';
/**
 * 樣式函數名稱
 */
export type IStylesFnNames = 'rgb' | 'hsl' | 'hsv' | 'hwb' | 'bgHex' | 'bgKeyword' | 'bgRgb' | 'bgHsl' | 'bgHsv' | 'bgHwb' | 'hex' | 'keyword';
/**
 * 樣式顏色名稱（排除函數名稱）
 */
export type IStylesColorNames = Exclude<keyof IStyles, IStylesFnNames>;
/**
 * 樣式介面 - 定義所有可用的 Chalk 樣式方法
 *
 * @interface IStyles
 */
export interface IStyles {
    /** RGB 顏色 */
    rgb(r: number, g: number, b: number): this;
    /** HSL 顏色 */
    hsl(h: number, s: number, l: number): this;
    /** HSV 顏色 */
    hsv(h: number, s: number, v: number): this;
    /** HWB 顏色 */
    hwb(h: number, w: number, b: number): this;
    /** 背景 HEX 顏色 */
    bgHex(color: string): this;
    /** 背景關鍵字顏色 */
    bgKeyword(color: string): this;
    /** 背景 RGB 顏色 */
    bgRgb(r: number, g: number, b: number): this;
    /** 背景 HSL 顏色 */
    bgHsl(h: number, s: number, l: number): this;
    /** 背景 HSV 顏色 */
    bgHsv(h: number, s: number, v: number): this;
    /** 背景 HWB 顏色 */
    bgHwb(h: number, w: number, b: number): this;
    /** HEX 顏色 */
    hex(color: string): this;
    /** 關鍵字顏色 */
    keyword(color: string): this;
    /** 重置樣式 */
    readonly reset: this;
    /** 粗體 */
    readonly bold: this;
    /** 模糊 */
    readonly dim: this;
    /** 斜體 */
    readonly italic: this;
    /** 底線 */
    readonly underline: this;
    /** 反轉 */
    readonly inverse: this;
    /** 隱藏 */
    readonly hidden: this;
    /** 刪除線 */
    readonly strikethrough: this;
    /** 可見 */
    readonly visible: this;
    /** 黑色 */
    readonly black: this;
    /** 紅色 */
    readonly red: this;
    /** 綠色 */
    readonly green: this;
    /** 黃色 */
    readonly yellow: this;
    /** 藍色 */
    readonly blue: this;
    /** 洋紅色 */
    readonly magenta: this;
    /** 青色 */
    readonly cyan: this;
    /** 白色 */
    readonly white: this;
    /** 灰色 */
    readonly gray: this;
    /** 灰色（英式） */
    readonly grey: this;
    /** 亮黑色 */
    readonly blackBright: this;
    /** 亮紅色 */
    readonly redBright: this;
    /** 亮綠色 */
    readonly greenBright: this;
    /** 亮黃色 */
    readonly yellowBright: this;
    /** 亮藍色 */
    readonly blueBright: this;
    /** 亮洋紅色 */
    readonly magentaBright: this;
    /** 亮青色 */
    readonly cyanBright: this;
    /** 亮白色 */
    readonly whiteBright: this;
    /** 背景黑色 */
    readonly bgBlack: this;
    /** 背景紅色 */
    readonly bgRed: this;
    /** 背景綠色 */
    readonly bgGreen: this;
    /** 背景黃色 */
    readonly bgYellow: this;
    /** 背景藍色 */
    readonly bgBlue: this;
    /** 背景洋紅色 */
    readonly bgMagenta: this;
    /** 背景青色 */
    readonly bgCyan: this;
    /** 背景白色 */
    readonly bgWhite: this;
    /** 背景亮黑色 */
    readonly bgBlackBright: this;
    /** 背景亮紅色 */
    readonly bgRedBright: this;
    /** 背景亮綠色 */
    readonly bgGreenBright: this;
    /** 背景亮黃色 */
    readonly bgYellowBright: this;
    /** 背景亮藍色 */
    readonly bgBlueBright: this;
    /** 背景亮洋紅色 */
    readonly bgMagentaBright: this;
    /** 背景亮青色 */
    readonly bgCyanBright: this;
    /** 背景亮白色 */
    readonly bgWhiteBright: this;
}
/**
 * prefix 輸出位置
 *
 * 決定前綴相對於時間戳與標籤的輸出時機
 */
export declare enum EnumPrefixPosition {
    /** 時間戳之前 */
    beforeTime = "before-time",
    /** 時間戳之後、標籤之前（預設） */
    afterTime = "after-time",
    /** 標籤之後、訊息之前 */
    afterLabel = "after-label"
}
/**
 * 選項介面 - Console2 的配置選項
 *
 * 用於配置 Console2 實例的各種選項
 *
 * @interface IOptions
 *
 * @example
 * // 基本用法：創建啟用所有功能的 Console2 實例
 * import { Console2 } from 'debug-color2';
 *
 * const console2 = new Console2(console, {
 *   enabled: true,      // 啟用日誌輸出
 *   label: true,        // 顯示標籤（如 [LOG], [ERROR]）
 *   time: true,         // 顯示時間戳
 *   timeFormat: '[HH:mm:ss.SSS]',  // 時間格式
 * });
 *
 * @example
 * // 自定義顏色和標籤
 * const console2 = new Console2(console, {
 *   enabled: true,
 *   label: ['log', 'error', 'warn'],  // 只為這些方法顯示標籤
 *   colors: {
 *     log: 'cyan',       // log 方法使用青色
 *     error: 'red',      // error 方法使用紅色
 *     warn: 'yellow',    // warn 方法使用黃色
 *     success: 'green',  // success 方法使用綠色
 *   },
 * });
 *
 * @example
 * // 自定義時間和標籤格式化函數
 * const console2 = new Console2(console, {
 *   time: true,
 *   timeFormatFn: (data) => {
 *     // 自定義時間格式
 *     return `[${data.date.format('YYYY-MM-DD HH:mm:ss')}]`;
 *   },
 *   labelFormatFn: (data) => {
 *     // 自定義標籤格式
 *     return `[${data.name.toUpperCase()}]`;
 *   },
 * });
 */
export interface IOptions {
    /**
     * 啟用或停用日誌顯示
     *
     * 當設為 false 時，所有日誌輸出都會被忽略
     *
     * @default true
     *
     * @example
     * // 啟用日誌（預設）
     * const console2 = new Console2(console, { enabled: true });
     * console2.log('This will be shown');  // ✓ 輸出
     *
     * @example
     * // 停用日誌
     * const console2 = new Console2(console, { enabled: false });
     * console2.log('This will NOT be shown');  // ✗ 不輸出
     */
    enabled?: boolean;
    /**
     * 顯示標籤字串
     *
     * 可設為 true（所有方法）、false（不顯示）、或字串陣列（指定方法）
     *
     * @default false
     *
     * @example
     * // 為所有方法顯示標籤
     * const console2 = new Console2(console, { label: true });
     * console2.log('Hello');   // [LOG] Hello
     * console2.error('Error'); // [ERROR] Error
     *
     * @example
     * // 只為特定方法顯示標籤
     * const console2 = new Console2(console, { label: ['log', 'error'] });
     * console2.log('Hello');    // [LOG] Hello
     * console2.error('Error'); // [ERROR] Error
     * console2.warn('Warning'); // Warning (no label)
     *
     * @example
     * // 不顯示標籤
     * const console2 = new Console2(console, { label: false });
     * console2.log('Hello');  // Hello (no label)
     */
    label?: boolean | string[];
    /**
     * 輸出前綴
     *
     * 設定後於每筆日誌輸出指定前綴；字串直接輸出，函式則以日誌上下文（name / argv / failBack）產生前綴，
     * 回傳空字串時不輸出前綴；未設定時不輸出
     *
     * @default undefined
     *
     * @example
     * // 字串前綴
     * const console2 = new Console2(console, { prefix: 'MY_APP' });
     * console2.log('Hello');  // MY_APP Hello
     *
     * @example
     * // 依日誌方法動態產生前綴
     * const console2 = new Console2(console, {
     *   prefix: (data) => data.name === 'error' ? '!!' : '',
     * });
     * console2.error('Boom');  // !! Boom
     * console2.log('Hi');      // Hi（回傳空字串不輸出前綴）
     */
    prefix?: string | ((data: Parameters<IOptions["labelFormatFn"]>[0]) => string);
    /**
     * prefix 輸出位置
     *
     * 僅在 prefix 有設定時生效
     *
     * @default EnumPrefixPosition.afterTime
     *
     * @example
     * import { EnumPrefixPosition } from 'debug-color2/lib/types';
     *
     * const console2 = new Console2(console, {
     *   time: true,
     *   prefix: 'MY_APP',
     *   prefixPosition: EnumPrefixPosition.beforeTime,
     * });
     * console2.log('Hello');  // MY_APP [14:30:25.123] Hello
     */
    prefixPosition?: EnumPrefixPosition;
    /**
     * 顯示時間標籤
     *
     * 是否在輸出前方顯示時間戳
     *
     * @default false
     *
     * @example
     * // 啟用時間戳
     * const console2 = new Console2(console, { time: true });
     * console2.log('Hello');  // [14:30:25.123] Hello
     *
     * @example
     * // 停用時間戳（預設）
     * const console2 = new Console2(console, { time: false });
     * console2.log('Hello');  // Hello
     */
    time?: boolean;
    /**
     * 允許自定義時間格式
     *
     * 使用 Dayjs 的時間格式語法，最外層 `[...]` 方括號會原樣保留輸出
     *
     * @default '[HH:mm:ss.SSS]'
     *
     * @example
     * // 簡單格式
     * const console2 = new Console2(console, { time: true, timeFormat: '[HH:mm:ss]' });
     * console2.log('Test');  // [14:30:25] Test
     *
     * @example
     * // 完整日期時間格式
     * const console2 = new Console2(console, { time: true, timeFormat: '[YYYY-MM-DD HH:mm:ss]' });
     * console2.log('Test');  // [2024-01-15 14:30:25] Test
     *
     * @example
     * // 只顯示時分
     * const console2 = new Console2(console, { time: true, timeFormat: '[HH:mm]' });
     * console2.log('Test');  // [14:30] Test
     *
     * @see https://day.js.org/docs/display/format Dayjs 格式語法
     */
    timeFormat?: string;
    /**
     * 自定義時間格式函數
     *
     * 允許完全自定義時間戳的生成邏輯
     *
     * @param data - 包含 Dayjs 和 failBackTimeFormat 的物件
     * @returns 格式化後的字串
     *
     * @example
     * // 使用自定義函數
     * const console2 = new Console2(console, {
     *   time: true,
     *   timeFormatFn: (data) => {
     *     // data.date = Dayjs 實例
     *     // data.failBackTimeFormat = 預設格式字串
     *     // data.name = 方法名稱
     *     return `[${data.date.format('YYYY-MM-DD')}]`;
     *   },
     * });
     * console2.log('Test');  // [2024-01-15] Test
     *
     * @example
     * // 根據方法名稱動態生成時間格式
     * const console2 = new Console2(console, {
     *   time: true,
     *   timeFormatFn: (data) => {
     *     if (data.name === 'error') {
     *       return `[${data.date.format('YYYY-MM-DD HH:mm:ss.SSS')}]`;
     *     }
     *     return `[${data.date.format('HH:mm:ss')}]`;
     *   },
     * });
     */
    timeFormatFn?<T extends unknown[]>(data: Parameters<IOptions["labelFormatFn"]>[0] & {
        failBackTimeFormat: string;
        date: Dayjs;
    }): string;
    /**
     * 允許自定義標籤格式
     *
     * 允許完全自定義標籤的生成邏輯
     *
     * @param data - 標籤格式資料
     * @returns 格式化後的標籤字串
     *
     * @example
     * // 自定義標籤格式函數
     * const console2 = new Console2(console, {
     *   label: true,
     *   labelFormatFn: (data) => {
     *     // data.name = 方法名稱（如 'log', 'error'）
     *     // data.argv = 傳入的參數陣列
     *     // data.failBack = 備用方法名稱
     *     return `[${data.name.toUpperCase()}]`;
     *   },
     * });
     * console2.log('Hello');  // [LOG] Hello
     * console2.error('Error');  // [ERROR] Error
     *
     * @example
     * // 根據參數動態生成標籤
     * const console2 = new Console2(console, {
     *   label: true,
     *   labelFormatFn: (data) => {
     *     if (data.argv && data.argv.length > 0 && typeof data.argv[0] === 'string') {
     *       return `[${data.argv[0].toUpperCase()}]`;
     *     }
     *     return `[${data.name.toUpperCase()}]`;
     *   },
     * });
     */
    labelFormatFn?<T extends unknown[]>(data: {
        name: string;
        argv?: T;
        failBack: string;
    }): string;
    /**
     * 設定預設的 inspectOptions
     *
     * 用於配置 util.inspect 的選項
     *
     * @see https://nodejs.org/api/util.html#utilinspectoptions-object
     *
     * @example
     * // 自定義 inspect 選項
     * const console2 = new Console2(console, {
     *   inspectOptions: {
     *     colors: true,        // 啟用顏色
     *     depth: 3,            // 顯示深度
     *     showHidden: true,   // 顯示隱藏屬性
     *     compact: true,      // 緊湊格式
     *   },
     * });
     */
    inspectOptions?: InspectOptions;
    /**
     * Chalk 選項
     *
     * 用於配置 Chalk 的選項（如是否啟用顏色）
     *
     * @example
     * // 啟用顏色輸出
     * import chalk from 'chalk';
     *
     * const console2 = new Console2(console, {
     *   chalkOptions: {
     *     level: chalk.Level.All,  // 啟用所有顏色
     *   },
     * });
     *
     * @example
     * // 停用顏色輸出
     * const console2 = new Console2(console, {
     *   chalkOptions: {
     *     level: 0,  // 停用顏色
     *   },
     * });
     *
     * @see https://github.com/chalk/chalk#chalksupported-output-levels Chalk 等級說明
     */
    chalkOptions?: ChalkOptions;
    /**
     * 設定顏色樣式
     *
     * 為不同的日誌方法設定自定義顏色
     *
     * @example
     * // 基本用法：使用預設顏色名稱
     * const console2 = new Console2(console, {
     *   colors: {
     *     log: 'cyan',      // log 方法使用青色
     *     error: 'red',     // error 方法使用紅色
     *     warn: 'yellow',   // warn 方法使用黃色
     *     info: 'blue',     // info 方法使用藍色
     *     debug: 'gray',    // debug 方法使用灰色
     *     success: 'green', // success 方法使用綠色
     *     ok: 'green',      // ok 方法使用綠色
     *     fail: 'red',      // fail 方法使用紅色
     *   },
     * });
     *
     * @example
     * // 使用 Chalk 函式（需要參數的樣式）
     * const console2 = new Console2(console, {
     *   colors: {
     *     log: chalk.rgb(0, 255, 0),      // 自定義 RGB 顏色
     *     error: chalk.hex('#FF0000'),    // 自定義 HEX 顏色
     *     warn: chalk.hsl(60, 100, 50),  // 自定義 HSL 顏色
     *   },
     * });
     *
     * @example
     * // 使用組合樣式
     * const console2 = new Console2(console, {
     *   colors: {
     *     log: chalk.bold.green,  // 粗體 + 綠色
     *     error: chalk.bold.red.bgWhite,  // 粗體 + 紅色 + 白底
     *   },
     * });
     *
     * @example
     * // 為自定義方法設定顏色
     * const console2 = new Console2(console, {
     *   colors: {
     *     myLog: 'magenta',  // 自定義方法顏色
     *   },
     * });
     */
    colors?: Record<IOptionsColorsProp | string, Chalk | IChalkLike | IStylesColorNames>;
    /**
     * 檢查是否為 Node.js console
     *
     * 設定是否使用 Node.js 的串流輸出
     *
     * @default true
     *
     * @example
     * // 使用 Node.js 串流（預設）
     * const console2 = new Console2(console, { stream: true });
     * // 輸出到 stdout/stderr
     *
     * @example
     * // 停用串流模式
     * const console2 = new Console2(console, { stream: false });
     * // 不使用 Node.js 串流
     */
    readonly stream?: boolean;
}
/**
 * 類似 Chalk 的函式介面
 *
 * @interface IChalkLike
 */
export interface IChalkLike {
    /** 單一參數 */
    (string: any): string;
    /** 帶額外參數 */
    (string: any, ...argv: any[]): string;
    /** 可變參數 */
    (...argv: any[]): string;
}
/**
 * 具有串流的 Console 介面
 *
 * @type IConsoleWithStream
 */
export type IConsoleWithStream<T extends object = Console> = T & {
    /** 標準輸出串流 */
    _stdout?: IWriteStream;
    /** 標準錯誤串流 */
    _stderr?: IWriteStream;
};
/**
 * 排除函數名稱的樣式名稱
 *
 * @type IStylesNameWithoutFn
 */
export type IStylesNameWithoutFn = Exclude<keyof IStyles, IStylesFnNames>;
/**
 * 樣式名稱陣列（排除函數）
 *
 * @type IStylesNamesWithoutFn
 */
export type IStylesNamesWithoutFn = IStylesNameWithoutFn[];
/**
 * 填充屬性的類型
 *
 * @type IFillProperty
 */
export type IFillProperty<T, P extends string, U> = Record<Exclude<IMethods, keyof T>, U>;
/**
 * 取得陣列元素類型
 *
 * @type IValueOfArray
 */
export type IValueOfArray<T extends any[]> = T extends (infer U)[] ? U : never;
/**
 * 自動填充屬性的類型（用於 Console）
 *
 * @type IFillPropertyAuto
 */
export type IFillPropertyAuto<T extends Console> = Pick<ICrossConsole, Exclude<IMethods, keyof T>>;
