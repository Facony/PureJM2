/*!
 * module 1849
 * deps: []
 */
export default function __module_1849__(g,r,i,a,m,e,d) {
e.removeElement = function (n) {
  if (n.prev && (n.prev.next = n.next), n.next && (n.next.prev = n.prev), n.parent) {
    var p = n.parent.children;
    p.splice(p.lastIndexOf(n), 1);
  }
}, e.replaceElement = function (n, p) {
  var t = p.prev = n.prev;
  t && (t.next = p);
  var v = p.next = n.next;
  v && (v.prev = p);
  var l = p.parent = n.parent;
  if (l) {
    var c = l.children;
    c[c.lastIndexOf(n)] = p;
  }
}, e.appendChild = function (n, p) {
  if (p.parent = n, 1 !== n.children.push(p)) {
    var t = n.children[n.children.length - 2];
    t.next = p, p.prev = t, p.next = null;
  }
}, e.append = function (n, p) {
  var t = n.parent,
    v = n.next;
  if (p.next = v, p.prev = n, n.next = p, p.parent = t, v) {
    if (v.prev = p, t) {
      var l = t.children;
      l.splice(l.lastIndexOf(v), 0, p);
    }
  } else t && t.children.push(p);
}, e.prepend = function (n, p) {
  var t = n.parent;
  if (t) {
    var v = t.children;
    v.splice(v.lastIndexOf(n), 0, p);
  }
  n.prev && (n.prev.next = p), p.parent = t, p.prev = n.prev, p.next = n, n.prev = p;
};

}
