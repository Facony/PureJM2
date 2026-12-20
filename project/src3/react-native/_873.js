/*!
 * module 873
 * deps: [1,155,156,58,874,923,926,927]
 */
export default function __module_873__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.TStyles = void 0;
var n = t(r(d[1])),
  l = t(r(d[2])),
  o = t(r(d[3])),
  u = r(d[4]),
  v = t(r(d[5])),
  c = t(r(d[6])),
  f = (0, t(r(d[7])).default)(c.default, v.default);
function w() {
  for (var t = arguments.length, n = new Array(t), l = 0; l < t; l++) n[l] = arguments[l];
  var u = n.filter(f);
  return 1 === u.length ? u[0] : 0 === Object.keys(u[0]).length ? u[1] : u.reduce(function (t, n) {
    return (0, o.default)({}, t, n);
  }, Object.prototype);
}
var s = function () {
  function t(l, o) {
    (0, n.default)(this, t), this.nativeTextFlow = w(null == o ? void 0 : o.nativeTextFlow, l.native.text.flow), this.nativeBlockFlow = w(null == o ? void 0 : o.nativeBlockFlow, l.native.block.flow), this.webTextFlow = w(null == o ? void 0 : o.webTextFlow, l.web.text.flow), this.nativeTextRet = w(null == o ? void 0 : o.nativeTextRet, l.native.text.retain), this.nativeBlockRet = l.native.block.retain, this.webBlockRet = l.web.block.retain;
  }
  return (0, l.default)(t, null, [{
    key: "empty",
    value: function () {
      return new t(new u.CSSProcessedProps());
    }
  }]), t;
}();
e.TStyles = s;
}
