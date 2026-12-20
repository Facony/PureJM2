/*!
 * module 263
 * deps: [25,26,33,36,38,35,239,258,240,260,242,264]
 */
export default function __module_263__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  n = r(d[1]),
  s = r(d[2]),
  o = r(d[3]),
  u = r(d[4]),
  _ = r(d[5]);
function h() {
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
var l,
  c = r(d[9]),
  f = r(d[10]).shouldUseNativeDriver;
function v() {
  if (!l) {
    var t = r(d[11]);
    l = t.inOut(t.ease);
  }
  return l;
}
var p = function (l) {
  o(U, c);
  var p,
    y,
    V = (p = U, y = h(), function () {
      var t,
        n = _(p);
      if (y) {
        var s = _(this).constructor;
        t = Reflect.construct(n, arguments, s);
      } else t = n.apply(this, arguments);
      return u(this, t);
    });
  function U(n) {
    var s, o, u, _, h, l;
    return t(this, U), (l = V.call(this))._toValue = n.toValue, l._easing = null != (s = n.easing) ? s : v(), l._duration = null != (o = n.duration) ? o : 500, l._delay = null != (u = n.delay) ? u : 0, l.__iterations = null != (_ = n.iterations) ? _ : 1, l._useNativeDriver = f(n), l.__isInteraction = null != (h = n.isInteraction) ? h : !l._useNativeDriver, l;
  }
  return n(U, [{
    key: "__getNativeAnimationConfig",
    value: function () {
      for (var t = [], n = Math.round(this._duration / 16.666666666666668), s = 0; s < n; s++) t.push(this._easing(s / n));
      return t.push(this._easing(1)), {
        type: 'frames',
        frames: t,
        toValue: this._toValue,
        iterations: this.__iterations
      };
    }
  }, {
    key: "start",
    value: function (t, n, s, o, u) {
      var _ = this;
      this.__active = !0, this._fromValue = t, this._onUpdate = n, this.__onEnd = s;
      var h = function () {
        0 !== _._duration || _._useNativeDriver ? (_._startTime = Date.now(), _._useNativeDriver ? _.__startNativeAnimation(u) : _._animationFrame = requestAnimationFrame(_.onUpdate.bind(_))) : (_._onUpdate(_._toValue), _.__debouncedOnEnd({
          finished: !0
        }));
      };
      this._delay ? this._timeout = setTimeout(h, this._delay) : h();
    }
  }, {
    key: "onUpdate",
    value: function () {
      var t = Date.now();
      if (t >= this._startTime + this._duration) return 0 === this._duration ? this._onUpdate(this._toValue) : this._onUpdate(this._fromValue + this._easing(1) * (this._toValue - this._fromValue)), void this.__debouncedOnEnd({
        finished: !0
      });
      this._onUpdate(this._fromValue + this._easing((t - this._startTime) / this._duration) * (this._toValue - this._fromValue)), this.__active && (this._animationFrame = requestAnimationFrame(this.onUpdate.bind(this)));
    }
  }, {
    key: "stop",
    value: function () {
      s(_(U.prototype), "stop", this).call(this), this.__active = !1, clearTimeout(this._timeout), g.cancelAnimationFrame(this._animationFrame), this.__debouncedOnEnd({
        finished: !1
      });
    }
  }]), U;
}();
m.exports = p;
}
