/*!
 * module 983
 * deps: [1,155,156,984]
 */
export default function __module_983__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var o = t(r(d[1])),
  l = t(r(d[2])),
  u = t(r(d[3])),
  n = function () {
    function t(l) {
      (0, o.default)(this, t), this.modelRecords = u.default, 'function' == typeof l && (this.modelRecords = l(u.default));
    }
    return (0, l.default)(t, [{
      key: "getElementModelFromTagName",
      value: function (t) {
        return t in this.modelRecords ? this.modelRecords[t] : null;
      }
    }]), t;
  }();
e.default = n;
}
