/*!
 * module 154
 * deps: [155,156,157,159,162,136]
 */
export default function __module_154__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  o = r(d[1]),
  n = r(d[2]),
  l = r(d[3]),
  u = r(d[4]);
function c() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
Object.defineProperty(e, '__esModule', {
  value: !0
});
var f = r(d[5]),
  b = function (f) {
    n(h, f);
    var b,
      s,
      y = (b = h, s = c(), function () {
        var t,
          o = u(b);
        if (s) {
          var n = u(this).constructor;
          t = Reflect.construct(o, arguments, n);
        } else t = o.apply(this, arguments);
        return l(this, t);
      });
    function h() {
      throw t(this, h), y.call(this), new TypeError("AbortSignal cannot be constructed directly");
    }
    return o(h, [{
      key: "aborted",
      get: function () {
        var t = p.get(this);
        if ("boolean" != typeof t) throw new TypeError("Expected 'this' to be an 'AbortSignal' object, but got " + (null === this ? "null" : typeof this));
        return t;
      }
    }]), h;
  }(f.EventTarget);
f.defineEventAttribute(b.prototype, "abort");
var p = new WeakMap();
Object.defineProperties(b.prototype, {
  aborted: {
    enumerable: !0
  }
}), "function" == typeof Symbol && "symbol" == typeof Symbol.toStringTag && Object.defineProperty(b.prototype, Symbol.toStringTag, {
  configurable: !0,
  value: "AbortSignal"
});
var s = function () {
    function n() {
      var o;
      t(this, n), y.set(this, (o = Object.create(b.prototype), f.EventTarget.call(o), p.set(o, !1), o));
    }
    return o(n, [{
      key: "signal",
      get: function () {
        return h(this);
      }
    }, {
      key: "abort",
      value: function () {
        var t;
        t = h(this), !1 === p.get(t) && (p.set(t, !0), t.dispatchEvent({
          type: "abort"
        }));
      }
    }]), n;
  }(),
  y = new WeakMap();
function h(t) {
  var o = y.get(t);
  if (null == o) throw new TypeError("Expected 'this' to be an 'AbortController' object, but got " + (null === t ? "null" : typeof t));
  return o;
}
Object.defineProperties(s.prototype, {
  signal: {
    enumerable: !0
  },
  abort: {
    enumerable: !0
  }
}), "function" == typeof Symbol && "symbol" == typeof Symbol.toStringTag && Object.defineProperty(s.prototype, Symbol.toStringTag, {
  configurable: !0,
  value: "AbortController"
}), e.AbortController = s, e.AbortSignal = b, e.default = s, m.exports = s, m.exports.AbortController = m.exports.default = s, m.exports.AbortSignal = b;

}
