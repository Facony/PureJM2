/*!
 * module 801
 * deps: [1,459,155,156,161,157,159,162,55,2,740]
 */
export default function __module_801__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  s = t(r(d[5])),
  c = t(r(d[6])),
  f = t(r(d[7])),
  p = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = y(n);
    if (o && o.has(t)) return o.get(t);
    var l = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var s in t) if ("default" !== s && Object.prototype.hasOwnProperty.call(t, s)) {
      var c = u ? Object.getOwnPropertyDescriptor(t, s) : null;
      c && (c.get || c.set) ? Object.defineProperty(l, s, c) : l[s] = t[s];
    }
    l.default = t, o && o.set(t, l);
    return l;
  }(r(d[8])),
  h = r(d[9]),
  v = t(r(d[10]));
function y(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (y = function (t) {
    return t ? o : n;
  })(t);
}
function w() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
function S(t, n, o) {
  return n in t ? Object.defineProperty(t, n, {
    value: o,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[n] = o, t;
}
var b = v.default.event,
  T = v.default.divide,
  x = v.default.onChange,
  O = v.default.cond,
  P = v.default.eq,
  M = v.default.round,
  j = v.default.call,
  k = v.default.Value,
  E = function (t) {
    (0, s.default)(L, t);
    var y,
      E,
      I = (y = L, E = w(), function () {
        var t,
          n = (0, f.default)(y);
        if (E) {
          var o = (0, f.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, c.default)(this, t);
      });
    function L() {
      var t;
      (0, o.default)(this, L);
      for (var n = arguments.length, l = new Array(n), s = 0; s < n; s++) l[s] = arguments[s];
      return t = I.call.apply(I, [this].concat(l)), S((0, u.default)(t), "initialOffset", {
        x: t.props.navigationState.index * t.props.layout.width,
        y: 0
      }), S((0, u.default)(t), "wasTouched", !1), S((0, u.default)(t), "interactionHandle", null), S((0, u.default)(t), "scrollViewRef", p.createRef()), S((0, u.default)(t), "jumpTo", function (n) {
        t.wasTouched = !1;
        var o = t.props,
          l = o.navigationState,
          u = o.keyboardDismissMode,
          s = o.onIndexChange,
          c = l.routes.findIndex(function (t) {
            return t.key === n;
          });
        l.index === c ? t.scrollTo(c * t.props.layout.width) : (s(c), 'auto' === u && h.Keyboard.dismiss());
      }), S((0, u.default)(t), "scrollTo", function (n) {
        var o = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (t.scrollViewRef.current) {
          var l,
            u,
            s = 'function' == typeof (null === (l = t.scrollViewRef.current) || void 0 === l ? void 0 : l.scrollTo) ? t.scrollViewRef.current : null === (u = t.scrollViewRef.current) || void 0 === u ? void 0 : u.getNode();
          null === s || void 0 === s || s.scrollTo({
            x: n,
            animated: o
          });
        }
      }), S((0, u.default)(t), "enterListeners", []), S((0, u.default)(t), "addListener", function (n, o) {
        switch (n) {
          case 'enter':
            t.enterListeners.push(o);
        }
      }), S((0, u.default)(t), "removeListener", function (n, o) {
        switch (n) {
          case 'enter':
            var l = t.enterListeners.indexOf(o);
            l > -1 && t.enterListeners.splice(l, 1);
        }
      }), S((0, u.default)(t), "position", new v.default.Value(t.props.navigationState.index * t.props.layout.width)), S((0, u.default)(t), "onScroll", b([{
        nativeEvent: {
          contentOffset: {
            x: t.position
          }
        }
      }])), S((0, u.default)(t), "layoutWidthNode", new k(t.props.layout.width)), S((0, u.default)(t), "relativePosition", T(t.position, t.layoutWidthNode)), t;
    }
    return (0, l.default)(L, [{
      key: "componentDidMount",
      value: function () {
        this.props.layout.width && this.scrollTo(this.props.navigationState.index * this.props.layout.width, !1);
      }
    }, {
      key: "componentDidUpdate",
      value: function (t) {
        var n = this.props.navigationState.index * this.props.layout.width;
        t.navigationState.routes.length !== this.props.navigationState.routes.length || t.layout.width !== this.props.layout.width ? this.scrollTo(n, !1) : t.navigationState.index !== this.props.navigationState.index && this.scrollTo(n), t.layout.width !== this.props.layout.width && this.layoutWidthNode.setValue(this.props.layout.width);
      }
    }, {
      key: "componentWillUnmount",
      value: function () {
        null !== this.interactionHandle && h.InteractionManager.clearInteractionHandle(this.interactionHandle);
      }
    }, {
      key: "render",
      value: function () {
        var t = this,
          o = this.props,
          l = o.children,
          u = o.layout,
          s = o.onSwipeStart,
          c = o.onSwipeEnd,
          f = o.overscroll,
          y = o.onIndexChange,
          w = o.navigationState,
          S = function () {
            t.wasTouched = !1, null === s || void 0 === s || s(), t.interactionHandle = h.InteractionManager.createInteractionHandle();
          },
          b = function () {
            t.wasTouched = !0, null === c || void 0 === c || c(), null !== t.interactionHandle && h.InteractionManager.clearInteractionHandle(t.interactionHandle);
          };
        return l({
          position: this.relativePosition,
          addListener: this.addListener,
          removeListener: this.removeListener,
          jumpTo: this.jumpTo,
          render: function (o) {
            return p.createElement(v.default.ScrollView, {
              pagingEnabled: !0,
              directionalLockEnabled: !0,
              keyboardDismissMode: "on-drag",
              keyboardShouldPersistTaps: "always",
              overScrollMode: "never",
              scrollToOverflowEnabled: !0,
              scrollEnabled: t.props.swipeEnabled,
              automaticallyAdjustContentInsets: !1,
              bounces: f,
              scrollsToTop: !1,
              showsHorizontalScrollIndicator: !1,
              scrollEventThrottle: 1,
              onScroll: t.onScroll,
              onScrollBeginDrag: S,
              onScrollEndDrag: b,
              onMomentumScrollEnd: t.onScroll,
              contentOffset: t.initialOffset,
              style: R.container,
              contentContainerStyle: u.width ? {
                flexDirection: 'row',
                width: u.width * w.routes.length,
                flex: 1
              } : null,
              ref: t.scrollViewRef
            }, o, p.createElement(v.default.Code, {
              exec: x(t.relativePosition, O(P(M(t.relativePosition), t.relativePosition), [j([t.relativePosition], function (o) {
                var l = (0, n.default)(o, 1)[0];
                t.wasTouched && (y(l), t.wasTouched = !1);
              })]))
            }));
          }
        });
      }
    }]), L;
  }(p.Component);
e.default = E, S(E, "defaultProps", {
  bounces: !0
});
var R = h.StyleSheet.create({
  container: {
    flex: 1
  }
});
}
