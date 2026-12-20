/*!
 * module 1552
 * deps: [55,69,2,1430,1529,1502,1455,1510]
 */
export default function __module_1552__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.Radio = void 0;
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
  s = y(n),
  l = y(r(d[1])),
  c = r(d[2]),
  p = r(d[3]),
  u = y(r(d[4])),
  f = y(r(d[5])),
  h = y(r(d[6])),
  b = y(r(d[7]));
function y(t) {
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
function O(t, o) {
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
var S = function (l) {
  function p() {
    return _(this, p), v(this, (p.__proto__ || Object.getPrototypeOf(p)).apply(this, arguments));
  }
  return O(p, n.Component), o(p, [{
    key: 'prepareRootProps',
    value: function () {
      return (0, b.default)(this.props, {
        standardStyle: !1
      });
    }
  }, {
    key: 'render',
    value: function () {
      var o = this,
        n = this.context.theme ? this.context.theme['@@shoutem.theme/themeStyle'].variables : h.default;
      return s.default.createElement(c.TouchableOpacity, t({
        ref: function (t) {
          return o._root = t;
        }
      }, this.prepareRootProps(), {
        __source: {
          fileName: "src/basic/Radio.js",
          lineNumber: 29
        }
      }), 'ios' !== c.Platform.OS || this.props.standardStyle ? s.default.createElement(u.default, {
        style: {
          color: 'ios' === c.Platform.OS ? this.props.selected ? this.props.selectedColor ? this.props.selectedColor : n.radioColor : this.props.color ? this.props.color : void 0 : this.props.selected ? this.props.selectedColor ? this.props.selectedColor : n.radioSelectedColorAndroid : this.props.color ? this.props.color : void 0,
          lineHeight: n.radioBtnLineHeight,
          fontSize: n.radioBtnSize
        },
        name: 'ios' === c.Platform.OS ? this.props.selected ? 'ios-radio-button-on' : 'ios-radio-button-off' : this.props.selected ? 'md-radio-button-on' : 'md-radio-button-off',
        __source: {
          fileName: "src/basic/Radio.js",
          lineNumber: 48
        }
      }) : this.props.selected && s.default.createElement(u.default, {
        style: {
          color: this.props.selectedColor ? this.props.selectedColor : n.radioColor,
          lineHeight: 25,
          height: 20,
          fontSize: n.radioBtnSize
        },
        name: 'ios-checkmark',
        __source: {
          fileName: "src/basic/Radio.js",
          lineNumber: 35
        }
      }));
    }
  }]), p;
}();
S.contextTypes = {
  theme: l.default.object
}, S.propTypes = t({}, c.TouchableOpacity.propTypes, {
  selected: l.default.bool,
  standardStyle: l.default.bool
});
var j = (0, p.connectStyle)('NativeBase.Radio', {}, f.default)(S);
e.Radio = j;
}
