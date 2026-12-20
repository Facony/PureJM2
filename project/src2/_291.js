/*!
 * module 291
 * deps: [25,26,36,38,35,247,55,59,83]
 */
export default function __module_291__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  n = r(d[1]),
  o = r(d[2]),
  u = r(d[3]),
  s = r(d[4]);
function l() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var p = r(d[5]),
  c = r(d[6]),
  h = r(d[7]),
  y = r(d[8]),
  f = p.createAnimatedComponent(y),
  v = function (p) {
    o(x, p);
    var h,
      y,
      v = (h = x, y = l(), function () {
        var t,
          n = s(h);
        if (y) {
          var o = s(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return u(this, t);
      });
    function x() {
      var n;
      t(this, x);
      for (var o = arguments.length, u = new Array(o), s = 0; s < o; s++) u[s] = arguments[s];
      return (n = v.call.apply(v, [this].concat(u))).state = {
        measured: !1,
        layoutY: 0,
        layoutHeight: 0,
        nextHeaderLayoutY: n.props.nextHeaderLayoutY
      }, n._onLayout = function (t) {
        n.setState({
          measured: !0,
          layoutY: t.nativeEvent.layout.y,
          layoutHeight: t.nativeEvent.layout.height
        }), n.props.onLayout(t);
        var o = c.Children.only(n.props.children);
        o.props.onLayout && o.props.onLayout(t);
      }, n;
    }
    return n(x, [{
      key: "setNextHeaderY",
      value: function (t) {
        this.setState({
          nextHeaderLayoutY: t
        });
      }
    }, {
      key: "render",
      value: function () {
        var t = this.props,
          n = t.inverted,
          o = t.scrollViewHeight,
          u = this.state,
          s = u.measured,
          l = u.layoutHeight,
          p = u.layoutY,
          h = u.nextHeaderLayoutY,
          y = [-1, 0],
          v = [0, 0];
        if (s) if (n) {
          if (null != o) {
            var x = p + l - o;
            if (x > 0) {
              y.push(x), v.push(0), y.push(x + 1), v.push(1);
              var H = (h || 0) - l - o;
              H > x && (y.push(H, H + 1), v.push(H - x, H - x));
            }
          }
        } else {
          y.push(p), v.push(0);
          var Y = (h || 0) - l;
          Y >= p ? (y.push(Y, Y + 1), v.push(Y - p, Y - p)) : (y.push(p + 1), v.push(1));
        }
        var R = this.props.scrollAnimatedValue.interpolate({
            inputRange: y,
            outputRange: v
          }),
          C = c.Children.only(this.props.children);
        return c.createElement(f, {
          collapsable: !1,
          onLayout: this._onLayout,
          style: [C.props.style, L.header, {
            transform: [{
              translateY: R
            }]
          }]
        }, c.cloneElement(C, {
          style: L.fill,
          onLayout: void 0
        }));
      }
    }]), x;
  }(c.Component),
  L = h.create({
    header: {
      zIndex: 10
    },
    fill: {
      flex: 1
    }
  });
m.exports = v;
}
