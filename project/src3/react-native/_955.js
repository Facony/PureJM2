/*!
 * module 955
 * deps: [956]
 */
export default function __module_955__(g,r,i,a,m,e,d) {
"use strict";

var t = this && this.__importDefault || function (t) {
  return t && t.__esModule ? t : {
    default: t
  };
};
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.Parser = void 0;
var n = t(r(d[0])),
  s = new Set(["input", "option", "optgroup", "select", "button", "datalist", "textarea"]),
  o = new Set(["p"]),
  h = new Set(["thead", "tbody"]),
  l = new Set(["dd", "dt"]),
  c = new Set(["rt", "rp"]),
  p = new Map([["tr", new Set(["tr", "th", "td"])], ["th", new Set(["th"])], ["td", new Set(["thead", "th", "td"])], ["body", new Set(["head", "link", "script"])], ["li", new Set(["li"])], ["p", o], ["h1", o], ["h2", o], ["h3", o], ["h4", o], ["h5", o], ["h6", o], ["select", s], ["input", s], ["output", s], ["button", s], ["datalist", s], ["textarea", s], ["option", new Set(["option"])], ["optgroup", new Set(["optgroup", "option"])], ["dd", l], ["dt", l], ["address", o], ["article", o], ["aside", o], ["blockquote", o], ["details", o], ["div", o], ["dl", o], ["fieldset", o], ["figcaption", o], ["figure", o], ["footer", o], ["form", o], ["header", o], ["hr", o], ["main", o], ["nav", o], ["ol", o], ["pre", o], ["section", o], ["table", o], ["ul", o], ["rt", c], ["rp", c], ["tbody", h], ["tfoot", h]]),
  u = new Set(["area", "base", "basefont", "br", "col", "command", "embed", "frame", "hr", "img", "input", "isindex", "keygen", "link", "meta", "param", "source", "track", "wbr"]),
  b = new Set(["math", "svg"]),
  f = new Set(["mi", "mo", "mn", "ms", "mtext", "annotation-xml", "foreignobject", "desc", "title"]),
  x = /\s|\//,
  v = function () {
    function t(t, s) {
      var o, h, l, c, p;
      void 0 === s && (s = {}), this.options = s, this.startIndex = 0, this.endIndex = 0, this.openTagStart = 0, this.tagname = "", this.attribname = "", this.attribvalue = "", this.attribs = null, this.stack = [], this.foreignContext = [], this.cbs = null !== t && void 0 !== t ? t : {}, this.lowerCaseTagNames = null !== (o = s.lowerCaseTags) && void 0 !== o ? o : !s.xmlMode, this.lowerCaseAttributeNames = null !== (h = s.lowerCaseAttributeNames) && void 0 !== h ? h : !s.xmlMode, this.tokenizer = new (null !== (l = s.Tokenizer) && void 0 !== l ? l : n.default)(this.options, this), null === (p = (c = this.cbs).onparserinit) || void 0 === p || p.call(c, this);
    }
    return t.prototype.ontext = function (t) {
      var n,
        s,
        o = this.tokenizer.getAbsoluteIndex();
      this.endIndex = o - 1, null === (s = (n = this.cbs).ontext) || void 0 === s || s.call(n, t), this.startIndex = o;
    }, t.prototype.isVoidElement = function (t) {
      return !this.options.xmlMode && u.has(t);
    }, t.prototype.onopentagname = function (t) {
      this.endIndex = this.tokenizer.getAbsoluteIndex(), this.lowerCaseTagNames && (t = t.toLowerCase()), this.emitOpenTag(t);
    }, t.prototype.emitOpenTag = function (t) {
      var n, s, o, h;
      this.openTagStart = this.startIndex, this.tagname = t;
      var l = !this.options.xmlMode && p.get(t);
      if (l) for (; this.stack.length > 0 && l.has(this.stack[this.stack.length - 1]);) {
        var c = this.stack.pop();
        null === (s = (n = this.cbs).onclosetag) || void 0 === s || s.call(n, c, !0);
      }
      this.isVoidElement(t) || (this.stack.push(t), b.has(t) ? this.foreignContext.push(!0) : f.has(t) && this.foreignContext.push(!1)), null === (h = (o = this.cbs).onopentagname) || void 0 === h || h.call(o, t), this.cbs.onopentag && (this.attribs = {});
    }, t.prototype.endOpenTag = function (t) {
      var n, s;
      this.startIndex = this.openTagStart, this.endIndex = this.tokenizer.getAbsoluteIndex(), this.attribs && (null === (s = (n = this.cbs).onopentag) || void 0 === s || s.call(n, this.tagname, this.attribs, t), this.attribs = null), this.cbs.onclosetag && this.isVoidElement(this.tagname) && this.cbs.onclosetag(this.tagname, !0), this.tagname = "";
    }, t.prototype.onopentagend = function () {
      this.endOpenTag(!1), this.startIndex = this.endIndex + 1;
    }, t.prototype.onclosetag = function (t) {
      var n, s, o, h, l, c;
      if (this.endIndex = this.tokenizer.getAbsoluteIndex(), this.lowerCaseTagNames && (t = t.toLowerCase()), (b.has(t) || f.has(t)) && this.foreignContext.pop(), this.isVoidElement(t)) this.options.xmlMode || "br" !== t || (null === (s = (n = this.cbs).onopentagname) || void 0 === s || s.call(n, t), null === (h = (o = this.cbs).onopentag) || void 0 === h || h.call(o, t, {}, !0), null === (c = (l = this.cbs).onclosetag) || void 0 === c || c.call(l, t, !1));else {
        var p = this.stack.lastIndexOf(t);
        if (-1 !== p) {
          if (this.cbs.onclosetag) for (var u = this.stack.length - p; u--;) this.cbs.onclosetag(this.stack.pop(), 0 !== u);else this.stack.length = p;
        } else this.options.xmlMode || "p" !== t || (this.emitOpenTag(t), this.closeCurrentTag(!0));
      }
      this.startIndex = this.endIndex + 1;
    }, t.prototype.onselfclosingtag = function () {
      this.options.xmlMode || this.options.recognizeSelfClosing || this.foreignContext[this.foreignContext.length - 1] ? this.closeCurrentTag(!1) : this.onopentagend();
    }, t.prototype.closeCurrentTag = function (t) {
      var n,
        s,
        o = this.tagname;
      this.endOpenTag(t), this.stack[this.stack.length - 1] === o && (null === (s = (n = this.cbs).onclosetag) || void 0 === s || s.call(n, o, !t), this.stack.pop());
    }, t.prototype.onattribname = function (t) {
      this.startIndex = this.tokenizer.getAbsoluteSectionStart(), this.lowerCaseAttributeNames && (t = t.toLowerCase()), this.attribname = t;
    }, t.prototype.onattribdata = function (t) {
      this.attribvalue += t;
    }, t.prototype.onattribend = function (t) {
      var n, s;
      this.endIndex = this.tokenizer.getAbsoluteIndex(), null === (s = (n = this.cbs).onattribute) || void 0 === s || s.call(n, this.attribname, this.attribvalue, t), this.attribs && !Object.prototype.hasOwnProperty.call(this.attribs, this.attribname) && (this.attribs[this.attribname] = this.attribvalue), this.attribname = "", this.attribvalue = "";
    }, t.prototype.getInstructionName = function (t) {
      var n = t.search(x),
        s = n < 0 ? t : t.substr(0, n);
      return this.lowerCaseTagNames && (s = s.toLowerCase()), s;
    }, t.prototype.ondeclaration = function (t) {
      if (this.endIndex = this.tokenizer.getAbsoluteIndex(), this.cbs.onprocessinginstruction) {
        var n = this.getInstructionName(t);
        this.cbs.onprocessinginstruction("!" + n, "!" + t);
      }
      this.startIndex = this.endIndex + 1;
    }, t.prototype.onprocessinginstruction = function (t) {
      if (this.endIndex = this.tokenizer.getAbsoluteIndex(), this.cbs.onprocessinginstruction) {
        var n = this.getInstructionName(t);
        this.cbs.onprocessinginstruction("?" + n, "?" + t);
      }
      this.startIndex = this.endIndex + 1;
    }, t.prototype.oncomment = function (t) {
      var n, s, o, h;
      this.endIndex = this.tokenizer.getAbsoluteIndex(), null === (s = (n = this.cbs).oncomment) || void 0 === s || s.call(n, t), null === (h = (o = this.cbs).oncommentend) || void 0 === h || h.call(o), this.startIndex = this.endIndex + 1;
    }, t.prototype.oncdata = function (t) {
      var n, s, o, h, l, c, p, u, b, f;
      this.endIndex = this.tokenizer.getAbsoluteIndex(), this.options.xmlMode || this.options.recognizeCDATA ? (null === (s = (n = this.cbs).oncdatastart) || void 0 === s || s.call(n), null === (h = (o = this.cbs).ontext) || void 0 === h || h.call(o, t), null === (c = (l = this.cbs).oncdataend) || void 0 === c || c.call(l)) : (null === (u = (p = this.cbs).oncomment) || void 0 === u || u.call(p, "[CDATA[" + t + "]]"), null === (f = (b = this.cbs).oncommentend) || void 0 === f || f.call(b)), this.startIndex = this.endIndex + 1;
    }, t.prototype.onerror = function (t) {
      var n, s;
      null === (s = (n = this.cbs).onerror) || void 0 === s || s.call(n, t);
    }, t.prototype.onend = function () {
      var t, n;
      if (this.cbs.onclosetag) {
        this.endIndex = this.startIndex;
        for (var s = this.stack.length; s > 0; this.cbs.onclosetag(this.stack[--s], !0));
      }
      null === (n = (t = this.cbs).onend) || void 0 === n || n.call(t);
    }, t.prototype.reset = function () {
      var t, n, s, o;
      null === (n = (t = this.cbs).onreset) || void 0 === n || n.call(t), this.tokenizer.reset(), this.tagname = "", this.attribname = "", this.attribs = null, this.stack = [], this.startIndex = 0, this.endIndex = 0, null === (o = (s = this.cbs).onparserinit) || void 0 === o || o.call(s, this);
    }, t.prototype.parseComplete = function (t) {
      this.reset(), this.end(t);
    }, t.prototype.write = function (t) {
      this.tokenizer.write(t);
    }, t.prototype.end = function (t) {
      this.tokenizer.end(t);
    }, t.prototype.pause = function () {
      this.tokenizer.pause();
    }, t.prototype.resume = function () {
      this.tokenizer.resume();
    }, t.prototype.parseChunk = function (t) {
      this.write(t);
    }, t.prototype.done = function (t) {
      this.end(t);
    }, t;
  }();
e.Parser = v;
}
