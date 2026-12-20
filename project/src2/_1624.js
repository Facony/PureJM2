/*!
 * module 1624
 * deps: [1,155,156,556,157,159,162,55,2,1606,1607]
 */
export default function __module_1624__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.WithLastDateHeader = void 0;
var n = t(r(d[1])),
  l = t(r(d[2])),
  s = t(r(d[3])),
  o = t(r(d[4])),
  u = t(r(d[5])),
  c = t(r(d[6])),
  f = t(r(d[7])),
  h = r(d[8]),
  T = r(d[9]);
r(d[10]);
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
var y = "org.bolan9999.spring_scrollview.refresh_time",
  p = function (t) {
    (0, o.default)(S, t);
    var T,
      p,
      M = (T = S, p = v(), function () {
        var t,
          n = (0, c.default)(T);
        if (p) {
          var l = (0, c.default)(this).constructor;
          t = Reflect.construct(n, arguments, l);
        } else t = n.apply(this, arguments);
        return (0, u.default)(this, t);
      });
    function S(t) {
      var l;
      return (0, n.default)(this, S), l = M.call(this, t), h.AsyncStorage.getItem(y).then(function (t) {
        t && (l.lastTime = new Date(t));
      }).catch(), l;
    }
    return (0, l.default)(S, [{
      key: "onStateChange",
      value: function (t, n) {
        var l = this;
        if ("refreshing" === n) {
          var o = new Date();
          h.AsyncStorage.setItem(y, o.toString()).then(function () {
            l.lastTime = o;
          }).catch();
        }
        (0, s.default)((0, c.default)(S.prototype), "onStateChange", this).call(this, t, n);
      }
    }, {
      key: "renderContent",
      value: function () {
        return f.default.createElement(h.Text, {
          style: D.text
        }, this.getText(), this.getTimeDescription());
      }
    }, {
      key: "getText",
      value: function () {
        return "Last Updated: ";
      }
    }, {
      key: "getTimeDescription",
      value: function () {
        if (!this.lastTime) return "never";
        var t = new Date(),
          n = Math.floor((t.getTime() - this.lastTime.getTime()) / 1e3);
        return n < 60 ? n + "s ago" : n < 3600 ? Math.floor(n / 60) + "m ago" : t.getFullYear() === this.lastTime.getFullYear() && t.getMonth() === this.lastTime.getMonth() && t.getDate() === this.lastTime.getDate() ? this.lastTime.getHours() + ":" + this.lastTime.getMinutes() : t.getFullYear() === this.lastTime.getFullYear() ? this.lastTime.getMonth() + 1 + "-" + this.lastTime.getDate() : this.lastTime.getMonth() + 1 + "-" + this.lastTime.getDate() + "-" + this.lastTime.getFullYear();
      }
    }]), S;
  }(T.NormalHeader);
e.WithLastDateHeader = p;
var D = h.StyleSheet.create({
  text: {
    marginVertical: 5,
    fontSize: 12,
    color: "#666",
    textAlign: "center",
    width: 130
  }
});
}
