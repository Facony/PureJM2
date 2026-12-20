/*!
 * module 1541
 * deps: [55,69,2,1430,1455,1502,1514,1542]
 */
export default function __module_1541__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.Icon = void 0;
var t = Object.assign || function (t) {
    for (var o = 1; o < arguments.length; o++) {
      var n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  },
  o = function () {
    function t(t, o) {
      for (var n = 0; n < o.length; n++) {
        var s = o[n];
        s.enumerable = s.enumerable || !1, s.configurable = !0, "value" in s && (s.writable = !0), Object.defineProperty(t, s.key, s);
      }
    }
    return function (o, n, s) {
      return n && t(o.prototype, n), s && t(o, s), o;
    };
  }(),
  n = r(d[0]),
  s = b(n),
  p = b(r(d[1])),
  u = r(d[2]),
  f = r(d[3]),
  c = b(r(d[4])),
  l = b(r(d[5])),
  h = r(d[6]),
  y = b(r(d[7]));
function b(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function v(t, o) {
  if (!(t instanceof o)) throw new TypeError("Cannot call a class as a function");
}
function _(t, o) {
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
var N = function (p) {
  function f() {
    return v(this, f), _(this, (f.__proto__ || Object.getPrototypeOf(f)).apply(this, arguments));
  }
  return j(f, n.Component), o(f, [{
    key: 'getName',
    value: function () {
      var t = this.context.theme ? this.context.theme['@@shoutem.theme/themeStyle'].variables : c.default,
        o = t.platformStyle,
        n = t.platform;
      if ('Ionicons' !== (this.props.type || t.iconFamily)) return this.props.name;
      if ('object' != typeof y.default[this.props.name]) return this.props.name;
      if ('object' == typeof y.default[this.props.name]) {
        return 'ios' === n && 'material' !== o ? this.props.active ? y.default[this.props.name].ios.active : y.default[this.props.name].ios.default : this.props.active ? y.default[this.props.name].android.active : y.default[this.props.name].android.default;
      }
      return null;
    }
  }, {
    key: 'getIconName',
    value: function () {
      return 'ios' === u.Platform.OS ? this.props.ios ? this.props.ios : this.props.active ? y.default[this.props.name].ios.active : y.default[this.props.name].ios.default : this.props.android ? this.props.android : this.props.active ? y.default[this.props.name].android.active : y.default[this.props.name].android.default;
    }
  }, {
    key: 'render',
    value: function () {
      var o = this;
      return this.props.ios && this.props.android ? s.default.createElement(h.IconNB, t({
        ref: function (t) {
          return o._root = t;
        }
      }, this.props, {
        name: 'ios' === u.Platform.OS ? this.props.ios : this.props.android,
        __source: {
          fileName: "src/basic/Icon/index.js",
          lineNumber: 65
        }
      })) : this.props.name && (this.props.android || this.props.ios) ? s.default.createElement(h.IconNB, t({
        ref: function (t) {
          return o._root = t;
        }
      }, this.props, {
        name: this.getIconName(),
        __source: {
          fileName: "src/basic/Icon/index.js",
          lineNumber: 73
        }
      })) : s.default.createElement(h.IconNB, t({
        ref: function (t) {
          return o._root = t;
        }
      }, this.props, {
        name: this.getName(),
        __source: {
          fileName: "src/basic/Icon/index.js",
          lineNumber: 81
        }
      }));
    }
  }]), f;
}();
N.contextTypes = {
  theme: p.default.object
}, N.propTypes = t({}, h.IconNB.propTypes, {
  style: p.default.oneOfType([p.default.object, p.default.number, p.default.array]),
  name: p.default.string,
  ios: p.default.string,
  android: p.default.string,
  active: p.default.bool,
  type: p.default.string
});
var O = (0, f.connectStyle)('NativeBase.Icon', {}, l.default)(N);
e.Icon = O;
}
