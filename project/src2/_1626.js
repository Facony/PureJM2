/*!
 * module 1626
 * deps: [1,155,156,556,157,159,162,55,2,1607,1609]
 */
export default function __module_1626__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.WithLastDateFooter = void 0;
var n = t(r(d[1])),
  l = t(r(d[2])),
  o = t(r(d[3])),
  s = t(r(d[4])),
  u = t(r(d[5])),
  c = t(r(d[6])),
  f = t(r(d[7])),
  h = r(d[8]);
r(d[9]);
function T() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var v = "org.bolan9999.spring_scrollview.loading_time",
  y = function (t) {
    (0, s.default)(F, t);
    var y,
      D,
      S = (y = F, D = T(), function () {
        var t,
          n = (0, c.default)(y);
        if (D) {
          var l = (0, c.default)(this).constructor;
          t = Reflect.construct(n, arguments, l);
        } else t = n.apply(this, arguments);
        return (0, u.default)(this, t);
      });
    function F(t) {
      var l;
      return (0, n.default)(this, F), l = S.call(this, t), h.AsyncStorage.getItem(v).then(function (t) {
        t && (l.lastTime = new Date(t));
      }).catch(), l;
    }
    return (0, l.default)(F, [{
      key: "onStateChange",
      value: function (t, n) {
        var l = this;
        if ("loading" === n) {
          var s = new Date();
          h.AsyncStorage.setItem(v, s.toString()).then(function () {
            l.lastTime = s;
          }).catch();
        }
        (0, o.default)((0, c.default)(F.prototype), "onStateChange", this).call(this, t, n);
      }
    }, {
      key: "renderContent",
      value: function () {
        return f.default.createElement(h.Text, {
          style: p.text
        }, this.getText(), this.getTimeDescription());
      }
    }, {
      key: "getText",
      value: function () {
        return "Last Loading: ";
      }
    }, {
      key: "getTimeDescription",
      value: function () {
        if (!this.lastTime) return "never";
        var t = new Date(),
          n = Math.floor((t.getTime() - this.lastTime.getTime()) / 1e3);
        return n < 60 ? n + "s ago" : n < 3600 ? Math.floor(n / 60) + "m ago" : t.getFullYear() === this.lastTime.getFullYear() && t.getMonth() === this.lastTime.getMonth() && t.getDate() === this.lastTime.getDate() ? this.lastTime.getHours() + ":" + this.lastTime.getMinutes() : t.getFullYear() === this.lastTime.getFullYear() ? this.lastTime.getMonth() + 1 + "-" + this.lastTime.getDate() : this.lastTime.getMonth() + 1 + "-" + this.lastTime.getDate() + "-" + this.lastTime.getFullYear();
      }
    }]), F;
  }(r(d[10]).NormalFooter);
e.WithLastDateFooter = y, y.style = "stickyScrollView";
var p = h.StyleSheet.create({
  text: {
    marginVertical: 5,
    fontSize: 12,
    color: "#666",
    textAlign: "center",
    width: 130
  }
});
}
