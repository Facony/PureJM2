/*!
 * module 1514
 * deps: [55,69,1430,1433,1515,1517,1519,1521,1523,810,1525,1527,1529,1531,1533,1535,1537,1539,1502]
 */
export default function __module_1514__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.IconNB = void 0;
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
  c = A(o),
  s = A(r(d[1])),
  u = r(d[2]),
  l = r(d[3]),
  f = A(r(d[4])),
  p = A(r(d[5])),
  h = A(r(d[6])),
  b = A(r(d[7])),
  y = A(r(d[8])),
  I = A(r(d[9])),
  v = A(r(d[10])),
  k = A(r(d[11])),
  _ = A(r(d[12])),
  O = A(r(d[13])),
  w = A(r(d[14])),
  j = A(r(d[15])),
  F = A(r(d[16])),
  E = A(r(d[17])),
  N = A(r(d[18]));
function A(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function M(t, n) {
  if (!(t instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function P(t, n) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !n || "object" != typeof n && "function" != typeof n ? t : n;
}
function S(t, n) {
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
var B = function (s) {
  function u(t) {
    M(this, u);
    var n = P(this, (u.__proto__ || Object.getPrototypeOf(u)).call(this, t));
    return n.setIcon(t.type), n;
  }
  return S(u, o.Component), n(u, [{
    key: 'UNSAFE_componentWillUpdate',
    value: function (t) {
      t.type && this.props.type !== t.type && this.setIcon(t.type);
    }
  }, {
    key: 'setIcon',
    value: function (t) {
      switch (void 0 === t && (0, l.get)(this, 'context.theme') && (t = this.context.theme['@@shoutem.theme/themeStyle'].variables.iconFamily), t) {
        case 'AntDesign':
          this.Icon = f.default;
          break;
        case 'Entypo':
          this.Icon = p.default;
          break;
        case 'EvilIcons':
          this.Icon = h.default;
          break;
        case 'Feather':
          this.Icon = b.default;
          break;
        case 'FontAwesome':
          this.Icon = y.default;
          break;
        case 'FontAwesome5':
          this.Icon = I.default;
          break;
        case 'Fontisto':
          this.Icon = v.default;
          break;
        case 'Foundation':
          this.Icon = k.default;
          break;
        case 'Ionicons':
          this.Icon = _.default;
          break;
        case 'MaterialCommunityIcons':
          this.Icon = O.default;
          break;
        case 'MaterialIcons':
          this.Icon = w.default;
          break;
        case 'Octicons':
          this.Icon = j.default;
          break;
        case 'SimpleLineIcons':
          this.Icon = F.default;
          break;
        case 'Zocial':
          this.Icon = E.default;
          break;
        default:
          this.Icon = _.default;
      }
    }
  }, {
    key: 'render',
    value: function () {
      var n = this;
      return c.default.createElement(this.Icon, t({
        ref: function (t) {
          return n._root = t;
        }
      }, this.props, {
        __source: {
          fileName: "src/basic/IconNB.js",
          lineNumber: 94
        }
      }));
    }
  }]), u;
}();
B.contextTypes = {
  theme: s.default.object
}, B.propTypes = {
  type: s.default.oneOf(['AntDesign', 'Entypo', 'EvilIcons', 'Feather', 'FontAwesome', 'FontAwesome5', 'Foundation', 'Ionicons', 'MaterialCommunityIcons', 'MaterialIcons', 'Octicons', 'SimpleLineIcons', 'Zocial'])
};
var x = (0, u.connectStyle)('NativeBase.IconNB', {}, N.default)(B);
e.IconNB = x;
}
