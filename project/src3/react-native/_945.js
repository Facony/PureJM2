/*!
 * module 945
 * deps: [1,459]
 */
export default function __module_945__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function t(n, l) {
  var u = l.parentLeftPrefix,
    o = void 0 === u ? '' : u,
    f = l.isChild,
    y = void 0 !== f && f,
    c = l.isLast,
    h = void 0 === c || c,
    v = l.withStyles,
    N = l.withNodeIndex;
  var S = y ? '  ' : '';
  var p = o + S;
  var w = n.children.map(function (l, s) {
    return t(l, {
      parentLeftPrefix: o + ''.padStart(S.length, ' '),
      isChild: !0,
      isLast: s === n.children.length - 1,
      withStyles: v,
      withNodeIndex: N
    });
  }).join('');
  return "" + p + s(n, {
    withStyles: v,
    withNodeIndex: N
  }) + (w ? ">\n" + w + "\n" + p + "</" + n.displayName + ">" : ' />') + (h ? '' : '\n');
};
var n = t(r(d[1]));
function l(t) {
  return Object.entries(t).reduce(function (t, l) {
    var s = (0, n.default)(l, 2),
      u = s[0],
      o = s[1];
    return t + (t ? ',' : '') + " " + u + ": " + JSON.stringify(o);
  }, '');
}
function s(t, n) {
  var s,
    u = n.withNodeIndex,
    o = n.withStyles,
    f = t.tagName ? "tagName=\"" + t.tagName + "\"" : 'anonymous',
    y = t.isUnregistered ? 'unregistered' : null,
    c = u ? "nodeIndex={" + t.nodeIndex + "}" : null,
    h = t.id ? "id=" + t.id : null,
    v = null != (s = t.classes) && s.length ? "classes={[" + t.classes.join(', ') + "]}" : null,
    N = 'text' === t.type ? "data=" + JSON.stringify(t.data) : null,
    S = 'string' == typeof t.attributes.href ? "href=" + JSON.stringify(t.attributes.href) : null,
    p = 'string' == typeof t.attributes.src ? "src=" + JSON.stringify(t.attributes.src) : null,
    w = o ? l(t.getNativeStyles()) : null,
    x = w ? "nativeStyles={{" + w + " }}" : null,
    b = o ? l(t.getWebStyles()) : null,
    I = [f, y, c, h, v, N, S, p, x, b ? "webStyles={{" + b + "}}" : null].filter(function (t) {
      return null !== t;
    }).join(' ');
  return "<" + t.displayName + " " + I;
}
}
