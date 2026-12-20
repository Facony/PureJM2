/*!
 * module 1615
 * deps: [1,58,448,155,156,157,159,162,55,2]
 */
export default function __module_1615__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.Section = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  f = t(r(d[3])),
  s = t(r(d[4])),
  u = t(r(d[5])),
  c = t(r(d[6])),
  l = t(r(d[7])),
  h = t(r(d[8])),
  v = r(d[9]);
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
var y = function (t) {
  (0, u.default)(R, t);
  var y,
    S,
    O = (y = R, S = p(), function () {
      var t,
        n = (0, l.default)(y);
      if (S) {
        var o = (0, l.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, c.default)(this, t);
    });
  function R(t) {
    var n;
    (0, f.default)(this, R), (n = O.call(this, t)).state = {
      section: 0
    };
    var o = t.offset;
    return t.initialContentOffset && (o = t.initialContentOffset.y), n.updateOffset(o, !0), n;
  }
  return (0, s.default)(R, [{
    key: "UNSAFE_componentWillReceiveProps",
    value: function (t) {
      this.updateOffset(t.offset, !1, t);
    }
  }, {
    key: "updateOffset",
    value: function (t) {
      var n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        o = arguments.length > 2 ? arguments[2] : void 0,
        f = 0;
      o || (o = this.props);
      for (var s = 0; s < o.input.length; ++s) t > o.input[s] && (f = s);
      var u = o.sectionIndexes[f];
      u !== this.state.section && (n ? this.state = {
        section: u
      } : this.setState({
        section: u
      }));
    }
  }, {
    key: "render",
    value: function () {
      var t = this.props,
        f = t.data,
        s = t.style,
        u = t.heightForSection,
        c = t.renderSection,
        l = t.inverted,
        p = this.state.section;
      if (void 0 === p || p < 0 || p >= f.length) return null;
      var y = v.StyleSheet.flatten([s, {
        height: u(p),
        transform: [].concat((0, o.default)(s.transform), [{
          scaleY: l ? -1 : 1
        }])
      }]);
      return h.default.createElement(v.Animated.View, (0, n.default)({}, this.props, {
        style: y
      }), c(this.state.section));
    }
  }]), R;
}(h.default.Component);
e.Section = y;
}
