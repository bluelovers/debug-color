import ConsoleNode from './node';
import { IOptions } from './types';
export * from './node';
/**
 * 瀏覽器專用的 Console2 類別
 *
 * 繼承自 ConsoleNode，但在瀏覽器中預設停用色彩輸出
 */
export declare class Console2 extends ConsoleNode {
    /**
     * @param target - 目標 Console 實例，預設為全域 console
     * @param options - 選項設定
     */
    constructor(target?: Console, options?: IOptions);
}
export default Console2;
