/*!
 * module 238
 * deps: [25,26,239,242,86,3]
 */
export default function __module_238__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  n = r(d[1]),
  s = r(d[2]),
  v = r(d[3]),
  o = r(d[4]),
  c = r(d[5]),
  l = r(d[3]).shouldUseNativeDriver;
function u(t, n, l) {
  var u = [];
  c(l[0] && l[0].nativeEvent, 'Native driven events only support animated values contained inside `nativeEvent`.'), function t(n, v) {
    if (n instanceof s) n.__makeNative(), u.push({
      nativeEventPath: v,
      animatedValueTag: n.__getNativeTag()
    });else if ('object' == typeof n) for (var o in n) t(n[o], v.concat(o));
  }(l[0].nativeEvent, []);
  var h = o.findNodeHandle(t);
  return null != h && u.forEach(function (t) {
    v.API.addAnimatedEventToView(h, n, t);
  }), {
    detach: function () {
      null != h && u.forEach(function (t) {
        v.API.removeAnimatedEventFromView(h, n, t.animatedValueTag);
      });
    }
  };
}
var h = function () {
  function v(n, s) {
    t(this, v), this._listeners = [], this._argMapping = n, null == s && (console.warn('Animated.event now requires a second argument for options'), s = {
      useNativeDriver: !1
    }), s.listener && this.__addListener(s.listener), this._callListeners = this._callListeners.bind(this), this._attachedEvent = null, this.__isNative = l(s);
  }
  return n(v, [{
    key: "__addListener",
    value: function (t) {
      this._listeners.push(t);
    }
  }, {
    key: "__removeListener",
    value: function (t) {
      this._listeners = this._listeners.filter(function (n) {
        return n !== t;
      });
    }
  }, {
    key: "__attach",
    value: function (t, n) {
      c(this.__isNative, 'Only native driven events need to be attached.'), this._attachedEvent = u(t, n, this._argMapping);
    }
  }, {
    key: "__detach",
    value: function (t, n) {
      c(this.__isNative, 'Only native driven events need to be detached.'), this._attachedEvent && this._attachedEvent.detach();
    }
  }, {
    key: "__getHandler",
    value: function () {
      var t = this;
      if (this.__isNative) return this._callListeners;
      return function () {
        for (var n = arguments.length, v = new Array(n), o = 0; o < n; o++) v[o] = arguments[o];
        var c = function t(n, v, o) {
          if (n instanceof s) 'number' == typeof v && n.setValue(v);else if ('object' == typeof n) for (var c in n) t(n[c], v[c], c);
        };
        t._argMapping.forEach(function (t, n) {
          c(t, v[n]);
        }), t._callListeners.apply(t, v);
      };
    }
  }, {
    key: "_callListeners",
    value: function () {
      for (var t = arguments.length, n = new Array(t), s = 0; s < t; s++) n[s] = arguments[s];
      this._listeners.forEach(function (t) {
        return t.apply(void 0, n);
      });
    }
  }]), v;
}();
m.exports = {
  AnimatedEvent: h,
  attachNativeEvent: u
};
}
