/*!
 * module 748
 * deps: [1,155,156,556,157,159,162,746,745,747,227]
 */
export default function __module_748__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  l = t(r(d[4])),
  c = t(r(d[5])),
  _ = t(r(d[6])),
  f = t(r(d[7])),
  s = r(d[8]),
  h = t(r(d[9])),
  v = t(r(d[10]));
function p() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
function y(t) {
  return null === t || void 0 === t || 'string' == typeof t ? t : Number(t);
}
var V = new Map();
function k() {
  0 === V.size && [0, -1, 1, -2, 2].forEach(function (t) {
    return V.set(t, new A(t, !0));
  });
}
var A = function (t) {
  (0, l.default)(C, t);
  var f,
    A,
    R = (f = C, A = p(), function () {
      var t,
        n = (0, _.default)(f);
      if (A) {
        var u = (0, _.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, c.default)(this, t);
    });
  function C(t) {
    var u,
      o = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return (0, n.default)(this, C), (0, v.default)(null !== t, 'Animated.Value cannot be set to the null'), (u = R.call(this, {
      type: 'value',
      value: y(t)
    }))._startingValue = u._value = t, u._animation = null, u._constant = o, u;
  }
  return (0, u.default)(C, [{
    key: "__detach",
    value: function () {
      var t = this;
      this._constant || (h.default.getValue ? h.default.getValue(this.__nodeID, function (n) {
        return t.__nodeConfig.value = n;
      }) : this.__nodeConfig.value = this.__getValue()), this.__detachAnimation(this._animation), (0, o.default)((0, _.default)(C.prototype), "__detach", this).call(this);
    }
  }, {
    key: "__detachAnimation",
    value: function (t) {
      t && t.__detach(), this._animation === t && (this._animation = null);
    }
  }, {
    key: "__attachAnimation",
    value: function (t) {
      this.__detachAnimation(this._animation), this._animation = t;
    }
  }, {
    key: "__onEvaluate",
    value: function () {
      return this.__inputNodes && this.__inputNodes.length && this.__inputNodes.forEach(s.val), this._value;
    }
  }, {
    key: "setValue",
    value: function (t) {
      this.__detachAnimation(this._animation), this._updateValue(t);
    }
  }, {
    key: "_updateValue",
    value: function (t) {
      this._value = t, this.__forceUpdateCache(t);
    }
  }], [{
    key: "valueForConstant",
    value: function (t) {
      return k(), V.get(t) || new C(t, !0);
    }
  }]), C;
}(f.default);
e.default = A;
}
