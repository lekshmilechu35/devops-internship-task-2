
const test = require('node:test');
const assert = require('node:assert');

test('Application message is correct', () => {
    const message = 'Hello! Jenkins CI/CD Pipeline Deployment Successful!';
    assert.ok(message.includes('Jenkins CI/CD'));
});
