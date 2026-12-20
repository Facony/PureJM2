/*!
 * module 521
 * deps: [1,55,2,442,522]
 */
export default function __module_521__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (n, f) {
  var l = f.enabled,
    v = void 0 === l || l,
    h = f.prefixes,
    p = f.config,
    k = f.getInitialURL,
    y = void 0 === k ? function () {
      return Promise.race([o.Linking.getInitialURL(), new Promise(function (n) {
        return setTimeout(n, 150);
      })]);
    } : k,
    b = f.subscribe,
    w = void 0 === b ? function (n) {
      var t = function (t) {
          var o = t.url;
          return n(o);
        },
        u = o.Linking.addEventListener('url', t);
      return function () {
        null != u && u.remove ? u.remove() : o.Linking.removeEventListener('url', t);
      };
    } : b,
    P = f.getStateFromPath,
    L = void 0 === P ? u.getStateFromPath : P,
    R = f.getActionFromState,
    O = void 0 === R ? u.getActionFromState : R;
  t.useEffect(function () {
    if (!1 !== v && s) throw new Error(['Looks like you have configured linking in multiple places. This is likely an error since deep links should only be handled in one place to avoid conflicts. Make sure that:', "- You are not using both 'linking' prop and 'useLinking'", "- You don't have 'useLinking' in multiple components", 'android' === o.Platform.OS ? "- You have set 'android:launchMode=singleTask' in the '<activity />' section of the 'AndroidManifest.xml' file to avoid launching multiple instances" : ''].join('\n').trim());
    return s = !1 !== v, function () {
      s = !1;
    };
  });
  var j = t.useRef(v),
    M = t.useRef(h),
    S = t.useRef(p),
    E = t.useRef(y),
    _ = t.useRef(L),
    T = t.useRef(O);
  t.useEffect(function () {
    j.current = v, M.current = h, S.current = p, E.current = y, _.current = L, T.current = O;
  });
  var A = t.useCallback(function () {
    var n;
    if (j.current) {
      var t = E.current();
      if (null != t && 'string' != typeof t) return t.then(function (n) {
        var t = n ? (0, c.default)(M.current, n) : null;
        return t ? _.current(t, S.current) : void 0;
      });
      var o = t ? (0, c.default)(M.current, t) : null;
      n = o ? _.current(o, S.current) : void 0;
    }
    var u = {
      then: function (t) {
        return Promise.resolve(t ? t(n) : n);
      },
      catch: function () {
        return u;
      }
    };
    return u;
  }, []);
  return t.useEffect(function () {
    return w(function (t) {
      if (v) {
        var o = (0, c.default)(M.current, t),
          u = n.current;
        if (u && o) {
          var f = _.current(o, S.current);
          if (f) {
            var s = u.getRootState();
            if (f.routes.some(function (n) {
              return !(null != s && s.routeNames.includes(n.name));
            })) return void console.warn("The navigation state parsed from the URL contains routes not present in the root navigator. This usually means that the linking configuration doesn't match the navigation structure. See https://reactnavigation.org/docs/5.x/configuring-links for more details on how to specify a linking configuration.");
            var l = T.current(f, S.current);
            if (void 0 !== l) try {
              u.dispatch(l);
            } catch (n) {
              console.warn("An error occurred when trying to handle the link '" + o + "': " + n.message);
            } else u.resetRoot(f);
          }
        }
      }
    });
  }, [v, n, w]), {
    getInitialState: A
  };
};
var t = function (n, t) {
    if (!t && n && n.__esModule) return n;
    if (null === n || "object" != typeof n && "function" != typeof n) return {
      default: n
    };
    var o = f(t);
    if (o && o.has(n)) return o.get(n);
    var u = {},
      c = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var s in n) if ("default" !== s && Object.prototype.hasOwnProperty.call(n, s)) {
      var l = c ? Object.getOwnPropertyDescriptor(n, s) : null;
      l && (l.get || l.set) ? Object.defineProperty(u, s, l) : u[s] = n[s];
    }
    u.default = n, o && o.set(n, u);
    return u;
  }(r(d[1])),
  o = r(d[2]),
  u = r(d[3]),
  c = n(r(d[4]));
function f(n) {
  if ("function" != typeof WeakMap) return null;
  var t = new WeakMap(),
    o = new WeakMap();
  return (f = function (n) {
    return n ? o : t;
  })(n);
}
var s = !1;
}
