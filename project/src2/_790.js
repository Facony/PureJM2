/*!
 * module 790
 * deps: [1,456,155,156,157,159,162,58,55,2,747]
 */
export default function __module_790__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.createTransitioningComponent = D, e.Transition = e.Transitioning = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  s = t(r(d[4])),
  l = t(r(d[5])),
  f = t(r(d[6])),
  c = t(r(d[7])),
  p = t(r(d[8])),
  h = r(d[9]),
  v = t(r(d[10]));
function y(t) {
  var n = k();
  return function () {
    var o,
      u = (0, f.default)(t);
    if (n) {
      var s = (0, f.default)(this).constructor;
      o = Reflect.construct(u, arguments, s);
    } else o = u.apply(this, arguments);
    return (0, l.default)(this, o);
  };
}
function k() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var M = p.default.createContext();
function x(t, n) {
  var o = {
    type: t
  };
  return 'durationMs' in n && (o.durationMs = n.durationMs), 'interpolation' in n && (o.interpolation = n.interpolation), 'type' in n && (o.animation = n.type), 'delayMs' in n && (o.delayMs = n.delayMs), 'propagation' in n && (o.propagation = n.propagation), o;
}
function T(t) {
  return function (n) {
    return p.default.createElement(M.Consumer, null, function (o) {
      return p.default.createElement(t, (0, c.default)({
        context: o
      }, n));
    });
  };
}
var C = function (t) {
    (0, s.default)(l, t);
    var n = y(l);
    function l() {
      return (0, o.default)(this, l), n.apply(this, arguments);
    }
    return (0, u.default)(l, [{
      key: "componentDidMount",
      value: function () {
        this.props.context.push(x('in', this.props));
      }
    }, {
      key: "render",
      value: function () {
        return this.props.children || null;
      }
    }]), l;
  }(p.default.Component),
  R = function (t) {
    (0, s.default)(l, t);
    var n = y(l);
    function l() {
      return (0, o.default)(this, l), n.apply(this, arguments);
    }
    return (0, u.default)(l, [{
      key: "componentDidMount",
      value: function () {
        this.props.context.push(x('change', this.props));
      }
    }, {
      key: "render",
      value: function () {
        return this.props.children || null;
      }
    }]), l;
  }(p.default.Component),
  w = function (t) {
    (0, s.default)(l, t);
    var n = y(l);
    function l() {
      return (0, o.default)(this, l), n.apply(this, arguments);
    }
    return (0, u.default)(l, [{
      key: "componentDidMount",
      value: function () {
        this.props.context.push(x('out', this.props));
      }
    }, {
      key: "render",
      value: function () {
        return this.props.children || null;
      }
    }]), l;
  }(p.default.Component),
  E = function (t) {
    (0, s.default)(l, t);
    var n = y(l);
    function l() {
      var t;
      (0, o.default)(this, l);
      for (var u = arguments.length, s = new Array(u), f = 0; f < u; f++) s[f] = arguments[f];
      return (t = n.call.apply(n, [this].concat(s))).transitions = [], t;
    }
    return (0, u.default)(l, [{
      key: "componentDidMount",
      value: function () {
        var t = x('group', this.props);
        t.transitions = this.transitions, this.props.context.push(t);
      }
    }, {
      key: "render",
      value: function () {
        return p.default.createElement(M.Provider, {
          value: this.transitions
        }, this.props.children);
      }
    }]), l;
  }(p.default.Component),
  P = function (t) {
    (0, s.default)(l, t);
    var n = y(l);
    function l() {
      var t;
      (0, o.default)(this, l);
      for (var u = arguments.length, s = new Array(u), f = 0; f < u; f++) s[f] = arguments[f];
      return (t = n.call.apply(n, [this].concat(s))).transitions = [], t;
    }
    return (0, u.default)(l, [{
      key: "componentDidMount",
      value: function () {
        var t = x('group', this.props);
        t.sequence = !0, t.transitions = this.transitions, this.props.context.push(t);
      }
    }, {
      key: "render",
      value: function () {
        return p.default.createElement(M.Provider, {
          value: this.transitions
        }, this.props.children);
      }
    }]), l;
  }(p.default.Component);
function D(t) {
  return function (l) {
    (0, s.default)(k, l);
    var f = y(k);
    function k() {
      var n;
      (0, o.default)(this, k);
      for (var u = arguments.length, s = new Array(u), l = 0; l < u; l++) s[l] = arguments[l];
      return (n = f.call.apply(f, [this].concat(s))).propTypes = t.propTypes, n.transitions = [], n.viewRef = p.default.createRef(), n;
    }
    return (0, u.default)(k, [{
      key: "componentDidMount",
      value: function () {
        this.props.animateMount && this.animateNextTransition();
      }
    }, {
      key: "setNativeProps",
      value: function (t) {
        this.viewRef.current.setNativeProps(t);
      }
    }, {
      key: "animateNextTransition",
      value: function () {
        var t = (0, h.findNodeHandle)(this.viewRef.current);
        v.default.animateNextTransition(t, {
          transitions: this.transitions
        });
      }
    }, {
      key: "render",
      value: function () {
        var o = this.props,
          u = o.transition,
          s = (0, n.default)(o, ["transition"]);
        return p.default.createElement(p.default.Fragment, null, p.default.createElement(M.Provider, {
          value: this.transitions
        }, u), p.default.createElement(t, (0, c.default)({}, s, {
          ref: this.viewRef,
          collapsable: !1
        })));
      }
    }]), k;
  }(p.default.Component);
}
var N = {
  View: D(h.View)
};
e.Transitioning = N;
var _ = {
  Sequence: T(P),
  Together: T(E),
  In: T(C),
  Out: T(w),
  Change: T(R)
};
e.Transition = _;
}
