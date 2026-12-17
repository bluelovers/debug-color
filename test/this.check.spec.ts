/// <reference types="node" />
import { describe, test } from 'node:test';
import './helpers/snapshot';
import { console, Console2 } from '../index';

describe(`describe`, () =>
{
	console.enabledColor = true;

	test(`color._logArgv`, (t: test.TestContext) =>
	{
		let argv = [{
			data: {
				a: 777,
			}
		}];

		let m = console.magenta;

		// @ts-ignore
		let actual = m._logArgv(argv);
		// @ts-ignore
		let expected = console.magenta._logArgv(argv)

		t.assert.deepStrictEqual(actual, expected);

		t.assert.snapshot(actual);

	});

	test(`console._logArgv`, (t: test.TestContext) =>
	{
		let argv = [{
			data: {
				a: 777,
			}
		}];

		let m = console;

		// @ts-ignore
		let actual = m._logArgv(argv);
		// @ts-ignore
		let expected = console._logArgv(argv)

		// @ts-ignore
		let actual2 = m.magenta._logArgv(argv);

		t.assert.deepStrictEqual(actual, expected);

		t.assert.notDeepStrictEqual(actual2, expected);

		t.assert.snapshot(actual);
		t.assert.snapshot(actual2);

	});

	test(`log`, (t: test.TestContext) =>
	{
		let m = console.magenta;
		let log = m.log;

		t.assert.doesNotThrow(() => log(__filename));

		t.assert.doesNotThrow(() => log(111));

		log = console.log;

		t.assert.doesNotThrow(() => log(222));

		t.assert.doesNotThrow(() => console.log.call(m, 333));

		t.assert.doesNotThrow(() => Console2.prototype.log.call(m.green, 444));

		t.assert.doesNotThrow(() => log.call(console, 555));

		t.assert.doesNotThrow(() => console.magenta.log.call(console, 666));

	});

	test(`Promise log`, async (t: test.TestContext) =>
	{
		let m = console.magenta;
		let log = m.log;

		await t.assert.doesNotThrow(async () =>
		{
			await Promise.resolve(999).then(log);
		});

	});

})
