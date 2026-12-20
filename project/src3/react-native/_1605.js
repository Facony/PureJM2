/*!
 * module 1605
 * deps: [1,155,156,157,159,162,55,2]
 */
export default function __module_1605__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.LoadingFooter = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  s = t(r(d[5])),
  c = t(r(d[6])),
  f = r(d[7]);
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
  (0, u.default)(L, t);
  var v,
    y,
    p = (v = L, y = h(), function () {
      var t,
        n = (0, s.default)(v);
      if (y) {
        var o = (0, s.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function L(t) {
    var o;
    return (0, n.default)(this, L), (o = p.call(this, t)).state = {
      status: t.allLoaded ? "allLoaded" : "waiting"
    }, o;
  }
  return (0, o.default)(L, [{
    key: "changeToState",
    value: function (t) {
      !this.props.allLoaded && this.state.status !== t && this.onStateChange(this.state.status, t);
    }
  }, {
    key: "onStateChange",
    value: function (t, n) {
      this.setState({
        status: n
      });
    }
  }, {
    key: "render",
    value: function () {
      return c.default.createElement(f.Text, {
        style: {
          flex: 1,
          alignSelf: "center",
          lineHeight: this.props.maxHeight,
          textAlign: "center"
        }
      }, this.state.status);
    }
  }], [{
    key: "getDerivedStateFromProps",
    value: function (t) {
      return t.allLoaded ? {
        status: "allLoaded"
      } : {};
    }
  }]), L;
}(c.default.Component);
e.LoadingFooter = v, v.height = 80, v.style = "stickyContent";
}
