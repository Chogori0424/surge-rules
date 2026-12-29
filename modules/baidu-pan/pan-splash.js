// Only store a local timestamp. No URL, headers or account data.
const key = 'chogori.pan.splash.started';
const now = Date.now();
if ($argument === 'start') {
    $persistentStore.write(String(now), key);
    $done({});
} else {
    const age = now - Number($persistentStore.read(key));
    // Bidding retries continued after the initial five seconds.
    const retry = /^(?:ads-bid|adsbid|adxbid)\.leadmoad\.com$/i.test($request.hostname);
    $done({matched: age >= 0 && age < (retry ? 15000 : 5000)});
}
