/*!
 * module 2004
 * deps: [1,58,155,156,157,159,162,1433,55,2,2005]
 */
export default function __module_2004__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  f = t(r(d[5])),
  s = t(r(d[6])),
  c = t(r(d[7])),
  p = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = h(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
      var s = l ? Object.getOwnPropertyDescriptor(t, f) : null;
      s && (s.get || s.set) ? Object.defineProperty(u, f, s) : u[f] = t[f];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[8])),
  v = r(d[9]),
  y = t(r(d[10]));
function h(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (h = function (t) {
    return t ? o : n;
  })(t);
}
function w() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var S = function (t) {
  (0, l.default)(C, t);
  var h,
    S,
    b = (h = C, S = w(), function () {
      var t,
        n = (0, s.default)(h);
      if (S) {
        var o = (0, s.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, f.default)(this, t);
    });
  function C() {
    var t;
    return (0, o.default)(this, C), (t = b.call(this)).state = {
      position: 5
    }, t;
  }
  return (0, u.default)(C, [{
    key: "componentDidMount",
    value: function () {
      var t = this.props.defaultRating;
      this.setState({
        position: t
      });
    }
  }, {
    key: "renderStars",
    value: function (t) {
      return c.default.map(t, function (t) {
        return t;
      });
    }
  }, {
    key: "starSelectedInPosition",
    value: function (t) {
      var n = this.props.onFinishRating;
      'function' == typeof n && n(t), this.setState({
        position: t
      });
    }
  }, {
    key: "render",
    value: function () {
      var t = this,
        o = this.state.position,
        u = this.props,
        l = u.count,
        f = u.reviews,
        s = u.showRating,
        h = u.reviewColor,
        w = u.reviewSize,
        S = [],
        b = [R.starContainer];
      return this.props.starContainerStyle && b.push(this.props.starContainerStyle), c.default.times(l, function (u) {
        S.push(p.default.createElement(y.default, (0, n.default)({
          key: u,
          position: u + 1,
          starSelectedInPosition: t.starSelectedInPosition.bind(t),
          fill: o >= u + 1
        }, t.props)));
      }), p.default.createElement(v.View, {
        style: R.ratingContainer
      }, s && p.default.createElement(v.Text, {
        style: [R.reviewText, {
          fontSize: w,
          color: h
        }]
      }, f[o - 1]), p.default.createElement(v.View, {
        style: b
      }, this.renderStars(S)));
    }
  }], [{
    key: "getDerivedStateFromProps",
    value: function (t, n) {
      var o = t.defaultRating;
      return o !== n.defaultRating ? {
        position: o,
        defaultRating: o
      } : null;
    }
  }]), C;
}(p.Component);
e.default = S, S.defaultProps = {
  defaultRating: 3,
  reviews: ["Terrible", "Bad", "Okay", "Good", "Great"],
  count: 5,
  showRating: !0,
  reviewColor: 'rgba(230, 196, 46, 1)',
  reviewSize: 25
};
var R = v.StyleSheet.create({
  ratingContainer: {
    backgroundColor: 'transparent',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
  },
  reviewText: {
    fontWeight: 'bold',
    margin: 10
  },
  starContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  }
});
}
