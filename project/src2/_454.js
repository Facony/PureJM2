/*!
 * module 454
 * deps: [1,58,446,445]
 */
export default function __module_454__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var l = t.initialRouteName,
    c = t.backBehavior,
    p = void 0 === c ? 'history' : c;
  return (0, n.default)({}, o.default, {
    type: 'tab',
    getInitialState: function (t) {
      var n = t.routeNames,
        o = t.routeParamList,
        s = void 0 !== l && n.includes(l) ? n.indexOf(l) : 0,
        f = n.map(function (t) {
          return {
            name: t,
            key: t + "-" + (0, u.nanoid)(),
            params: o[t]
          };
        }),
        c = y(f, s, p, l);
      return {
        stale: !1,
        type: 'tab',
        key: "tab-" + (0, u.nanoid)(),
        index: s,
        routeNames: n,
        history: c,
        routes: f
      };
    },
    getRehydratedState: function (t, o) {
      var s,
        y,
        c,
        h,
        k = o.routeNames,
        v = o.routeParamList,
        x = t;
      if (!1 === x.stale) return x;
      var A = k.map(function (t) {
          var o = x.routes.find(function (n) {
            return n.name === t;
          });
          return (0, n.default)({}, o, {
            name: t,
            key: o && o.name === t && o.key ? o.key : t + "-" + (0, u.nanoid)(),
            params: void 0 !== v[t] ? (0, n.default)({}, v[t], o ? o.params : void 0) : o ? o.params : void 0
          });
        }),
        N = Math.min(Math.max(k.indexOf(null == (s = x.routes[null != (y = null == x ? void 0 : x.index) ? y : 0]) ? void 0 : s.name), 0), A.length - 1),
        b = null != (c = null == (h = x.history) ? void 0 : h.filter(function (t) {
          return A.find(function (n) {
            return n.key === t.key;
          });
        })) ? c : [];
      return f({
        stale: !1,
        type: 'tab',
        key: "tab-" + (0, u.nanoid)(),
        index: N,
        routeNames: k,
        history: b,
        routes: A
      }, N, p, l);
    },
    getStateForRouteNamesChange: function (t, o) {
      var s = o.routeNames,
        f = o.routeParamList,
        c = s.map(function (n) {
          return t.routes.find(function (t) {
            return t.name === n;
          }) || {
            name: n,
            key: n + "-" + (0, u.nanoid)(),
            params: f[n]
          };
        }),
        h = Math.max(0, s.indexOf(t.routes[t.index].name)),
        k = t.history.filter(function (t) {
          return 'route' !== t.type || c.find(function (n) {
            return n.key === t.key;
          });
        });
      return k.length || (k = y(c, h, p, l)), (0, n.default)({}, t, {
        history: k,
        routeNames: s,
        routes: c,
        index: h
      });
    },
    getStateForRouteFocus: function (t, n) {
      var u = t.routes.findIndex(function (t) {
        return t.key === n;
      });
      return -1 === u || u === t.index ? t : f(t, u, p, l);
    },
    getStateForAction: function (t, u, s) {
      var y = s.routeParamList;
      switch (u.type) {
        case 'JUMP_TO':
        case 'NAVIGATE':
          var c = -1;
          return -1 === (c = 'NAVIGATE' === u.type && u.payload.key ? t.routes.findIndex(function (t) {
            return t.key === u.payload.key;
          }) : t.routes.findIndex(function (t) {
            return t.name === u.payload.name;
          })) ? null : f((0, n.default)({}, t, {
            routes: void 0 !== u.payload.params ? t.routes.map(function (t, o) {
              return o !== c ? t : (s = 'NAVIGATE' === u.type && !1 === u.payload.merge ? void 0 !== y[t.name] ? (0, n.default)({}, y[t.name], u.payload.params) : u.payload.params : u.payload.params ? (0, n.default)({}, t.params, u.payload.params) : t.params) !== t.params ? (0, n.default)({}, t, {
                params: s
              }) : t;
              var s;
            }) : t.routes
          }), c, p, l);
        case 'GO_BACK':
          if (1 === t.history.length) return null;
          var h = t.history[t.history.length - 2].key,
            k = t.routes.findIndex(function (t) {
              return t.key === h;
            });
          return -1 === k ? null : (0, n.default)({}, t, {
            history: t.history.slice(0, -1),
            index: k
          });
        default:
          return o.default.getStateForAction(t, u);
      }
    },
    shouldActionChangeFocus: function (t) {
      return 'NAVIGATE' === t.type;
    },
    actionCreators: s
  });
}, e.TabActions = void 0;
var n = t(r(d[1])),
  u = r(d[2]),
  o = t(r(d[3])),
  s = {
    jumpTo: function (t, n) {
      return {
        type: 'JUMP_TO',
        payload: {
          name: t,
          params: n
        }
      };
    }
  };
e.TabActions = s;
var y = function (t, n, u, o) {
    var s,
      y = [{
        type: "route",
        key: t[n].key
      }];
    switch (u) {
      case 'order':
        for (var f = n; f > 0; f--) y.unshift({
          type: "route",
          key: t[f - 1].key
        });
        break;
      case 'firstRoute':
        0 !== n && y.unshift({
          type: "route",
          key: t[0].key
        });
        break;
      case 'initialRoute':
        n !== (s = -1 === (s = t.findIndex(function (t) {
          return t.name === o;
        })) ? 0 : s) && y.unshift({
          type: "route",
          key: t[s].key
        });
    }
    return y;
  },
  f = function (t, u, o, s) {
    var f;
    if ('history' === o) {
      var l = t.routes[u].key;
      f = t.history.filter(function (t) {
        return 'route' === t.type && t.key !== l;
      }).concat({
        type: "route",
        key: l
      });
    } else f = y(t.routes, u, o, s);
    return (0, n.default)({}, t, {
      index: u,
      history: f
    });
  };
}
