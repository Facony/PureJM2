/*!
 * module 377
 * deps: [8,103,25,26,378]
 */
export default function __module_377__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  c = t(r(d[4]));
function s(t, n) {
  var u = t[n];
  'object' == typeof u && 'function' == typeof u.getMonth && (t[n] = u.getTime());
}
var l = function () {
  function t() {
    (0, u.default)(this, t);
  }
  return (0, o.default)(t, null, [{
    key: "open",
    value: function (t) {
      var u;
      return n.default.async(function (n) {
        for (;;) switch (n.prev = n.next) {
          case 0:
            return null != (u = t) && (s(u, 'date'), s(u, 'minDate'), s(u, 'maxDate')), n.abrupt("return", c.default.open(t));
          case 3:
          case "end":
            return n.stop();
        }
      }, null, null, null, Promise);
    }
  }]), t;
}();
l.dateSetAction = 'dateSetAction', l.dismissedAction = 'dismissedAction', m.exports = l;

}
