/*!
 * module 1543
 * deps: [1430,69,55,2,1502,1544,1455]
 */
export default function __module_1543__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.Header = void 0;
var t = Object.assign || function (t) {
    for (var o = 1; o < arguments.length; o++) {
      var n = arguments[o];
      for (var u in n) Object.prototype.hasOwnProperty.call(n, u) && (t[u] = n[u]);
    }
    return t;
  },
  o = 'src/basic/Header.js',
  n = function () {
    function t(t, o) {
      for (var n = 0; n < o.length; n++) {
        var u = o[n];
        u.enumerable = u.enumerable || !1, u.configurable = !0, "value" in u && (u.writable = !0), Object.defineProperty(t, u.key, u);
      }
    }
    return function (o, n, u) {
      return n && t(o.prototype, n), u && t(o, u), o;
    };
  }(),
  u = r(d[0]),
  l = h(r(d[1])),
  c = r(d[2]),
  f = h(c),
  s = r(d[3]),
  p = h(r(d[4])),
  b = h(r(d[5])),
  y = h(r(d[6]));
function h(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function _(t, o) {
  if (!(t instanceof o)) throw new TypeError("Cannot call a class as a function");
}
function v(t, o) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !o || "object" != typeof o && "function" != typeof o ? t : o;
}
function w(t, o) {
  if ("function" != typeof o && null !== o) throw new TypeError("Super expression must either be null or a function, not " + typeof o);
  t.prototype = Object.create(o && o.prototype, {
    constructor: {
      value: t,
      enumerable: !1,
      writable: !0,
      configurable: !0
    }
  }), o && (Object.setPrototypeOf ? Object.setPrototypeOf(t, o) : t.__proto__ = o);
}
var O = function (u) {
  function l() {
    return _(this, l), v(this, (l.__proto__ || Object.getPrototypeOf(l)).apply(this, arguments));
  }
  return w(l, c.Component), n(l, [{
    key: 'render',
    value: function () {
      var n = this,
        u = this.props,
        l = u.androidStatusBarColor,
        c = u.iosBarStyle,
        p = u.style,
        h = u.transparent,
        _ = u.translucent,
        v = this.context.theme ? this.context.theme['@@shoutem.theme/themeStyle'].variables : y.default,
        w = v.platformStyle;
      return f.default.createElement(s.View, {
        __source: {
          fileName: o,
          lineNumber: 33
        }
      }, f.default.createElement(s.StatusBar, {
        backgroundColor: l || v.statusBarColor,
        barStyle: c || ('material' === w ? 'light-content' : v.iosStatusbar),
        translucent: !!h || _,
        __source: {
          fileName: o,
          lineNumber: 34
        }
      }), f.default.createElement(s.SafeAreaView, {
        style: {
          backgroundColor: (0, b.default)(p).backgroundColor
        },
        __source: {
          fileName: o,
          lineNumber: 49
        }
      }, f.default.createElement(s.View, t({
        ref: function (t) {
          return n._root = t;
        }
      }, this.props, {
        __source: {
          fileName: o,
          lineNumber: 54
        }
      }))));
    }
  }]), l;
}();
O.contextTypes = {
  theme: l.default.object
}, O.propTypes = t({}, s.ViewPropTypes, {
  style: l.default.oneOfType([l.default.object, l.default.number, l.default.array]),
  searchBar: l.default.bool,
  rounded: l.default.bool
});
var j = (0, u.connectStyle)('NativeBase.Header', {}, p.default)(O);
e.Header = j;
}
