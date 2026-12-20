/*!
 * module 1609
 * deps: [1,155,156,157,159,162,55,1605,2,1608]
 */
export default function __module_1609__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.NormalFooter = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  c = t(r(d[5])),
  f = t(r(d[6])),
  s = r(d[7]),
  y = r(d[8]);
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
var v = function (t) {
  (0, l.default)(E, t);
  var s,
    v,
    x = (s = E, v = h(), function () {
      var t,
        n = (0, c.default)(s);
      if (v) {
        var o = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, u.default)(this, t);
    });
  function E() {
    return (0, n.default)(this, E), x.apply(this, arguments);
  }
  return (0, o.default)(E, [{
    key: "render",
    value: function () {
      return "allLoaded" === this.state.status ? f.default.createElement(y.View, {
        style: p.container
      }, f.default.createElement(y.Text, {
        style: p.text
      }, this.getTitle())) : f.default.createElement(y.View, {
        style: p.container
      }, this._renderIcon(), f.default.createElement(y.View, {
        style: p.rContainer
      }, f.default.createElement(y.Text, {
        style: p.text
      }, this.getTitle()), this.renderContent()));
    }
  }, {
    key: "_renderIcon",
    value: function () {
      var t = this.state.status;
      if ("loading" === t || "cancelLoading" === t || "rebound" === t) return f.default.createElement(y.ActivityIndicator, {
        color: "gray"
      });
      var n = this.props,
        o = n.maxHeight,
        l = n.offset,
        u = n.bottomOffset;
      return f.default.createElement(y.Animated.Image, {
        source: r(d[9]),
        style: {
          transform: [{
            rotate: l.interpolate({
              inputRange: [u - 1 + 45, u + 45, u + o, u + o + 1],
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
      return "dragging" === t || "waiting" === t ? "Drag up to load" : "draggingEnough" === t ? "Release to load" : "loading" === t ? "Loading ..." : "draggingCancel" === t ? "Give up loading" : "rebound" === t ? "Load completed" : "allLoaded" === t ? "No more data" : void 0;
    }
  }]), E;
}(s.LoadingFooter);
e.NormalFooter = v, v.height = 80, v.style = "stickyContent";
var p = y.StyleSheet.create({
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
