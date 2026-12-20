/*!
 * module 737
 * deps: [1,58,456,55,738,441,802]
 */
export default function __module_737__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var p = t.pager,
    s = t.lazyPlaceholder,
    y = t.tabBar,
    v = void 0 === y ? function (t) {
      return u.createElement(f.default, t);
    } : y,
    b = t.tabBarOptions,
    O = t.state,
    P = t.navigation,
    w = t.descriptors,
    S = t.sceneContainerStyle,
    h = (0, o.default)(t, ["pager", "lazyPlaceholder", "tabBar", "tabBarOptions", "state", "navigation", "descriptors", "sceneContainerStyle"]),
    j = (0, l.useTheme)().colors;
  return u.createElement(l.NavigationHelpersContext.Provider, {
    value: P
  }, u.createElement(c.TabView, (0, n.default)({}, h, {
    onIndexChange: function (t) {
      return P.dispatch((0, n.default)({}, l.TabActions.jumpTo(O.routes[t].name), {
        target: O.key
      }));
    },
    renderScene: function (t) {
      var n = t.route;
      return w[n.key].render();
    },
    navigationState: O,
    renderTabBar: function (t) {
      return v((0, n.default)({}, b, t, {
        state: O,
        navigation: P,
        descriptors: w
      }));
    },
    renderPager: p,
    renderLazyPlaceholder: s,
    onSwipeStart: function () {
      return P.emit({
        type: 'swipeStart'
      });
    },
    onSwipeEnd: function () {
      return P.emit({
        type: 'swipeEnd'
      });
    },
    sceneContainerStyle: [{
      backgroundColor: j.background
    }, S]
  })));
};
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = p(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      c = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var f = c ? Object.getOwnPropertyDescriptor(t, l) : null;
      f && (f.get || f.set) ? Object.defineProperty(u, l, f) : u[l] = t[l];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[3])),
  c = r(d[4]),
  l = r(d[5]),
  f = t(r(d[6]));
function p(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (p = function (t) {
    return t ? o : n;
  })(t);
}
}
