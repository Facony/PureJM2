/*!
 * module 614
 * deps: [1,456,155,156,157,159,162,55,2]
 */
export default function __module_614__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  l = t(r(d[2])),
  u = t(r(d[3])),
  o = t(r(d[4])),
  c = t(r(d[5])),
  s = t(r(d[6])),
  f = t(r(d[7])),
  v = r(d[8]);
function p() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var h = (0, v.requireNativeComponent)('RNCMaskedView'),
  y = function (t) {
    (0, o.default)(R, t);
    var y,
      k,
      E = (y = R, k = p(), function () {
        var t,
          n = (0, s.default)(y);
        if (k) {
          var l = (0, s.default)(this).constructor;
          t = Reflect.construct(n, arguments, l);
        } else t = n.apply(this, arguments);
        return (0, c.default)(this, t);
      });
    function R() {
      var t;
      (0, l.default)(this, R);
      for (var n = arguments.length, u = new Array(n), o = 0; o < n; o++) u[o] = arguments[o];
      return (t = E.call.apply(E, [this].concat(u)))._hasWarnedInvalidRenderMask = !1, t;
    }
    return (0, u.default)(R, [{
      key: "render",
      value: function () {
        var t = this.props,
          l = t.maskElement,
          u = t.children,
          o = (0, n.default)(t, ["maskElement", "children"]);
        return f.default.isValidElement(l) ? f.default.createElement(h, o, f.default.createElement(v.View, {
          pointerEvents: "none",
          style: v.StyleSheet.absoluteFill
        }, l), u) : (this._hasWarnedInvalidRenderMask || (console.warn("MaskedView: Invalid `maskElement` prop was passed to MaskedView. Expected a React Element. No mask will render."), this._hasWarnedInvalidRenderMask = !0), f.default.createElement(v.View, o, u));
      }
    }]), R;
  }(f.default.Component);
e.default = y;
}
