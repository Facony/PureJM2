/*!
 * module 399
 * deps: [8,55,400,353]
 */
export default function __module_399__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function () {
  var t = (0, n.useMemo)(function () {
    return {
      getCurrentValue: function () {
        return o.default.getColorScheme();
      },
      subscribe: function (t) {
        return o.default.addChangeListener(t), function () {
          return o.default.removeChangeListener(t);
        };
      }
    };
  }, []);
  return (0, u.useSubscription)(t);
};
var n = r(d[1]),
  u = r(d[2]),
  o = t(r(d[3]));

}
