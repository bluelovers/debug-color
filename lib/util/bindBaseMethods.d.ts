/**
 * Console2 方法綁定工具
 *
 * 用於將 Console2 的方法綁定到正確的 this 上下文
 *
 * @created 2021/7/10
 */
/**
 * 設定綁定的 this 上下文
 *
 * 透過 Object.defineProperty 為目標函式設定一個非可列舉的屬性，用於儲存綁定的 Console2 實例
 *
 * @param target - 目標函式
 * @param me - Console2 實例
 * @returns 設定後的函式
 *
 * @example
 * // setBindThis 使用 Object.defineProperty 設定 SYM_THIS 屬性
 *
 * // 這是一個 getter 函式，每次存取都會返回綁定的 Console2 實例
 *
 * // 在 _get 中，包裝函式會檢查 fn[SYM_THIS] 來取得正確的 this
 *
 * @example
 * // 內部實現原理：
 *
 * Object.defineProperty(fn, SYM_THIS, {
 *   get() { return me },  // 存取時返回綁定的實例
 *   enumerable: false,   // 屬性不可列舉，避免被 for...in 遍歷
 * });
 *
 * // 這樣即使函式被當作回調函式傳遞，this 仍然是正確的
 */
export declare function setBindThis(target: any, me: any): any;
/**
 * 綁定所有基礎方法到目標物件
 *
 * 將 Console2 的所有方法綁定到目標物件，確保 this 上下文正確
 *
 * @param target - 目標 Console2 實例
 * @returns 綁定後的目標物件
 *
 * @example
 * // bindBaseMethods 會為 Console2 的所有方法建立 this 綁定
 *
 * // 這保證了即使將方法當作回調傳遞，this 仍然正確
 *
 * // 使用場景：
 * // 1. 將 console2.log 傳遞給其他函式
 * setTimeout(console2.log, 1000, 'delayed message');
 * // 沒有綁定的話，this 會是 timeout，輸出會失敗
 *
 * // 2. 作為事件處理器
 * element.addEventListener('click', console2.log);
 * // 沒有綁定的話，this 會是 element
 *
 * @example
 * // 自動調用流程：
 * // Console2 構造函式會自動調用 bindBaseMethods(this)
 *
 * // 這確保了每個 Console2 實例的所有方法都有正確的 this 綁定
 */
export declare function bindBaseMethods(target: any): any;
