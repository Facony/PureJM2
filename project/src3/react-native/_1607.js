/*!
 * module 1607
 * deps: [1,155,156,157,159,162,55,2]
 */
export default function __module_1607__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.RefreshHeader = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  s = t(r(d[3])),
  f = t(r(d[4])),
  c = t(r(d[5])),
  o = t(r(d[6])),
  l = r(d[7]);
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
var y = function (t) {
  (0, s.default)(R, t);
  var y,
    v,
    p = (y = R, v = h(), function () {
      var t,
        n = (0, c.default)(y);
      if (v) {
        var u = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, f.default)(this, t);
    });
  function R(t) {
    var u;
    return (0, n.default)(this, R), (u = p.call(this, t)).state = {
      status: "waiting"
    }, u;
  }
  return (0, u.default)(R, [{
    key: "changeToState",
    value: function (t) {
      this.state.status !== t && this.onStateChange(this.state.status, t);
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
      return o.default.createElement(l.View, {
        style: {
          flex: 1,
          justifyContent: "center",
          alignItems: "center"
        }
      }, o.default.createElement(l.Text, {
        style: {
          fontSize: 18
        }
      }, this.state.status));
    }
  }]), R;
}(o.default.Component);
e.RefreshHeader = y, y.height = 80, y.style = "stickyContent";
}
