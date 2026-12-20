/*!
 * module 1846
 * deps: [1843,1841]
 */
export default function __module_1846__(g,r,i,a,m,e,d) {
"use strict";

var n = this && this.__importDefault || function (n) {
  return n && n.__esModule ? n : {
    default: n
  };
};
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.escapeUTF8 = e.escape = e.encodeNonAsciiHTML = e.encodeHTML = e.encodeXML = void 0;
var t = F(n(r(d[0])).default),
  u = l(t);
e.encodeXML = A(t);
var o,
  c,
  f = F(n(r(d[1])).default),
  s = l(f);
function F(n) {
  return Object.keys(n).sort().reduce(function (t, u) {
    return t[n[u]] = "&" + u + ";", t;
  }, {});
}
function l(n) {
  for (var t = [], u = [], o = 0, c = Object.keys(n); o < c.length; o++) {
    var f = c[o];
    1 === f.length ? t.push("\\" + f) : u.push(f);
  }
  t.sort();
  for (var s = 0; s < t.length - 1; s++) {
    for (var F = s; F < t.length - 1 && t[F].charCodeAt(1) + 1 === t[F + 1].charCodeAt(1);) F += 1;
    var l = 1 + F - s;
    l < 3 || t.splice(s, l, t[s] + "-" + t[F]);
  }
  return u.unshift("[" + t.join("") + "]"), new RegExp(u.join("|"), "g");
}
e.encodeHTML = (o = f, c = s, function (n) {
  return n.replace(c, function (n) {
    return o[n];
  }).replace(p, D);
}), e.encodeNonAsciiHTML = A(f);
var p = /(?:[\x80-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g,
  h = null != String.prototype.codePointAt ? function (n) {
    return n.codePointAt(0);
  } : function (n) {
    return 1024 * (n.charCodeAt(0) - 55296) + n.charCodeAt(1) - 56320 + 65536;
  };
function D(n) {
  return "&#x" + (n.length > 1 ? h(n) : n.charCodeAt(0)).toString(16).toUpperCase() + ";";
}
var v = new RegExp(u.source + "|" + p.source, "g");
function A(n) {
  return function (t) {
    return t.replace(v, function (t) {
      return n[t] || D(t);
    });
  };
}
e.escape = function (n) {
  return n.replace(v, D);
}, e.escapeUTF8 = function (n) {
  return n.replace(u, D);
};
}
