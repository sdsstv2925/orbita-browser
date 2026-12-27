const {test}=require('node:test');
const assert=require('node:assert/strict');
const {resolve,web}=require('../ui/address.js');
for(const [input,expected] of [['example.com','https://example.com/'],['localhost:8080','http://localhost:8080/'],['https://example.com/a','https://example.com/a'],['javascript:alert(1)',null],['data:text/html,test',null],['file:///etc/passwd',null],['https://user:pass@example.com',null],['','',],['olá mundo','https://www.google.com/search?q=ol%C3%A1%20mundo']]) test(input||'empty',()=>assert.equal(resolve(input,'Google'),expected||null));
test('DuckDuckGo',()=>assert.equal(resolve('hello world','DuckDuckGo'),'https://duckduckgo.com/?q=hello%20world'));
test('invalid URL',()=>assert.equal(web('not a url'),null));
