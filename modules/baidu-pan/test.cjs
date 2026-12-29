const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = name => fs.readFileSync(__dirname + '/' + name, 'utf8');
const mod = read('BaiduPan-Splash.sgmodule');
const code = read('pan-splash.js');
const re = new RegExp(mod.match(/pattern=([^,]+),script-path/)[1]);
const hosts = [...mod.matchAll(/\(DOMAIN,([^()]+)\)/g)].map(x => x[1]);
assert.equal(new Set(hosts).size, 20);
assert.equal(hosts.length, 20);
assert(!hosts.some(h => /(^|\.)(pan\.baidu\.com|meituan\.com|taobao\.com)$/.test(h)));
for (const [path, ok] of [
  ['xep/getcfg?app=netdisk', true], ['xep/getcfg?os=iOS&app=netdisk&type=2', true],
  ['buy/ad/conf?type=splashMode&x=0', true], ['buy/ad/conf?a=b&type=splashMode', true],
  ['xep/getcfg?app=yike', false], ['xep/getcfg?app=netdisk2', false],
  ['buy/ad/get?type=splashMode', false], ['buy/ad/conf?subtype=splashMode', false],
  ['buy/ad/conf?type=splashModeX', false], ['api/list?app=netdisk', false],
  ['rest/2.0/membership/user?method=query', false]
]) assert.equal(re.test('https://pan.baidu.com/' + path), ok, path);
assert(!re.test('https://pan.baidu.com.example/xep/getcfg?app=netdisk'));
const data = new Map();
function run(action, ms, hostname) {
  let result;
  vm.runInNewContext(code, {
    $argument: action, $request: { hostname }, Date: { now: () => 100000 + ms },
    $persistentStore: { read: k => data.get(k), write: (v, k) => data.set(k, v) },
    $done: r => { assert.equal(result, undefined); result = r; }
  });
  return result;
}
assert.equal(run('gate', 0, hosts[0]).matched, false);
assert.equal(JSON.stringify(run('start', 0)), '{}');
assert.deepEqual([...data.values()], ['100000']);
for (const h of hosts) {
  const end = h.endsWith('.leadmoad.com') ? 15000 : 5000;
  for (const t of [-1, 0, end - 1, end, end + 1])
    assert.equal(run('gate', t, h).matched, t >= 0 && t < end, h);
}
run('start', 7000);
assert(run('gate', 7001, hosts[0]).matched);
console.log('Trigger, host list and timing tests passed.');
