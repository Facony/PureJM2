/*!
 * module 752
 * deps: [1,155,156,157,159,162,227,746,751,745]
 */
export default function __module_752__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.createAnimatedParam = function () {
  return new k();
}, e.AnimatedParam = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  f = t(r(d[5])),
  c = t(r(d[6])),
  s = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = h(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
      var c = l ? Object.getOwnPropertyDescriptor(t, f) : null;
      c && (c.get || c.set) ? Object.defineProperty(u, f, c) : u[f] = t[f];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[7])),
  p = t(r(d[8])),
  v = r(d[9]);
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
var k = function (t) {
  (0, u.default)(b, t);
  var h,
    k,
    _ = (h = b, k = y(), function () {
      var t,
        n = (0, f.default)(h);
      if (k) {
        var o = (0, f.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function b() {
    var t;
    return (0, n.default)(this, b), (t = _.call(this, {
      type: 'param'
    }, [])).argsStack = [], t.__attach(), t;
  }
  return (0, o.default)(b, [{
    key: "beginContext",
    value: function (t, n) {
      this._prevCallID = n, this.argsStack.push(t);
    }
  }, {
    key: "endContext",
    value: function () {
      this.argsStack.pop();
    }
  }, {
    key: "_getTopNode",
    value: function () {
      if (0 === this.argsStack.length) throw new Error("param: Invocation failed because argsStack is empty");
      return this.argsStack[this.argsStack.length - 1];
    }
  }, {
    key: "setValue",
    value: function (t) {
      var n = this._getTopNode();
      if (!n.setValue) throw new Error("param: setValue(" + t + ") failed because the top element has no known method for updating it's current value.");
      var o = (0, s.getCallID)();
      (0, s.setCallID)(this._prevCallID), n.setValue(t), (0, s.setCallID)(o);
    }
  }, {
    key: "__onEvaluate",
    value: function () {
      var t = (0, s.getCallID)();
      (0, s.setCallID)(this._prevCallID);
      var n = this._getTopNode(),
        o = (0, v.val)(n);
      return (0, s.setCallID)(t), o;
    }
  }, {
    key: "start",
    value: function () {
      var t = this._getTopNode();
      (0, c.default)(t instanceof p.default || t instanceof b, "param: top node should be of type AnimatedClock but got " + t), t.start();
    }
  }, {
    key: "stop",
    value: function () {
      var t = this._getTopNode();
      (0, c.default)(t instanceof p.default || t instanceof b, "param: top node should be of type AnimatedClock but got " + t), t.stop();
    }
  }, {
    key: "isRunning",
    value: function () {
      var t = this._getTopNode();
      return t instanceof b ? t.isRunning() : ((0, c.default)(t instanceof p.default, "param: top node should be of type AnimatedClock but got " + t), t.isStarted());
    }
  }]), b;
}(s.default);
e.AnimatedParam = k;
}
