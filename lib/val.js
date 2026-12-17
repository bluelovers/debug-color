"use strict";
/**
 * 數值與常數模組
 *
 * 定義 Symbols 和預設色彩配置
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.defaultColors = exports.SYM_THIS = exports.SYM_DATA = exports.SYM_EVENT = exports.SYM_CONSOLE = exports.SYM_CHALK = exports.SYM_DEBUG_CONSOLE = void 0;
/**
 * 用於儲存 Debug Console 實例的 Symbol
 *
 * @example
 * ```typescript
 * // 使用 Symbol.for 確保跨環境一致性
 * const sym = Symbol.for('DebugConsole');
 * console.log(sym === SYM_DEBUG_CONSOLE); // true
 * ```
 */
exports.SYM_DEBUG_CONSOLE = Symbol.for('DebugConsole');
/**
 * 用於儲存 Chalk 實例的 Symbol
 *
 * 使用 Symbol.for('chalk') 建立，確保與 Chalk 庫的 Symbol 相容
 *
 * @example
 * ```typescript
 * // 存取 Chalk 實例
 * const logger = new Console2();
 * const chalk = logger[SYM_CHALK];
 * chalk.red('紅色文字');
 * ```
 */
exports.SYM_CHALK = Symbol.for('chalk');
/**
 * 用於儲存原始 Console 實例的 Symbol
 *
 * 使用 Symbol.for('console') 建立
 *
 * @example
 * ```typescript
 * // 取得原始 console
 * const logger = new Console2(console);
 * const originalConsole = logger[SYM_CONSOLE];
 * console.log(originalConsole === console); // true
 * ```
 */
exports.SYM_CONSOLE = Symbol.for('console');
/**
 * 用於儲存事件資料的 Symbol
 *
 * @example
 * ```typescript
 * // 用於內部事件處理
 * const logger = new Console2();
 * logger[SYM_EVENT] = { type: 'log', timestamp: Date.now() };
 * ```
 */
exports.SYM_EVENT = Symbol.for('event');
/**
 * 用於儲存選項資料（IOptions 配置）的 Symbol
 *
 * 使用 Symbol.for('data') 建立
 *
 * @example
 * ```typescript
 * // 存取選項資料
 * const logger = new Console2(console, { enabled: true, label: true });
 * const options = logger[SYM_DATA];
 * console.log(options.enabled); // true
 * console.log(options.label);  // true
 * ```
 */
exports.SYM_DATA = Symbol.for('data');
/**
 * 用於儲存 this 參考的 Symbol
 *
 * @example
 * ```typescript
 * // 用於綁定方法的 this 上下文
 * const logger = new Console2();
 * logger[SYM_THIS] = logger;
 * ```
 */
exports.SYM_THIS = Symbol.for('console.this');
/**
 * 預設色彩配置：定義各日誌類型的預設色彩
 */
exports.defaultColors = {
    error: 'red',
    exception: 'red',
    warn: 'red',
    fail: 'red',
    info: 'cyan',
    debug: 'cyan',
    success: 'green',
    ok: 'green',
};
//# sourceMappingURL=val.js.map