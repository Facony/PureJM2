/*!
 * module 798
 * deps: [1,155,156,161,157,159,162,55,2]
 */
export default function __module_798__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  s = t(r(d[5])),
  c = t(r(d[6])),
  f = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = h(n);
    if (o && o.has(t)) return o.get(t);
    var l = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var s in t) if ("default" !== s && Object.prototype.hasOwnProperty.call(t, s)) {
      var c = u ? Object.getOwnPropertyDescriptor(t, s) : null;
      c && (c.get || c.set) ? Object.defineProperty(l, s, c) : l[s] = t[s];
    }
    l.default = t, o && o.set(t, l);
    return l;
  }(r(d[7])),
  p = r(d[8]);
function h(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (h = function (t) {
    return t ? o : n;
  })(t);
}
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
function v(t, n, o) {
  return n in t ? Object.defineProperty(t, n, {
    value: o,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[n] = o, t;
}
var b = function (t) {
  (0, u.default)(P, t);
  var h,
    b,
    O = (h = P, b = y(), function () {
      var t,
        n = (0, c.default)(h);
      if (b) {
        var o = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, s.default)(this, t);
    });
  function P() {
    var t;
    (0, n.default)(this, P);
    for (var o = arguments.length, u = new Array(o), s = 0; s < o; s++) u[s] = arguments[s];
    return t = O.call.apply(O, [this].concat(u)), v((0, l.default)(t), "state", {
      loading: Math.abs(t.props.navigationState.index - t.props.index) > t.props.lazyPreloadDistance
    }), v((0, l.default)(t), "handleEnter", function (n) {
      n === t.props.index && t.state.loading && t.setState({
        loading: !1
      });
    }), t;
  }
  return (0, o.default)(P, [{
    key: "componentDidMount",
    value: function () {
      var t = this;
      this.props.lazy ? this.props.addListener('enter', this.handleEnter) : this.state.loading && setTimeout(function () {
        return t.setState({
          loading: !1
        });
      }, 0);
    }
  }, {
    key: "componentDidUpdate",
    value: function (t, n) {
      this.props.lazy === t.lazy && this.state.loading === n.loading || (this.props.lazy && this.state.loading ? this.props.addListener('enter', this.handleEnter) : this.props.removeListener('enter', this.handleEnter));
    }
  }, {
    key: "componentWillUnmount",
    value: function () {
      this.props.removeListener('enter', this.handleEnter);
    }
  }, {
    key: "render",
    value: function () {
      var t = this.props,
        n = t.navigationState,
        o = t.index,
        l = t.layout,
        u = t.style,
        s = this.state.loading,
        c = n.index === o;
      return f.createElement(p.View, {
        accessibilityElementsHidden: !c,
        importantForAccessibility: c ? 'auto' : 'no-hide-descendants',
        style: [w.route, l.width ? {
          width: l.width
        } : c ? p.StyleSheet.absoluteFill : null, u]
      }, c || l.width ? this.props.children({
        loading: s
      }) : null);
    }
  }], [{
    key: "getDerivedStateFromProps",
    value: function (t, n) {
      return n.loading && Math.abs(t.navigationState.index - t.index) <= t.lazyPreloadDistance ? {
        loading: !1
      } : null;
    }
  }]), P;
}(f.Component);
e.default = b;
var w = p.StyleSheet.create({
  route: {
    flex: 1,
    overflow: 'hidden'
  }
});
}
