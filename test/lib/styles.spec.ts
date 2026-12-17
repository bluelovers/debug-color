/**
 * 樣式模組測試
 */
/// <reference types="node" />

import { describe, test } from 'node:test';
import '../helpers/snapshot';
import chalk from 'chalk';
import { getStyleNamesByChalk, styleNames, styleNamesFn, styleNamesWithoutFn } from '../../lib/styles';

describe(`Styles Module`, () =>
{

	describe(`getStyleNamesByChalk`, () =>
	{

		test(`should return style names from Chalk instance`, (t: test.TestContext) =>
		{
			const result = getStyleNamesByChalk(chalk);
			t.assert.snapshot(result);
		});

		test(`should return array containing common styles`, (t: test.TestContext) =>
		{
			const result = getStyleNamesByChalk(chalk);
			t.assert.ok(result.includes('bold'));
			t.assert.ok(result.includes('italic'));
			t.assert.ok(result.includes('red'));
			t.assert.ok(result.includes('green'));
		});

	});

	describe(`styleNames`, () =>
	{

		test(`should match snapshot`, (t: test.TestContext) =>
		{
			t.assert.snapshot(styleNames);
		});

		test(`should be non-empty array`, (t: test.TestContext) =>
		{
			t.assert.strictEqual(Array.isArray(styleNames), true);
			t.assert.ok(styleNames.length > 0);
		});

	});

	describe(`styleNamesFn`, () =>
	{

		test(`should match snapshot`, (t: test.TestContext) =>
		{
			t.assert.snapshot(styleNamesFn);
		});

		test(`should contain function-type styles`, (t: test.TestContext) =>
		{
			t.assert.ok(styleNamesFn.includes('rgb'));
			t.assert.ok(styleNamesFn.includes('hsl'));
			t.assert.ok(styleNamesFn.includes('hex'));
		});

	});

	describe(`styleNamesWithoutFn`, () =>
	{

		test(`should match snapshot`, (t: test.TestContext) =>
		{
			t.assert.snapshot(styleNamesWithoutFn);
		});

		test(`should not contain function-type styles`, (t: test.TestContext) =>
		{
			t.assert.ok(!styleNamesWithoutFn.includes('rgb'));
			t.assert.ok(!styleNamesWithoutFn.includes('hex'));
		});

		test(`should contain non-function styles`, (t: test.TestContext) =>
		{
			t.assert.ok(styleNamesWithoutFn.includes('bold'));
			t.assert.ok(styleNamesWithoutFn.includes('italic'));
		});

	});

});
