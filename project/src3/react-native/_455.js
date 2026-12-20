/*!
 * module 455
 * deps: [1,456,448,58,446,454]
 */
export default function __module_455__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var u = t.openByDefault,
    s = (0, n.default)(t, ["openByDefault"]),
    v = (0, c.default)(s);
  return (0, o.default)({}, v, {
    type: 'drawer',
    getInitialState: function (t) {
      var n = t.routeNames,
        c = t.routeParamList,
        s = t.routeGetIdList,
        l = v.getInitialState({
          routeNames: n,
          routeParamList: c,
          routeGetIdList: s
        });
      return u && (l = p(l)), (0, o.default)({}, l, {
        stale: !1,
        type: 'drawer',
        key: "drawer-" + (0, f.nanoid)()
      });
    },
    getRehydratedState: function (t, n) {
      var c = n.routeNames,
        s = n.routeParamList,
        l = n.routeGetIdList;
      if (!1 === t.stale) return t;
      var w = v.getRehydratedState(t, {
        routeNames: c,
        routeParamList: s,
        routeGetIdList: l
      });
      return (t.history ? y(t) : u) && (w = p(w)), (0, o.default)({}, w, {
        type: 'drawer',
        key: "drawer-" + (0, f.nanoid)()
      });
    },
    getStateForRouteFocus: function (t, n) {
      var o = v.getStateForRouteFocus(t, n);
      return u ? p(o) : w(o);
    },
    getStateForAction: function (t, n, o) {
      switch (n.type) {
        case 'OPEN_DRAWER':
          return p(t);
        case 'CLOSE_DRAWER':
          return w(t);
        case 'TOGGLE_DRAWER':
          return y(t) ? w(t) : p(t);
        case 'GO_BACK':
          if (u) {
            if (!y(t)) return p(t);
          } else if (y(t)) return w(t);
          return v.getStateForAction(t, n, o);
        default:
          return v.getStateForAction(t, n, o);
      }
    },
    actionCreators: l
  });
}, e.DrawerActions = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  f = r(d[4]),
  c = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = s(n);
    if (u && u.has(t)) return u.get(t);
    var o = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var l = f ? Object.getOwnPropertyDescriptor(t, c) : null;
      l && (l.get || l.set) ? Object.defineProperty(o, c, l) : o[c] = t[c];
    }
    o.default = t, u && u.set(t, o);
    return o;
  }(r(d[5]));
function s(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (s = function (t) {
    return t ? u : n;
  })(t);
}
var l = (0, o.default)({}, c.TabActions, {
  openDrawer: function () {
    return {
      type: 'OPEN_DRAWER'
    };
  },
  closeDrawer: function () {
    return {
      type: 'CLOSE_DRAWER'
    };
  },
  toggleDrawer: function () {
    return {
      type: 'TOGGLE_DRAWER'
    };
  }
});
e.DrawerActions = l;
var y = function (t) {
    var n;
    return Boolean(null == (n = t.history) ? void 0 : n.some(function (t) {
      return 'drawer' === t.type;
    }));
  },
  p = function (t) {
    return y(t) ? t : (0, o.default)({}, t, {
      history: [].concat((0, u.default)(t.history), [{
        type: 'drawer'
      }])
    });
  },
  w = function (t) {
    return y(t) ? (0, o.default)({}, t, {
      history: t.history.filter(function (t) {
        return 'drawer' !== t.type;
      })
    }) : t;
  };
}
