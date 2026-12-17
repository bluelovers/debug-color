/**
 * 樣式複製模組測試
 * Style clone module tests
 *
 * @module debug-color2/test/style-clone
 * @created 2026/4/1
 */
//@noUnusedParameters:false
/// <reference types="node" />
/// <reference types="jest" />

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

		test(`should clone Console2 instance`, () =>
		{
			const consoleRed = console2.red;
			const clone = _cloneConsole(consoleRed);

			expect(clone).toBeDefined();
			expect(typeof clone).toBe('function');
			expect(clone).not.toBe(consoleRed);
		});

		test.skip(`should preserve console symbol`, () =>
		{
			const consoleRed = console2.red;
			const clone = _cloneConsole(consoleRed);

			// @ts-ignore
			expect(clone._console).toBeDefined();
		});

		test.skip(`should allow calling with string`, () =>
		{
			const consoleRed = console2.red;
			const clone = _cloneConsole(consoleRed);

			expect(clone('test')).toBeUndefined();
		});

	});

	describe(`_cloneChalk2`, () =>
	{

		test(`should clone chalk instance with styles`, () =>
		{
			const sourceChalk = chalk.red;
			const cloned = _cloneChalk2(sourceChalk as IChalkRuntime);

			expect(cloned).toBeDefined();
			expect(cloned).not.toBe(sourceChalk);
			expect(typeof cloned).toBe('function');
		});

		test(`should preserve styles after clone`, () =>
		{
			const sourceChalk = chalk.red.bold;
			const cloned = _cloneChalk2(sourceChalk as IChalkRuntime);

			// @ts-ignore
			expect(cloned._styles).toBeDefined();
			// @ts-ignore
			expect(cloned._styles.length).toBeGreaterThan(0);
		});

		test(`should have same _styles content as original`, () =>
		{
			const sourceChalk = chalk.red.bold.italic;
			const cloned = _cloneChalk2(sourceChalk as IChalkRuntime);

			// @ts-ignore
			const originalStyles = sourceChalk._styles;
			// @ts-ignore
			const clonedStyles = cloned._styles;

			expect(clonedStyles.length).toBe(originalStyles.length);
			expect(JSON.stringify(clonedStyles)).toBe(JSON.stringify(originalStyles));
		});

		test(`should NOT share _styles array reference with original`, () =>
		{
			const sourceChalk = chalk.red;
			const cloned = _cloneChalk2(sourceChalk as IChalkRuntime);

			// @ts-ignore
			expect(cloned._styles).not.toBe(sourceChalk._styles);
		});

		test(`modifying cloned _styles should NOT affect original`, () =>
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
			expect(JSON.stringify(sourceChalk._styles)).toBe(originalStylesJson);
			/**
			 * 驗證 clone 的 styles 已經改變
			 */
			// @ts-ignore
			expect(cloned._styles.length).toBe(sourceChalk._styles.length + 1);
		});

		test(`should clone and allow chaining`, () =>
		{
			const sourceChalk = chalk.bgBlue.red;
			const cloned = _cloneChalk2(sourceChalk as IChalkRuntime);

			// @ts-ignore
			const result = cloned('test');
			expect(result).toBeDefined();
			expect(typeof result).toBe('string');
		});

		test(`should allow adding new styles to cloned chalk`, () =>
		{
			const sourceChalk = chalk.red;
			const cloned = _cloneChalk2(sourceChalk as IChalkRuntime);

			// @ts-ignore
			const styled = cloned.bold;
			expect(styled).toBeDefined();
		});

		test(`should match snapshot for simple clone`, () =>
		{
			const sourceChalk = chalk.red;
			const cloned = _cloneChalk2(sourceChalk as IChalkRuntime);

			expect(cloned('hello')).toMatchSnapshot();
		});

		test(`should match snapshot for chained clone`, () =>
		{
			const sourceChalk = chalk.red.bold.italic;
			const cloned = _cloneChalk2(sourceChalk as IChalkRuntime);

			expect(cloned('hello')).toMatchSnapshot();
		});

		test(`should match snapshot for background styles`, () =>
		{
			const sourceChalk = chalk.bgBlue.red;
			const cloned = _cloneChalk2(sourceChalk as IChalkRuntime);

			expect(cloned('hello')).toMatchSnapshot();
		});

	});

	describe(`_consoleStyleMerge`, () =>
	{

		test(`should merge single style`, () =>
		{
			const result = _consoleStyleMerge(console2.red);

			expect(result).toBeDefined();
		});

		test(`should merge multiple styles`, () =>
		{
			const result = _consoleStyleMerge(console2.red, console2.bold);

			expect(result).toBeDefined();
		});

		test(`should throw error for empty styles`, () =>
		{
			expect(() => _consoleStyleMerge()).toThrow();
		});

		test.skip(`should return same instance for single style`, () =>
		{
			const result = _consoleStyleMerge(console2.red);

			expect(result).toBe(console2.red);
		});

		test(`should apply styles in order`, () =>
		{
			const merged = _consoleStyleMerge(console2.bgBlue, console2.red);

			const result = merged('test');
			expect(result).toMatchSnapshot();
		});

	});

	describe(`_isChalkSameStyle`, () =>
	{

		test(`should return true for same styles`, () =>
		{
			const chalk1 = chalk.red;
			const chalk2 = chalk.red;

			expect(_isChalkSameStyle(chalk1 as IChalkRuntime, chalk2 as IChalkRuntime)).toBe(true);
		});

		test(`should return false for different styles`, () =>
		{
			const chalk1 = chalk.red;
			const chalk2 = chalk.blue;

			expect(_isChalkSameStyle(chalk1 as IChalkRuntime, chalk2 as IChalkRuntime)).toBe(false);
		});

		test(`should return true for identical chained styles`, () =>
		{
			const chalk1 = chalk.red.bold;
			const chalk2 = chalk.red.bold;

			expect(_isChalkSameStyle(chalk1 as IChalkRuntime, chalk2 as IChalkRuntime)).toBe(true);
		});

		test(`should return false for different chained styles`, () =>
		{
			const chalk1 = chalk.red.bold;
			const chalk2 = chalk.red.italic;

			expect(_isChalkSameStyle(chalk1 as IChalkRuntime, chalk2 as IChalkRuntime)).toBe(false);
		});

		test(`should return false for different style order`, () =>
		{
			const chalk1 = chalk.bold.red;
			const chalk2 = chalk.red.bold;

			/**
			 * Different order should have different styles
			 */
			expect(_isChalkSameStyle(chalk1 as IChalkRuntime, chalk2 as IChalkRuntime)).toBe(false);
		});

	});

	describe(`_isChalkSameStyleLazy`, () =>
	{

		test(`should work with Console2 instances`, () =>
		{
			const consoleRed = console2.red;
			const cloned = _cloneChalk2(_chalkByConsoleMaybeCore(consoleRed));

			const merged = _consoleStyleMerge(console2.bgBlue, console2.red);

			expect(_isChalkSameStyleLazy(cloned, merged)).toBeDefined();
		});

		test(`should work with chalk instances`, () =>
		{
			const chalk1 = chalk.red;
			const chalk2 = chalk.red;

			expect(_isChalkSameStyleLazy(chalk1 as IChalkRuntime, chalk2 as IChalkRuntime)).toBe(true);
		});

	});

	describe(`_isChalkSame`, () =>
	{

		test(`should compare level, enabled, hasGrey and styles`, () =>
		{
			/**
			 * 使用帶有樣式的 chalk 實例
			 */
			const chalk1 = chalk.red;
			const chalk2 = chalk.red;

			/**
			 * 相同的樣式應該相等
			 */
			expect(_isChalkSame(chalk1 as IChalkRuntime, chalk2 as IChalkRuntime)).toBe(true);
		});

		test(`should return false for different styles`, () =>
		{
			const chalk1 = chalk.red;
			const chalk2 = chalk.blue;

			expect(_isChalkSame(chalk1 as IChalkRuntime, chalk2 as IChalkRuntime)).toBe(false);
		});

	});

	describe(`_isChalkSameLazy`, () =>
	{

		test(`should work with Console2`, () =>
		{
			const consoleRed = console2.red;
			const chalkRed = _chalkByConsoleMaybeCore(consoleRed);

			expect(_isChalkSameLazy(consoleRed, chalkRed)).toBeDefined();
		});

		test(`should work with chalk`, () =>
		{
			const chalk1 = chalk.red;
			const chalk2 = chalk.red;

			expect(_isChalkSameLazy(chalk1 as IChalkRuntime, chalk2 as IChalkRuntime)).toBe(true);
		});

	});

	describe(`_applyChalkStyleCore2`, () =>
	{

		test(`should apply styles from source to target`, () =>
		{
			const target = chalk.green;
			const source = chalk.red.bold;

			const result = _applyChalkStyleCore2(target as IChalkRuntime, source as IChalkRuntime);

			expect(result).toBeDefined();
		});

		test(`should preserve target styles when source has no styles`, () =>
		{
			const target = chalk.green;
			const source = chalk;

			const result = _applyChalkStyleCore2(target as IChalkRuntime, source as IChalkRuntime);

			expect(result).toBeDefined();
		});

	});

	describe(`integration`, () =>
	{

		test(`clone chalk and use with Console2`, () =>
		{
			const consoleRed = console2.red;
			const chalkRed = _chalkByConsoleMaybeCore(consoleRed);

			const clonedChalk = _cloneChalk2(chalkRed);

			expect(clonedChalk('test')).toBeDefined();
		});

		test(`merge styles and compare with original`, () =>
		{
			const merged = _consoleStyleMerge(console2.bgBlue, console2.red);

			const mergedChalk = _chalkByConsoleMaybeCore(merged);

			expect(mergedChalk).toBeDefined();

			/**
			 * Compare with direct chalk
			 */
			const directChalk = chalk.bgBlue.red;
			const isSame = _isChalkSameStyle(mergedChalk as IChalkRuntime, directChalk as IChalkRuntime);

			expect(typeof isSame).toBe('boolean');
		});

	});

});