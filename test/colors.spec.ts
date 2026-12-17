/// <reference types="node" />
import { describe, test } from 'node:test';
import './helpers/snapshot';
import { styleNames, styleNamesFn, styleNamesWithoutFn } from '../lib/styles';
import { IStylesNameWithoutFn } from '../lib/types';
import { console, Console2 } from '..';
import { Console } from 'console';
import { SYM_CONSOLE, SYM_CHALK, SYM_DATA } from '../lib/val';

describe(`styleNamesWithoutFn`, () =>
{

	styleNamesWithoutFn
		.forEach((color) =>
		{
			test(color, (t: test.TestContext) =>
			{

				let actual = console[color];

				t.assert.snapshot(typeof actual);

				const data = {
					[SYM_CHALK]: actual[SYM_CHALK],
					[SYM_DATA]: actual[SYM_DATA],
				}

				t.assert.ok(actual[SYM_CONSOLE] instanceof Console);

				t.assert.ok(actual.log instanceof Function);
				t.assert.ok(actual.dir instanceof Function);
				t.assert.ok(actual.error instanceof Function);
				t.assert.ok(actual.warn instanceof Function);
				t.assert.ok(actual.time instanceof Function);
				t.assert.ok(actual.timeEnd instanceof Function);
				t.assert.ok(actual.debug instanceof Function);

				t.assert.snapshot(data);

			});
		})
	;

})
