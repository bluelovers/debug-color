/// <reference types="node" />
import { describe, test } from 'node:test';
import { Console2 } from '..';

describe(`describe`, () =>
{

	test(`console2.enabled = void 0`, (t: test.TestContext) =>
	{

		let console2 = new Console2(null);

		t.assert.strictEqual(console2.enabled, true);

		console2.enabled = void 0;

		t.assert.strictEqual(console2.enabled, false);

		console2.enabled = true;

		t.assert.strictEqual(console2.enabled, true);

		console2.enabled = null;

		t.assert.strictEqual(console2.enabled, false);

		console2.enabled = true;

		t.assert.strictEqual(console2.enabled, true);

		console2.enabled = false;

		t.assert.strictEqual(console2.enabled, false);

	});

})
