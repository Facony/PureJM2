/*!
 * module 543
 * deps: [1,155,156]
 */
export default function __module_543__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  s = t(r(d[2])),
  u = function () {
    function t(s) {
      (0, n.default)(this, t);
      var u = s;
      u ? (u = u.length > 1 && u.endsWith('/') ? u.substring(0, u.length - 1) : u).startsWith('/') && u.length > 1 && (u = u.substring(1, u.length)) : u = '/', this.path = u;
    }
    return (0, s.default)(t, [{
      key: "key",
      get: function () {
        return '/' === this.path ? null : this.path.substring(this.path.lastIndexOf('/') + 1);
      }
    }]), t;
  }();
e.default = u;
}
