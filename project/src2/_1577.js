/*!
 * module 1577
 * deps: [55,1578,2,1430,1502]
 */
export default function __module_1577__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.PickerNB = void 0;
var t = Object.assign || function (t) {
    for (var n = 1; n < arguments.length; n++) {
      var o = arguments[n];
      for (var c in o) Object.prototype.hasOwnProperty.call(o, c) && (t[c] = o[c]);
    }
    return t;
  },
  n = function () {
    function t(t, n) {
      for (var o = 0; o < n.length; o++) {
        var c = n[o];
        c.enumerable = c.enumerable || !1, c.configurable = !0, "value" in c && (c.writable = !0), Object.defineProperty(t, c.key, c);
      }
    }
    return function (n, o, c) {
      return o && t(n.prototype, o), c && t(n, c), n;
    };
  }(),
  o = r(d[0]),
  c = p(o),
  u = p(r(d[1])),
  f = r(d[2]),
  l = r(d[3]),
  s = p(r(d[4]));
function p(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function b(t, n) {
  if (!(t instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function y(t, n) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !n || "object" != typeof n && "function" != typeof n ? t : n;
}
function _(t, n) {
  if ("function" != typeof n && null !== n) throw new TypeError("Super expression must either be null or a function, not " + typeof n);
  t.prototype = Object.create(n && n.prototype, {
    constructor: {
      value: t,
      enumerable: !1,
      writable: !0,
      configurable: !0
    }
  }), n && (Object.setPrototypeOf ? Object.setPrototypeOf(t, n) : t.__proto__ = n);
}
var h = function (u) {
  function l() {
    return b(this, l), y(this, (l.__proto__ || Object.getPrototypeOf(l)).apply(this, arguments));
  }
  return _(l, o.Component), n(l, [{
    key: 'render',
    value: function () {
      var n = this;
      return c.default.createElement(f.Picker, t({
        ref: function (t) {
          return n._root = t;
        }
      }, this.props, {
        __source: {
          fileName: "src/basic/Picker.android.js",
          lineNumber: 13
        }
      }), this.props.children);
    }
  }]), l;
}();
e.default = h, h.Item = (0, u.default)({
  displayName: 'Item',
  render: function () {
    return c.default.createElement(f.Picker.Item, t({}, this.props, {
      __source: {
        fileName: "src/basic/Picker.android.js",
        lineNumber: 23
      }
    }));
  }
}), h.propTypes = t({}, f.Picker.propTypes);
var v = (0, l.connectStyle)('NativeBase.PickerNB', {}, s.default)(h);
e.PickerNB = v;
}
