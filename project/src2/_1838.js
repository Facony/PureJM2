/*!
 * module 1838
 * deps: [58,865,1839,1847]
 */
export default function __module_1838__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  o = r(d[2]),
  l = r(d[3]);
l.elementNames.__proto__ = null, l.attributeNames.__proto__ = null;
var c = {
  __proto__: null,
  style: !0,
  script: !0,
  xmp: !0,
  iframe: !0,
  noembed: !0,
  noframes: !0,
  plaintext: !0,
  noscript: !0
};
function u(n, t) {
  if (n) {
    var c,
      u = '';
    for (var f in n) c = n[f], u && (u += ' '), 'foreign' === t.xmlMode && (f = l.attributeNames[f] || f), u += f, (null !== c && '' !== c || t.xmlMode) && (u += '="' + (t.decodeEntities ? o.encodeXML(c) : c.replace(/\"/g, '&quot;')) + '"');
    return u;
  }
}
var f = {
    __proto__: null,
    area: !0,
    base: !0,
    basefont: !0,
    br: !0,
    col: !0,
    command: !0,
    embed: !0,
    frame: !0,
    hr: !0,
    img: !0,
    input: !0,
    isindex: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
  },
  s = m.exports = function (n, o) {
    Array.isArray(n) || n.cheerio || (n = [n]), o = o || {};
    for (var l = '', c = 0; c < n.length; c++) {
      var u = n[c];
      'root' === u.type ? l += s(u.children, o) : t.isTag(u) ? l += x(u, o) : u.type === t.Directive ? l += _(u) : u.type === t.Comment ? l += b(u) : u.type === t.CDATA ? l += v(u) : l += h(u, o);
    }
    return l;
  },
  p = ['mi', 'mo', 'mn', 'ms', 'mtext', 'annotation-xml', 'foreignObject', 'desc', 'title'];
function x(t, o) {
  'foreign' === o.xmlMode && (t.name = l.elementNames[t.name] || t.name, t.parent && p.indexOf(t.parent.name) >= 0 && (o = n({}, o, {
    xmlMode: !1
  }))), !o.xmlMode && ['svg', 'math'].indexOf(t.name) >= 0 && (o = n({}, o, {
    xmlMode: 'foreign'
  }));
  var c = '<' + t.name,
    x = u(t.attribs, o);
  return x && (c += ' ' + x), !o.xmlMode || t.children && 0 !== t.children.length ? (c += '>', t.children && (c += s(t.children, o)), f[t.name] && !o.xmlMode || (c += '</' + t.name + '>')) : c += '/>', c;
}
function _(n) {
  return '<' + n.data + '>';
}
function h(n, t) {
  var l = n.data || '';
  return !t.decodeEntities || n.parent && n.parent.name in c || (l = o.encodeXML(l)), l;
}
function v(n) {
  return '<![CDATA[' + n.children[0].data + ']]>';
}
function b(n) {
  return '\x3c!--' + n.data + '--\x3e';
}

}
