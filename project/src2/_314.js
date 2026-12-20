/*!
 * module 314
 * deps: [8,12,53,25,26,36,38,35,315,49,55,316,59,83,290,228]
 */
export default function __module_314__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = t(r(d[1])),
  o = t(r(d[2])),
  s = t(r(d[3])),
  u = t(r(d[4])),
  l = t(r(d[5])),
  c = t(r(d[6])),
  p = t(r(d[7])),
  f = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = w(n);
    if (o && o.has(t)) return o.get(t);
    var s = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var c = u ? Object.getOwnPropertyDescriptor(t, l) : null;
      c && (c.get || c.set) ? Object.defineProperty(s, l, c) : s[l] = t[l];
    }
    s.default = t, o && o.set(t, s);
    return s;
  }(r(d[8]));
function w(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (w = function (t) {
    return t ? o : n;
  })(t);
}
function h() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var v = r(d[9]),
  y = r(d[10]),
  D = r(d[11]),
  b = r(d[12]),
  C = r(d[13]),
  k = r(d[14]),
  _ = r(d[15]),
  S = ['Idle', 'Dragging', 'Settling'],
  R = function (t) {
    (0, l.default)(O, t);
    var w,
      b,
      R = (w = O, b = h(), function () {
        var t,
          n = (0, p.default)(w);
        if (b) {
          var o = (0, p.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, c.default)(this, t);
      });
    function O() {
      var t;
      (0, s.default)(this, O);
      for (var n = arguments.length, o = new Array(n), u = 0; u < n; u++) o[u] = arguments[u];
      return (t = R.call.apply(R, [this].concat(o)))._nativeRef = y.createRef(), t.state = {
        statusBarBackgroundColor: null
      }, t._onDrawerSlide = function (n) {
        t.props.onDrawerSlide && t.props.onDrawerSlide(n), 'on-drag' === t.props.keyboardDismissMode && k();
      }, t._onDrawerOpen = function () {
        t.props.onDrawerOpen && t.props.onDrawerOpen();
      }, t._onDrawerClose = function () {
        t.props.onDrawerClose && t.props.onDrawerClose();
      }, t._onDrawerStateChanged = function (n) {
        t.props.onDrawerStateChanged && t.props.onDrawerStateChanged(S[n.nativeEvent.drawerState]);
      }, t;
    }
    return (0, u.default)(O, [{
      key: "render",
      value: function () {
        var t = this.props,
          s = (t.onDrawerStateChanged, t.renderNavigationView),
          u = (t.onDrawerOpen, t.onDrawerClose, (0, o.default)(t, ["onDrawerStateChanged", "renderNavigationView", "onDrawerOpen", "onDrawerClose"])),
          l = v.Version >= 21 && null != this.props.statusBarBackgroundColor,
          c = y.createElement(C, {
            style: [B.drawerSubview, {
              width: this.props.drawerWidth,
              backgroundColor: this.props.drawerBackgroundColor
            }],
            collapsable: !1
          }, s(), l && y.createElement(C, {
            style: B.drawerStatusBar
          })),
          p = y.createElement(C, {
            style: B.mainSubview,
            collapsable: !1
          }, l && y.createElement(D, {
            translucent: !0,
            backgroundColor: this.props.statusBarBackgroundColor
          }), l && y.createElement(C, {
            style: [B.statusBar, {
              backgroundColor: this.props.statusBarBackgroundColor
            }]
          }), this.props.children);
        return y.createElement(f.default, (0, n.default)({}, u, {
          ref: this._nativeRef,
          drawerWidth: this.props.drawerWidth,
          drawerPosition: this.props.drawerPosition,
          drawerLockMode: this.props.drawerLockMode,
          style: [B.base, this.props.style],
          onDrawerSlide: this._onDrawerSlide,
          onDrawerOpen: this._onDrawerOpen,
          onDrawerClose: this._onDrawerClose,
          onDrawerStateChanged: this._onDrawerStateChanged
        }), p, c);
      }
    }, {
      key: "openDrawer",
      value: function () {
        f.Commands.openDrawer(_(this._nativeRef.current));
      }
    }, {
      key: "closeDrawer",
      value: function () {
        f.Commands.closeDrawer(_(this._nativeRef.current));
      }
    }, {
      key: "blur",
      value: function () {
        _(this._nativeRef.current).blur();
      }
    }, {
      key: "focus",
      value: function () {
        _(this._nativeRef.current).focus();
      }
    }, {
      key: "measure",
      value: function (t) {
        _(this._nativeRef.current).measure(t);
      }
    }, {
      key: "measureInWindow",
      value: function (t) {
        _(this._nativeRef.current).measureInWindow(t);
      }
    }, {
      key: "measureLayout",
      value: function (t, n, o) {
        _(this._nativeRef.current).measureLayout(t, n, o);
      }
    }, {
      key: "setNativeProps",
      value: function (t) {
        _(this._nativeRef.current).setNativeProps(t);
      }
    }], [{
      key: "positions",
      get: function () {
        return console.warn('Setting DrawerLayoutAndroid drawerPosition using `DrawerLayoutAndroid.positions` is deprecated. Instead pass the string value "left" or "right"'), {
          Left: 'left',
          Right: 'right'
        };
      }
    }]), O;
  }(y.Component);
R.defaultProps = {
  drawerBackgroundColor: 'white'
};
var B = b.create({
  base: {
    flex: 1,
    elevation: 16
  },
  mainSubview: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  },
  drawerSubview: {
    position: 'absolute',
    top: 0,
    bottom: 0
  },
  statusBar: {
    height: D.currentHeight
  },
  drawerStatusBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: D.currentHeight,
    backgroundColor: 'rgba(0, 0, 0, 0.251)'
  }
});
m.exports = R;

}
