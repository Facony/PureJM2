/*!
 * module 1427
 * deps: [228,55,2,267,1428]
 */
export default function __module_1427__(g,r,i,a,m,e,d) {
'use strict';

var t,
  n = this && this.__extends || (t = function (n, o) {
    return (t = Object.setPrototypeOf || {
      __proto__: []
    } instanceof Array && function (t, n) {
      t.__proto__ = n;
    } || function (t, n) {
      for (var o in n) n.hasOwnProperty(o) && (t[o] = n[o]);
    })(n, o);
  }, function (n, o) {
    function s() {
      this.constructor = n;
    }
    t(n, o), n.prototype = null === o ? Object.create(o) : (s.prototype = o.prototype, new s());
  }),
  o = this && this.__assign || function () {
    return (o = Object.assign || function (t) {
      for (var n, o = 1, s = arguments.length; o < s; o++) for (var u in n = arguments[o]) Object.prototype.hasOwnProperty.call(n, u) && (t[u] = n[u]);
      return t;
    }).apply(this, arguments);
  },
  s = this && this.__rest || function (t, n) {
    var o = {};
    for (var s in t) Object.prototype.hasOwnProperty.call(t, s) && n.indexOf(s) < 0 && (o[s] = t[s]);
    if (null != t && "function" == typeof Object.getOwnPropertySymbols) {
      var u = 0;
      for (s = Object.getOwnPropertySymbols(t); u < s.length; u++) n.indexOf(s[u]) < 0 && Object.prototype.propertyIsEnumerable.call(t, s[u]) && (o[s[u]] = t[s[u]]);
    }
    return o;
  },
  u = this && this.__importDefault || function (t) {
    return t && t.__esModule ? t : {
      default: t
    };
  };
Object.defineProperty(e, "__esModule", {
  value: !0
});
var f = u(r(d[0])),
  l = u(r(d[1])),
  p = r(d[2]),
  c = u(r(d[3])),
  h = u(r(d[4])),
  _ = function (t) {
    function u() {
      var n = null !== t && t.apply(this, arguments) || this;
      return n._nativeRef = null, n._setNativeRef = c.default({
        getForwardedRef: function () {
          return n.props.forwardedRef;
        },
        setLocalRef: function (t) {
          n._nativeRef = t;
        }
      }), n._onChange = function (t) {
        var o = n.props.value || !1;
        f.default(n._nativeRef).setNativeProps({
          value: o
        }), n.props.onChange && n.props.onChange(t), n.props.onValueChange && n.props.onValueChange(t.nativeEvent.value);
      }, n;
    }
    return n(u, t), u.prototype.getTintColors = function (t) {
      return t ? {
        true: p.processColor(t.true),
        false: p.processColor(t.false)
      } : void 0;
    }, u.prototype.render = function () {
      var t = this.props,
        n = t.tintColors,
        u = t.style,
        f = s(t, ["tintColors", "style"]),
        p = this.props.disabled || !1,
        c = this.props.value || !1,
        _ = o(o({}, f), {
          onStartShouldSetResponder: function () {
            return !0;
          },
          onResponderTerminationRequest: function () {
            return !1;
          },
          enabled: !p,
          on: c,
          tintColors: this.getTintColors(n),
          style: [y.rctCheckBox, u]
        });
      return l.default.createElement(h.default, o({}, _, {
        ref: this._setNativeRef,
        onChange: this._onChange
      }));
    }, u;
  }(l.default.Component),
  y = p.StyleSheet.create({
    rctCheckBox: {
      height: 32,
      width: 32
    }
  }),
  v = l.default.forwardRef(function (t, n) {
    return l.default.createElement(_, o({}, t, {
      forwardedRef: n
    }));
  });
e.default = v;
}
