/*!
 * module 958
 * deps: [959,960,957]
 */
export default function __module_958__(g,r,i,a,m,e,d) {
"use strict";

var t = this && this.__importDefault || function (t) {
  return t && t.__esModule ? t : {
    default: t
  };
};
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.decodeXML = e.decodeHTMLStrict = e.decodeHTML = e.determineBranch = e.JUMP_OFFSET_BASE = e.BinTrieFlags = e.xmlDecodeTree = e.htmlDecodeTree = void 0;
var n = t(r(d[0]));
e.htmlDecodeTree = n.default;
var o = t(r(d[1]));
e.xmlDecodeTree = o.default;
var u,
  c = t(r(d[2]));
function f(t) {
  return function (n, o) {
    for (var f = "", T = 0, _ = 0; (_ = n.indexOf("&", _)) >= 0;) if (f += n.slice(T, _), T = _, _ += 1, 35 !== n.charCodeAt(_)) {
      for (var A = null, E = 1, L = 0, s = t[L]; _ < n.length && !((L = l(t, s, L + 1, n.charCodeAt(_))) < 0); _++, E++) (s = t[L]) & u.HAS_VALUE && (o && 59 !== n.charCodeAt(_) ? L += 1 : (A = s & u.MULTI_BYTE ? String.fromCharCode(t[++L], t[++L]) : String.fromCharCode(t[++L]), E = 0));
      null != A && (f += A, T = _ - E + 1);
    } else {
      var B = _ + 1,
        M = 10,
        v = n.charCodeAt(B);
      for (120 == (32 | v) && (M = 16, _ += 1, B += 1); (v = n.charCodeAt(++_)) >= 48 && v <= 57 || 16 === M && (32 | v) >= 97 && (32 | v) <= 102;);
      if (B !== _) {
        var h = n.substring(B, _),
          C = parseInt(h, M);
        if (59 === n.charCodeAt(_)) _ += 1;else if (o) continue;
        f += c.default(C), T = _;
      }
    }
    return f + n.slice(T);
  };
}
function l(t, n, o, c) {
  if (n <= 128) return c === n ? o : -1;
  var f = (n & u.BRANCH_LENGTH) >> 8;
  if (0 === f) return -1;
  if (1 === f) return c === t[o] ? o + 1 : -1;
  var l = n & u.JUMP_TABLE;
  if (l) {
    var T = c - e.JUMP_OFFSET_BASE - l;
    return T < 0 || T > f ? -1 : t[o + T] - 1;
  }
  for (var _ = o, A = _ + f - 1; _ <= A;) {
    var E = _ + A >>> 1,
      L = t[E];
    if (L < c) _ = E + 1;else {
      if (!(L > c)) return t[E + f];
      A = E - 1;
    }
  }
  return -1;
}
!function (t) {
  t[t.HAS_VALUE = 32768] = "HAS_VALUE", t[t.BRANCH_LENGTH = 32512] = "BRANCH_LENGTH", t[t.MULTI_BYTE = 128] = "MULTI_BYTE", t[t.JUMP_TABLE = 127] = "JUMP_TABLE";
}(u = e.BinTrieFlags || (e.BinTrieFlags = {})), e.JUMP_OFFSET_BASE = 47, e.determineBranch = l;
var T = f(n.default),
  _ = f(o.default);
e.decodeHTML = function (t) {
  return T(t, !1);
}, e.decodeHTMLStrict = function (t) {
  return T(t, !0);
}, e.decodeXML = function (t) {
  return _(t, !0);
};
}
