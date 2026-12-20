/*!
 * module 311
 * deps: [8,12,53,25,26,36,38,35,312,55,59,3,77,228,267]
 */
export default function __module_311__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  f = t(r(d[4])),
  l = t(r(d[5])),
  c = t(r(d[6])),
  s = t(r(d[7])),
  p = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = v(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var c = f ? Object.getOwnPropertyDescriptor(t, l) : null;
      c && (c.get || c.set) ? Object.defineProperty(u, l, c) : u[l] = t[l];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[8]));
function v(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (v = function (t) {
    return t ? o : n;
  })(t);
}
function h() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var y = r(d[9]),
  R = r(d[10]),
  C = r(d[11]),
  w = r(d[12]),
  _ = r(d[13]),
  b = r(d[14]),
  O = function (t) {
    (0, l.default)(j, t);
    var v,
      R,
      O = (v = j, R = h(), function () {
        var t,
          n = (0, s.default)(v);
        if (R) {
          var o = (0, s.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, c.default)(this, t);
      });
    function j() {
      var t;
      (0, u.default)(this, j);
      for (var n = arguments.length, o = new Array(n), f = 0; f < n; f++) o[f] = arguments[f];
      return (t = O.call.apply(O, [this].concat(o)))._nativeRef = null, t._setNativeRef = b({
        getForwardedRef: function () {
          return t.props.forwardedRef;
        },
        setLocalRef: function (n) {
          t._nativeRef = n;
        }
      }), t._onChange = function (n) {
        var o,
          u = null != (o = t.props.value) && o;
        p.Commands.setNativeValue(_(t._nativeRef), u), t.props.onChange && t.props.onChange(n), t.props.onValueChange && t.props.onValueChange(n.nativeEvent.value);
      }, t;
    }
    return (0, f.default)(j, [{
      key: "_getTintColors",
      value: function (t) {
        if (t) {
          var n = w(t.true);
          C(null == n || 'number' == typeof n, 'Unexpected color given for tintColors.true');
          var o = w(t.true);
          return C(null == o || 'number' == typeof o, 'Unexpected color given for tintColors.false'), {
            true: n,
            false: o
          };
        }
      }
    }, {
      key: "render",
      value: function () {
        var t,
          u,
          f = this.props,
          l = (f.disabled, f.value, f.tintColors),
          c = f.style,
          s = (f.forwardedRef, (0, o.default)(f, ["disabled", "value", "tintColors", "style", "forwardedRef"])),
          v = null != (t = this.props.disabled) && t,
          h = null != (u = this.props.value) && u,
          R = (0, n.default)({}, s, {
            onStartShouldSetResponder: function () {
              return !0;
            },
            onResponderTerminationRequest: function () {
              return !1;
            },
            enabled: !v,
            on: h,
            tintColors: this._getTintColors(l),
            style: [k.rctCheckBox, c]
          });
        return y.createElement(p.default, (0, n.default)({}, R, {
          ref: this._setNativeRef,
          onChange: this._onChange
        }));
      }
    }]), j;
  }(y.Component),
  k = R.create({
    rctCheckBox: {
      height: 32,
      width: 32
    }
  }),
  j = y.forwardRef(function (t, o) {
    return y.createElement(O, (0, n.default)({}, t, {
      forwardedRef: o
    }));
  });
m.exports = j;

}
