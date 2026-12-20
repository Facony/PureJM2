/*!
 * module 2005
 * deps: [1,155,156,157,159,162,55,2,2006,2007]
 */
export default function __module_2005__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  l = t(r(d[2])),
  o = t(r(d[3])),
  u = t(r(d[4])),
  s = t(r(d[5])),
  c = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var l = p(n);
    if (l && l.has(t)) return l.get(t);
    var o = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var s in t) if ("default" !== s && Object.prototype.hasOwnProperty.call(t, s)) {
      var c = u ? Object.getOwnPropertyDescriptor(t, s) : null;
      c && (c.get || c.set) ? Object.defineProperty(o, s, c) : o[s] = t[s];
    }
    o.default = t, l && l.set(t, o);
    return o;
  }(r(d[6])),
  f = r(d[7]);
function p(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    l = new WeakMap();
  return (p = function (t) {
    return t ? l : n;
  })(t);
}
function y() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var h = r(d[8]),
  v = r(d[9]),
  O = function (t) {
    (0, o.default)(P, t);
    var p,
      h,
      O = (p = P, h = y(), function () {
        var t,
          n = (0, s.default)(p);
        if (h) {
          var l = (0, s.default)(this).constructor;
          t = Reflect.construct(n, arguments, l);
        } else t = n.apply(this, arguments);
        return (0, u.default)(this, t);
      });
    function P() {
      var t;
      return (0, n.default)(this, P), (t = O.call(this)).springValue = new f.Animated.Value(1), t.state = {
        selected: !1
      }, t;
    }
    return (0, l.default)(P, [{
      key: "spring",
      value: function () {
        var t = this.props,
          n = t.position,
          l = t.starSelectedInPosition;
        this.springValue.setValue(1.2), f.Animated.spring(this.springValue, {
          toValue: 1,
          friction: 2,
          tension: 1,
          useNativeDriver: !0
        }).start(), this.setState({
          selected: !this.state.selected
        }), l(n);
      }
    }, {
      key: "render",
      value: function () {
        var t = this.props,
          n = t.starImage,
          l = t.fill,
          o = t.size,
          u = t.selectedColor,
          s = t.unSelectedColor,
          p = t.isDisabled,
          y = t.starStyle,
          h = l && null === u ? v : n;
        return c.default.createElement(f.TouchableOpacity, {
          activeOpacity: 1,
          onPress: this.spring.bind(this),
          disabled: p
        }, c.default.createElement(f.Animated.Image, {
          source: h,
          style: [b.starStyle, {
            tintColor: l && u ? u : s,
            width: o || 40,
            height: o || 40,
            transform: [{
              scale: this.springValue
            }]
          }, y]
        }));
      }
    }]), P;
  }(c.PureComponent);
e.default = O, O.defaultProps = {
  starImage: h,
  selectedColor: '#f1c40f',
  unSelectedColor: "#BDC3C7"
};
var b = f.StyleSheet.create({
  starStyle: {
    margin: 3
  }
});
}
