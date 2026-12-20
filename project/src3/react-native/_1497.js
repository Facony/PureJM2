/*!
 * module 1497
 * deps: [55,1498]
 */
export default function __module_1497__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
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
  u = l(o),
  f = l(r(d[1]));
function l(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function c(t, n) {
  if (!(t instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function s(t, n) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !n || "object" != typeof n && "function" != typeof n ? t : n;
}
function p(t, n) {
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
var y = function (l) {
  function y() {
    return c(this, y), s(this, (y.__proto__ || Object.getPrototypeOf(y)).apply(this, arguments));
  }
  return p(y, o.Component), n(y, [{
    key: 'render',
    value: function () {
      var n = this;
      return u.default.createElement(f.default, t({
        ref: function (t) {
          return n._root = t;
        }
      }, this.props, {
        __source: {
          fileName: "src/basic/Drawer/index.js",
          lineNumber: 6
        }
      }));
    }
  }]), y;
}();
e.default = y, y.defaultProps = {
  type: 'overlay',
  tapToClose: !0,
  openDrawerOffset: .2,
  panCloseMask: .2,
  closedDrawerOffset: 0,
  styles: {
    drawer: {
      shadowColor: '#000000',
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 5
    },
    mainOverlay: {
      opacity: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      elevation: 0
    }
  },
  tweenHandler: function (t) {
    return {
      mainOverlay: {
        opacity: t / 2
      }
    };
  }
};

}
