/*!
 * module 421
 * deps: []
 */
export default function __module_421__(g,r,i,a,m,e,d) {
var t = "function" == typeof Symbol && Symbol.for,
  o = t ? Symbol.for("react.element") : 60103,
  n = t ? Symbol.for("react.portal") : 60106,
  c = t ? Symbol.for("react.fragment") : 60107,
  f = t ? Symbol.for("react.strict_mode") : 60108,
  s = t ? Symbol.for("react.profiler") : 60114,
  u = t ? Symbol.for("react.provider") : 60109,
  y = t ? Symbol.for("react.context") : 60110,
  l = t ? Symbol.for("react.async_mode") : 60111,
  p = t ? Symbol.for("react.concurrent_mode") : 60111,
  b = t ? Symbol.for("react.forward_ref") : 60112,
  S = t ? Symbol.for("react.suspense") : 60113,
  $ = t ? Symbol.for("react.suspense_list") : 60120,
  C = t ? Symbol.for("react.memo") : 60115,
  M = t ? Symbol.for("react.lazy") : 60116,
  _ = t ? Symbol.for("react.block") : 60121,
  w = t ? Symbol.for("react.fundamental") : 60117,
  P = t ? Symbol.for("react.responder") : 60118,
  v = t ? Symbol.for("react.scope") : 60119;
function x(t) {
  if ("object" == typeof t && null !== t) {
    var $ = t.$$typeof;
    switch ($) {
      case o:
        switch (t = t.type) {
          case l:
          case p:
          case c:
          case s:
          case f:
          case S:
            return t;
          default:
            switch (t = t && t.$$typeof) {
              case y:
              case b:
              case M:
              case C:
              case u:
                return t;
              default:
                return $;
            }
        }
      case n:
        return $;
    }
  }
}
function F(t) {
  return x(t) === p;
}
e.AsyncMode = l, e.ConcurrentMode = p, e.ContextConsumer = y, e.ContextProvider = u, e.Element = o, e.ForwardRef = b, e.Fragment = c, e.Lazy = M, e.Memo = C, e.Portal = n, e.Profiler = s, e.StrictMode = f, e.Suspense = S, e.isAsyncMode = function (t) {
  return F(t) || x(t) === l;
}, e.isConcurrentMode = F, e.isContextConsumer = function (t) {
  return x(t) === y;
}, e.isContextProvider = function (t) {
  return x(t) === u;
}, e.isElement = function (t) {
  return "object" == typeof t && null !== t && t.$$typeof === o;
}, e.isForwardRef = function (t) {
  return x(t) === b;
}, e.isFragment = function (t) {
  return x(t) === c;
}, e.isLazy = function (t) {
  return x(t) === M;
}, e.isMemo = function (t) {
  return x(t) === C;
}, e.isPortal = function (t) {
  return x(t) === n;
}, e.isProfiler = function (t) {
  return x(t) === s;
}, e.isStrictMode = function (t) {
  return x(t) === f;
}, e.isSuspense = function (t) {
  return x(t) === S;
}, e.isValidElementType = function (t) {
  return "string" == typeof t || "function" == typeof t || t === c || t === p || t === s || t === f || t === S || t === $ || "object" == typeof t && null !== t && (t.$$typeof === M || t.$$typeof === C || t.$$typeof === u || t.$$typeof === y || t.$$typeof === b || t.$$typeof === w || t.$$typeof === P || t.$$typeof === v || t.$$typeof === _);
}, e.typeOf = x;

}
