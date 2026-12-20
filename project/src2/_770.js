/*!
 * module 770
 * deps: [1,771,746]
 */
export default function __module_770__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var t = n(r(d[1])),
  o = n(r(d[2]));
function u(n, t, o) {
  if (!n) throw new Error("<Animated.Code /> expects the 'exec' prop or children to be an animated node or a function returning an animated node. " + (t ? "Got \"" + typeof o + "\" type passed to exec" : "Got \"" + typeof t + "\" type passed to children"));
}
var c = function (n) {
  var c = n.exec,
    f = n.children,
    l = n.dependencies,
    p = f || c,
    s = null;
  return p instanceof o.default ? s = function () {
    return p;
  } : 'function' == typeof p && (s = p), u(s, f, c), (0, t.default)(s, l), null;
};
e.default = c;
}
