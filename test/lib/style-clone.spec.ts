/**
 * 樣式複製模組測試
 *
 * @created 2026/4/1
 */
//@noUnusedParameters:false
/// <reference types="node" />

import { describe, test } from 'node:test';
import '../helpers/snapshot';
import chalk, { Chalk } from 'chalk';
import { Console2, console as console2 } from '../../';
import { _chalkByConsoleMaybeCore } from '../../lib/util';
import { IChalk, IChalkRuntime } from '../../lib/types';
import {
	_cloneConsole,
	_consoleStyleMerge,
	_cloneChalk2,
	_isChalkSameStyle,
	_isChalkSameStyleLazy,
	_isChalkSame,
	_isChalkSameLazy,
	_applyChalkStyleCore2,
} from '../../lib/util/style-clone';

describe(`style-clone`, () =>
{

	describe(`_cloneConsole`, () =>
	{

		test(`should clone Console2 instance`, (t: test.TestContext) =>
		{
			const consoleRed = console2.red;
			const clone = _cloneConsole(consoleRed);

			t.assert.notStrictEqual(clone, undefined);
			t.assert.strictEqual(typeof clone, 'function');
			t.assert.notStrictEqual(clone, consoleRed);
		});

		test(`should preserve console symbol`, { skip: true }, (t: test.TestContext) =>
		{
			const consoleRed = console2.red;
			const clone = _cloneConsole(consoleRed);

			// @ts-ignore
			t.assert.notStrictEqual(clone._console, undefined);
		});

		test(`should allow calling with string`, { skip: true }, (t: test.TestContext) =>
		{
			const consoleRed = console2.red;
			const clone = _cloneConsole(consoleRed);

			t.assert.strictEqual(clone('test'), undefined);
		});

	});

	describe(`_cloneChalk2`, () =>
	{

		test(`should clone chalk instance with styles`, (t: test.TestContext) =>
		{
			const sourceChalk = chalk.red;
			const cloned = _cloneChalk2(sourceChalk as IChalkRuntime);

			t.assert.notStrictEqual(cloned, undefined);
			t.assert.notStrictEqual(cloned, sourceChalk);
			t.assert.strictEqual(typeof cloned, 'function');
		});

		test(`should preserve styles after clone`, (t: test.TestContext) =>
		{
			const sourceChalk = chalk.red.bold;
			const cloned = _cloneChalk2(sourceChalk as IChalkRuntime);

			// @ts-ignore
			t.assert.notStrictEqual(cloned._styles, undefined);
			// @ts-ignore
			t.assert.ok(cloned._styles.length > 0);
		});

		test(`should have same _styles content as original`, (t: test.TestContext) =>
		{
			const sourceChalk = chalk.red.bold.italic;
			const cloned = _cloneChalk2(sourceChalk as IChalkRuntime);

			// @ts-ignore
			const originalStyles = sourceChalk._styles;
			// @ts-ignore
			const clonedStyles = cloned._styles;

			t.assert.strictEqual(clonedStyles.length, originalStyles.length);
			t.assert.strictEqual(JSON.stringify(clonedStyles), JSON.stringify(originalStyles));
		});

		test(`should NOT share _styles array reference with original`, (t: test.TestContext) =>
		{
			const sourceChalk = chalk.red;
			const cloned = _cloneChalk2(sourceChalk as IChalkRuntime);

			// @ts-ignore
			t.assert.notStrictEqual(cloned._styles, sourceChalk._styles);
		});

		test(`modifying cloned _styles should NOT affect original`, (t: test.TestContext) =>
		{
			const sourceChalk = chalk.red.bold;
			const cloned = _cloneChalk2(sourceChalk as IChalkRuntime);

			/**
			 * 記錄原始 styles 的內容
			 */
			// @ts-ignore
			const originalStylesJson = JSON.stringify(sourceChalk._styles);

			/**
			 * 修改 clone 的 _styles
			 */
			// @ts-ignore
			cloned._styles.push({
				open: '\x1b[31m',
				close: '\x1b[39m',
				closeRe: /\x1b\[39m/,
			});

			/**
			 * 驗證原始的 styles 內容沒有被修改（不是只檢查長度）
			 */
			// @ts-ignore
			t.assert.strictEqual(JSON.stringify(sourceChalk._styles), originalStylesJson);
			/**
			 * 驗證 clone 的 styles 已經改變
			 */
			// @ts-ignore
			t.assert.strictEqual(cloned._styles.length, sourceChalk._styles.length + 1);
		});

		test(`should clone and allow chaining`, (t: test.TestContext) =>
		{
			const sourceChalk = chalk.bgBlue.red;
			const cloned = _cloneChalk2(sourceChalk as IChalkRuntime);

			// @ts-ignore
			const result = cloned('test');
			t.assert.notStrictEqual(result, undefined);
			t.assert.strictEqual(typeof result, 'string');
		});

		test(`should allow adding new styles to cloned chalk`, (t: test.TestContext) =>
		{
			const sourceChalk = chalk.red;
			const cloned = _cloneChalk2(sourceChalk as IChalkRuntime);

			// @ts-ignore
			const styled = cloned.bold;
			t.assert.notStrictEqual(styled, undefined);
		});

		test(`should match snapshot for simple clone`, (t: test.TestContext) =>
		{
			const sourceChalk = chalk.red;
			const cloned = _cloneChalk2(sourceChalk as IChalkRuntime);

			t.assert.snapshot(cloned('hello'));
		});

		test(`should match snapshot for chained clone`, (t: test.TestContext) =>
		{
			const sourceChalk = chalk.red.bold.italic;
			const cloned = _cloneChalk2(sourceChalk as IChalkRuntime);

			t.assert.snapshot(cloned('hello'));
		});

		test(`should match snapshot for background styles`, (t: test.TestContext) =>
		{
			const sourceChalk = chalk.bgBlue.red;
			const cloned = _cloneChalk2(sourceChalk as IChalkRuntime);

			t.assert.snapshot(cloned('hello'));
		});

	});

	describe(`_consoleStyleMerge`, () =>
	{

		test(`should merge single style`, (t: test.TestContext) =>
		{
			const result = _consoleStyleMerge(console2.red);

			t.assert.notStrictEqual(result, undefined);
		});

		test(`should merge multiple styles`, (t: test.TestContext) =>
		{
			const result = _consoleStyleMerge(console2.red, console2.bold);

			t.assert.notStrictEqual(result, undefined);
		});

		test(`should throw error for empty styles`, (t: test.TestContext) =>
		{
			t.assert.throws(() => _consoleStyleMerge());
		});

		test(`should return same instance for single style`, { skip: true }, (t: test.TestContext) =>
		{
			const result = _consoleStyleMerge(console2.red);

			t.assert.strictEqual(result, console2.red);
		});

		test(`should apply styles in order`, (t: test.TestContext) =>
		{
			const merged = _consoleStyleMerge(console2.bgBlue, console2.red);

			const result = merged('test');
			t.assert.snapshot(result);
		});

	});

	describe(`_isChalkSameStyle`, () =>
	{

		test(`should return true for same styles`, (t: test.TestContext) =>
		{
			const chalk1 = chalk.red;
			const chalk2 = chalk.red;

			t.assert.strictEqual(_isChalkSameStyle(chalk1 as IChalkRuntime, chalk2 as IChalkRuntime), true);
		});

		test(`should return false for different styles`, (t: test.TestContext) =>
		{
			const chalk1 = chalk.red;
			const chalk2 = chalk.blue;

			t.assert.strictEqual(_isChalkSameStyle(chalk1 as IChalkRuntime, chalk2 as IChalkRuntime), false);
		});

		test(`should return true for identical chained styles`, (t: test.TestContext) =>
		{
			const chalk1 = chalk.red.bold;
			const chalk2 = chalk.red.bold;

			t.assert.strictEqual(_isChalkSameStyle(chalk1 as IChalkRuntime, chalk2 as IChalkRuntime), true);
		});

		test(`should return false for different chained styles`, (t: test.TestContext) =>
		{
			const chalk1 = chalk.red.bold;
			const chalk2 = chalk.red.italic;

			t.assert.strictEqual(_isChalkSameStyle(chalk1 as IChalkRuntime, chalk2 as IChalkRuntime), false);
		});

		test(`should return false for different style order`, (t: test.TestContext) =>
		{
			const chalk1 = chalk.bold.red;
			const chalk2 = chalk.red.bold;

			/**
			 * 不同的順序應該有不同的樣式
			 */
			t.assert.strictEqual(_isChalkSameStyle(chalk1 as IChalkRuntime, chalk2 as IChalkRuntime), false);
		});

	});

	describe(`_isChalkSameStyleLazy`, () =>
	{

		test(`should work with Console2 instances`, (t: test.TestContext) =>
		{
			const consoleRed = console2.red;
			const cloned = _cloneChalk2(_chalkByConsoleMaybeCore(consoleRed));

			const merged = _consoleStyleMerge(console2.bgBlue, console2.red);

			t.assert.notStrictEqual(_isChalkSameStyleLazy(cloned, merged), undefined);
		});

		test(`should work with chalk instances`, (t: test.TestContext) =>
		{
			const chalk1 = chalk.red;
			const chalk2 = chalk.red;

			t.assert.strictEqual(_isChalkSameStyleLazy(chalk1 as IChalkRuntime, chalk2 as IChalkRuntime), true);
		});

	});

	describe(`_isChalkSame`, () =>
	{

		test(`should compare level, enabled, hasGrey and styles`, (t: test.TestContext) =>
		{
			/**
			 * 使用帶有樣式的 chalk 實例
			 */
			const chalk1 = chalk.red;
			const chalk2 = chalk.red;

			/**
			 * 相同的樣式應該相等
			 */
			t.assert.strictEqual(_isChalkSame(chalk1 as IChalkRuntime, chalk2 as IChalkRuntime), true);
		});

		test(`should return false for different styles`, (t: test.TestContext) =>
		{
			const chalk1 = chalk.red;
			const chalk2 = chalk.blue;

			t.assert.strictEqual(_isChalkSame(chalk1 as IChalkRuntime, chalk2 as IChalkRuntime), false);
		});

	});

	describe(`_isChalkSameLazy`, () =>
	{

		test(`should work with Console2`, (t: test.TestContext) =>
		{
			const consoleRed = console2.red;
			const chalkRed = _chalkByConsoleMaybeCore(consoleRed);

			t.assert.notStrictEqual(_isChalkSameLazy(consoleRed, chalkRed), undefined);
		});

		test(`should work with chalk`, (t: test.TestContext) =>
		{
			const chalk1 = chalk.red;
			const chalk2 = chalk.red;

			t.assert.strictEqual(_isChalkSameLazy(chalk1 as IChalkRuntime, chalk2 as IChalkRuntime), true);
		});

	});

	describe(`_applyChalkStyleCore2`, () =>
	{

		test(`should apply styles from source to target`, (t: test.TestContext) =>
		{
			const target = chalk.green;
			const source = chalk.red.bold;

			const result = _applyChalkStyleCore2(target as IChalkRuntime, source as IChalkRuntime);

			t.assert.notStrictEqual(result, undefined);
		});

		test(`should preserve target styles when source has no styles`, (t: test.TestContext) =>
		{
			const target = chalk.green;
			const source = chalk;

			const result = _applyChalkStyleCore2(target as IChalkRuntime, source as IChalkRuntime);

			t.assert.notStrictEqual(result, undefined);
		});

	});

	describe(`integration`, () =>
	{

		test(`clone chalk and use with Console2`, (t: test.TestContext) =>
		{
			const consoleRed = console2.red;
			const chalkRed = _chalkByConsoleMaybeCore(consoleRed);

			const clonedChalk = _cloneChalk2(chalkRed);

			t.assert.notStrictEqual(clonedChalk('test'), undefined);
		});

		test(`merge styles and compare with original`, (t: test.TestContext) =>
		{
			const merged = _consoleStyleMerge(console2.bgBlue, console2.red);

			const mergedChalk = _chalkByConsoleMaybeCore(merged);

			t.assert.notStrictEqual(mergedChalk, undefined);

			/**
			 * 與直接的 chalk 比較
			 */
			const directChalk = chalk.bgBlue.red;
			const isSame = _isChalkSameStyle(mergedChalk as IChalkRuntime, directChalk as IChalkRuntime);

			t.assert.strictEqual(typeof isSame, 'boolean');
		});

	});

});
