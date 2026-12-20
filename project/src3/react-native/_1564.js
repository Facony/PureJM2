/*!
 * module 1564
 * deps: [55,2,69,1430,1502,1565,1567]
 */
export default function __module_1564__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.Root = void 0;
var t = Object.assign || function (t) {
    for (var n = 1; n < arguments.length; n++) {
      var o = arguments[n];
      for (var u in o) Object.prototype.hasOwnProperty.call(o, u) && (t[u] = o[u]);
    }
    return t;
  },
  n = function () {
    function t(t, n) {
      for (var o = 0; o < n.length; o++) {
        var u = n[o];
        u.enumerable = u.enumerable || !1, u.configurable = !0, "value" in u && (u.writable = !0), Object.defineProperty(t, u.key, u);
      }
    }
    return function (n, o, u) {
      return o && t(n.prototype, o), u && t(n, u), n;
    };
  }(),
  o = r(d[0]),
  u = y(o),
  c = r(d[1]),
  f = y(r(d[2])),
  l = r(d[3]),
  s = y(r(d[4])),
  p = r(d[5]),
  b = r(d[6]);
function y(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function _(t, n) {
  if (!(t instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function h(t, n) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !n || "object" != typeof n && "function" != typeof n ? t : n;
}
function v(t, n) {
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
var j = function (f) {
  function l() {
    return _(this, l), h(this, (l.__proto__ || Object.getPrototypeOf(l)).apply(this, arguments));
  }
  return v(l, o.Component), n(l, [{
    key: 'render',
    value: function () {
      var n = this;
      return u.default.createElement(c.View, t({
        ref: function (t) {
          return n._root = t;
        }
      }, this.props, {
        style: {
          flex: 1
        },
        __source: {
          fileName: "src/basic/Root.js",
          lineNumber: 14
        }
      }), this.props.children, u.default.createElement(p.ToastContainer, {
        ref: function (t) {
          t && (p.ToastContainer.toastInstance = t);
        },
        __source: {
          fileName: "src/basic/Root.js",
          lineNumber: 16
        }
      }), u.default.createElement(b.ActionSheetContainer, {
        ref: function (t) {
          t && (b.ActionSheetContainer.actionsheetInstance = t);
        },
        __source: {
          fileName: "src/basic/Root.js",
          lineNumber: 21
        }
      }));
    }
  }]), l;
}();
j.propTypes = t({}, c.ViewPropTypes, {
  style: f.default.oneOfType([f.default.object, f.default.number, f.default.array])
});
var O = (0, l.connectStyle)('NativeBase.Root', {}, s.default)(j);
e.Root = O;
}
