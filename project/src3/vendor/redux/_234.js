/*!
 * module 234
 * deps: [8,25,26,3,86,49,222]
 */
export default function __module_234__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  l = t(r(d[3])),
  s = t(r(d[4])),
  f = t(r(d[5])),
  o = t(r(d[6])),
  v = function () {
    function t(u, v) {
      (0, n.default)(this, t), (0, l.default)(f.default.isTV, 'TVTouchable: Requires `Platform.isTV`.'), this._tvEventHandler = new o.default(), this._tvEventHandler.enable(u, function (t, n) {
        n.dispatchConfig = {}, s.default.findNodeHandle(u) === n.tag && ('focus' === n.eventType ? v.onFocus(n) : 'blur' === n.eventType ? v.onBlur(n) : 'select' === n.eventType && (v.getDisabled() || v.onPress(n)));
      });
    }
    return (0, u.default)(t, [{
      key: "destroy",
      value: function () {
        this._tvEventHandler.disable();
      }
    }]), t;
  }();
e.default = v;
}
