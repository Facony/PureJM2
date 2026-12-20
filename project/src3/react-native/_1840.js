/*!
 * module 1840
 * deps: [1841,1842,1843,1844]
 */
export default function __module_1840__(g,r,i,a,m,e,d) {
"use strict";

var t = this && this.__importDefault || function (t) {
  return t && t.__esModule ? t : {
    default: t
  };
};
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.decodeHTML = e.decodeHTMLStrict = e.decodeXML = void 0;
var n = t(r(d[0])),
  u = t(r(d[1])),
  c = t(r(d[2])),
  o = t(r(d[3])),
  f = /&(?:[a-zA-Z0-9]+|#[xX][\da-fA-F]+|#\d+);/g;
function s(t) {
  var n = v(t);
  return function (t) {
    return String(t).replace(f, n);
  };
}
e.decodeXML = s(c.default), e.decodeHTMLStrict = s(n.default);
var l = function (t, n) {
  return t < n ? 1 : -1;
};
function v(t) {
  return function (n) {
    if ("#" === n.charAt(1)) {
      var u = n.charAt(2);
      return "X" === u || "x" === u ? o.default(parseInt(n.substr(3), 16)) : o.default(parseInt(n.substr(2), 10));
    }
    return t[n.slice(1, -1)] || n;
  };
}
e.decodeHTML = function () {
  for (var t = Object.keys(u.default).sort(l), c = Object.keys(n.default).sort(l), o = 0, f = 0; o < c.length; o++) t[f] === c[o] ? (c[o] += ";?", f++) : c[o] += ";";
  var s = new RegExp("&(?:" + c.join("|") + "|#[xX][\\da-fA-F]+;?|#\\d+;?)", "g"),
    M = v(n.default);
  function _(t) {
    return ";" !== t.substr(-1) && (t += ";"), M(t);
  }
  return function (t) {
    return String(t).replace(s, _);
  };
}();
}
