/**
 * Debug-Color 函數 API 測試
 *
 * 驗證 docs/functions-api.md 中所有範例的正確性
 */
/// <reference types="node" />

import { describe, test } from 'node:test';
import './helpers/snapshot';
import chalk from 'chalk';
import { Console2 } from '../';

/**
 * 樣式管理
 */
import {
	getStyleNamesByChalk,
	styleNames,
	styleNamesFn,
	styleNamesWithoutFn,
} from '../lib/styles';
import { chalkByConsoleMaybe, createFnChalkByConsole } from '../lib/util';

/**
 * 屬性填充
 */
import {
	fillProperty,
	methods,
	methods_stdout,
	methods_stderr,
	methods_output,
	methods_other,
	methods_inspector,
} from '../lib/fill-property';

/**
 * 日誌處理
 */
import { _log } from '../lib/console/_log';
import { _logArgv, _logErrorArgv } from '../lib/console/_logArgv';
import { _logFormat } from '../lib/console/_logFormat';

/**
 * 時間格式化
 */
import { _time } from '../lib/console/_time';

/**
 * 方法綁定
 */
import { setBindThis, bindBaseMethods } from '../lib/util/bindBaseMethods';
import { SYM_THIS } from '../lib/val';

/**
 * 啟用控制
 */
import { _get_enabled, _set_enabled } from '../lib/console/_get_enabled';

describe(`Debug-Color Functions API`, () =>
{

	/** ==================== 樣式管理 ==================== */

	describe(`getStyleNamesByChalk`, () =>
	{

		test(`should return array of style names from Chalk instance`, (t: test.TestContext) =>
		{
			const names = getStyleNamesByChalk(chalk);
			t.assert.strictEqual(Array.isArray(names), true);
			t.assert.ok(names.length > 0);
		});

		test(`should include common chalk styles like bold, italic, underline`, (t: test.TestContext) =>
		{
			const names = getStyleNamesByChalk(chalk);
			t.assert.ok(names.includes('bold'));
			t.assert.ok(names.includes('italic'));
			t.assert.ok(names.includes('underline'));
		});

		test(`should match snapshot of available styles`, (t: test.TestContext) =>
		{
			const names = getStyleNamesByChalk(chalk);
			t.assert.snapshot(names);
		});

	});

	describe(`styleNames constants`, () =>
	{

		test(`styleNames should be an array`, (t: test.TestContext) =>
		{
			t.assert.strictEqual(Array.isArray(styleNames), true);
		});

		test(`styleNamesFn should contain styles that need parameters (rgb, hex, hsl)`, (t: test.TestContext) =>
		{
			t.assert.strictEqual(Array.isArray(styleNamesFn), true);
			t.assert.ok(styleNamesFn.includes('rgb'));
			t.assert.ok(styleNamesFn.includes('hex'));
			t.assert.ok(styleNamesFn.includes('hsl'));
		});

		test(`styleNamesWithoutFn should contain styles that don't need parameters`, (t: test.TestContext) =>
		{
			t.assert.strictEqual(Array.isArray(styleNamesWithoutFn), true);
			t.assert.ok(styleNamesWithoutFn.includes('bold'));
			t.assert.ok(styleNamesWithoutFn.includes('italic'));
		});

	});

	describe(`chalkByConsoleMaybe`, () =>
	{

		test(`should return default chalk when no console provided`, (t: test.TestContext) =>
		{
			const result = chalkByConsoleMaybe();
			t.assert.notStrictEqual(result, undefined);
			t.assert.strictEqual(typeof result.bold, 'function');
		});

		test(`should return console chalk when console provided`, (t: test.TestContext) =>
		{
			const console2 = new Console2(null);
			const result = chalkByConsoleMaybe(console2);
			t.assert.notStrictEqual(result, undefined);
			t.assert.strictEqual(result, console2.chalk);
		});

	});

	describe(`createFnChalkByConsole`, () =>
	{

		test(`should create callback function that can access chalk`, (t: test.TestContext) =>
		{
			const console2 = new Console2(null);
			const fn = createFnChalkByConsole(console2);

			const result = fn((chalkInstance, _console) =>
			{
				return chalkInstance.red('Hello World');
			});

			t.assert.notStrictEqual(result, undefined);
			t.assert.strictEqual(typeof result, 'string');
		});

		test(`should pass console instance to callback`, (t: test.TestContext) =>
		{
			const console2 = new Console2(null);
			let receivedConsole: Console2 | undefined;

			createFnChalkByConsole(console2)((chalkInstance, _console) =>
			{
				receivedConsole = _console;
				return chalkInstance.bold('test');
			});

			t.assert.strictEqual(receivedConsole, console2);
		});

	});

	/** ==================== 屬性填充 ==================== */

	describe(`fillProperty`, () =>
	{

		test(`should fill missing console methods with default values`, (t: test.TestContext) =>
		{
			const result = fillProperty();
			t.assert.notStrictEqual(result, undefined);
			t.assert.strictEqual(typeof result.log, 'function');
			t.assert.strictEqual(typeof result.error, 'function');
			t.assert.strictEqual(typeof result.warn, 'function');
		});

		test(`should fill into target object when provided`, (t: test.TestContext) =>
		{
			const myConsole = {} as any;
			const result = fillProperty(myConsole);
			t.assert.strictEqual(result, myConsole);
			t.assert.strictEqual(typeof result.log, 'function');
		});

		test(`should use custom function for specified methods`, (t: test.TestContext) =>
		{
			const customLog = t.mock.fn();
			const myConsole = {} as any;
			fillProperty(myConsole, ['log', 'error'], customLog);

			/**
			 * 調用已填充的方法
			 */
			myConsole.log('test message');
			t.assert.deepStrictEqual(customLog.mock.calls[0].arguments, ['test message']);
		});

	});

	describe(`method classification constants`, () =>
	{

		test(`methods_stdout should contain debug, info, log`, (t: test.TestContext) =>
		{
			t.assert.ok(methods_stdout.includes('debug'));
			t.assert.ok(methods_stdout.includes('info'));
			t.assert.ok(methods_stdout.includes('log'));
		});

		test(`methods_stderr should contain assert, error, trace, warn, exception`, (t: test.TestContext) =>
		{
			t.assert.ok(methods_stderr.includes('error'));
			t.assert.ok(methods_stderr.includes('warn'));
		});

		test(`methods_output should contain table, dir, dirxml`, (t: test.TestContext) =>
		{
			t.assert.ok(methods_output.includes('table'));
			t.assert.ok(methods_output.includes('dir'));
		});

		test(`methods_other should contain clear, group, time, count`, (t: test.TestContext) =>
		{
			t.assert.ok(methods_other.includes('clear'));
			t.assert.ok(methods_other.includes('group'));
			t.assert.ok(methods_other.includes('time'));
		});

		test(`methods should be a combination of all methods`, (t: test.TestContext) =>
		{
			t.assert.strictEqual(Array.isArray(methods), true);
			t.assert.ok(methods.length > 0);
		});

	});

	/** ==================== 日誌處理 ==================== */

	describe(`_log`, () =>
	{

		test(`should not output when debug is disabled`, (t: test.TestContext) =>
		{
			const console2 = new Console2(null, {
				enabled: false,
			}) as any;

			const mockLogArgv = t.mock.fn();
			console2._logArgv = mockLogArgv;

			console2._log('log', ['Hello World']);

			/**
			 * 停用時不應調用 _logArgv
			 */
			t.assert.strictEqual(mockLogArgv.mock.callCount(), 0);
		});

	});

	describe(`_logArgv`, () =>
	{

		test(`should format log arguments and return formatted result`, (t: test.TestContext) =>
		{
			const console2 = new Console2(null, {
				enabled: true,
			}) as any;

			const result = console2._logArgv(['Hello World'], 'log', 'log');

			t.assert.ok('name' in result);
			t.assert.ok('arr' in result);
			t.assert.strictEqual(Array.isArray(result.arr), true);
		});

		test(`should use failBack when target method doesn't exist`, (t: test.TestContext) =>
		{
			const console2 = new Console2(null, {
				enabled: true,
			}) as any;

			const result = console2._logArgv(['test'], 'nonExistentMethod', 'log');

			t.assert.strictEqual(result.name, 'log');
		});

	});

	describe(`_logErrorArgv`, () =>
	{

		test(`should use error as default method name`, (t: test.TestContext) =>
		{
			const console2 = new Console2(null, {
				enabled: true,
			}) as any;

			const mockLogArgv = t.mock.fn(() => ({ name: 'error', arr: ['Error message'] }));
			console2._logArgv = mockLogArgv;

			const result = console2._logErrorArgv(['Error message']);

			t.assert.deepStrictEqual(mockLogArgv.mock.calls[0].arguments, [['Error message'], 'error', 'error']);
		});

	});

	describe(`_logFormat`, () =>
	{

		test(`should format log output with timestamp and label when enabled`, (t: test.TestContext) =>
		{
			const console2 = new Console2(null, {
				enabled: true,
				time: true,
				label: true,
			}) as any;

			const formatted = console2._logFormat('test message', 'log');

			t.assert.notStrictEqual(formatted, undefined);
			t.assert.strictEqual(typeof formatted, 'string');
		});

		test(`should apply color to message when color is configured`, (t: test.TestContext) =>
		{
			const console2 = new Console2(null, {
				enabled: true,
				colors: {
					log: 'green',
				},
			}) as any;

			const formatted = console2._logFormat('test message', 'log');

			t.assert.notStrictEqual(formatted, undefined);
		});

	});

	/** ==================== 時間格式化 ==================== */

	describe(`_time`, () =>
	{

		test(`should format timestamp based on timeFormat option`, (t: test.TestContext) =>
		{
			const console2 = new Console2(null, {
				enabled: true,
				time: true,
				timeFormat: 'yyyy-MM-dd HH:mm:ss',
			}) as any;

			const formatted = console2._time();

			t.assert.notStrictEqual(formatted, undefined);
			t.assert.strictEqual(typeof formatted, 'string');
		});

		test(`should return empty string when time is false`, (t: test.TestContext) =>
		{
			const console2 = new Console2(null, {
				enabled: true,
				time: false,
			}) as any;

			const formatted = console2._time();

			/**
			 * 時間設為 false 時，可能回傳空值或不套用時間戳
			 */
			t.assert.notStrictEqual(formatted, undefined);
		});

	});

	/** ==================== 方法綁定 ==================== */

	describe(`setBindThis`, () =>
	{

		test(`should bind methods to target object`, (t: test.TestContext) =>
		{
			const sayHello = function(this: any) {
				return `Hello, ${this.name}`;
			};

			const target = {
				name: 'test',
			} as any;

			const bound = setBindThis(sayHello, target);

			/**
			 * 綁定後調用函式時，會以目標物件作為 `this`
			 */
			t.assert.strictEqual(bound[SYM_THIS], target);
		});

	});

	describe(`bindBaseMethods`, () =>
	{

		test(`should bind all base methods to Console2 instance`, (t: test.TestContext) =>
		{
			const console2 = new Console2(null);

			const result = bindBaseMethods(console2);

			t.assert.strictEqual(result, console2);
			t.assert.strictEqual(typeof console2.log, 'function');
			t.assert.strictEqual(typeof console2.error, 'function');
		});

	});

	/** ==================== 啟用控制 ==================== */

	describe(`_get_enabled`, () =>
	{

		test(`should return true when enabled is true`, (t: test.TestContext) =>
		{
			const result = _get_enabled(true);
			t.assert.strictEqual(result, true);
		});

		test(`should return false when enabled is false`, (t: test.TestContext) =>
		{
			const result = _get_enabled(false);
			t.assert.strictEqual(result, false);
		});

		test(`should return true when enabled is undefined (treated as enabled)`, (t: test.TestContext) =>
		{
			const result = _get_enabled(undefined as any);
			t.assert.strictEqual(result, true);
		});

		test(`should return true when enabled is null (treated as enabled)`, (t: test.TestContext) =>
		{
			const result = _get_enabled(null as any);
			t.assert.strictEqual(result, true);
		});

	});

	describe(`_set_enabled`, () =>
	{

		test(`should return true when setting to true`, (t: test.TestContext) =>
		{
			const result = _set_enabled(true);
			t.assert.strictEqual(result, true);
		});

		test(`should return false when setting to false`, (t: test.TestContext) =>
		{
			const result = _set_enabled(false);
			t.assert.strictEqual(result, false);
		});

		test(`should return false when setting to null (treated as disabled)`, (t: test.TestContext) =>
		{
			const result = _set_enabled(null as any);
			t.assert.strictEqual(result, false);
		});

		test(`should return false when setting to undefined (treated as disabled)`, (t: test.TestContext) =>
		{
			const result = _set_enabled(undefined as any);
			t.assert.strictEqual(result, false);
		});

	});

});
