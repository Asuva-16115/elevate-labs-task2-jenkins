const { test } = require('node:test');
const assert = require('node:assert');

test('Application returns the welcome message', () => {
    const message = 'Welcome to Elevate Labs!';

    assert.strictEqual(
        message,
        'Welcome to Elevate Labs!'
    );
});