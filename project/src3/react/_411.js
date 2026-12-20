/*!
 * module 411
 * deps: [1,412,55,69,413,414,416]
 */
export default function __module_411__(g,r,i,a,m,e,d) {
"use strict";

var t = r(d[0]),
  n = r(d[1]);
e.__esModule = !0, e.default = void 0;
var u = n(r(d[2])),
  o = (t(r(d[3])), r(d[4])),
  s = t(r(d[5])),
  c = r(d[6]);
var f = function (t) {
  var n = t.store,
    f = t.context,
    l = t.children,
    v = (0, u.useMemo)(function () {
      var t = new s.default(n);
      return t.onStateChange = t.notifyNestedSubs, {
        store: n,
        subscription: t
      };
    }, [n]),
    b = (0, u.useMemo)(function () {
      return n.getState();
    }, [n]);
  (0, c.useIsomorphicLayoutEffect)(function () {
    var t = v.subscription;
    return t.trySubscribe(), b !== n.getState() && t.notifyNestedSubs(), function () {
      t.tryUnsubscribe(), t.onStateChange = null;
    };
  }, [v, b]);
  var S = f || o.ReactReduxContext;
  return u.default.createElement(S.Provider, {
    value: v
  }, l);
};
e.default = f;
}
