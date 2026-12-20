/*!
 * module 1606
 * deps: [1,155,156,157,159,162,55,1607,2,1608]
 */
export default function __module_1606__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.NormalHeader = void 0;
var n = t(r(d[1])),
  l = t(r(d[2])),
  o = t(r(d[3])),
  u = t(r(d[4])),
  c = t(r(d[5])),
  f = t(r(d[6])),
  s = r(d[7]),
  h = r(d[8]);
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
var v = function (t) {
  (0, o.default)(x, t);
  var s,
    v,
    R = (s = x, v = y(), function () {
      var t,
        n = (0, c.default)(s);
      if (v) {
        var l = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, l);
      } else t = n.apply(this, arguments);
      return (0, u.default)(this, t);
    });
  function x() {
    return (0, n.default)(this, x), R.apply(this, arguments);
  }
  return (0, l.default)(x, [{
    key: "render",
    value: function () {
      return f.default.createElement(h.View, {
        style: p.container
      }, this._renderIcon(), f.default.createElement(h.View, {
        style: p.rContainer
      }, f.default.createElement(h.Text, {
        style: p.text
      }, this.getTitle()), this.renderContent()));
    }
  }, {
    key: "_renderIcon",
    value: function () {
      var t = this.state.status;
      if ("refreshing" === t || "rebound" === t) return f.default.createElement(h.ActivityIndicator, {
        color: "gray"
      });
      var n = this.props,
        l = n.maxHeight,
        o = n.offset;
      return f.default.createElement(h.Animated.Image, {
        source: r(d[9]),
        style: {
          transform: [{
            rotate: o.interpolate({
              inputRange: [-l - 1 - 10, -l - 10, -50, -49],
              outputRange: ["180deg", "180deg", "0deg", "0deg"]
            })
          }]
        }
      });
    }
  }, {
    key: "renderContent",
    value: function () {
      return null;
    }
  }, {
    key: "getTitle",
    value: function () {
      var t = this.state.status;
      return "pulling" === t || "waiting" === t ? "Pull down to refresh" : "pullingEnough" === t ? "Release to refresh" : "refreshing" === t ? "Refreshing ..." : "pullingCancel" === t ? "Give up refreshing" : "rebound" === t ? "Refresh completed" : void 0;
    }
  }]), x;
}(s.RefreshHeader);
e.NormalHeader = v, v.height = 80, v.style = "stickyContent";
var p = h.StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row"
  },
  rContainer: {
    marginLeft: 20
  },
  text: {
    marginVertical: 5,
    fontSize: 15,
    color: "#666",
    textAlign: "center",
    width: 140
  }
});
}
