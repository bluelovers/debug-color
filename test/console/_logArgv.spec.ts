/**
 * Console2 日誌參數格式化測試
 *
 * 測試 Console2 內部用於處理日誌參數的函數
 */
/// <reference types="node" />

import { beforeEach, describe, test } from 'node:test';
import '../helpers/snapshot';
import { Console2 } from '../..';
import { SYM_DATA, SYM_CHALK, SYM_CONSOLE } from '../../lib/val';
import { _logArgv, _logErrorArgv } from '../../lib/console/_logArgv';
import chalk from 'chalk';

/**
 * 時間戳內容為執行當下時值，正規化為固定字面值後再快照，避免每次執行皆失敗
 */
function _normalizeTimeForSnapshot<T>(value: T): T
{
	return JSON.parse(
		JSON.stringify(value)
			.replace(/\[\d{2}:\d{2}:\d{2}\.\d{3}\]/g, '[HH:mm:ss.SSS]')
			.replace(/\[\d{2}:\d{2}\]/g, '[HH:mm]'),
	);
}

describe(`Console Internal - _logArgv`, () =>
{

	let console2: Console2;

	beforeEach(() =>
	{
		console2 = new Console2(null, {
			inspectOptions: {
				colors: true,
			},
		});
	});

	describe(`_logArgv basic formatting`, () =>
	{

		/**
		 * 測試：基本字串參數應該被正確格式化
		 */
		test(`should format basic string arguments`, (t: test.TestContext) =>
		{
			const result = _logArgv.call(console2, ['hello world'], 'log', 'log');

			t.assert.snapshot(result);
		});

		/**
		 * 測試：多個參數應該被連接
		 */
		test(`should join multiple arguments`, (t: test.TestContext) =>
		{
			const result = _logArgv.call(console2, ['hello', 'world', '!'], 'log', 'log');

			t.assert.snapshot(result);
		});

		/**
		 * 測試：應該返回正確的結構
		 */
		test(`should return correct structure with name and arr`, (t: test.TestContext) =>
		{
			const result = _logArgv.call(console2, ['test message'], 'log');

			t.assert.ok('name' in result);
			t.assert.ok('arr' in result);
			t.assert.strictEqual(Array.isArray(result.arr), true);
		});

	});

	describe(`_logArgv with different log types`, () =>
	{

		/**
		 * 測試：不同的日誌類型應該被正確處理
		 */
		test(`should handle different log types`, (t: test.TestContext) =>
		{
			const logTypes = ['log', 'info', 'debug', 'warn', 'error'];
			const results = logTypes.map(type => ({
				type,
				result: _logArgv.call(console2, ['test'], type),
			}));

			t.assert.snapshot(results);
		});

		/**
		 * 測試：未知類型應該回退到 failBack
		 */
		test(`should fallback to failBack for unknown types`, (t: test.TestContext) =>
		{
			const result = _logArgv.call(console2, ['test'], 'unknownType', 'log');

			t.assert.strictEqual(result.name, 'log');
		});

	});

	describe(`_logArgv with time enabled`, () =>
	{

		/**
		 * 測試：啟用時間時應該包含時間戳
		 */
		test(`should include timestamp when time is enabled`, (t: test.TestContext) =>
		{
			const consoleWithTime = new Console2(null, {
				time: true,
			});

			const result = _logArgv.call(consoleWithTime, ['test message'], 'log');

			t.assert.ok(result.arr.length > 1);
			t.assert.snapshot(_normalizeTimeForSnapshot(result));
		});

		/**
		 * 測試：自訂時間格式應該被應用
		 */
		test(`should apply custom time format`, (t: test.TestContext) =>
		{
			const consoleWithTime = new Console2(null, {
				time: true,
				timeFormat: '[HH:mm]',
			});

			const result = _logArgv.call(consoleWithTime, ['test'], 'log');

			t.assert.snapshot(_normalizeTimeForSnapshot(result));
		});

	});

	describe(`_logArgv with label enabled`, () =>
	{

		/**
		 * 測試：啟用標籤時應該包含標籤
		 */
		test(`should include label when label is enabled`, (t: test.TestContext) =>
		{
			const consoleWithLabel = new Console2(null, {
				label: true,
			});

			const result = _logArgv.call(consoleWithLabel, ['test'], 'log');

			t.assert.snapshot(result);
		});

		/**
		 * 測試：標籤陣列應該只對指定類型生效
		 */
		test(`should apply label array only to specified types`, (t: test.TestContext) =>
		{
			const consoleWithLabel = new Console2(null, {
				label: ['log', 'info'],
			});

			const logResult = _logArgv.call(consoleWithLabel, ['test'], 'log');
			const errorResult = _logArgv.call(consoleWithLabel, ['test'], 'error');

			t.assert.ok(logResult.arr.length > 1);
			t.assert.strictEqual(errorResult.arr.length, 1);
		});

	});

	describe(`_logArgv with custom colors`, () =>
	{

		/**
		 * 測試：自訂顏色應該被應用
		 */
		test(`should apply custom colors`, (t: test.TestContext) =>
		{
			const consoleWithColor = new Console2(null, {
				colors: {
					log: 'green',
					error: 'red',
					warn: 'yellow',
				},
			});

			const result = _logArgv.call(consoleWithColor, ['test'], 'log');

			t.assert.snapshot(result);
		});

		/**
		 * 測試：字串顏色應該被轉換為 Chalk 函數
		 */
		test(`should convert string color to Chalk function`, (t: test.TestContext) =>
		{
			const consoleWithColor = new Console2(null, {
				colors: {
					log: 'cyan',
				},
			});

			const result = _logArgv.call(consoleWithColor, ['test'], 'log');

			t.assert.snapshot(result);
		});

	});

	describe(`_logArgv documented snapshots`, () =>
	{

		/**
		 * 測試：文件化快照 - 記錄各種配置下的行為
		 */
		test(`should document various configurations`, (t: test.TestContext) =>
		{
			const testCases = [
				{
					explain: '✅ 基本日誌 / Basic log',
					'#id': 'logArgv-001',
					tags: 'basic, log',
					setup: () => new Console2(null, {
						inspectOptions: {
							colors: false,
						},
					}),
					inputArgs: ['hello'],
					inputName: 'log',
				},
				{
					explain: '✅ 錯誤日誌 / Error log',
					'#id': 'logArgv-002',
					tags: 'error',
					setup: () => new Console2(null, {
						inspectOptions: {
							colors: false,
						},
					}),
					inputArgs: ['error occurred'],
					inputName: 'error',
				},
				{
					explain: '✅ 啟用時間 / Time enabled',
					'#id': 'logArgv-003',
					tags: 'time, timestamp',
					setup: () => new Console2(null, { time: true }),
					inputArgs: ['test'],
					inputName: 'log',
				},
				{
					explain: '✅ 啟用標籤 / Label enabled',
					'#id': 'logArgv-004',
					tags: 'label, tag',
					setup: () => new Console2(null, { label: true }),
					inputArgs: ['test'],
					inputName: 'log',
				},
				{
					explain: '✅ 自訂顏色 / Custom colors',
					'#id': 'logArgv-005',
					tags: 'colors, custom',
					setup: () => new Console2(null, { colors: { log: 'green' } }),
					inputArgs: ['test'],
					inputName: 'log',
				},
				{
					explain: '✅ 多個參數 / Multiple arguments',
					'#id': 'logArgv-006',
					tags: 'multiple, args',
					setup: () => new Console2(null, {  }),
					inputArgs: ['a', 'b', 'c', 123],
					inputName: 'log',
				},
			];

			const results = testCases.map(tc => {
				const consoleInstance = tc.setup();
				const result = _logArgv.call(consoleInstance, tc.inputArgs, tc.inputName);

				return {
					explain: tc.explain,
					'#id': tc['#id'],
					tags: tc.tags,
					input: { argv: tc.inputArgs, name: tc.inputName },
					result: {
						name: result.name,
						arrCount: result.arr.length,
						arr: result.arr,
					},
				};
			});

			t.assert.snapshot(_normalizeTimeForSnapshot(results));
		});

	});

});

describe(`Console Internal - _logErrorArgv`, () =>
{

	let console2: Console2;

	beforeEach(() =>
	{
		console2 = new Console2(null, {
			inspectOptions: {
				colors: true,
			},
		});
	});

	describe(`_logErrorArgv basic behavior`, () =>
	{

		/**
		 * 測試：基本行為應該與 _logArgv 相同
		 */
		test(`should have same behavior as _logArgv`, (t: test.TestContext) =>
		{
			const result = _logErrorArgv.call(console2, ['error message'], 'error', 'error');

			t.assert.ok('name' in result);
			t.assert.ok('arr' in result);
		});

		/**
		 * 測試：預設應該使用 error 作為方法名
		 */
		test(`should use error as default method name`, (t: test.TestContext) =>
		{
			const result = _logErrorArgv.call(console2, ['test']);

			t.assert.strictEqual(result.name, 'error');
		});

		/**
		 * 測試：快照記錄錯誤日誌結果
		 */
		test(`should match snapshot for error log`, (t: test.TestContext) =>
		{
			const result = _logErrorArgv.call(console2, ['error occurred'], 'error');

			t.assert.snapshot(result);
		});

	});

	describe(`_logErrorArgv with custom failBack`, () =>
	{

		/**
		 * 測試：自訂 failBack 應該被正確應用
		 */
		test(`should apply custom failBack`, (t: test.TestContext) =>
		{
			const result = _logErrorArgv.call(console2, ['test'], 'nonExistent', 'warn');

			t.assert.strictEqual(result.name, 'warn');
		});

	});

	describe(`_logErrorArgv documented snapshots`, () =>
	{

		/**
		 * 測試：文件化快照 - 記錄錯誤處理行為
		 */
		test(`should document error handling behavior`, (t: test.TestContext) =>
		{
			const testCases = [
				{
					explain: '✅ 基本錯誤 / Basic error',
					'#id': 'errorArgv-001',
					tags: 'error, basic',
					inputArgs: ['error occurred'],
				},
				{
					explain: '✅ 警告回退 / Warn fallback',
					'#id': 'errorArgv-002',
					tags: 'error, fallback',
					inputArgs: ['test'],
					inputName: 'fail',
					inputFailBack: 'warn',
				},
				{
					explain: '✅ 多個參數 / Multiple arguments',
					'#id': 'errorArgv-003',
					tags: 'error, multiple',
					inputArgs: ['Error:', 'code:', 500],
				},
			];

			const results = testCases.map(tc => ({
				explain: tc.explain,
				'#id': tc['#id'],
				tags: tc.tags,
				input: { argv: tc.inputArgs, name: tc.inputName ?? 'error', failBack: tc.inputFailBack ?? 'error' },
				result: _logErrorArgv.call(
					console2,
					tc.inputArgs,
					tc.inputName ?? 'error',
					tc.inputFailBack ?? 'error'
				),
			}));

			t.assert.snapshot(results);
		});

	});

});
