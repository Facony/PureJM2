/*!
 * module 1551
 * deps: [55,69,2,1529,1430,1502,1455,1458,1510]
 */
export default function __module_1551__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.CheckBox = void 0;
var t = Object.assign || function (t) {
    for (var o = 1; o < arguments.length; o++) {
      var n = arguments[o];
      for (var c in n) Object.prototype.hasOwnProperty.call(n, c) && (t[c] = n[c]);
    }
    return t;
  },
  o = function () {
    function t(t, o) {
      for (var n = 0; n < o.length; n++) {
        var c = o[n];
        c.enumerable = c.enumerable || !1, c.configurable = !0, "value" in c && (c.writable = !0), Object.defineProperty(t, c.key, c);
      }
    }
    return function (o, n, c) {
      return n && t(o.prototype, n), c && t(o, c), o;
    };
  }(),
  n = r(d[0]),
  c = k(n),
  l = k(r(d[1])),
  u = r(d[2]),
  f = k(r(d[3])),
  s = r(d[4]),
  p = k(r(d[5])),
  h = k(r(d[6])),
  b = r(d[7]),
  y = k(r(d[8]));
function k(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function v(t, o) {
  if (!(t instanceof o)) throw new TypeError("Cannot call a class as a function");
}
function x(t, o) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !o || "object" != typeof o && "function" != typeof o ? t : o;
}
function _(t, o) {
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
var O = function (l) {
  function s() {
    return v(this, s), x(this, (s.__proto__ || Object.getPrototypeOf(s)).apply(this, arguments));
  }
  return _(s, n.Component), o(s, [{
    key: 'getInitialStyle',
    value: function (t) {
      var o = this.props,
        n = o.color,
        c = o.checked;
      return {
        checkStyle: {
          borderColor: n || t.checkboxBgColor,
          backgroundColor: !0 === c ? n || t.checkboxBgColor : t.checkboxDefaultColor
        }
      };
    }
  }, {
    key: 'prepareRootProps',
    value: function (t) {
      var o = {
        style: this.getInitialStyle(t).checkStyle
      };
      return (0, y.default)(this.props, o);
    }
  }, {
    key: 'render',
    value: function () {
      var o = this,
        n = this.props.checked,
        l = this.context.theme ? this.context.theme['@@shoutem.theme/themeStyle'].variables : h.default,
        s = l.platformStyle,
        p = l.platform;
      return c.default.createElement(u.TouchableOpacity, t({
        ref: function (t) {
          return o._root = t;
        }
      }, this.prepareRootProps(l), {
        __source: {
          fileName: "src/basic/Checkbox.js",
          lineNumber: 45
        }
      }), c.default.createElement(f.default, {
        style: {
          color: !0 === n ? l.checkboxTickColor : l.checkboxDefaultColor,
          fontSize: l.CheckboxFontSize,
          lineHeight: l.CheckboxIconSize,
          marginTop: l.CheckboxIconMarginTop,
          textShadowRadius: l.checkboxTextShadowRadius
        },
        name: p === b.PLATFORM.IOS && s !== b.PLATFORM.MATERIAL ? 'ios-checkmark' : 'md-checkmark',
        __source: {
          fileName: "src/basic/Checkbox.js",
          lineNumber: 49
        }
      }));
    }
  }]), s;
}();
O.contextTypes = {
  theme: l.default.object
}, O.propTypes = t({}, u.TouchableOpacity.propTypes, {
  style: l.default.oneOfType([l.default.object, l.default.number, l.default.array]),
  checked: l.default.bool,
  onPress: l.default.func
});
var C = (0, s.connectStyle)('NativeBase.CheckBox', {}, p.default)(O);
e.CheckBox = C;
}
