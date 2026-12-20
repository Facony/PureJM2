/*!
 * module 871
 * deps: [1,58,862,872]
 */
export default function __module_871__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.TBlockCtor = e.default = void 0;
var o = t(r(d[1])),
  l = t(r(d[2])),
  n = t(r(d[3])),
  c = function (t) {
    this.initialize(t);
  };
e.TBlockCtor = c, (c.prototype = new n.default('block', 'TBlock')).matchContentModel = function (t) {
  return t === l.default.block || t === l.default.mixed;
}, c.prototype.collapseChildren = function () {
  var t = [];
  this.children.forEach(function (o, l) {
    o.collapse(), o.isEmpty() && t.push(l);
  }), this.spliceChildren(t);
}, c.prototype.getNativeStyles = function () {
  return (0, o.default)({}, this.styles.nativeBlockFlow, this.styles.nativeBlockRet);
};
var u = c;
e.default = u;
}
