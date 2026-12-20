/*!
 * module 890
 * deps: [1,155,156]
 */
export default function __module_890__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.ShortMergeRequest = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = function () {
    function t(u) {
      (0, n.default)(this, t), this.properties = u;
    }
    return (0, u.default)(t, [{
      key: "forEach",
      value: function (t) {
        this.entries().forEach(t);
      }
    }, {
      key: "map",
      value: function (t) {
        return this.entries().map(t);
      }
    }, {
      key: "entries",
      value: function () {
        return null == this.properties ? [] : Object.entries(this.properties);
      }
    }]), t;
  }();
e.ShortMergeRequest = o;
}
