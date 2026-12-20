/*!
 * module 946
 * deps: [1,862,872]
 */
export default function __module_946__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.TPhrasingCtor = e.default = void 0;
var n = t(r(d[1])),
  l = t(r(d[2]));
function o(t) {
  return t.isEmpty();
}
var u = function (t) {
  this.initialize(t);
};
e.TPhrasingCtor = u, (u.prototype = new l.default('phrasing', 'TPhrasing')).matchContentModel = function (t) {
  return t === n.default.textual || t === n.default.mixed;
}, u.prototype.isEmpty = function () {
  return null === this.tagName && this.children.every(o);
}, u.prototype.collapseChildren = function () {
  var t = null;
  return this.children.forEach(function (n, l) {
    var o = l - 1;
    n.collapse(), o > -1 && n.isCollapsibleLeft() && t.isCollapsibleRight() && n.trimLeft(), t = n;
  }), this.trimLeft(), this.trimRight(), null;
};
var s = u;
e.default = s;
}
