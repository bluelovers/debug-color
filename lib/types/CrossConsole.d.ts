/**
 * 跨平台 Console 類型定義
 *
 * 定義跨平台 Console 所需的類型
 */
import { ITSMemberMethodsV12 } from 'ts-type/lib/helper/record/member';
import { ITSExcludeFilterKeys, ITSExtractKeysV13 } from 'ts-type/lib/helper/filter';
/**
 * 跨平台 Console 介面
 *
 * 擴展原生 Console 介面以支援跨平台方法
 */
export interface ICrossConsole extends Console {
    /**
     * 輸出例外訊息
     *
     * @param message - 例外訊息
     * @param optionalParams - 其他參數
     */
    exception(message?: string, ...optionalParams: any[]): void;
    /**
     * 標記時間軸起點
     *
     * @param label - 標籤
     */
    markTimeline(label?: string): void;
    /**
     * 建立時間軸
     *
     * @param label - 標籤
     */
    timeline(label?: string): void;
    /**
     * 結束時間軸
     */
    timelineEnd(): void;
}
/**
 * Console 方法名稱類型
 *
 * 從 ICrossConsole 提取的方法名稱集合
 */
export type IMethods = ITSExcludeFilterKeys<ITSExtractKeysV13<ITSMemberMethodsV12<ICrossConsole, Function, 'constructor'>, string>, "Console" | 'new' | 'prototype' | 'Console' | 'length'>;
