/**
 * 工具函數模組測試
 */
/// <reference types="node" />

import { describe, test } from 'node:test';
import '../helpers/snapshot';
import { Console2 } from '../..';
import { createFnChalkByConsole, chalkByConsoleMaybe, createChalkStyleLog, hasConsoleStream, arrayIncludes } from '../../lib/util';

describe(`Util Module`, () =>
{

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

		test(`should match snapshot for default chalk behavior`, (t: test.TestContext) =>
		{
			const result = chalkByConsoleMaybe();
			t.assert.snapshot(result);
		});

	});

	describe(`createFnChalkByConsole`, () =>
	{

		test(`should create callback function that can access chalk`, (t: test.TestContext) =>
		{
			const console2 = new Console2(null);
			const fn = createFnChalkByConsole(console2);

			const result = fn((chalk, _console) =>
			{
				return chalk.green('test');
			});

			t.assert.notStrictEqual(result, undefined);
			t.assert.strictEqual(typeof result, 'string');
		});

		test(`should pass console instance to callback`, (t: test.TestContext) =>
		{
			const console2 = new Console2(null);
			let receivedConsole: Console2 | undefined;

			createFnChalkByConsole(console2)((chalk, _console) =>
			{
				receivedConsole = _console;
				return chalk.bold('test');
			});

			t.assert.strictEqual(receivedConsole, console2);
		});

		test(`should match snapshot`, (t: test.TestContext) =>
		{
			const console2 = new Console2(null);
			const fn = createFnChalkByConsole(console2);

			const result = fn((chalk, _console) =>
			{
				return chalk.red('error') + chalk.green('success');
			});

			t.assert.snapshot(result);
		});

	});

	describe(`createChalkStyleLog`, () =>
	{

		test(`should throw error for invalid name`, (t: test.TestContext) =>
		{
			const console2 = new Console2(null);

			t.assert.throws(() =>
			{
				createChalkStyleLog(console2, '');
			});

			t.assert.throws(() =>
			{
				createChalkStyleLog(console2, 'log');
			});
		});

	});

	describe(`hasConsoleStream`, () =>
	{

		test(`should return true for Console2`, (t: test.TestContext) =>
		{
			const console2 = new Console2(null);
			t.assert.strictEqual(hasConsoleStream(console2), true);
		});

		test(`should return false for plain object`, (t: test.TestContext) =>
		{
			const obj = { foo: 'bar' };
			t.assert.strictEqual(hasConsoleStream(obj), false);
		});

		test(`should match snapshot for stream detection`, (t: test.TestContext) =>
		{
			const console2 = new Console2(null);
			const result = {
				hasStream: hasConsoleStream(console2),
				hasStdout: !!console2._stdout,
				hasStderr: !!console2._stderr,
			};

			t.assert.snapshot(result);
		});

	});

	describe(`arrayIncludes`, () =>
	{

		test(`should return true when value exists in array`, (t: test.TestContext) =>
		{
			const arr = ['a', 'b', 'c'];
			t.assert.strictEqual(arrayIncludes(arr, 'b'), true);
		});

		test(`should return false when value does not exist`, (t: test.TestContext) =>
		{
			const arr = ['a', 'b', 'c'];
			t.assert.strictEqual(arrayIncludes(arr, 'd'), false);
		});

		test(`should return true for number in number array`, (t: test.TestContext) =>
		{
			const arr = [1, 2, 3];
			t.assert.strictEqual(arrayIncludes(arr, 2), true);
		});

		test(`should match snapshot`, (t: test.TestContext) =>
		{
			const arr = ['foo', 'bar', 'baz'];
			t.assert.snapshot(arrayIncludes(arr, 'bar'));
			t.assert.snapshot(arrayIncludes(arr, 'qux'));
		});

	});

});
