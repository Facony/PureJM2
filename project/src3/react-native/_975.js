/*!
 * module 975
 * deps: []
 */
export default function __module_975__(g,r,i,a,m,e,d) {
"use strict";

function n(n) {
  if (n.prev && (n.prev.next = n.next), n.next && (n.next.prev = n.prev), n.parent) {
    var p = n.parent.children;
    p.splice(p.lastIndexOf(n), 1);
  }
}
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.prepend = e.prependChild = e.append = e.appendChild = e.replaceElement = e.removeElement = void 0, e.removeElement = n, e.replaceElement = function (n, p) {
  var t = p.prev = n.prev;
  t && (t.next = p);
  var l = p.next = n.next;
  l && (l.prev = p);
  var v = p.parent = n.parent;
  if (v) {
    var c = v.children;
    c[c.lastIndexOf(n)] = p;
  }
}, e.appendChild = function (p, t) {
  if (n(t), t.next = null, t.parent = p, p.children.push(t) > 1) {
    var l = p.children[p.children.length - 2];
    l.next = t, t.prev = l;
  } else t.prev = null;
}, e.append = function (p, t) {
  n(t);
  var l = p.parent,
    v = p.next;
  if (t.next = v, t.prev = p, p.next = t, t.parent = l, v) {
    if (v.prev = t, l) {
      var c = l.children;
      c.splice(c.lastIndexOf(v), 0, t);
    }
  } else l && l.children.push(t);
}, e.prependChild = function (p, t) {
  if (n(t), t.parent = p, t.prev = null, 1 !== p.children.unshift(t)) {
    var l = p.children[1];
    l.prev = t, t.next = l;
  } else t.next = null;
}, e.prepend = function (p, t) {
  n(t);
  var l = p.parent;
  if (l) {
    var v = l.children;
    v.splice(v.indexOf(p), 0, t);
  }
  p.prev && (p.prev.next = t), t.parent = l, t.prev = p.prev, t.next = p, p.prev = t;
};
}
