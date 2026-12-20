/*!
 * module 950
 * deps: [1,58,861,863,871]
 */
export default function __module_950__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.TDocumentCtor = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = r(d[3]),
  s = t(r(d[4]));
function u(t, n) {
  var o = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (o) return (o = o.call(t)).next.bind(o);
  if (Array.isArray(t) || (o = f(t)) || n && t && "number" == typeof t.length) {
    o && (t = o);
    var l = 0;
    return function () {
      return l >= t.length ? {
        done: !0
      } : {
        done: !1,
        value: t[l++]
      };
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function f(t, n) {
  if (t) {
    if ("string" == typeof t) return b(t, n);
    var o = Object.prototype.toString.call(t).slice(8, -1);
    return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? b(t, n) : void 0;
  }
}
function b(t, n) {
  (null == n || n > t.length) && (n = t.length);
  for (var o = 0, l = new Array(n); o < n; o++) l[o] = t[o];
  return l;
}
var c = Object.freeze({
  baseHref: 'about:blank',
  baseTarget: '_self',
  charset: 'utf-8',
  title: '',
  lang: 'en',
  dir: 'ltr',
  links: [],
  meta: []
});
function p() {
  return (0, n.default)({}, c, {
    links: [],
    meta: []
  });
}
function h(t, n, o) {
  var s = p();
  return n && (s.lang = n), o && (s.dir = 'rtl'), t.domNode.children.filter(l.isDomElement).forEach(function (t) {
    if ('meta' === t.tagName) t.attribs.name ? s.meta.push(t.attribs) : t.attribs.charset && (s.charset = t.attribs.charset.toLowerCase());else if ('link' === t.tagName) s.links.push(t.attribs);else if ('title' === t.tagName) for (var n, o = u(t.children.filter(l.isDomText)); !(n = o()).done;) {
      var f = n.value;
      s.title = f.data.trim();
      break;
    } else 'base' === t.tagName && (s.baseHref = t.attribs.href || s.baseHref, s.baseTarget = t.attribs.target || s.baseTarget);
  }), s;
}
var y = o.default.fromNativeModel({
    tagName: 'html',
    category: 'grouping'
  }),
  v = function (t) {
    this.initialize(t);
  };
e.TDocumentCtor = v, v.prototype = Object.create(s.default.prototype), Object.defineProperty(v.prototype, 'tagName', {
  value: 'html',
  writable: !1
}), Object.defineProperty(v.prototype, 'type', {
  value: 'document',
  writable: !1
}), Object.defineProperty(v.prototype, 'displayName', {
  value: 'TDocument',
  writable: !1
}), Object.defineProperty(v.prototype, 'elementModel', {
  value: y,
  writable: !1
}), v.prototype.parseChildren = function () {
  for (var t, o, l = u(this.children); !(o = l()).done;) {
    var s = o.value;
    if ('head' === s.tagName) {
      t = s;
      break;
    }
  }
  this.context = Object.freeze(t ? h(t, this.attributes.lang, this.attributes.dir) : (0, n.default)({}, p(), {
    lang: this.attributes.lang,
    dir: this.attributes.dir
  }));
};
var j = v;
e.default = j;
}
