/*!
 * module 679
 * deps: [680,681,682]
 */
export default function __module_679__(g,r,i,a,m,e,d) {
var t, n, o, s, u;
t = r(d[0]), n = r(d[1]).utf8, o = r(d[2]), s = r(d[1]).bin, (u = function u(c, f) {
  c.constructor == String ? c = f && 'binary' === f.encoding ? s.stringToBytes(c) : n.stringToBytes(c) : o(c) ? c = Array.prototype.slice.call(c, 0) : Array.isArray(c) || c.constructor === Uint8Array || (c = c.toString());
  for (var y = t.bytesToWords(c), l = 8 * c.length, _ = 1732584193, v = -271733879, h = -1732584194, b = 271733878, T = 0; T < y.length; T++) y[T] = 16711935 & (y[T] << 8 | y[T] >>> 24) | 4278255360 & (y[T] << 24 | y[T] >>> 8);
  y[l >>> 5] |= 128 << l % 32, y[14 + (l + 64 >>> 9 << 4)] = l;
  var A = u._ff,
    B = u._gg,
    S = u._hh,
    p = u._ii;
  for (T = 0; T < y.length; T += 16) {
    var w = _,
      x = v,
      z = h,
      k = b;
    v = p(v = p(v = p(v = p(v = S(v = S(v = S(v = S(v = B(v = B(v = B(v = B(v = A(v = A(v = A(v = A(v, h = A(h, b = A(b, _ = A(_, v, h, b, y[T + 0], 7, -680876936), v, h, y[T + 1], 12, -389564586), _, v, y[T + 2], 17, 606105819), b, _, y[T + 3], 22, -1044525330), h = A(h, b = A(b, _ = A(_, v, h, b, y[T + 4], 7, -176418897), v, h, y[T + 5], 12, 1200080426), _, v, y[T + 6], 17, -1473231341), b, _, y[T + 7], 22, -45705983), h = A(h, b = A(b, _ = A(_, v, h, b, y[T + 8], 7, 1770035416), v, h, y[T + 9], 12, -1958414417), _, v, y[T + 10], 17, -42063), b, _, y[T + 11], 22, -1990404162), h = A(h, b = A(b, _ = A(_, v, h, b, y[T + 12], 7, 1804603682), v, h, y[T + 13], 12, -40341101), _, v, y[T + 14], 17, -1502002290), b, _, y[T + 15], 22, 1236535329), h = B(h, b = B(b, _ = B(_, v, h, b, y[T + 1], 5, -165796510), v, h, y[T + 6], 9, -1069501632), _, v, y[T + 11], 14, 643717713), b, _, y[T + 0], 20, -373897302), h = B(h, b = B(b, _ = B(_, v, h, b, y[T + 5], 5, -701558691), v, h, y[T + 10], 9, 38016083), _, v, y[T + 15], 14, -660478335), b, _, y[T + 4], 20, -405537848), h = B(h, b = B(b, _ = B(_, v, h, b, y[T + 9], 5, 568446438), v, h, y[T + 14], 9, -1019803690), _, v, y[T + 3], 14, -187363961), b, _, y[T + 8], 20, 1163531501), h = B(h, b = B(b, _ = B(_, v, h, b, y[T + 13], 5, -1444681467), v, h, y[T + 2], 9, -51403784), _, v, y[T + 7], 14, 1735328473), b, _, y[T + 12], 20, -1926607734), h = S(h, b = S(b, _ = S(_, v, h, b, y[T + 5], 4, -378558), v, h, y[T + 8], 11, -2022574463), _, v, y[T + 11], 16, 1839030562), b, _, y[T + 14], 23, -35309556), h = S(h, b = S(b, _ = S(_, v, h, b, y[T + 1], 4, -1530992060), v, h, y[T + 4], 11, 1272893353), _, v, y[T + 7], 16, -155497632), b, _, y[T + 10], 23, -1094730640), h = S(h, b = S(b, _ = S(_, v, h, b, y[T + 13], 4, 681279174), v, h, y[T + 0], 11, -358537222), _, v, y[T + 3], 16, -722521979), b, _, y[T + 6], 23, 76029189), h = S(h, b = S(b, _ = S(_, v, h, b, y[T + 9], 4, -640364487), v, h, y[T + 12], 11, -421815835), _, v, y[T + 15], 16, 530742520), b, _, y[T + 2], 23, -995338651), h = p(h, b = p(b, _ = p(_, v, h, b, y[T + 0], 6, -198630844), v, h, y[T + 7], 10, 1126891415), _, v, y[T + 14], 15, -1416354905), b, _, y[T + 5], 21, -57434055), h = p(h, b = p(b, _ = p(_, v, h, b, y[T + 12], 6, 1700485571), v, h, y[T + 3], 10, -1894986606), _, v, y[T + 10], 15, -1051523), b, _, y[T + 1], 21, -2054922799), h = p(h, b = p(b, _ = p(_, v, h, b, y[T + 8], 6, 1873313359), v, h, y[T + 15], 10, -30611744), _, v, y[T + 6], 15, -1560198380), b, _, y[T + 13], 21, 1309151649), h = p(h, b = p(b, _ = p(_, v, h, b, y[T + 4], 6, -145523070), v, h, y[T + 11], 10, -1120210379), _, v, y[T + 2], 15, 718787259), b, _, y[T + 9], 21, -343485551), _ = _ + w >>> 0, v = v + x >>> 0, h = h + z >>> 0, b = b + k >>> 0;
  }
  return t.endian([_, v, h, b]);
})._ff = function (t, n, o, s, u, c, f) {
  var y = t + (n & o | ~n & s) + (u >>> 0) + f;
  return (y << c | y >>> 32 - c) + n;
}, u._gg = function (t, n, o, s, u, c, f) {
  var y = t + (n & s | o & ~s) + (u >>> 0) + f;
  return (y << c | y >>> 32 - c) + n;
}, u._hh = function (t, n, o, s, u, c, f) {
  var y = t + (n ^ o ^ s) + (u >>> 0) + f;
  return (y << c | y >>> 32 - c) + n;
}, u._ii = function (t, n, o, s, u, c, f) {
  var y = t + (o ^ (n | ~s)) + (u >>> 0) + f;
  return (y << c | y >>> 32 - c) + n;
}, u._blocksize = 16, u._digestsize = 16, m.exports = function (n, o) {
  if (void 0 === n || null === n) throw new Error('Illegal argument ' + n);
  var c = t.wordsToBytes(u(n, o));
  return o && o.asBytes ? c : o && o.asString ? s.bytesToString(c) : t.bytesToHex(c);
};
}
