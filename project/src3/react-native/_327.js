/*!
 * module 327
 * deps: [25,26,36,38,35,42,69,32,55,328,59,83]
 */
export default function __module_327__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  n = r(d[1]),
  o = r(d[2]),
  c = r(d[3]),
  s = r(d[4]);
function u() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
r(d[5]);
var l = r(d[6]),
  p = (r(d[7]), r(d[8])),
  f = r(d[9]),
  h = r(d[10]),
  v = r(d[11]),
  y = function (l) {
    o(C, l);
    var h,
      y,
      E = (h = C, y = u(), function () {
        var t,
          n = s(h);
        if (y) {
          var o = s(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return c(this, t);
      });
    function C() {
      var n;
      t(this, C);
      for (var o = arguments.length, c = new Array(o), s = 0; s < o; s++) c[s] = arguments[s];
      return (n = E.call.apply(E, [this].concat(c))).state = {
        inspector: null,
        mainKey: 1,
        hasError: !1
      }, n._subscription = null, n;
    }
    return n(C, [{
      key: "getChildContext",
      value: function () {
        return {
          rootTag: this.props.rootTag
        };
      }
    }, {
      key: "componentDidMount",
      value: function () {}
    }, {
      key: "componentWillUnmount",
      value: function () {
        null != this._subscription && this._subscription.remove();
      }
    }, {
      key: "render",
      value: function () {
        var t = this,
          n = p.createElement(v, {
            collapsable: !this.state.inspector,
            key: this.state.mainKey,
            pointerEvents: "box-none",
            style: b.appContainer,
            ref: function (n) {
              t._mainRef = n;
            }
          }, this.props.children),
          o = this.props.WrapperComponent;
        return null != o && (n = p.createElement(o, {
          fabric: !0 === this.props.fabric,
          showArchitectureIndicator: !0 === this.props.showArchitectureIndicator
        }, n)), p.createElement(f.Provider, {
          value: this.props.rootTag
        }, p.createElement(v, {
          style: b.appContainer,
          pointerEvents: "box-none"
        }, !this.state.hasError && n, this.state.inspector, null));
      }
    }]), C;
  }(p.Component);
y.getDerivedStateFromError = void 0, y.childContextTypes = {
  rootTag: l.number
};
var b = h.create({
  appContainer: {
    flex: 1
  }
});
m.exports = y;
}
