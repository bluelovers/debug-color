/// <reference types="node" />
import { snapshot } from 'node:test';
import { inspect } from 'node:util';
import { setGlobalSnapshotSerializersWithInspect } from '@lazy-assert/node-snapshot-serializers';

/**
 * chalk 於模組載入時讀取 env 並快取顏色等級；未設定時非 TTY 環境輸出無色字串，
 * 會使含 ANSI 的快照與顏色差異斷言失敗。此模組須作為測試檔的第一個 import 才能及時生效
 */
process.env.FORCE_COLOR ??= '3';

/**
 * inspect 形式原生支援 symbol 鍵、RegExp、循環引用與 Map，鍵名排序使快照穩定
 */
setGlobalSnapshotSerializersWithInspect({ snapshot, inspect });
