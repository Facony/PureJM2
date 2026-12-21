/*!
 * module 0
 * deps: [1,2,409,2157]
 */
export default function __module_0__(g, r, i, a, m, e, d) {
  var n = r(d[0]),
    t = r(d[1]),
    o = n(r(d[2])),
    f = r(d[3]);
  t.AppRegistry.registerComponent(
    "ios" === t.Platform.OS ? f.ios_name : f.name,
    function () {
      return o.default;
    }
  );
}
