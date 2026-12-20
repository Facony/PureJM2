/*!
 * module 886
 * deps: [1,155,156,887]
 */
export default function __module_886__(g,r,i,a,m,e,d) {
var s = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.CSSParseRun = void 0;
var o = s(r(d[1])),
  t = s(r(d[2])),
  n = r(d[3]),
  u = function () {
    function s(t) {
      (0, o.default)(this, s), this.validationMap = t, this.processedProps = new n.CSSProcessedProps();
    }
    return (0, t.default)(s, [{
      key: "exec",
      value: function () {
        return this.fillProcessedProps(), this.processedProps;
      }
    }]), s;
  }();
e.CSSParseRun = u;
}
