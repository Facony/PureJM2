/*!
 * module 401
 * deps: [57,55]
 */
export default function __module_401__(g,r,i,a,m,e,d) {
var u = r(d[0]),
  t = r(d[1]);
e.useSubscription = function (n) {
  var s = n.getCurrentValue,
    c = n.subscribe,
    b = t.useState(function () {
      return {
        getCurrentValue: s,
        subscribe: c,
        value: s()
      };
    });
  n = b[0];
  var l = b[1];
  return b = n.value, n.getCurrentValue === s && n.subscribe === c || (b = s(), l({
    getCurrentValue: s,
    subscribe: c,
    value: b
  })), t.useDebugValue(b), t.useEffect(function () {
    function t() {
      if (!n) {
        var t = s();
        l(function (n) {
          return n.getCurrentValue !== s || n.subscribe !== c || n.value === t ? n : u({}, n, {
            value: t
          });
        });
      }
    }
    var n = !1,
      b = c(t);
    return t(), function () {
      n = !0, b();
    };
  }, [s, c]), b;
};

}
