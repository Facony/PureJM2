/*!
 * module 758
 * deps: [1,155,156,157,159,162,2,747,746,759,766,227,767]
 */
export default function __module_758__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.createAnimatedEvent = function (t, n) {
  return new E(t, n);
}, e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  f = t(r(d[4])),
  l = t(r(d[5])),
  c = r(d[6]),
  s = t(r(d[7])),
  v = t(r(d[8])),
  _ = t(r(d[9])),
  y = r(d[10]),
  h = t(r(d[11])),
  p = t(r(d[12]));
function w() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
function N(t) {
  var n = [],
    o = [],
    u = function (t) {
      return 'web' === c.Platform.OS || 'windows' === c.Platform.OS || 'macos' === c.Platform.OS ? t : t.__nodeID;
    },
    f = function t(f, l) {
      if (f instanceof _.default) n.push(l.concat(u(f)));else if ('object' == typeof f && f.__val) n.push(l.concat(u(f.__val)));else if ('function' == typeof f) {
        var c = new _.default(0);
        o.push((0, y.createAnimatedAlways)(f(c))), n.push(l.concat(u(c)));
      } else if ('object' == typeof f) for (var s in f) t(f[s], l.concat(s));
    };
  (0, h.default)(t[0] && t[0].nativeEvent, 'Native driven events only support animated values contained inside `nativeEvent`.');
  var l = t[0].nativeEvent;
  if ('object' == typeof l) f(l, []);else if ('function' == typeof l) {
    var s = {
        get: function (t, n) {
          return '__isProxy' === n || (t[n] || '__val' === n || (t[n] = new Proxy({}, s)), t[n]);
        },
        set: function (t, n, o) {
          return '__val' === n && (t[n] = o, !0);
        }
      },
      v = 'function' == typeof Proxy ? new Proxy({}, s) : (0, p.default)();
    o.push((0, y.createAnimatedAlways)(l(v))), f(v, []);
  }
  return {
    eventMappings: n,
    alwaysNodes: o
  };
}
var E = function (t) {
  (0, u.default)(h, t);
  var v,
    _,
    y = (v = h, _ = w(), function () {
      var t,
        n = (0, l.default)(v);
      if (_) {
        var o = (0, l.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, f.default)(this, t);
    });
  function h(t) {
    var o;
    arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    (0, n.default)(this, h);
    var u = N(t),
      f = u.eventMappings,
      l = u.alwaysNodes;
    return (o = y.call(this, {
      type: 'event',
      argMapping: f
    })).__isNative = !0, o._alwaysNodes = l, o;
  }
  return (0, o.default)(h, [{
    key: "toString",
    value: function () {
      return "AnimatedEvent, id: " + this.__nodeID;
    }
  }, {
    key: "attachEvent",
    value: function (t, n) {
      for (var o = 0; o < this._alwaysNodes.length; o++) this._alwaysNodes[o].__attach();
      this.__attach();
      var u = (0, c.findNodeHandle)(t);
      s.default.attachEvent(u, n, this.__nodeID);
    }
  }, {
    key: "__onEvaluate",
    value: function () {
      return 0;
    }
  }, {
    key: "detachEvent",
    value: function (t, n) {
      for (var o = 0; o < this._alwaysNodes.length; o++) this._alwaysNodes[o].isNativelyInitialized() && this._alwaysNodes[o].__detach();
      var u = (0, c.findNodeHandle)(t);
      s.default.detachEvent(u, n, this.__nodeID), this.__detach();
    }
  }]), h;
}(v.default);
e.default = E;
}
