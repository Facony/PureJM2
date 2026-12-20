/*!
 * module 963
 * deps: [864,964,865]
 */
export default function __module_963__(g,r,i,a,m,e,d) {
"use strict";

var t = this && this.__importDefault || function (t) {
  return t && t.__esModule ? t : {
    default: t
  };
};
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.innerText = e.textContent = e.getText = e.getInnerHTML = e.getOuterHTML = void 0;
var n = r(d[0]),
  u = t(r(d[1])),
  o = r(d[2]);
function s(t, n) {
  return (0, u.default)(t, n);
}
e.getOuterHTML = s, e.getInnerHTML = function (t, u) {
  return (0, n.hasChildren)(t) ? t.children.map(function (t) {
    return s(t, u);
  }).join("") : "";
}, e.getText = function t(u) {
  return Array.isArray(u) ? u.map(t).join("") : (0, n.isTag)(u) ? "br" === u.name ? "\n" : t(u.children) : (0, n.isCDATA)(u) ? t(u.children) : (0, n.isText)(u) ? u.data : "";
}, e.textContent = function t(u) {
  return Array.isArray(u) ? u.map(t).join("") : (0, n.hasChildren)(u) && !(0, n.isComment)(u) ? t(u.children) : (0, n.isText)(u) ? u.data : "";
}, e.innerText = function t(u) {
  return Array.isArray(u) ? u.map(t).join("") : (0, n.hasChildren)(u) && (u.type === o.ElementType.Tag || (0, n.isCDATA)(u)) ? t(u.children) : (0, n.isText)(u) ? u.data : "";
};
}
