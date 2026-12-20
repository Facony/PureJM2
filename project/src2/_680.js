/*!
 * module 680
 * deps: []
 */
export default function __module_680__(g,r,i,a,m,e,d) {
var t, n;
t = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/', n = {
  rotl: function (t, n) {
    return t << n | t >>> 32 - n;
  },
  rotr: function (t, n) {
    return t << 32 - n | t >>> n;
  },
  endian: function (t) {
    if (t.constructor == Number) return 16711935 & n.rotl(t, 8) | 4278255360 & n.rotl(t, 24);
    for (var o = 0; o < t.length; o++) t[o] = n.endian(t[o]);
    return t;
  },
  randomBytes: function (t) {
    for (var n = []; t > 0; t--) n.push(Math.floor(256 * Math.random()));
    return n;
  },
  bytesToWords: function (t) {
    for (var n = [], o = 0, u = 0; o < t.length; o++, u += 8) n[u >>> 5] |= t[o] << 24 - u % 32;
    return n;
  },
  wordsToBytes: function (t) {
    for (var n = [], o = 0; o < 32 * t.length; o += 8) n.push(t[o >>> 5] >>> 24 - o % 32 & 255);
    return n;
  },
  bytesToHex: function (t) {
    for (var n = [], o = 0; o < t.length; o++) n.push((t[o] >>> 4).toString(16)), n.push((15 & t[o]).toString(16));
    return n.join('');
  },
  hexToBytes: function (t) {
    for (var n = [], o = 0; o < t.length; o += 2) n.push(parseInt(t.substr(o, 2), 16));
    return n;
  },
  bytesToBase64: function (n) {
    for (var o = [], u = 0; u < n.length; u += 3) for (var f = n[u] << 16 | n[u + 1] << 8 | n[u + 2], s = 0; s < 4; s++) 8 * u + 6 * s <= 8 * n.length ? o.push(t.charAt(f >>> 6 * (3 - s) & 63)) : o.push('=');
    return o.join('');
  },
  base64ToBytes: function (n) {
    n = n.replace(/[^A-Z0-9+\/]/gi, '');
    for (var o = [], u = 0, f = 0; u < n.length; f = ++u % 4) 0 != f && o.push((t.indexOf(n.charAt(u - 1)) & Math.pow(2, -2 * f + 8) - 1) << 2 * f | t.indexOf(n.charAt(u)) >>> 6 - 2 * f);
    return o;
  }
}, m.exports = n;

}
