/*!
 * module 864
 * deps: [865,866]
 */
export default function __module_864__(g,r,i,a,m,e,d) {
"use strict";

var t = this && this.__createBinding || (Object.create ? function (t, n, o, s) {
    void 0 === s && (s = o), Object.defineProperty(t, s, {
      enumerable: !0,
      get: function () {
        return n[o];
      }
    });
  } : function (t, n, o, s) {
    void 0 === s && (s = o), t[s] = n[o];
  }),
  n = this && this.__exportStar || function (n, o) {
    for (var s in n) "default" === s || Object.prototype.hasOwnProperty.call(o, s) || t(o, n, s);
  };
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.DomHandler = void 0;
var o = r(d[0]),
  s = r(d[1]);
n(r(d[1]), e);
var l = /\s+/g,
  h = {
    normalizeWhitespace: !1,
    withStartIndices: !1,
    withEndIndices: !1,
    xmlMode: !1
  },
  p = function () {
    function t(t, n, o) {
      this.dom = [], this.root = new s.Document(this.dom), this.done = !1, this.tagStack = [this.root], this.lastNode = null, this.parser = null, "function" == typeof n && (o = n, n = h), "object" == typeof t && (n = t, t = void 0), this.callback = null !== t && void 0 !== t ? t : null, this.options = null !== n && void 0 !== n ? n : h, this.elementCB = null !== o && void 0 !== o ? o : null;
    }
    return t.prototype.onparserinit = function (t) {
      this.parser = t;
    }, t.prototype.onreset = function () {
      this.dom = [], this.root = new s.Document(this.dom), this.done = !1, this.tagStack = [this.root], this.lastNode = null, this.parser = null;
    }, t.prototype.onend = function () {
      this.done || (this.done = !0, this.parser = null, this.handleCallback(null));
    }, t.prototype.onerror = function (t) {
      this.handleCallback(t);
    }, t.prototype.onclosetag = function () {
      this.lastNode = null;
      var t = this.tagStack.pop();
      this.options.withEndIndices && (t.endIndex = this.parser.endIndex), this.elementCB && this.elementCB(t);
    }, t.prototype.onopentag = function (t, n) {
      var l = this.options.xmlMode ? o.ElementType.Tag : void 0,
        h = new s.Element(t, n, void 0, l);
      this.addNode(h), this.tagStack.push(h);
    }, t.prototype.ontext = function (t) {
      var n = this.options.normalizeWhitespace,
        h = this.lastNode;
      if (h && h.type === o.ElementType.Text) n ? h.data = (h.data + t).replace(l, " ") : h.data += t, this.options.withEndIndices && (h.endIndex = this.parser.endIndex);else {
        n && (t = t.replace(l, " "));
        var p = new s.Text(t);
        this.addNode(p), this.lastNode = p;
      }
    }, t.prototype.oncomment = function (t) {
      if (this.lastNode && this.lastNode.type === o.ElementType.Comment) this.lastNode.data += t;else {
        var n = new s.Comment(t);
        this.addNode(n), this.lastNode = n;
      }
    }, t.prototype.oncommentend = function () {
      this.lastNode = null;
    }, t.prototype.oncdatastart = function () {
      var t = new s.Text(""),
        n = new s.NodeWithChildren(o.ElementType.CDATA, [t]);
      this.addNode(n), t.parent = n, this.lastNode = t;
    }, t.prototype.oncdataend = function () {
      this.lastNode = null;
    }, t.prototype.onprocessinginstruction = function (t, n) {
      var o = new s.ProcessingInstruction(t, n);
      this.addNode(o);
    }, t.prototype.handleCallback = function (t) {
      if ("function" == typeof this.callback) this.callback(t, this.dom);else if (t) throw t;
    }, t.prototype.addNode = function (t) {
      var n = this.tagStack[this.tagStack.length - 1],
        o = n.children[n.children.length - 1];
      this.options.withStartIndices && (t.startIndex = this.parser.startIndex), this.options.withEndIndices && (t.endIndex = this.parser.endIndex), n.children.push(t), o && (t.prev = o, o.next = t), t.parent = n, this.lastNode = null;
    }, t;
  }();
e.DomHandler = p, e.default = p;
}
