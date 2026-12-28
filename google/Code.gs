/**
 * Roots & Wings birthday app: shared list and morning alert.
 * Lives inside the private Google Sheet (Extensions, then Apps Script). Setup steps: google/SETUP.md
 * No passwords or keys are written in this file. They are created in the Sheet and kept by Google.
 * @OnlyCurrentDoc
 */
var ZONE = 'Asia/Kolkata', ALERT_HOUR = 7; // used until a time is chosen in the menu: Birthday app, Set alert time
var SITE = 'https://manima-group.github.io/RandW-birthday-greetings/';

/* ---------- Menu in the Sheet ---------- */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Birthday app')
    .addItem('Start (set team password)', 'start').addItem('Set alert time', 'setTime').addItem('Check the list', 'checkList')
    .addItem('Send today\'s alert now', 'alertNow').addSeparator()
    .addItem('Sign out all phones', 'signOutAll').addToUi();
}
function start() {
  var ui = SpreadsheetApp.getUi(), r = ui.prompt('Team password', 'Choose a password for the admins, 8 letters or more. Phones already signed in will need to sign in again.', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  var pw = r.getResponseText().trim();
  if (pw.length < 8) return ui.alert('Please choose at least 8 letters.');
  var p = props(), salt = newId();
  dropDevices(); p.setProperties({ salt: salt, pass: slow(pw, salt) });
  if (!p.getProperty('priv')) { var d = randomKey(); p.setProperties({ priv: d.toString(16), pub: b64(point(mul(d, G))) }); }
  schedule();
  ui.alert('Ready. The password is set and the morning alert is on.');
}
function schedule() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'morning') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('morning').timeBased().everyDays(1).atHour(+(props().getProperty('hour') || ALERT_HOUR)).nearMinute(0).inTimezone(ZONE).create();
}
function setTime() {
  var ui = SpreadsheetApp.getUi(), now = +(props().getProperty('hour') || ALERT_HOUR);
  var r = ui.prompt('Alert time', 'At which hour should the birthday alert come? Type a number from 5 to 21, for example 8 for 8 am or 17 for 5 pm. It is ' + now + ' now.', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  var m = r.getResponseText().trim().match(/^(\d{1,2})(?::00)?\s*(am|pm)?$/i), h = m ? +m[1] : -1;
  if (m && m[2]) h = h < 1 || h > 12 ? -1 : h % 12 + (/pm/i.test(m[2]) ? 12 : 0);
  if (h < 5 || h > 21) return ui.alert('Please type a whole hour from 5 to 21. The time was not changed.');
  props().setProperty('hour', String(h)); schedule();
  ui.alert('Done. The alert will come at about ' + (h % 12 || 12) + (h < 12 ? ' am' : ' pm') + ' every day that has a birthday.');
}
function checkList() {
  var x = readList(), t = todays(x.list);
  SpreadsheetApp.getUi().alert(x.list.length + ' children found. Birthdays today: ' + (t.map(function (c) { return c.name; }).join(', ') || 'none') + '.' +
    (x.bad.length ? '\n\nPlease check these rows (name or date missing or unclear): ' + x.bad.map(function (b) { return b.row + (b.name ? ' ' + b.name : ''); }).join(', ') : ''));
}
function alertNow() { SpreadsheetApp.getUi().alert(morning()); }
function signOutAll() { dropDevices(); SpreadsheetApp.getUi().alert('All phones are signed out.'); }

/* ---------- Morning alert ---------- */
function morning() {
  var t = todays(readList().list); if (!t.length) return 'No birthdays today, so no alert was sent.';
  var n = t.map(function (c) { return c.name; }), names = n.length > 4 ? n.slice(0, 3).join(', ') + ' and ' + (n.length - 3) + ' more' : n.length > 1 ? n.slice(0, -1).join(', ') + ' and ' + n[n.length - 1] : n[0];
  var r = pushAll({ title: n.length === 1 ? 'Birthday today 🎂' : n.length + ' birthdays today 🎂', body: names + '. Tap to send wishes.' });
  return 'Alert sent to ' + r.ok + ' phone(s).' + (r.failed ? ' It did not reach ' + r.failed + '.' : '');
}
function pushAll(msg) {
  var r = { ok: 0, failed: 0 }, all = props().getProperties();
  Object.keys(all).forEach(function (k) {
    if (k.indexOf('dev_') !== 0) return; var d = JSON.parse(all[k]); if (!d.sub) return;
    push(d.sub, msg, k) ? r.ok++ : r.failed++;
  });
  return r;
}

/* ---------- The app talks to this ---------- */
function doGet() { return ContentService.createTextOutput('The birthday app is connected.'); }
function doPost(e) {
  var out; try { out = handle(JSON.parse(e.postData.contents)); } catch (x) { console.error(x && x.stack || x); out = { error: 'server' }; }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
function handle(q) {
  var p = props(), lock = LockService.getScriptLock();
  if (q.do === 'login') {
    lock.waitLock(20000);
    try {
      if (!p.getProperty('pass')) return { error: 'notready' };
      var c = CacheService.getScriptCache(), tries = +(c.get('tries') || 0);
      if (tries >= 10) return { error: 'wait' };
      if (slow(String(q.password || '').slice(0, 200).trim(), p.getProperty('salt')) !== p.getProperty('pass')) { c.put('tries', String(tries + 1), 900); return { error: 'password' }; }
      var token = newId() + newId(); p.setProperty(devKey(token), JSON.stringify({ at: Date.now() }));
      return state(token);
    } finally { lock.releaseLock(); }
  }
  var k = devKey(String(q.token || '')), raw = p.getProperty(k); if (!raw) return { error: 'signin' };
  var d = JSON.parse(raw);
  if (q.do === 'list') return state();
  if (q.do === 'logout') { p.deleteProperty(k); return { ok: true }; }
  if (q.do === 'sub') {
    var s = q.sub; if (s && !(goodPush(s.endpoint) && un64(s.p256dh).length === 65 && un64(s.auth).length === 16)) return { error: 'sub' };
    d.sub = s ? { endpoint: s.endpoint, p256dh: s.p256dh, auth: s.auth } : undefined; p.setProperty(k, JSON.stringify(d)); return { ok: true };
  }
  if (q.do === 'test') return { ok: !!d.sub && push(d.sub, { title: 'Alerts are on 🎂', body: 'You will be told each morning when there is a birthday.' }, k) };
  if (q.do === 'sent') {
    var valid = todays(readList().list).map(idOf);
    lock.waitLock(20000);
    try {
      var now = sentIds(); (q.ids || []).forEach(function (i) { if (valid.indexOf(i) >= 0 && now.indexOf(i) < 0) now.push(i); });
      p.setProperty('sent', JSON.stringify({ day: today(), ids: now })); return { sent: now };
    } finally { lock.releaseLock(); }
  }
  return { error: 'server' };
}
function state(token) { var x = readList(); return { token: token, key: props().getProperty('pub'), list: x.list, bad: x.bad, sent: sentIds() }; }
function sentIds() { var s = JSON.parse(props().getProperty('sent') || '{}'); return s.day === today() ? s.ids : []; }
function idOf(c) { return [c.name, c.group, c.d, c.m].join('|'); }
function today() { return Utilities.formatDate(new Date(), ZONE, 'yyyy-M-d'); }
function props() { return PropertiesService.getScriptProperties(); }
function newId() { return Utilities.getUuid().replace(/-/g, ''); }
function devKey(t) { return 'dev_' + b64(sha(bytes(t))); }
function dropDevices() { var p = props(); Object.keys(p.getProperties()).forEach(function (k) { if (k.indexOf('dev_') === 0) p.deleteProperty(k); }); }
function slow(pw, salt) { var h = bytes(salt + pw), key = bytes(salt); for (var i = 0; i < 300; i++) h = hmac(key, h); return b64(h); }

/* ---------- Reading the Sheet. Every tab with "Name" and "Date of birth" headings is used. ---------- */
var MON = 'jan feb mar apr may jun jul aug sep oct nov dec'.split(' ');
function valid(d, m) { return m >= 1 && m <= 12 && d >= 1 && d <= new Date(2024, m, 0).getDate() ? { d: d, m: m } : null; }
function readDate(v, zone) {
  if (Object.prototype.toString.call(v) === '[object Date]') { if (isNaN(v)) return null; var a = Utilities.formatDate(v, zone, 'd-M').split('-'); return valid(+a[0], +a[1]); }
  var s = String(v == null ? '' : v).trim(), k;
  if (/^\d{4,6}(\.\d+)?$/.test(s)) { var t = new Date(Date.UTC(1899, 11, 30) + Math.floor(+s) * 864e5); return +s < 61 ? null : valid(t.getUTCDate(), t.getUTCMonth() + 1); }
  if (k = s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/)) return valid(+k[3], +k[2]);
  if (k = s.match(/^(\d{1,2})(?:st|nd|rd|th)?[-\s\/.,]*([a-z]{3,})/i)) return valid(+k[1], MON.indexOf(k[2].slice(0, 3).toLowerCase()) + 1);
  if (k = s.match(/^([a-z]{3,})[-\s\/.,]*(\d{1,2})(?!\d)/i)) return valid(+k[2], MON.indexOf(k[1].slice(0, 3).toLowerCase()) + 1);
  if (k = s.match(/^(\d{1,2})[-\/.](\d{1,2})(?:[-\/.]\d{2,4})?$/)) return valid(+k[1], +k[2]); // day first, as in India
  return null;
}
function readList() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), zone = ss.getSpreadsheetTimeZone(), list = [], bad = [];
  ss.getSheets().forEach(function (sheet) {
    if (!sheet.getLastRow()) return;
    var rows = sheet.getDataRange().getValues();
    var h = rows.slice(0, 15).findIndex(function (r) { return r.some(function (c) { return /birth|\bdob\b|\bd\.o\.b/i.test(c); }) && r.some(function (c) { return /name/i.test(c); }); });
    if (h < 0) return;
    var H = rows[h].map(function (c) { return String(c).trim().toLowerCase(); });
    var col = function (ts) { for (var j = 0; j < ts.length; j++) { var i = H.findIndex(function (x) { return ts[j].test(x); }); if (i >= 0) return i; } return -1; };
    var n = col([/^name$/, /(child|student|kid|devotee|full).*name/, /^name(?!.*(father|mother|parent))/, /^(?!.*(father|mother|parent|group|guardian|mentor)).*name/]), b = col([/birth|\bdob\b|d\.o\.b/]), t = col([/batch|class|level/]), g = col([/group|whatsapp/]);
    var cell = function (r, i) { return i < 0 ? '' : String(r[i]).trim(); };
    rows.slice(h + 1).forEach(function (r, i) {
      var name = cell(r, n).replace(/\s+/g, ' '), x = readDate(r[b], zone);
      if (!name && !cell(r, b)) return;
      if (name && x) list.push({ name: name.slice(0, 40), d: x.d, m: x.m, batch: cell(r, t), group: cell(r, g) }); else bad.push({ row: h + i + 2, name: name });
    });
  });
  return { list: list, bad: bad };
}
function todays(list) {
  var a = today().split('-').map(Number), leap = new Date(a[0], 1, 29).getMonth() === 1;
  return list.filter(function (c) { return c.m === a[1] && c.d === a[2] || c.m === 2 && c.d === 29 && a[1] === 2 && a[2] === 28 && !leap; });
}

/* ---------- Sending a phone notification (Web Push: RFC 8291, 8188 and 8292) ---------- */
function goodPush(u) { return /^https:\/\/([a-z0-9-]+\.)*(fcm\.googleapis\.com|push\.services\.mozilla\.com|push\.apple\.com|notify\.windows\.com)\//.test(String(u)) && u.length < 1500; }
function push(sub, msg, devKeyName) {
  try {
    if (!goodPush(sub.endpoint)) return false;
    var code = UrlFetchApp.fetch(sub.endpoint, {
      method: 'post', contentType: 'application/octet-stream', payload: signed(seal(sub, utf8(JSON.stringify(msg)))), muteHttpExceptions: true,
      headers: { TTL: '43200', Urgency: 'high', 'Content-Encoding': 'aes128gcm', Authorization: 'vapid t=' + pass(sub.endpoint.match(/^https:\/\/[^\/]+/)[0]) + ', k=' + props().getProperty('pub') }
    }).getResponseCode();
    if (code === 404 || code === 410) { var p = props(), d = JSON.parse(p.getProperty(devKeyName) || '{}'); delete d.sub; p.setProperty(devKeyName, JSON.stringify(d)); } // app removed from that phone
    if (code >= 300) console.warn('Push answered ' + code);
    return code < 300;
  } catch (x) { console.error(x); return false; }
}
function pass(aud) {
  var body = b64(bytes('{"typ":"JWT","alg":"ES256"}')) + '.' + b64(bytes(JSON.stringify({ aud: aud, exp: Math.floor(Date.now() / 1000) + 43200, sub: SITE })));
  return body + '.' + b64(ecSign(sha(bytes(body)), BigInt('0x' + props().getProperty('priv'))));
}
function seal(sub, text) {
  var ua = un64(sub.p256dh), d = randomKey(), pub = point(mul(d, G)), salt = sha(bytes(newId() + newId())).slice(0, 16), one = [1];
  var secret = toBytes(mul(d, unpoint(ua))[0]);
  var ikm = hmac(hmac(un64(sub.auth), secret), bytes('WebPush: info\0').concat(ua, pub, one)), prk = hmac(salt, ikm);
  var key = hmac(prk, bytes('Content-Encoding: aes128gcm\0').concat(one)).slice(0, 16), nonce = hmac(prk, bytes('Content-Encoding: nonce\0').concat(one)).slice(0, 12);
  return salt.concat([0, 0, 16, 0, 65], pub, gcm(key, nonce, text.concat([2])));
}

/* Bytes. Google uses -128..127, the code below uses 0..255. */
function plain(a) { return Array.prototype.map.call(a, function (x) { return x & 255; }); }
function signed(a) { return a.map(function (x) { return x > 127 ? x - 256 : x; }); }
function utf8(s) { return plain(Utilities.newBlob(s).getBytes()); }
function bytes(s) { return utf8(s); }
function sha(a) { return plain(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, signed(a))); }
function hmac(key, a) { return plain(Utilities.computeHmacSha256Signature(signed(a), signed(key))); }
function b64(a) { return Utilities.base64EncodeWebSafe(signed(a)).replace(/=+$/, ''); }
function un64(s) { s = String(s).replace(/=+$/, ''); while (s.length % 4) s += '='; return plain(Utilities.base64DecodeWebSafe(s)); }
function toBig(a) { return BigInt('0x' + a.map(function (x) { return (x + 256).toString(16).slice(1); }).join('')); }
function toBytes(n) { var h = n.toString(16).padStart(64, '0'), a = []; for (var i = 0; i < 64; i += 2) a.push(parseInt(h.substr(i, 2), 16)); return a; }

/* P-256 curve */
var P = BigInt('0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff'), N = BigInt('0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551');
var B = BigInt('0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b');
var G = [BigInt('0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296'), BigInt('0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5')];
var _0 = BigInt(0), _1 = BigInt(1), _2 = BigInt(2), _3 = BigInt(3), _4 = BigInt(4), _8 = BigInt(8);
function mod(a, m) { a %= m; return a < _0 ? a + m : a; }
function inv(a, m) { var r = m, s = mod(a, m), t = _0, u = _1; while (s) { var q = r / s, x = r - q * s; r = s; s = x; x = t - q * u; t = u; u = x; } return mod(t, m); }
function twice(p) {
  if (!p[2]) return p; var z2 = mod(p[2] * p[2], P), y2 = mod(p[1] * p[1], P), s = mod(_4 * p[0] * y2, P), m = mod(_3 * (p[0] - z2) * (p[0] + z2), P), x = mod(m * m - _2 * s, P);
  return [x, mod(m * (s - x) - _8 * y2 * y2, P), mod(_2 * p[1] * p[2], P)];
}
function add(p, q) {
  if (!p[2]) return q; if (!q[2]) return p;
  var z1 = mod(p[2] * p[2], P), z2 = mod(q[2] * q[2], P), u1 = mod(p[0] * z2, P), u2 = mod(q[0] * z1, P), s1 = mod(p[1] * q[2] * z2, P), s2 = mod(q[1] * p[2] * z1, P);
  if (u1 === u2) return s1 === s2 ? twice(p) : [_0, _1, _0];
  var h = mod(u2 - u1, P), r = mod(s2 - s1, P), h2 = mod(h * h, P), h3 = mod(h * h2, P), v = mod(u1 * h2, P), x = mod(r * r - h3 - _2 * v, P);
  return [x, mod(r * (v - x) - s1 * h3, P), mod(h * p[2] * q[2], P)];
}
function mul(k, p) { var r = [_0, _1, _0], a = [p[0], p[1], _1]; while (k) { if (k & _1) r = add(r, a); a = twice(a); k >>= _1; } var z = inv(r[2], P), z2 = mod(z * z, P); return [mod(r[0] * z2, P), mod(r[1] * z2 * z, P)]; }
function point(p) { return [4].concat(toBytes(p[0]), toBytes(p[1])); }
function unpoint(a) { var x = toBig(a.slice(1, 33)), y = toBig(a.slice(33)); if (a[0] !== 4 || mod(y * y - x * x * x + _3 * x - B, P)) throw Error('Bad key'); return [x, y]; }
function randomKey() { return mod(toBig(sha(bytes(newId() + newId() + newId()))), N - _1) + _1; }
function ecSign(hash, d) { var k = randomKey(), r = mod(mul(k, G)[0], N), s = mod(inv(k, N) * (toBig(hash) + r * d), N); return toBytes(r).concat(toBytes(s)); }

/* AES-128-GCM */
function aes(key) {
  var S = [], p = 1, q = 1; do { p = p ^ (p << 1 & 255) ^ (p & 128 ? 27 : 0); q ^= q << 1; q ^= q << 2; q ^= q << 4; q &= 255; if (q & 128) q ^= 9; var x = q ^ (q << 1 | q >> 7) ^ (q << 2 | q >> 6) ^ (q << 3 | q >> 5) ^ (q << 4 | q >> 4); S[p] = (x ^ 99) & 255; } while (p !== 1); S[0] = 99;
  var w = key.slice(), rc = 1; for (var i = 16; i < 176; i += 4) { var t = w.slice(i - 4, i); if (i % 16 === 0) { t = [S[t[1]] ^ rc, S[t[2]], S[t[3]], S[t[0]]]; rc = rc << 1 ^ (rc & 128 ? 283 : 0); } for (var j = 0; j < 4; j++) w[i + j] = w[i + j - 16] ^ t[j]; }
  var dbl = function (a) { return a << 1 & 255 ^ (a & 128 ? 27 : 0); };
  return function (b) {
    var s = b.map(function (v, i) { return v ^ w[i]; });
    for (var r = 1; r <= 10; r++) {
      var t = s.map(function (_, i) { return S[s[(i + 4 * (i % 4)) % 16]]; });
      if (r < 10) for (var c = 0; c < 16; c += 4) { var a = t.slice(c, c + 4), e = a[0] ^ a[1] ^ a[2] ^ a[3]; for (var j = 0; j < 4; j++) t[c + j] = a[j] ^ e ^ dbl(a[j] ^ a[(j + 1) % 4]); }
      s = t.map(function (v, i) { return v ^ w[r * 16 + i]; });
    }
    return s;
  };
}
function gcm(key, nonce, text) {
  var enc = aes(key), zero = Array(16).fill(0), H = toBig(enc(zero)), R = BigInt('0xe1') << BigInt(120), top = BigInt(127), out = [];
  var block = function (n) { return enc(nonce.concat([n >>> 24, n >>> 16 & 255, n >>> 8 & 255, n & 255])); };
  for (var i = 0; i < text.length; i += 16) { var ks = block(i / 16 + 2); text.slice(i, i + 16).forEach(function (v, j) { out.push(v ^ ks[j]); }); }
  var times = function (x) { var z = _0, v = H; for (var i = top; i >= _0; i--) { if (x >> i & _1) z ^= v; v = v & _1 ? v >> _1 ^ R : v >> _1; } return z; };
  var y = _0; for (i = 0; i < out.length; i += 16) y = times(y ^ toBig(out.slice(i, i + 16).concat(zero).slice(0, 16)));
  y = times(y ^ BigInt(out.length * 8)); var tag = toBytes(y).slice(16), first = block(1);
  return out.concat(tag.map(function (v, i) { return v ^ first[i]; }));
}
