/*!
 * module 370
 * deps: [8,25,26,36,38,35,371,41,142,3,372]
 */
export default function __module_370__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = t(r(d[1])),
  u = t(r(d[2])),
  s = t(r(d[3])),
  o = t(r(d[4])),
  c = t(r(d[5])),
  l = t(r(d[6]));
function f(t) {
  var n = v();
  return function () {
    var u,
      s = (0, c.default)(t);
    if (n) {
      var l = (0, c.default)(this).constructor;
      u = Reflect.construct(s, arguments, l);
    } else u = s.apply(this, arguments);
    return (0, o.default)(this, u);
  };
}
function v() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var p = r(d[7]),
  h = r(d[8]),
  y = r(d[9]),
  _ = r(d[10]),
  S = function (t) {
    (0, s.default)(c, t);
    var o = f(c);
    function c() {
      var t;
      (0, n.default)(this, c), (t = o.call(this, l.default))._supportedEvents = ['change', 'memoryWarning', 'blur', 'focus'], t.isAvailable = !0, t._eventHandlers = t._supportedEvents.reduce(function (t, n) {
        return t[n] = new Map(), t;
      }, {}), t.currentState = l.default.getConstants().initialAppState;
      var u = !1;
      return t.addListener('appStateDidChange', function (n) {
        u = !0, t.currentState = n.app_state;
      }), l.default.getCurrentAppState(function (n) {
        u || t.currentState === n.app_state || (t.currentState = n.app_state, t.emit('appStateDidChange', n));
      }, _), t;
    }
    return (0, u.default)(c, [{
      key: "addEventListener",
      value: function (t, n) {
        switch (y(-1 !== this._supportedEvents.indexOf(t), 'Trying to subscribe to unknown event: "%s"', t), t) {
          case 'change':
            this._eventHandlers[t].set(n, this.addListener('appStateDidChange', function (t) {
              n(t.app_state);
            }));
            break;
          case 'memoryWarning':
            this._eventHandlers[t].set(n, this.addListener('memoryWarning', n));
            break;
          case 'blur':
          case 'focus':
            this._eventHandlers[t].set(n, this.addListener('appStateFocusChange', function (u) {
              'blur' !== t || u || n(), 'focus' === t && u && n();
            }));
        }
      }
    }, {
      key: "removeEventListener",
      value: function (t, n) {
        y(-1 !== this._supportedEvents.indexOf(t), 'Trying to remove listener for unknown event: "%s"', t), this._eventHandlers[t].has(n) && (this._eventHandlers[t].get(n).remove(), this._eventHandlers[t].delete(n));
      }
    }]), c;
  }(h);
function b() {
  y(!1, "Cannot use AppState module when native RCTAppState is not included in the build.\nEither include it, or check AppState.isAvailable before calling any methods.");
}
var k = function (t) {
    (0, s.default)(c, t);
    var o = f(c);
    function c() {
      var t;
      (0, n.default)(this, c);
      for (var u = arguments.length, s = new Array(u), l = 0; l < u; l++) s[l] = arguments[l];
      return (t = o.call.apply(o, [this].concat(s))).isAvailable = !1, t.currentState = null, t;
    }
    return (0, u.default)(c, [{
      key: "addEventListener",
      value: function (t, n) {
        b();
      }
    }, {
      key: "removeEventListener",
      value: function (t, n) {
        b();
      }
    }, {
      key: "addListener",
      value: function () {
        b();
      }
    }, {
      key: "removeAllListeners",
      value: function () {
        b();
      }
    }, {
      key: "removeSubscription",
      value: function () {
        b();
      }
    }]), c;
  }(p),
  A = l.default ? new S() : new k();
m.exports = A;

}
