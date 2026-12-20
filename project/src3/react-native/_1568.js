/*!
 * module 1568
 * deps: [1430,69,55,2,1569,1455,1502,1544]
 */
export default function __module_1568__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.Content = void 0;
var t = Object.assign || function (t) {
    for (var o = 1; o < arguments.length; o++) {
      var n = arguments[o];
      for (var l in n) Object.prototype.hasOwnProperty.call(n, l) && (t[l] = n[l]);
    }
    return t;
  },
  o = function () {
    function t(t, o) {
      for (var n = 0; n < o.length; n++) {
        var l = o[n];
        l.enumerable = l.enumerable || !1, l.configurable = !0, "value" in l && (l.writable = !0), Object.defineProperty(t, l.key, l);
      }
    }
    return function (o, n, l) {
      return n && t(o.prototype, n), l && t(o, l), o;
    };
  }(),
  n = r(d[0]),
  l = h(r(d[1])),
  s = r(d[2]),
  u = h(s),
  c = r(d[3]),
  f = r(d[4]),
  p = h(r(d[5])),
  b = h(r(d[6])),
  y = h(r(d[7]));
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
function j(t, o) {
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
var w = function (n) {
  function l() {
    return _(this, l), v(this, (l.__proto__ || Object.getPrototypeOf(l)).apply(this, arguments));
  }
  return j(l, s.Component), o(l, [{
    key: 'render',
    value: function () {
      var o = this,
        n = this.props,
        l = n.children,
        s = n.contentContainerStyle,
        b = n.disableKBDismissScroll,
        h = n.keyboardShouldPersistTaps,
        _ = n.padder,
        v = n.style,
        j = {
          flex: 1,
          backgroundColor: (0, y.default)(v).backgroundColor
        },
        w = this.context.theme ? this.context.theme['@@shoutem.theme/themeStyle'].variables : p.default;
      return u.default.createElement(c.SafeAreaView, {
        style: j,
        __source: {
          fileName: "src/basic/Content.js",
          lineNumber: 36
        }
      }, u.default.createElement(f.KeyboardAwareScrollView, t({
        automaticallyAdjustContentInsets: !1,
        resetScrollToCoords: b ? null : {
          x: 0,
          y: 0
        },
        keyboardShouldPersistTaps: h || 'handled',
        ref: function (t) {
          o._scrollview = t, o._root = t;
        }
      }, this.props, {
        contentContainerStyle: [{
          padding: _ ? w.contentPadding : void 0
        }, s],
        __source: {
          fileName: "src/basic/Content.js",
          lineNumber: 37
        }
      }), l));
    }
  }]), l;
}();
w.contextTypes = {
  theme: l.default.object
}, w.propTypes = {
  disableKBDismissScroll: l.default.bool,
  keyboardShouldPersistTaps: l.default.string,
  padder: l.default.bool,
  style: l.default.oneOfType([l.default.object, l.default.number, l.default.array])
};
var C = (0, n.connectStyle)('NativeBase.Content', {}, b.default)(w);
e.Content = C;
}
