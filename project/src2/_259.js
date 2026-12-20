/*!
 * module 259
 * deps: [25,26,33,36,38,35,260,242]
 */
export default function __module_259__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  s = r(d[2]),
  o = r(d[3]),
  c = r(d[4]),
  u = r(d[5]);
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
var _ = r(d[6]),
  h = r(d[7]).shouldUseNativeDriver,
  v = function (v) {
    o(D, _);
    var f,
      p,
      y = (f = D, p = l(), function () {
        var t,
          n = u(f);
        if (p) {
          var s = u(this).constructor;
          t = Reflect.construct(n, arguments, s);
        } else t = n.apply(this, arguments);
        return c(this, t);
      });
    function D(n) {
      var s, o, c, u;
      return t(this, D), (u = y.call(this))._deceleration = null != (s = n.deceleration) ? s : .998, u._velocity = n.velocity, u._useNativeDriver = h(n), u.__isInteraction = null != (o = n.isInteraction) ? o : !u._useNativeDriver, u.__iterations = null != (c = n.iterations) ? c : 1, u;
    }
    return n(D, [{
      key: "__getNativeAnimationConfig",
      value: function () {
        return {
          type: 'decay',
          deceleration: this._deceleration,
          velocity: this._velocity,
          iterations: this.__iterations
        };
      }
    }, {
      key: "start",
      value: function (t, n, s, o, c) {
        this.__active = !0, this._lastValue = t, this._fromValue = t, this._onUpdate = n, this.__onEnd = s, this._startTime = Date.now(), this._useNativeDriver ? this.__startNativeAnimation(c) : this._animationFrame = requestAnimationFrame(this.onUpdate.bind(this));
      }
    }, {
      key: "onUpdate",
      value: function () {
        var t = Date.now(),
          n = this._fromValue + this._velocity / (1 - this._deceleration) * (1 - Math.exp(-(1 - this._deceleration) * (t - this._startTime)));
        this._onUpdate(n), Math.abs(this._lastValue - n) < .1 ? this.__debouncedOnEnd({
          finished: !0
        }) : (this._lastValue = n, this.__active && (this._animationFrame = requestAnimationFrame(this.onUpdate.bind(this))));
      }
    }, {
      key: "stop",
      value: function () {
        s(u(D.prototype), "stop", this).call(this), this.__active = !1, g.cancelAnimationFrame(this._animationFrame), this.__debouncedOnEnd({
          finished: !1
        });
      }
    }]), D;
  }();
m.exports = v;

}
