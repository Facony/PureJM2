/*!
 * module 447
 * deps: [1,448,58,446,445]
 */
export default function __module_447__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var p = (0, o.default)({}, l.default, {
    type: 'stack',
    getInitialState: function (n) {
      var o = n.routeNames,
        l = n.routeParamList,
        s = void 0 !== t.initialRouteName && o.includes(t.initialRouteName) ? t.initialRouteName : o[0];
      return {
        stale: !1,
        type: 'stack',
        key: "stack-" + (0, u.nanoid)(),
        index: 0,
        routeNames: o,
        routes: [{
          key: s + "-" + (0, u.nanoid)(),
          name: s,
          params: l[s]
        }]
      };
    },
    getRehydratedState: function (n, l) {
      var s = l.routeNames,
        p = l.routeParamList,
        y = n;
      if (!1 === y.stale) return y;
      var c = y.routes.filter(function (t) {
        return s.includes(t.name);
      }).map(function (t) {
        return (0, o.default)({}, t, {
          key: t.key || t.name + "-" + (0, u.nanoid)(),
          params: void 0 !== p[t.name] ? (0, o.default)({}, p[t.name], t.params) : t.params
        });
      });
      if (0 === c.length) {
        var f = void 0 !== t.initialRouteName ? t.initialRouteName : s[0];
        c.push({
          key: f + "-" + (0, u.nanoid)(),
          name: f,
          params: p[f]
        });
      }
      return {
        stale: !1,
        type: 'stack',
        key: "stack-" + (0, u.nanoid)(),
        index: c.length - 1,
        routeNames: s,
        routes: c
      };
    },
    getStateForRouteNamesChange: function (n, l) {
      var s = l.routeNames,
        p = l.routeParamList,
        y = n.routes.filter(function (t) {
          return s.includes(t.name);
        });
      if (0 === y.length) {
        var c = void 0 !== t.initialRouteName && s.includes(t.initialRouteName) ? t.initialRouteName : s[0];
        y.push({
          key: c + "-" + (0, u.nanoid)(),
          name: c,
          params: p[c]
        });
      }
      return (0, o.default)({}, n, {
        routeNames: s,
        routes: y,
        index: Math.min(n.index, y.length - 1)
      });
    },
    getStateForRouteFocus: function (t, n) {
      var u = t.routes.findIndex(function (t) {
        return t.key === n;
      });
      return -1 === u || u === t.index ? t : (0, o.default)({}, t, {
        index: u,
        routes: t.routes.slice(0, u + 1)
      });
    },
    getStateForAction: function (t, s, y) {
      var c = y.routeParamList;
      switch (s.type) {
        case 'REPLACE':
          var f = s.target === t.key && s.source ? t.routes.findIndex(function (t) {
            return t.key === s.source;
          }) : t.index;
          if (-1 === f) return null;
          var v = s.payload,
            k = v.name,
            P = v.key,
            x = v.params;
          return t.routeNames.includes(k) ? (0, o.default)({}, t, {
            routes: t.routes.map(function (t, n) {
              return n === f ? {
                key: void 0 !== P ? P : k + "-" + (0, u.nanoid)(),
                name: k,
                params: void 0 !== c[k] ? (0, o.default)({}, c[k], x) : x
              } : t;
            })
          }) : null;
        case 'PUSH':
          if (t.routeNames.includes(s.payload.name)) {
            var h,
              N,
              R = y.routeGetIdList[s.payload.name],
              O = null == R ? void 0 : R({
                params: s.payload.params
              }),
              S = s.payload.name && s.payload.key ? t.routes.find(function (t) {
                return t.name === s.payload.name && t.key === s.payload.key;
              }) : O ? t.routes.find(function (t) {
                return t.name === s.payload.name && O === (null == R ? void 0 : R({
                  params: t.params
                }));
              }) : void 0;
            if (S) (h = t.routes.filter(function (t) {
              return t.key !== S.key;
            })).push((0, o.default)({}, S, {
              params: void 0 !== s.payload.params ? (0, o.default)({}, S.params, s.payload.params) : S.params
            }));else h = [].concat((0, n.default)(t.routes), [{
              key: null != (N = s.payload.key) ? N : s.payload.name + "-" + (0, u.nanoid)(),
              name: s.payload.name,
              params: void 0 !== c[s.payload.name] ? (0, o.default)({}, c[s.payload.name], s.payload.params) : s.payload.params
            }]);
            return (0, o.default)({}, t, {
              index: h.length - 1,
              routes: h
            });
          }
          return null;
        case 'POP':
          var A = s.target === t.key && s.source ? t.routes.findIndex(function (t) {
            return t.key === s.source;
          }) : t.index;
          if (A > 0) {
            var _ = Math.max(A - s.payload.count + 1, 1),
              I = t.routes.slice(0, _).concat(t.routes.slice(A + 1));
            return (0, o.default)({}, t, {
              index: I.length - 1,
              routes: I
            });
          }
          return null;
        case 'POP_TO_TOP':
          return p.getStateForAction(t, {
            type: 'POP',
            payload: {
              count: t.routes.length - 1
            }
          }, y);
        case 'NAVIGATE':
          if (void 0 !== s.payload.name && !t.routeNames.includes(s.payload.name)) return null;
          if (s.payload.key || s.payload.name) {
            var L = -1,
              F = void 0 === s.payload.key && void 0 !== s.payload.name ? y.routeGetIdList[s.payload.name] : void 0,
              T = null == F ? void 0 : F({
                params: s.payload.params
              });
            if (T) L = t.routes.findIndex(function (t) {
              return t.name === s.payload.name && T === (null == F ? void 0 : F({
                params: t.params
              }));
            });else if (t.routes[t.index].name === s.payload.name && void 0 === s.payload.key || t.routes[t.index].key === s.payload.key) L = t.index;else for (var C = t.routes.length - 1; C >= 0; C--) if (t.routes[C].name === s.payload.name && void 0 === s.payload.key || t.routes[C].key === s.payload.key) {
              L = C;
              break;
            }
            if (-1 === L && s.payload.key && void 0 === s.payload.name) return null;
            if (-1 === L && void 0 !== s.payload.name) {
              var E,
                G = [].concat((0, n.default)(t.routes), [{
                  key: null != (E = s.payload.key) ? E : s.payload.name + "-" + (0, u.nanoid)(),
                  name: s.payload.name,
                  params: void 0 !== c[s.payload.name] ? (0, o.default)({}, c[s.payload.name], s.payload.params) : s.payload.params
                }]);
              return (0, o.default)({}, t, {
                routes: G,
                index: G.length - 1
              });
            }
            var M,
              b = t.routes[L];
            return M = !1 === s.payload.merge ? void 0 !== c[b.name] ? (0, o.default)({}, c[b.name], s.payload.params) : s.payload.params : s.payload.params ? (0, o.default)({}, b.params, s.payload.params) : b.params, (0, o.default)({}, t, {
              index: L,
              routes: [].concat((0, n.default)(t.routes.slice(0, L)), [M !== b.params ? (0, o.default)({}, b, {
                params: M
              }) : t.routes[L]])
            });
          }
          return null;
        case 'GO_BACK':
          return t.index > 0 ? p.getStateForAction(t, {
            type: 'POP',
            payload: {
              count: 1
            },
            target: s.target,
            source: s.source
          }, y) : null;
        default:
          return l.default.getStateForAction(t, s);
      }
    },
    actionCreators: s
  });
  return p;
}, e.StackActions = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = r(d[3]),
  l = t(r(d[4])),
  s = {
    replace: function (t, n) {
      return {
        type: 'REPLACE',
        payload: {
          name: t,
          params: n
        }
      };
    },
    push: function (t, n) {
      return {
        type: 'PUSH',
        payload: {
          name: t,
          params: n
        }
      };
    },
    pop: function () {
      return {
        type: 'POP',
        payload: {
          count: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1
        }
      };
    },
    popToTop: function () {
      return {
        type: 'POP_TO_TOP'
      };
    }
  };
e.StackActions = s;
}
