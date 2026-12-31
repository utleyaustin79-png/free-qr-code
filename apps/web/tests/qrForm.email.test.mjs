// AI-assisted contribution; pure email QR encoding regression tests.
// Run from apps/web after workspace dependencies are installed:
//   node --test tests/qrForm.email.test.mjs
import assert from 'node:assert/strict';
import test from 'node:test';
import { encodeContent } from '../src/lib/qrForm.ts';

const fields = ['', 'A&B', 'C++ ? #', 'café', '100%'];

for (const subject of fields) {
  for (const message of fields) {
    test(`email QR correctly preserves subject=${JSON.stringify(subject)}, body=${JSON.stringify(message)}`, () => {
      const uri = encodeContent('email', {
        email: 'contact@example.com',
        objet: subject,
        message,
      });
      const parsed = new URL(uri);
      assert.equal(parsed.protocol, 'mailto:');
      assert.equal(parsed.pathname, 'contact@example.com');
      assert.equal(parsed.searchParams.get('subject'), subject || null);
      assert.equal(parsed.searchParams.get('body'), message || null);
      assert.equal([...parsed.searchParams].length, Number(Boolean(subject)) + Number(Boolean(message)));
    });
  }
}
