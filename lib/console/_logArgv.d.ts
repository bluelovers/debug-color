import Console2 from '../node';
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
export declare function _logErrorArgv(this: Console2, argv: any[], name?: string, failBack?: string): {
    name: string;
    arr: any[];
};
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
export declare function _logArgv(this: Console2, argv: any[], name?: string, failBack?: string): {
    name: string;
    arr: any[];
};
