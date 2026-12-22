import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import ts from 'typescript';

function readJson(path) {
    return JSON.parse(readFileSync(path, 'utf8'));
}

function runtimeMessages() {
    const messages = new Set();
    for (const file of readdirSync('src', { recursive: true })) {
        if (!file.endsWith('.ts')) {
            continue;
        }
        const source = ts.createSourceFile(file, readFileSync(join('src', file), 'utf8'), ts.ScriptTarget.Latest);
        function visit(node) {
            if (ts.isCallExpression(node) && node.expression.getText(source) === 'vscode.l10n.t') {
                const message = node.arguments[0];
                assert.ok(ts.isStringLiteralLike(message), `Expected a literal message in ${file}`);
                messages.add(message.text);
            }
            ts.forEachChild(node, visit);
        }
        visit(source);
    }
    return [...messages].sort();
}

const manifestKeys = Object.keys(readJson('package.nls.json')).sort();
const messages = runtimeMessages();
const locales = readdirSync('.').filter(file => /^package\.nls\.[^.]+\.json$/.test(file))
    .map(file => file.split('.')[2]).sort();

test('each runtime bundle has a matching manifest translation', () => {
    const bundles = readdirSync('l10n').filter(file => /^bundle\.l10n\.[^.]+\.json$/.test(file));
    assert.deepEqual(bundles.sort(), locales.map(locale => `bundle.l10n.${locale}.json`).sort());
});

for (const locale of locales) {
    test(`${locale}: command and setting translations`, () => {
        const manifest = readJson(`package.nls.${locale}.json`);
        assert.deepEqual(Object.keys(manifest).sort(), manifestKeys);
        for (const key of manifestKeys) {
            assert.ok(manifest[key].trim(), key);
        }
    });

    test(`${locale}: runtime messages preserve placeholders and icons`, () => {
        const bundle = readJson(`l10n/bundle.l10n.${locale}.json`);
        assert.deepEqual(Object.keys(bundle).sort(), messages);
        const tokens = text => (text.match(/\{\d+\}|\$\([a-z-]+\)/g) ?? []).sort();
        for (const message of messages) {
            assert.ok(bundle[message].trim(), message);
            assert.deepEqual(tokens(bundle[message]), tokens(message), message);
        }
    });
}
