/*!
 * module 1617
 * deps: [1,58,155,156,157,159,162,55,2]
 */
export default function __module_1617__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.WaterfallItem = void 0;
var n = t(r(d[1])),
  f = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  o = t(r(d[5])),
  s = t(r(d[6])),
  c = t(r(d[7])),
  h = r(d[8]);
function v() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var p = function (t) {
  (0, l.default)(x, t);
  var p,
    y,
    I = (p = x, y = v(), function () {
      var t,
        n = (0, s.default)(p);
      if (y) {
        var f = (0, s.default)(this).constructor;
        t = Reflect.construct(n, arguments, f);
      } else t = n.apply(this, arguments);
      return (0, o.default)(this, t);
    });
  function x(t) {
    var n;
    return (0, f.default)(this, x), (n = I.call(this, t)).state = {
      itemIndex: 0
    }, n.updateOffset(t.offset, !0), n;
  }
  return (0, u.default)(x, [{
    key: "UNSAFE_componentWillReceiveProps",
    value: function (t) {
      this.updateOffset(t.offset, !1, t);
    }
  }, {
    key: "updateOffset",
    value: function (t) {
      var n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        f = arguments.length > 2 ? arguments[2] : void 0,
        u = 0;
      f || (f = this.props);
      for (var l = 0; l < f.input.length; ++l) t > f.input[l] && (u = l);
      var o = f.itemIndexes[u];
      o !== this.state.itemIndex && (n ? this.state = {
        itemIndex: o
      } : this.setState({
        itemIndex: o
      }));
    }
  }, {
    key: "render",
    value: function () {
      var t = this.props,
        f = t.data,
        u = t.style,
        l = t.heightForItem,
        o = t.renderItem,
        s = this.state.itemIndex;
      if (void 0 === s || s < 0 || s >= f.length) return null;
      var v = h.StyleSheet.flatten([u, {
        height: l(f[s], s)
      }]);
      return c.default.createElement(h.Animated.View, (0, n.default)({}, this.props, {
        style: v
      }), o(f[s], s));
    }
  }]), x;
}(c.default.Component);
e.WaterfallItem = p;
}
