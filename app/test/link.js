// Welche Links Vibewright an den Standard-Browser gibt (api.link, window.open)
const assert = require('assert');
const { linkErlaubt } = require('../core');
for (const u of ['https://example.com', 'http://localhost', 'http://localhost:3000/a', 'http://127.0.0.1:8080', 'http://LOCALHOST:5173?x', 'http://localhost#a'])
  assert.ok(linkErlaubt(u), u);
for (const u of ['http://example.com', 'http://localhost.evil.com', 'http://localhost@evil.com', 'http://localhost:3000@evil.com', 'http://127.0.0.1.evil.com',
  'file:///C:/Windows/notepad.exe', 'javascript:alert(1)', 'about:blank', 'obsidian://open', null, 42])
  assert.ok(!linkErlaubt(u), String(u));
console.log('link ok');
