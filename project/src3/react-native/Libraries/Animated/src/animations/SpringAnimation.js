/*!
 * module 261
 * deps: [25,26,33,36,38,35,239,258,240,260,262,3,242]
 */
export default function __module_261__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  s = r(d[1]),
  n = r(d[2]),
  o = r(d[3]),
  l = r(d[4]),
  h = r(d[5]);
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
r(d[6]), r(d[7]), r(d[8]);
var u = r(d[9]),
  f = r(d[10]),
  c = r(d[11]),
  v = r(d[12]).shouldUseNativeDriver,
  p = function (p) {
    o(b, u);
    var y,
      V,
      T = (y = b, V = _(), function () {
        var t,
          s = h(y);
        if (V) {
          var n = h(this).constructor;
          t = Reflect.construct(s, arguments, n);
        } else t = s.apply(this, arguments);
        return l(this, t);
      });
    function b(s) {
      var n, o, l, h, _, u, p, y, V, M, D, P;
      if (t(this, b), (V = T.call(this))._overshootClamping = null != (n = s.overshootClamping) && n, V._restDisplacementThreshold = null != (o = s.restDisplacementThreshold) ? o : .001, V._restSpeedThreshold = null != (l = s.restSpeedThreshold) ? l : .001, V._initialVelocity = null != (h = s.velocity) ? h : 0, V._lastVelocity = null != (_ = s.velocity) ? _ : 0, V._toValue = s.toValue, V._delay = null != (u = s.delay) ? u : 0, V._useNativeDriver = v(s), V.__isInteraction = null != (p = s.isInteraction) ? p : !V._useNativeDriver, V.__iterations = null != (y = s.iterations) ? y : 1, void 0 !== s.stiffness || void 0 !== s.damping || void 0 !== s.mass) c(void 0 === s.bounciness && void 0 === s.speed && void 0 === s.tension && void 0 === s.friction, 'You can define one of bounciness/speed, tension/friction, or stiffness/damping/mass, but not more than one'), V._stiffness = null != (M = s.stiffness) ? M : 100, V._damping = null != (D = s.damping) ? D : 10, V._mass = null != (P = s.mass) ? P : 1;else if (void 0 !== s.bounciness || void 0 !== s.speed) {
        var S, U;
        c(void 0 === s.tension && void 0 === s.friction && void 0 === s.stiffness && void 0 === s.damping && void 0 === s.mass, 'You can define one of bounciness/speed, tension/friction, or stiffness/damping/mass, but not more than one');
        var A = f.fromBouncinessAndSpeed(null != (S = s.bounciness) ? S : 8, null != (U = s.speed) ? U : 12);
        V._stiffness = A.stiffness, V._damping = A.damping, V._mass = 1;
      } else {
        var C,
          N,
          k = f.fromOrigamiTensionAndFriction(null != (C = s.tension) ? C : 40, null != (N = s.friction) ? N : 7);
        V._stiffness = k.stiffness, V._damping = k.damping, V._mass = 1;
      }
      return c(V._stiffness > 0, 'Stiffness value must be greater than 0'), c(V._damping > 0, 'Damping value must be greater than 0'), c(V._mass > 0, 'Mass value must be greater than 0'), V;
    }
    return s(b, [{
      key: "__getNativeAnimationConfig",
      value: function () {
        var t;
        return {
          type: 'spring',
          overshootClamping: this._overshootClamping,
          restDisplacementThreshold: this._restDisplacementThreshold,
          restSpeedThreshold: this._restSpeedThreshold,
          stiffness: this._stiffness,
          damping: this._damping,
          mass: this._mass,
          initialVelocity: null != (t = this._initialVelocity) ? t : this._lastVelocity,
          toValue: this._toValue,
          iterations: this.__iterations
        };
      }
    }, {
      key: "start",
      value: function (t, s, n, o, l) {
        var h = this;
        if (this.__active = !0, this._startPosition = t, this._lastPosition = this._startPosition, this._onUpdate = s, this.__onEnd = n, this._lastTime = Date.now(), this._frameTime = 0, o instanceof b) {
          var _ = o.getInternalState();
          this._lastPosition = _.lastPosition, this._lastVelocity = _.lastVelocity, this._initialVelocity = this._lastVelocity, this._lastTime = _.lastTime;
        }
        var u = function () {
          h._useNativeDriver ? h.__startNativeAnimation(l) : h.onUpdate();
        };
        this._delay ? this._timeout = setTimeout(u, this._delay) : u();
      }
    }, {
      key: "getInternalState",
      value: function () {
        return {
          lastPosition: this._lastPosition,
          lastVelocity: this._lastVelocity,
          lastTime: this._lastTime
        };
      }
    }, {
      key: "onUpdate",
      value: function () {
        var t = Date.now();
        t > this._lastTime + 64 && (t = this._lastTime + 64);
        var s = (t - this._lastTime) / 1e3;
        this._frameTime += s;
        var n = this._damping,
          o = this._mass,
          l = this._stiffness,
          h = -this._initialVelocity,
          _ = n / (2 * Math.sqrt(l * o)),
          u = Math.sqrt(l / o),
          f = u * Math.sqrt(1 - _ * _),
          c = this._toValue - this._startPosition,
          v = 0,
          p = 0,
          y = this._frameTime;
        if (_ < 1) {
          var V = Math.exp(-_ * u * y);
          v = this._toValue - V * ((h + _ * u * c) / f * Math.sin(f * y) + c * Math.cos(f * y)), p = _ * u * V * (Math.sin(f * y) * (h + _ * u * c) / f + c * Math.cos(f * y)) - V * (Math.cos(f * y) * (h + _ * u * c) - f * c * Math.sin(f * y));
        } else {
          var T = Math.exp(-u * y);
          v = this._toValue - T * (c + (h + u * c) * y), p = T * (h * (y * u - 1) + y * c * (u * u));
        }
        if (this._lastTime = t, this._lastPosition = v, this._lastVelocity = p, this._onUpdate(v), this.__active) {
          var b = !1;
          this._overshootClamping && 0 !== this._stiffness && (b = this._startPosition < this._toValue ? v > this._toValue : v < this._toValue);
          var M = Math.abs(p) <= this._restSpeedThreshold,
            D = !0;
          if (0 !== this._stiffness && (D = Math.abs(this._toValue - v) <= this._restDisplacementThreshold), b || M && D) return 0 !== this._stiffness && (this._lastPosition = this._toValue, this._lastVelocity = 0, this._onUpdate(this._toValue)), void this.__debouncedOnEnd({
            finished: !0
          });
          this._animationFrame = requestAnimationFrame(this.onUpdate.bind(this));
        }
      }
    }, {
      key: "stop",
      value: function () {
        n(h(b.prototype), "stop", this).call(this), this.__active = !1, clearTimeout(this._timeout), g.cancelAnimationFrame(this._animationFrame), this.__debouncedOnEnd({
          finished: !1
        });
      }
    }]), b;
  }();
m.exports = p;
}
