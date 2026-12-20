/*!
 * module 974
 * deps: [864]
 */
export default function __module_974__(g,r,i,a,m,e,d) {
"use strict";

Object.defineProperty(e, "__esModule", {
  value: !0
}), e.prevElementSibling = e.nextElementSibling = e.getName = e.hasAttrib = e.getAttributeValue = e.getSiblings = e.getParent = e.getChildren = void 0;
var t = r(d[0]),
  n = [];
function l(t) {
  var l;
  return null !== (l = t.children) && void 0 !== l ? l : n;
}
function u(t) {
  return t.parent || null;
}
e.getChildren = l, e.getParent = u, e.getSiblings = function (t) {
  var n = u(t);
  if (null != n) return l(n);
  for (var o = [t], v = t.prev, b = t.next; null != v;) o.unshift(v), v = v.prev;
  for (; null != b;) o.push(b), b = b.next;
  return o;
}, e.getAttributeValue = function (t, n) {
  var l;
  return null === (l = t.attribs) || void 0 === l ? void 0 : l[n];
}, e.hasAttrib = function (t, n) {
  return null != t.attribs && Object.prototype.hasOwnProperty.call(t.attribs, n) && null != t.attribs[n];
}, e.getName = function (t) {
  return t.name;
}, e.nextElementSibling = function (n) {
  for (var l = n.next; null !== l && !(0, t.isTag)(l);) l = l.next;
  return l;
}, e.prevElementSibling = function (n) {
  for (var l = n.prev; null !== l && !(0, t.isTag)(l);) l = l.prev;
  return l;
};
}
