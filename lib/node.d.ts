/**
 * Console2 核心模組
 *
 * 彩色化 Console 輸出的主要類別實現
 */
import { Console } from 'console';
import { IChalkOptions } from './types';
import { SYM_CHALK, SYM_CONSOLE, SYM_DATA } from './val';
import { IChalk, IOptions, IStyles, IConsoleWithStream, InspectOptions, ILevel, IWriteStream } from './types';
import { ICrossConsole } from './types/CrossConsole';
export * from './types';
/**
 * Console2 介面 - 擴展原生 Console 並包含 Chalk 樣式
 */
export interface Console2 extends IConsoleWithStream<Console>, IStyles, ICrossConsole {
    /** 可呼叫的函式 */
    (...argv: any[]): void;
    /**
     * 儲存原始 Console 實例的 Symbol
     *
     * 使用 Symbol.for('console') 建立，確保跨環境一致性
     *
     * @example
     * ```typescript
     * const logger = new Console2(console, { enabled: true });
     * // 取得原始 console 實例
     * console.log(logger[SYM_CONSOLE] === console); // true
     * ```
     */
    [SYM_CONSOLE]: IConsoleWithStream<Console> | Console2;
    /**
     * 儲存 Chalk 實例的 Symbol
     *
     * 使用 Symbol.for('chalk') 建立，用於儲存色彩樣式處理實例
     *
     * @example
     * ```typescript
     * const logger = new Console2();
     * // 存取 Chalk 實例
     * logger[SYM_CHALK].red('紅色文字');
     * logger[SYM_CHALK].bold('粗體文字');
     * ```
     */
    [SYM_CHALK]: IChalk;
    /**
     * 儲存選項資料的 Symbol
     *
     * 使用 Symbol.for('data') 建立，儲存所有 IOptions 配置
     *
     * @example
     * ```typescript
     * const logger = new Console2(console, { enabled: true, label: true });
     * // 存取選項資料
     * console.log(logger[SYM_DATA].enabled); // true
     * console.log(logger[SYM_DATA].label);   // true
     * ```
     */
    [SYM_DATA]: IOptions;
    /**
     * 簡單的斷言測試，驗證值是否為真；
     * 若為假則拋出 AssertionError；若有提供 message，會以 util.format() 格式化後作為錯誤訊息
     */
    assert(value: any, message?: string, ...optionalParams: any[]): void;
    /**
     * 當 stdout 是 TTY 時，清除 TTY；
     * stdout 不是 TTY 時此方法什麼都不做
     */
    clear(): void;
    /**
     * 維護各標籤專用的內部計數器，並將呼叫次數輸出到 stdout
     */
    count(label?: string): void;
    /**
     * 重置各標籤專用的內部計數器
     */
    countReset(label?: string): void;
    /**
     * debug 是 log 的別名
     */
    debug(message?: any, ...optionalParams: any[]): void;
    /**
     * 使用 util.inspect() 格式化並輸出物件；
     * 會繞過物件上自訂的 inspect() 方法
     */
    dir(obj: any, options?: InspectOptions): void;
    /**
     * 輸出 XML 格式化（此方法不會產生任何 XML）
     */
    dirxml(...data: any[]): void;
    /**
     * 輸出到 stderr 並換行
     */
    error(message?: any, ...optionalParams: any[]): void;
    /**
     * 增加後續行縮排兩格；
     * 若有提供標籤，會先輸出標籤且不增加縮排
     */
    group(...label: any[]): void;
    /**
     * group 的別名
     */
    groupCollapsed(): void;
    /**
     * 減少縮排
     */
    groupEnd(): void;
    /**
     * info 是 log 的別名
     */
    info(message?: any, ...optionalParams: any[]): void;
    /**
     * 輸出到 stdout 並換行
     */
    log(message?: any, ...optionalParams: any[]): void;
    /**
     * 將陣列格式化為表格輸出；
     * 非在檢視器 (inspector) 中使用時不顯示任何內容
     */
    table(tabularData: any, properties?: string[]): void;
    /**
     * 啟動計時器，可用來計算操作執行時間；
     * 計時器以唯一標籤識別
     */
    time(label?: string): void;
    /**
     * 停止先前啟動的計時器並將結果輸出到 stdout
     */
    timeEnd(label?: string): void;
    /**
     * 輸出堆疊追蹤：
     * 將 'Trace :' 與 util.format() 格式化的訊息及堆疊追蹤列印到 stderr
     */
    trace(message?: any, ...optionalParams: any[]): void;
    /**
     * warn 是 error 的別名
     */
    warn(message?: any, ...optionalParams: any[]): void;
    /** --- 僅限 inspector 模式 --- */
    /**
     * 啟動 JavaScript CPU 效能分析；
     * 非在檢視器 (inspector) 中使用時不顯示任何內容
     */
    profile(label?: string): void;
    /**
     * 停止目前的 JavaScript CPU 分析階段；
     * 並輸出報告到檢視器的 Profiles 面板
     */
    profileEnd(): void;
    /**
     * 在檢視器的 Timeline 面板新增带標籤的事件
     */
    timeStamp(label?: string): void;
}
/**
 * Console2 類別 - 彩色化 Console 輸出
 */
export declare class Console2 {
    /**
     * @param target - 目標 Console 實例，預設為全域 console
     * @param options - 選項設定
     */
    constructor(target?: Console2 | IConsoleWithStream<Console>, options?: IOptions);
    /** 取得 stdout 串流 */
    get _stdout(): IWriteStream;
    /** 取得 stderr 串流 */
    get _stderr(): IWriteStream;
    /**
     * 取得串流資訊
     * @returns 包含 stdout 和 stderr 的物件
     */
    getStream(): {
        _stdout: IWriteStream;
        _stderr: IWriteStream;
    };
    /**
     * 取得 Chalk 實例
     *
     * 回傳儲存的 Chalk 實例，用於色彩樣式處理
     *
     * @example
     * ```typescript
     * const logger = new Console2();
     * // 使用 Chalk 實例進行色彩處理
     * logger.chalk.red('紅色');
     * logger.chalk.blue('藍色');
     * logger.chalk.bold.underline('粗體底線');
     * ```
     */
    get chalk(): IChalk;
    /**
     * 設定 Chalk 實例
     *
     * 用於替換或更新 Chalk 實例
     *
     * @param value - 新的 Chalk 實例
     *
     * @example
     * ```typescript
     * import chalk from 'chalk';
     * const customChalk = chalk.constructor({ level: 2 });
     * const logger = new Console2();
     * logger.chalk = customChalk;
     * ```
     */
    set chalk(value: IChalk);
    /**
     * 取得目前色彩等級
     *
     * Chalk 的色彩等級：0 = 關閉, 1 = 基本, 2 = 256色, 3 = 真彩色
     *
     * @returns 色彩等級 (0-3)
     *
     * @example
     * ```typescript
     * const logger = new Console2();
     * console.log(logger.levelColor); // 預設取決於終端機能力
     * logger.levelColor = 2;          // 設定為 256 色模式
     * ```
     */
    get levelColor(): ILevel;
    /**
     * 設定色彩等級
     *
     * 設定 Chalk 的色彩輸出等級
     *
     * @param value - 色彩等級 (0-3)
     *
     * @example
     * ```typescript
     * const logger = new Console2();
     * logger.levelColor = 0; // 關閉色彩
     * logger.levelColor = 1; // 基本色彩 (8 種)
     * logger.levelColor = 2; // 256 色
     * logger.levelColor = 3; // 真彩色 (1677 萬色)
     * ```
     */
    set levelColor(value: ILevel);
    /** 取得色彩啟用狀態 */
    get enabledColor(): boolean;
    /** 設定色彩啟用狀態 */
    set enabledColor(value: boolean);
    /**
     * 取得 Chalk 選項
     *
     * 回傳 Chalk 的配置選項
     *
     * @returns Chalk 選項物件
     *
     * @example
     * ```typescript
     * const logger = new Console2(console, { chalkOptions: { level: 2 } });
     * console.log(logger.chalkOptions); // { level: 2 }
     * ```
     */
    get chalkOptions(): IChalkOptions;
    /**
     * 設定 Chalk 選項
     *
     * 用於更新 Chalk 的配置選項
     *
     * @param value - Chalk 選項物件
     *
     * @example
     * ```typescript
     * const logger = new Console2();
     * logger.chalkOptions = { level: 2, enabled: true };
     * ```
     */
    set chalkOptions(value: IChalkOptions);
    /**
     * 取得檢視選項
     *
     * 回傳 util.inspect 的配置選項
     *
     * @returns 檢視選項物件
     *
     * @example
     * ```typescript
     * const logger = new Console2(console, {
     *     inspectOptions: { colors: true, depth: 4 }
     * });
     * console.log(logger.inspectOptions); // { colors: true, depth: 4 }
     * ```
     */
    get inspectOptions(): InspectOptions;
    /**
     * 設定檢視選項
     *
     * 用於更新 util.inspect 的配置選項
     *
     * @param value - 檢視選項物件
     *
     * @example
     * ```typescript
     * const logger = new Console2();
     * logger.inspectOptions = { colors: true, depth: null };
     * ```
     */
    set inspectOptions(value: InspectOptions);
    /**
     * 設定檢視選項
     *
     * @param value - 檢視選項物件
     */
    setInspectOptions(value: InspectOptions): void;
    /**
     * 取得 debug 啟用狀態
     *
     * 控制是否輸出日誌訊息
     *
     * @returns 是否啟用
     *
     * @example
     * ```typescript
     * const logger = new Console2(console, { enabled: true });
     * console.log(logger.enabled); // true
     * ```
     */
    get enabled(): boolean;
    /**
     * 設定 debug 啟用狀態
     *
     * 設定是否輸出日誌訊息
     *
     * @param value - 啟用狀態
     *
     * @example
     * ```typescript
     * const logger = new Console2(console);
     * logger.enabled = false;  // 停用日誌輸出
     * logger.log('這不會輸出'); // 無輸出
     * logger.enabled = true;  // 啟用日誌輸出
     * logger.log('這會輸出');  // 正常輸出
     * ```
     */
    set enabled(value: boolean);
    /**
     * 設定選項
     *
     * 合併新選項到現有配置中
     *
     * @param options - 選項物件
     * @returns this 實例
     *
     * @example
     * ```typescript
     * const logger = new Console2(console, { enabled: true });
     * logger.setOptions({ label: true, time: true });
     * // 現在 logger 會顯示標籤和時間
     * ```
     */
    setOptions(options: IOptions): this;
    /**
     * 建立具有新選項的複製品
     *
     * 建立新的 Console2 實例，複製現有配置並合併新選項
     *
     * @param options - 新選項物件
     * @returns 新的 Console2 實例
     *
     * @example
     * ```typescript
     * const logger = new Console2(console, { enabled: true });
     * const childLogger = logger.withOptions({ label: true, time: true });
     *
     * // parent 保持不變
     * console.log(logger.enabled);   // true
     * console.log(logger.label);     // undefined
     *
     * // child 有新的選項
     * console.log(childLogger.enabled); // true (繼承)
     * console.log(childLogger.label);  // true (新設定)
     * ```
     */
    withOptions(options: IOptions): this;
    /**
     * 建立 Console2 實例的克隆
     *
     * 此方法建立一個新的可呼叫 Console2 實例
     *
     * @returns 新的 Console2 克隆實例
     *
     * @example
     * ```typescript
     * const logger = new Console2(console, { enabled: true });
     * const clone = logger._clone();
     * // clone 是一個新的可呼叫 Console2 實例
     * clone('hello'); // 輸出訊息
     * ```
     */
    protected _clone(): this;
    /**
     * 取得指定名稱的 Chalk 樣式屬性
     *
     * @param name - Chalk 樣式名稱
     * @returns 新的 Console2 實例
     */
    protected _chalkStyleProp(name: any): this;
    /**
     * 格式化日誌訊息
     *
     * @param format - 格式化字串
     * @param args - 格式化參數
     * @returns 格式化後的字串
     */
    protected _logFormat(format: any, ...args: any[]): string;
    /**
     * 輸出成功訊息（綠色）
     *
     * @param argv - 訊息參數
     */
    success(...argv: any[]): any;
    /**
     * 輸出確定訊息（淺綠色）
     *
     * @param argv - 訊息參數
     */
    ok(...argv: any[]): any;
    /**
     * 輸出失敗訊息（紅色）
     *
     * @param argv - 訊息參數
     */
    fail(...argv: any[]): any;
    /**
     * 格式化標籤
     *
     * @param data - 標籤資料
     * @returns 格式化後的標籤
     */
    protected _labelFormat(data: Parameters<IOptions["labelFormatFn"]>[0]): string;
    /**
     * 解析前綴
     *
     * @param data - 前綴資料
     * @returns 前綴字串，無前綴時為 undefined
     */
    protected _prefix(data: Parameters<IOptions["labelFormatFn"]>[0]): string;
    /**
     * 格式化錯誤參數
     *
     * @param argv - 參數陣列
     * @param name - 方法名稱
     * @param failBack - 備用方法名稱
     * @returns 處理後的參數
     */
    protected _logErrorArgv(argv: any[], name?: string, failBack?: string): {
        name: string;
        arr: any[];
    };
    /**
     * 格式化日誌參數
     *
     * @param argv - 參數陣列
     * @param name - 方法名稱
     * @param failBack - 備用方法名稱
     * @returns 處理後的參數
     */
    protected _logArgv(argv: any[], name?: string, failBack?: string): {
        name: string;
        arr: any[];
    };
    /**
     * 執行日誌輸出
     *
     * @param name - 日誌類型名稱
     * @param argv - 參數陣列
     * @param failBack - 備用方法名稱
     * @returns 日誌輸出結果
     */
    protected _log(name: string, argv: any[], failBack?: string): any;
    /**
     * 執行錯誤日誌輸出
     *
     * @param name - 日誌類型名稱
     * @param argv - 參數陣列
     * @param failBack - 備用方法名稱
     * @returns 錯誤日誌輸出結果
     */
    protected _logError(name: string, argv: any, failBack?: string): any;
    /**
     * 建立 Chalk 樣式方法
     *
     * @param name - Chalk 樣式名稱
     * @returns 包裝後的函式
     */
    protected _chalkStyleMethod(name: any): (this: Console2, ...argv: any[]) => Console2;
    /**
     * 格式化時間標籤
     *
     * @param data - 時間資料
     * @returns 格式化後的時間標籤
     */
    protected _time(data?: Parameters<IOptions["labelFormatFn"]>[0]): string;
}
export default Console2;
