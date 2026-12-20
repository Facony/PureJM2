/*!
 * module 239
 * deps: [25,26,33,36,38,35,240,244,245,242]
 */
export default function __module_239__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  n = r(d[1]),
  s = r(d[2]),
  u = r(d[3]),
  o = r(d[4]),
  l = r(d[5]);
function f() {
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
  c = r(d[7]),
  h = r(d[8]),
  v = r(d[9]).API;
function p(t) {
  var n = new Set();
  !function t(s) {
    'function' == typeof s.update ? n.add(s) : s.__getChildren().forEach(t);
  }(t), n.forEach(function (t) {
    return t.update();
  });
}
var y = function (y) {
  u(V, c);
  var k,
    A,
    N = (k = V, A = f(), function () {
      var t,
        n = l(k);
      if (A) {
        var s = l(this).constructor;
        t = Reflect.construct(n, arguments, s);
      } else t = n.apply(this, arguments);
      return o(this, t);
    });
  function V(n) {
    var s;
    if (t(this, V), s = N.call(this), 'number' != typeof n) throw new Error('AnimatedValue: Attempting to set value to undefined');
    return s._startingValue = s._value = n, s._offset = 0, s._animation = null, s;
  }
  return n(V, [{
    key: "__detach",
    value: function () {
      this.stopAnimation(), s(l(V.prototype), "__detach", this).call(this);
    }
  }, {
    key: "__getValue",
    value: function () {
      return this._value + this._offset;
    }
  }, {
    key: "setValue",
    value: function (t) {
      this._animation && (this._animation.stop(), this._animation = null), this._updateValue(t, !this.__isNative), this.__isNative && v.setAnimatedNodeValue(this.__getNativeTag(), t);
    }
  }, {
    key: "setOffset",
    value: function (t) {
      this._offset = t, this.__isNative && v.setAnimatedNodeOffset(this.__getNativeTag(), t);
    }
  }, {
    key: "flattenOffset",
    value: function () {
      this._value += this._offset, this._offset = 0, this.__isNative && v.flattenAnimatedNodeOffset(this.__getNativeTag());
    }
  }, {
    key: "extractOffset",
    value: function () {
      this._offset += this._value, this._value = 0, this.__isNative && v.extractAnimatedNodeOffset(this.__getNativeTag());
    }
  }, {
    key: "stopAnimation",
    value: function (t) {
      this.stopTracking(), this._animation && this._animation.stop(), this._animation = null, t && t(this.__getValue());
    }
  }, {
    key: "resetAnimation",
    value: function (t) {
      this.stopAnimation(t), this._value = this._startingValue;
    }
  }, {
    key: "_onAnimatedValueUpdateReceived",
    value: function (t) {
      this._updateValue(t, !1);
    }
  }, {
    key: "interpolate",
    value: function (t) {
      return new _(this, t);
    }
  }, {
    key: "animate",
    value: function (t, n) {
      var s = this,
        u = null;
      t.__isInteraction && (u = h.createInteractionHandle());
      var o = this._animation;
      this._animation && this._animation.stop(), this._animation = t, t.start(this._value, function (t) {
        s._updateValue(t, !0);
      }, function (t) {
        s._animation = null, null !== u && h.clearInteractionHandle(u), n && n(t);
      }, o, this);
    }
  }, {
    key: "stopTracking",
    value: function () {
      this._tracking && this._tracking.__detach(), this._tracking = null;
    }
  }, {
    key: "track",
    value: function (t) {
      this.stopTracking(), this._tracking = t;
    }
  }, {
    key: "_updateValue",
    value: function (t, n) {
      if (void 0 === t) throw new Error('AnimatedValue: Attempting to set value to undefined');
      this._value = t, n && p(this), s(l(V.prototype), "__callListeners", this).call(this, this.__getValue());
    }
  }, {
    key: "__getNativeConfig",
    value: function () {
      return {
        type: 'value',
        value: this._value,
        offset: this._offset
      };
    }
  }]), V;
}();
m.exports = y;
}
