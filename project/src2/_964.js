/*!
 * module 964
 * deps: [865,965,973]
 */
export default function __module_964__(g,r,i,a,m,e,d) {
"use strict";

var t = this && this.__assign || function () {
    return (t = Object.assign || function (t) {
      for (var n, o = 1, c = arguments.length; o < c; o++) for (var s in n = arguments[o]) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
      return t;
    }).apply(this, arguments);
  },
  n = this && this.__createBinding || (Object.create ? function (t, n, o, c) {
    void 0 === c && (c = o), Object.defineProperty(t, c, {
      enumerable: !0,
      get: function () {
        return n[o];
      }
    });
  } : function (t, n, o, c) {
    void 0 === c && (c = o), t[c] = n[o];
  }),
  o = this && this.__setModuleDefault || (Object.create ? function (t, n) {
    Object.defineProperty(t, "default", {
      enumerable: !0,
      value: n
    });
  } : function (t, n) {
    t.default = n;
  }),
  c = this && this.__importStar || function (t) {
    if (t && t.__esModule) return t;
    var c = {};
    if (null != t) for (var s in t) "default" !== s && Object.prototype.hasOwnProperty.call(t, s) && n(c, t, s);
    return o(c, t), c;
  };
Object.defineProperty(e, "__esModule", {
  value: !0
});
var s = c(r(d[0])),
  l = r(d[1]),
  u = r(d[2]),
  f = new Set(["style", "script", "xmp", "iframe", "noembed", "noframes", "plaintext", "noscript"]);
function h(t, n) {
  if (t) return Object.keys(t).map(function (o) {
    var c,
      s,
      f = null !== (c = t[o]) && void 0 !== c ? c : "";
    return "foreign" === n.xmlMode && (o = null !== (s = u.attributeNames.get(o)) && void 0 !== s ? s : o), n.emptyAttrs || n.xmlMode || "" !== f ? o + "=\"" + (!1 !== n.decodeEntities ? l.encodeXML(f) : f.replace(/"/g, "&quot;")) + "\"" : o;
  }).join(" ");
}
var p = new Set(["area", "base", "basefont", "br", "col", "command", "embed", "frame", "hr", "img", "input", "isindex", "keygen", "link", "meta", "param", "source", "track", "wbr"]);
function v(t, n) {
  void 0 === n && (n = {});
  for (var o = ("length" in t) ? t : [t], c = "", s = 0; s < o.length; s++) c += b(o[s], n);
  return c;
}
function b(t, n) {
  switch (t.type) {
    case s.Root:
      return v(t.children, n);
    case s.Directive:
    case s.Doctype:
      return "<" + t.data + ">";
    case s.Comment:
      return j(t);
    case s.CDATA:
      return O(t);
    case s.Script:
    case s.Style:
    case s.Tag:
      return M(t, n);
    case s.Text:
      return _(t, n);
  }
}
e.default = v;
var x = new Set(["mi", "mo", "mn", "ms", "mtext", "annotation-xml", "foreignObject", "desc", "title"]),
  y = new Set(["svg", "math"]);
function M(n, o) {
  var c;
  "foreign" === o.xmlMode && (n.name = null !== (c = u.elementNames.get(n.name)) && void 0 !== c ? c : n.name, n.parent && x.has(n.parent.name) && (o = t(t({}, o), {
    xmlMode: !1
  }))), !o.xmlMode && y.has(n.name) && (o = t(t({}, o), {
    xmlMode: "foreign"
  }));
  var s = "<" + n.name,
    l = h(n.attribs, o);
  return l && (s += " " + l), 0 === n.children.length && (o.xmlMode ? !1 !== o.selfClosingTags : o.selfClosingTags && p.has(n.name)) ? (o.xmlMode || (s += " "), s += "/>") : (s += ">", n.children.length > 0 && (s += v(n.children, o)), !o.xmlMode && p.has(n.name) || (s += "</" + n.name + ">")), s;
}
function _(t, n) {
  var o = t.data || "";
  return !1 === n.decodeEntities || !n.xmlMode && t.parent && f.has(t.parent.name) || (o = l.encodeXML(o)), o;
}
function O(t) {
  return "<![CDATA[" + t.children[0].data + "]]>";
}
function j(t) {
  return "\x3c!--" + t.data + "--\x3e";
}
}
