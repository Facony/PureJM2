/*!
 * module 764
 * deps: [1,448,155,156,157,159,162,746,744,745,227]
 */
export default function __module_764__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.createAnimatedCallFunc = function (t, n, u) {
  return new C(t, n.map(function (t) {
    return (0, p.adapt)(t);
  }), u);
};
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  l = t(r(d[4])),
  f = t(r(d[5])),
  c = t(r(d[6])),
  s = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = y(n);
    if (u && u.has(t)) return u.get(t);
    var o = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
      var c = l ? Object.getOwnPropertyDescriptor(t, f) : null;
      c && (c.get || c.set) ? Object.defineProperty(o, f, c) : o[f] = t[f];
    }
    o.default = t, u && u.set(t, o);
    return o;
  }(r(d[7])),
  p = r(d[8]),
  v = r(d[9]),
  h = t(r(d[10]));
function y(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (y = function (t) {
    return t ? u : n;
  })(t);
}
function _() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var C = function (t) {
  (0, l.default)(b, t);
  var p,
    y,
    C = (p = b, y = _(), function () {
      var t,
        n = (0, c.default)(p);
      if (y) {
        var u = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, f.default)(this, t);
    });
  function b(t, o, l) {
    var f;
    return (0, u.default)(this, b), (0, h.default)(t instanceof s.default, "Reanimated: AnimatedCallFunc 'what' argument should be of type AnimatedNode but got " + t), (0, h.default)(o.every(function (t) {
      return t instanceof s.default;
    }), "Reanimated: every AnimatedCallFunc 'args' argument should be of type AnimatedNode but got " + o), (0, h.default)(l.every(function (t) {
      return t instanceof s.default;
    }), "Reanimated: every AnimatedCallFunc 'params' argument should be of type AnimatedNode but got " + l), (f = C.call(this, {
      type: 'callfunc',
      what: t,
      args: o,
      params: l
    }, (0, n.default)(o)))._what = t, f._args = o, f._params = l, f;
  }
  return (0, o.default)(b, [{
    key: "toString",
    value: function () {
      return "AnimatedCallFunc, id: " + this.__nodeID;
    }
  }, {
    key: "beginContext",
    value: function () {
      var t = this;
      this._previousCallID = (0, s.getCallID)(), (0, s.setCallID)((0, s.getCallID)() + '/' + this.__nodeID), this._params.forEach(function (n, u) {
        n.beginContext(t._args[u], t._previousCallID);
      });
    }
  }, {
    key: "endContext",
    value: function () {
      this._params.forEach(function (t, n) {
        t.endContext();
      }), (0, s.setCallID)(this._previousCallID);
    }
  }, {
    key: "__onEvaluate",
    value: function () {
      this.beginContext();
      var t = (0, v.val)(this._what);
      return this.endContext(), t;
    }
  }]), b;
}(s.default);

}
