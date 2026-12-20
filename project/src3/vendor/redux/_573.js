/*!
 * module 573
 * deps: [1,448,456,58,155,156,157,159,162,55,2,574,441,580,606,638,639,643,619]
 */
export default function __module_573__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  s = t(r(d[4])),
  c = t(r(d[5])),
  l = t(r(d[6])),
  f = t(r(d[7])),
  p = t(r(d[8])),
  y = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = O(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      s = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var l = s ? Object.getOwnPropertyDescriptor(t, c) : null;
      l && (l.get || l.set) ? Object.defineProperty(u, c, l) : u[c] = t[c];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[9])),
  v = r(d[10]),
  k = r(d[11]),
  R = r(d[12]),
  h = r(d[13]),
  K = t(r(d[14])),
  E = t(r(d[15])),
  S = t(r(d[16])),
  b = t(r(d[17])),
  G = t(r(d[18]));
function O(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (O = function (t) {
    return t ? o : n;
  })(t);
}
function P() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var w = null != h.GestureHandlerRootView ? h.GestureHandlerRootView : v.View,
  C = function (t) {
    (0, l.default)(D, t);
    var h,
      O,
      C = (h = D, O = P(), function () {
        var t,
          n = (0, p.default)(h);
        if (O) {
          var o = (0, p.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, f.default)(this, t);
      });
    function D() {
      var t;
      (0, s.default)(this, D);
      for (var n = arguments.length, o = new Array(n), c = 0; c < n; c++) o[c] = arguments[c];
      return (t = C.call.apply(C, [this].concat(o))).state = {
        routes: [],
        previousRoutes: [],
        previousDescriptors: {},
        openingRouteKeys: [],
        closingRouteKeys: [],
        replacingRouteKeys: [],
        descriptors: {}
      }, t.getGesturesEnabled = function (n) {
        var o = n.route,
          u = t.state.descriptors[o.key];
        if (u) {
          var s = u.options,
            c = s.gestureEnabled;
          return !1 !== s.animationEnabled && !1 !== c;
        }
        return !1;
      }, t.getPreviousRoute = function (n) {
        var o = n.route,
          u = t.state,
          s = u.closingRouteKeys,
          c = u.replacingRouteKeys,
          l = t.state.routes.filter(function (t) {
            return t.key === o.key || !s.includes(t.key) && !c.includes(t.key);
          });
        return l[l.findIndex(function (t) {
          return t.key === o.key;
        }) - 1];
      }, t.renderScene = function (n) {
        var o = n.route,
          u = t.state.descriptors[o.key] || t.props.descriptors[o.key];
        return u ? u.render() : null;
      }, t.renderHeader = function (t) {
        return y.createElement(S.default, t);
      }, t.handleOpenRoute = function (n) {
        var o = n.route,
          u = t.props,
          s = u.state,
          c = u.navigation,
          l = t.state,
          f = l.closingRouteKeys,
          p = l.replacingRouteKeys;
        f.some(function (t) {
          return t === o.key;
        }) && p.every(function (t) {
          return t !== o.key;
        }) && s.routeNames.includes(o.name) && !s.routes.some(function (t) {
          return t.key === o.key;
        }) ? c.navigate(o) : t.setState(function (t) {
          return {
            routes: t.replacingRouteKeys.length ? t.routes.filter(function (n) {
              return !t.replacingRouteKeys.includes(n.key);
            }) : t.routes,
            openingRouteKeys: t.openingRouteKeys.filter(function (t) {
              return t !== o.key;
            }),
            closingRouteKeys: t.closingRouteKeys.filter(function (t) {
              return t !== o.key;
            }),
            replacingRouteKeys: []
          };
        });
      }, t.handleCloseRoute = function (n) {
        var o = n.route,
          s = t.props,
          c = s.state,
          l = s.navigation;
        c.routes.some(function (t) {
          return t.key === o.key;
        }) ? l.dispatch((0, u.default)({}, R.StackActions.pop(), {
          source: o.key,
          target: c.key
        })) : t.setState(function (t) {
          return {
            routes: t.routes.filter(function (t) {
              return t.key !== o.key;
            }),
            openingRouteKeys: t.openingRouteKeys.filter(function (t) {
              return t !== o.key;
            }),
            closingRouteKeys: t.closingRouteKeys.filter(function (t) {
              return t !== o.key;
            })
          };
        });
      }, t.handleTransitionStart = function (n, o) {
        var u = n.route;
        return t.props.navigation.emit({
          type: 'transitionStart',
          data: {
            closing: o
          },
          target: u.key
        });
      }, t.handleTransitionEnd = function (n, o) {
        var u = n.route;
        return t.props.navigation.emit({
          type: 'transitionEnd',
          data: {
            closing: o
          },
          target: u.key
        });
      }, t.handleGestureStart = function (n) {
        var o = n.route;
        t.props.navigation.emit({
          type: 'gestureStart',
          target: o.key
        });
      }, t.handleGestureEnd = function (n) {
        var o = n.route;
        t.props.navigation.emit({
          type: 'gestureEnd',
          target: o.key
        });
      }, t.handleGestureCancel = function (n) {
        var o = n.route;
        t.props.navigation.emit({
          type: 'gestureCancel',
          target: o.key
        });
      }, t;
    }
    return (0, c.default)(D, [{
      key: "render",
      value: function () {
        var t = this,
          n = this.props,
          s = n.state,
          c = n.navigation,
          l = n.keyboardHandlingEnabled,
          f = n.mode,
          p = void 0 === f ? 'card' : f,
          h = n.headerMode,
          S = void 0 === h ? 'card' === p && 'ios' === v.Platform.OS ? 'float' : 'screen' : h,
          O = (n.descriptors, (0, o.default)(n, ["state", "navigation", "keyboardHandlingEnabled", "mode", "headerMode", "descriptors"])),
          P = this.state,
          C = P.routes,
          D = P.descriptors,
          M = P.openingRouteKeys,
          T = P.closingRouteKeys;
        return y.createElement(R.NavigationHelpersContext.Provider, {
          value: c
        }, y.createElement(w, {
          style: H.container
        }, y.createElement(b.default, null, y.createElement(k.SafeAreaConsumer, null, function (n) {
          return y.createElement(E.default, {
            enabled: !1 !== l
          }, function (o) {
            return y.createElement(G.default.Consumer, null, function (c) {
              return y.createElement(K.default, (0, u.default)({
                mode: p,
                insets: n,
                isParentHeaderShown: c,
                getPreviousRoute: t.getPreviousRoute,
                getGesturesEnabled: t.getGesturesEnabled,
                routes: C,
                openingRouteKeys: M,
                closingRouteKeys: T,
                onOpenRoute: t.handleOpenRoute,
                onCloseRoute: t.handleCloseRoute,
                onTransitionStart: t.handleTransitionStart,
                onTransitionEnd: t.handleTransitionEnd,
                renderHeader: t.renderHeader,
                renderScene: t.renderScene,
                headerMode: S,
                state: s,
                descriptors: D,
                onGestureStart: t.handleGestureStart,
                onGestureEnd: t.handleGestureEnd,
                onGestureCancel: t.handleGestureCancel
              }, O, o));
            });
          });
        }))));
      }
    }], [{
      key: "getDerivedStateFromProps",
      value: function (t, o) {
        if ((t.state.routes === o.previousRoutes || (p = t.state.routes.map(function (t) {
          return t.key;
        }), y = o.previousRoutes.map(function (t) {
          return t.key;
        }), p.length === y.length && p.every(function (t, n) {
          return t === y[n];
        }))) && o.routes.length) {
          var u = o.routes,
            s = o.previousRoutes,
            c = t.descriptors,
            l = o.previousDescriptors;
          if (t.descriptors !== o.previousDescriptors && (c = o.routes.reduce(function (n, u) {
            return n[u.key] = t.descriptors[u.key] || o.descriptors[u.key], n;
          }, {}), l = t.descriptors), t.state.routes !== o.previousRoutes) {
            var f = t.state.routes.reduce(function (t, n) {
              return t[n.key] = n, t;
            }, {});
            u = o.routes.map(function (t) {
              return f[t.key] || t;
            }), s = t.state.routes;
          }
          return {
            routes: u,
            previousRoutes: s,
            descriptors: c,
            previousDescriptors: l
          };
        }
        var p,
          y,
          v,
          k,
          R = t.state.index < t.state.routes.length - 1 ? t.state.routes.slice(0, t.state.index + 1) : t.state.routes,
          h = o.openingRouteKeys,
          K = o.closingRouteKeys,
          E = o.replacingRouteKeys,
          S = o.previousRoutes,
          b = S[S.length - 1],
          G = R[R.length - 1],
          O = function (n) {
            var u = t.descriptors[n] || o.descriptors[n];
            return !u || !1 !== u.options.animationEnabled;
          };
        if (b && b.key !== G.key) S.some(function (t) {
          return t.key === G.key;
        }) ? R.some(function (t) {
          return t.key === b.key;
        }) || O(b.key) && !K.includes(b.key) && (K = [].concat((0, n.default)(K), [b.key]), h = h.filter(function (t) {
          return t !== b.key;
        }), E = E.filter(function (t) {
          return t !== b.key;
        }), R = [].concat((0, n.default)(R), [b])) : O(G.key) && !h.includes(G.key) && (h = [].concat((0, n.default)(h), [G.key]), K = K.filter(function (t) {
          return t !== G.key;
        }), E = E.filter(function (t) {
          return t !== G.key;
        }), R.some(function (t) {
          return t.key === b.key;
        }) || (h = h.filter(function (t) {
          return t !== b.key;
        }), 'pop' === (v = G.key, null != (k = (t.descriptors[v] || o.descriptors[v]).options.animationTypeForReplace) ? k : 'push') ? (K = [].concat((0, n.default)(K), [b.key]), h = h.filter(function (t) {
          return t !== G.key;
        }), R = [].concat((0, n.default)(R), [b])) : (E = [].concat((0, n.default)(E), [b.key]), K = K.filter(function (t) {
          return t !== b.key;
        }), (R = R.slice()).splice(R.length - 1, 0, b))));else if (E.length || K.length) {
          var P;
          (P = R = R.slice()).splice.apply(P, [R.length - 1, 0].concat((0, n.default)(o.routes.filter(function (t) {
            var n = t.key;
            return !!O(n) && (E.includes(n) || K.includes(n));
          }))));
        }
        if (!R.length) throw new Error('There should always be at least one route in the navigation state.');
        var w = R.reduce(function (n, u) {
          return n[u.key] = t.descriptors[u.key] || o.descriptors[u.key], n;
        }, {});
        return {
          routes: R,
          previousRoutes: t.state.routes,
          previousDescriptors: t.descriptors,
          openingRouteKeys: h,
          closingRouteKeys: K,
          replacingRouteKeys: E,
          descriptors: w
        };
      }
    }]), D;
  }(y.Component);
e.default = C;
var H = v.StyleSheet.create({
  container: {
    flex: 1
  }
});
}
