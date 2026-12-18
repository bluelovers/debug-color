"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports._logErrorArgv = _logErrorArgv;
exports._logArgv = _logArgv;
const tslib_1 = require("tslib");
const val_1 = require("../val");
const chalk_1 = tslib_1.__importDefault(require("chalk"));
const types_1 = require("../types");
const _time_1 = require("./_time");
const _logFormat_1 = require("./_logFormat");
const _labelFormat_1 = require("./_labelFormat");
const _prefix_1 = require("./_prefix");
const processPlatform_1 = require("../util/processPlatform");
/**
 * 格式化錯誤參數
 *
 * 錯誤專用的參數處理，實際處理邏輯委託給 _logArgv
 *
 * @param this - Console2 實例
 * @param argv - 參數陣列
 * @param name - 方法名稱
 * @param failBack - 備用方法名稱
 * @returns 處理後的參數
 *
 * @example
 * // _logErrorArgv 是錯誤專用的包裝函式
 *
 * // 實際上只是呼叫 _logArgv，但參數預設為 error
 * const result = _logErrorArgv.call(console2, [errorObj, message], 'error', 'error');
 * // 等同於：
 * const result = _logArgv.call(console2, [errorObj, message], 'error', 'error');
 */
function _logErrorArgv(argv, name = 'error', failBack = 'error') {
    var _a;
    return ((_a = this._logArgv) !== null && _a !== void 0 ? _a : _logArgv).call(this, argv, name, failBack);
}
/**
 * 格式化日誌參數
 *
 * 處理時間戳、標籤、色彩等格式化
 *
 * 處理流程：
 * 1. 使用 util.format 格式化輸入參數
 * 2. 套用 Chalk 樣式
 * 3. 根據設定依序加入前綴、時間戳和標籤
 * 4. 套用自定義顏色（若有的話）
 * 5. Windows 平台的特殊修復
 * 6. 回傳處理後的參數和目標方法名稱
 *
 * @param this - Console2 實例
 * @param argv - 參數陣列
 * @param name - 方法名稱
 * @param failBack - 備用方法名稱
 * @returns 處理後的參數物件
 *
 * @example
 * // 輸入：console2.log('Hello', { name: 'World' })
 *
 * // 處理流程：
 * // 1. util.format('Hello', { name: 'World' }) → 'Hello { name: \'World\' }'
 * // 2. 套用 Chalk 樣式 → 彩色文字
 * // 3. data.time 啟用時加入時間戳 → [14:30:25.123]
 * // 4. data.prefix 設定時加入前綴 → MY_APP（預設位置在時間戳之後）
 * // 5. data.label 啟用時加入標籤 → [MY_APP]
 * // 6. data.colors[log] 存在時套用自定義顏色
 * // 7. 需要時執行 Windows 修復
 *
 * // 輸出：{ name: 'log', arr: ['[14:30:25.123]', '[MY_APP]', 'Hello {...}'] }
 *
 * @example
 * // 自定義顏色範例：
 * const console2 = new Console2({
 *   colors: {
 *     log: 'blue',
 *     error: 'red',
 *     warn: 'yellow',
 *   }
 * });
 *
 * // 當調用 console2.log('msg') 時，所有輸出元素都會套用藍色
 */
function _logArgv(argv, name = 'log', failBack = 'log') {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    /** 使用 util.format 格式化所有傳入的參數 */
    let s = ((_a = this._logFormat) !== null && _a !== void 0 ? _a : _logFormat_1._logFormat).call(this, ...argv);
    /** 套用 Chalk 樣式到格式化後的字串 */
    let o = ((_b = this[val_1.SYM_CHALK]) !== null && _b !== void 0 ? _b : chalk_1.default)(s);
    let arr = [];
    let data = (_c = this[val_1.SYM_DATA]) !== null && _c !== void 0 ? _c : {};
    /** 解析前綴（未設定 prefix 或回傳空字串時不輸出） */
    let prefixRet;
    if (data.prefix) {
        prefixRet = ((_d = this._prefix) !== null && _d !== void 0 ? _d : _prefix_1._prefix).call(this, {
            name,
            argv,
            failBack,
        });
    }
    let prefixPosition = (_e = data.prefixPosition) !== null && _e !== void 0 ? _e : types_1.EnumPrefixPosition.afterTime;
    /** 前綴位置：時間戳之前 */
    if (prefixRet != null && prefixPosition === types_1.EnumPrefixPosition.beforeTime) {
        arr.push(prefixRet);
    }
    /** 如果啟用時間戳功能，則格式化時間並加入輸出 */
    if (data.time) {
        let ret = ((_f = this._time) !== null && _f !== void 0 ? _f : _time_1._time).call(this, {
            name,
            argv,
            failBack,
        });
        if (ret != null) {
            arr.push(ret);
        }
    }
    /** 前綴位置：時間戳之後（預設） */
    if (prefixRet != null && prefixPosition === types_1.EnumPrefixPosition.afterTime) {
        arr.push(prefixRet);
    }
    /** 如果啟用標籤功能，檢查標籤是否適用於此日誌類型 */
    if (data.label) {
        let _ok = true;
        /** 如果標籤是陣列格式且不包含當前日誌方法名稱，則跳過 */
        if (Array.isArray(data.label) && !data.label.includes(name)) {
            _ok = false;
        }
        if (_ok) {
            // @ts-ignore
            let ret = ((_g = this._labelFormat) !== null && _g !== void 0 ? _g : _labelFormat_1._labelFormat)({
                name,
                argv,
                failBack,
            });
            if (ret != null) {
                arr.push(ret);
            }
        }
    }
    /** 前綴位置：標籤之後、訊息之前 */
    if (prefixRet != null && prefixPosition === types_1.EnumPrefixPosition.afterLabel) {
        arr.push(prefixRet);
    }
    arr.push(o);
    /** 如果有為特定日誌方法設定自定義顏色，則套用該顏色到所有輸出元素 */
    if (arr.length && ((_h = data.colors) === null || _h === void 0 ? void 0 : _h[name])) {
        let c = data.colors[name];
        if (typeof c === 'string') {
            c = chalk_1.default[c];
        }
        arr = arr.map(v => c(v));
    }
    /**
     * Windows 平台的特殊修復：確保在粗體文字後正確重置樣式
     *
     * @FIXME fix bug on windows when after bold
     * https://github.com/chalk/chalk/issues/145#issuecomment-288985903
     */
    if ((0, processPlatform_1.processPlatform)() == 'win32' && this.enabledColor) {
        arr = arr.map(v => '\u001B[0m' + v + '\u001B[0m');
    }
    /** 如果目標方法不存在於原始 Console 中，則使用 failBack 方法 */
    if (!(name in this[val_1.SYM_CONSOLE])) {
        name = failBack;
    }
    return {
        name,
        arr,
    };
}
//# sourceMappingURL=_logArgv.js.map