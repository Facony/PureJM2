/*!
 * module 1715
 * deps: []
 */
export default function __module_1715__(g,r,i,a,m,e,d) {
function t(t) {
  return {
    prev: null,
    next: null,
    data: t
  };
}
function n(t, n, o) {
  var l;
  return null !== s ? (l = s, s = s.cursor, l.prev = n, l.next = o, l.cursor = t.cursor) : l = {
    prev: n,
    next: o,
    cursor: t.cursor
  }, t.cursor = l, l;
}
function o(t) {
  var n = t.cursor;
  t.cursor = n.cursor, n.prev = null, n.next = null, n.cursor = s, s = n;
}
var s = null,
  l = function () {
    this.cursor = null, this.head = null, this.tail = null;
  };
l.createItem = t, l.prototype.createItem = t, l.prototype.updateCursors = function (t, n, o, s) {
  for (var l = this.cursor; null !== l;) l.prev === t && (l.prev = n), l.next === o && (l.next = s), l = l.cursor;
}, l.prototype.getSize = function () {
  for (var t = 0, n = this.head; n;) t++, n = n.next;
  return t;
}, l.prototype.fromArray = function (n) {
  var o = null;
  this.head = null;
  for (var s = 0; s < n.length; s++) {
    var l = t(n[s]);
    null !== o ? o.next = l : this.head = l, l.prev = o, o = l;
  }
  return this.tail = o, this;
}, l.prototype.toArray = function () {
  for (var t = this.head, n = []; t;) n.push(t.data), t = t.next;
  return n;
}, l.prototype.toJSON = l.prototype.toArray, l.prototype.isEmpty = function () {
  return null === this.head;
}, l.prototype.first = function () {
  return this.head && this.head.data;
}, l.prototype.last = function () {
  return this.tail && this.tail.data;
}, l.prototype.each = function (t, s) {
  var l;
  void 0 === s && (s = this);
  for (var h = n(this, null, this.head); null !== h.next;) l = h.next, h.next = l.next, t.call(s, l.data, l, this);
  o(this);
}, l.prototype.forEach = l.prototype.each, l.prototype.eachRight = function (t, s) {
  var l;
  void 0 === s && (s = this);
  for (var h = n(this, this.tail, null); null !== h.prev;) l = h.prev, h.prev = l.prev, t.call(s, l.data, l, this);
  o(this);
}, l.prototype.forEachRight = l.prototype.eachRight, l.prototype.reduce = function (t, s, l) {
  var h;
  void 0 === l && (l = this);
  for (var p = n(this, null, this.head), u = s; null !== p.next;) h = p.next, p.next = h.next, u = t.call(l, u, h.data, h, this);
  return o(this), u;
}, l.prototype.reduceRight = function (t, s, l) {
  var h;
  void 0 === l && (l = this);
  for (var p = n(this, this.tail, null), u = s; null !== p.prev;) h = p.prev, p.prev = h.prev, u = t.call(l, u, h.data, h, this);
  return o(this), u;
}, l.prototype.nextUntil = function (t, s, l) {
  if (null !== t) {
    var h;
    void 0 === l && (l = this);
    for (var p = n(this, null, t); null !== p.next && (h = p.next, p.next = h.next, !s.call(l, h.data, h, this)););
    o(this);
  }
}, l.prototype.prevUntil = function (t, s, l) {
  if (null !== t) {
    var h;
    void 0 === l && (l = this);
    for (var p = n(this, t, null); null !== p.prev && (h = p.prev, p.prev = h.prev, !s.call(l, h.data, h, this)););
    o(this);
  }
}, l.prototype.some = function (t, n) {
  var o = this.head;
  for (void 0 === n && (n = this); null !== o;) {
    if (t.call(n, o.data, o, this)) return !0;
    o = o.next;
  }
  return !1;
}, l.prototype.map = function (t, n) {
  var o = new l(),
    s = this.head;
  for (void 0 === n && (n = this); null !== s;) o.appendData(t.call(n, s.data, s, this)), s = s.next;
  return o;
}, l.prototype.filter = function (t, n) {
  var o = new l(),
    s = this.head;
  for (void 0 === n && (n = this); null !== s;) t.call(n, s.data, s, this) && o.appendData(s.data), s = s.next;
  return o;
}, l.prototype.clear = function () {
  this.head = null, this.tail = null;
}, l.prototype.copy = function () {
  for (var n = new l(), o = this.head; null !== o;) n.insert(t(o.data)), o = o.next;
  return n;
}, l.prototype.prepend = function (t) {
  return this.updateCursors(null, t, this.head, t), null !== this.head ? (this.head.prev = t, t.next = this.head) : this.tail = t, this.head = t, this;
}, l.prototype.prependData = function (n) {
  return this.prepend(t(n));
}, l.prototype.append = function (t) {
  return this.insert(t);
}, l.prototype.appendData = function (n) {
  return this.insert(t(n));
}, l.prototype.insert = function (t, n) {
  if (void 0 !== n && null !== n) {
    if (this.updateCursors(n.prev, t, n, t), null === n.prev) {
      if (this.head !== n) throw new Error('before doesn\'t belong to list');
      this.head = t, n.prev = t, t.next = n, this.updateCursors(null, t);
    } else n.prev.next = t, t.prev = n.prev, n.prev = t, t.next = n;
  } else this.updateCursors(this.tail, t, null, t), null !== this.tail ? (this.tail.next = t, t.prev = this.tail) : this.head = t, this.tail = t;
  return this;
}, l.prototype.insertData = function (n, o) {
  return this.insert(t(n), o);
}, l.prototype.remove = function (t) {
  if (this.updateCursors(t, t.prev, t, t.next), null !== t.prev) t.prev.next = t.next;else {
    if (this.head !== t) throw new Error('item doesn\'t belong to list');
    this.head = t.next;
  }
  if (null !== t.next) t.next.prev = t.prev;else {
    if (this.tail !== t) throw new Error('item doesn\'t belong to list');
    this.tail = t.prev;
  }
  return t.prev = null, t.next = null, t;
}, l.prototype.push = function (n) {
  this.insert(t(n));
}, l.prototype.pop = function () {
  if (null !== this.tail) return this.remove(this.tail);
}, l.prototype.unshift = function (n) {
  this.prepend(t(n));
}, l.prototype.shift = function () {
  if (null !== this.head) return this.remove(this.head);
}, l.prototype.prependList = function (t) {
  return this.insertList(t, this.head);
}, l.prototype.appendList = function (t) {
  return this.insertList(t);
}, l.prototype.insertList = function (t, n) {
  return null === t.head ? this : (void 0 !== n && null !== n ? (this.updateCursors(n.prev, t.tail, n, t.head), null !== n.prev ? (n.prev.next = t.head, t.head.prev = n.prev) : this.head = t.head, n.prev = t.tail, t.tail.next = n) : (this.updateCursors(this.tail, t.tail, null, t.head), null !== this.tail ? (this.tail.next = t.head, t.head.prev = this.tail) : this.head = t.head, this.tail = t.tail), t.head = null, t.tail = null, this);
}, l.prototype.replace = function (t, n) {
  'head' in n ? this.insertList(n, t) : this.insert(n, t), this.remove(t);
}, m.exports = l;
}
