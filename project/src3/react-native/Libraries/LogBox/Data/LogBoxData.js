/*!
 * module 99
 * deps: [8,25,26,36,38,35,55,100,109,111,114,94]
 */
export default function __module_99__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.reportLogBoxError = P, e.isLogBoxErrorMessage = function (t) {
  return 'string' == typeof t && t.includes(j);
}, e.isMessageIgnored = R, e.addLog = function (t) {
  var n = new Error();
  setImmediate(function () {
    try {
      var o = (0, v.default)(n);
      B(new f.default({
        level: t.level,
        message: t.message,
        isComponentError: !1,
        stack: o,
        category: t.category,
        componentStack: t.componentStack
      }));
    } catch (t) {
      P(t);
    }
  });
}, e.addException = function (t) {
  setImmediate(function () {
    try {
      B(new f.default((0, p.parseLogBoxException)(t)));
    } catch (t) {
      P(t);
    }
  });
}, e.symbolicateLogNow = function (t) {
  t.symbolicate(function () {
    z();
  });
}, e.retrySymbolicateLogNow = function (t) {
  t.retrySymbolicate(function () {
    z();
  });
}, e.symbolicateLogLazy = function (t) {
  t.symbolicate();
}, e.clear = function () {
  I.size > 0 && (I = new Set(), C(-1));
}, e.setSelectedLog = C, e.clearWarnings = function () {
  var t = Array.from(I).filter(function (t) {
    return 'warn' !== t.level;
  });
  t.length !== I.size && (I = new Set(t), C(-1), z());
}, e.clearErrors = function () {
  var t = Array.from(I).filter(function (t) {
    return 'error' !== t.level && 'fatal' !== t.level;
  });
  t.length !== I.size && (I = new Set(t), C(-1));
}, e.dismiss = W, e.setWarningFilter = function (t) {
  O = t;
}, e.setAppInfo = function (t) {
  L = t;
}, e.getAppInfo = function () {
  return null != L ? L() : null;
}, e.checkWarningFilter = function (t) {
  return O(t);
}, e.addIgnorePatterns = function (t) {
  var n = t.filter(function (t) {
    if (t instanceof RegExp) {
      for (var n, o = w(A.entries()); !(n = o()).done;) {
        var u = n.value;
        if (u instanceof RegExp && u.toString() === t.toString()) return !1;
      }
      return !0;
    }
    return !A.has(t);
  });
  if (0 === n.length) return;
  for (var o, u = w(n); !(o = u()).done;) {
    var l = o.value;
    A.add(l), I = new Set(Array.from(I).filter(function (t) {
      return !R(t.message.content);
    }));
  }
  z();
}, e.setDisabled = function (t) {
  if (t === D) return;
  D = t, z();
}, e.isDisabled = function () {
  return D;
}, e.observe = N, e.withSubscription = function (t) {
  return function (f) {
    (0, u.default)(h, f);
    var p,
      v,
      y = (p = h, v = b(), function () {
        var t,
          n = (0, c.default)(p);
        if (v) {
          var o = (0, c.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, l.default)(this, t);
      });
    function h() {
      var t;
      (0, n.default)(this, h);
      for (var o = arguments.length, u = new Array(o), l = 0; l < o; l++) u[l] = arguments[l];
      return (t = y.call.apply(y, [this].concat(u))).state = {
        logs: new Set(),
        isDisabled: !1,
        hasError: !1,
        selectedLogIndex: -1
      }, t._handleDismiss = function () {
        var n = t.state,
          o = n.selectedLogIndex,
          u = n.logs,
          l = Array.from(u);
        null != o && (l.length - 1 <= 0 ? C(-1) : o >= l.length - 1 && C(o - 1), W(l[o]));
      }, t._handleMinimize = function () {
        C(-1);
      }, t._handleSetSelectedLog = function (t) {
        C(t);
      }, t;
    }
    return (0, o.default)(h, [{
      key: "componentDidCatch",
      value: function (t, n) {
        P(t, n.componentStack);
      }
    }, {
      key: "render",
      value: function () {
        return this.state.hasError ? null : s.createElement(t, {
          logs: Array.from(this.state.logs),
          isDisabled: this.state.isDisabled,
          selectedLogIndex: this.state.selectedLogIndex
        });
      }
    }, {
      key: "componentDidMount",
      value: function () {
        var t = this;
        this._subscription = N(function (n) {
          t.setState(n);
        });
      }
    }, {
      key: "componentWillUnmount",
      value: function () {
        null != this._subscription && this._subscription.unsubscribe();
      }
    }], [{
      key: "getDerivedStateFromError",
      value: function () {
        return {
          hasError: !0
        };
      }
    }]), h;
  }(s.Component);
};
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  c = t(r(d[5])),
  s = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = h(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var s = l ? Object.getOwnPropertyDescriptor(t, c) : null;
      s && (s.get || s.set) ? Object.defineProperty(u, c, s) : u[c] = t[c];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[6])),
  f = t(r(d[7])),
  p = r(d[8]),
  v = t(r(d[9])),
  y = t(r(d[10]));
function h(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (h = function (t) {
    return t ? o : n;
  })(t);
}
function b() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
function w(t, n) {
  var o = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (o) return (o = o.call(t)).next.bind(o);
  if (Array.isArray(t) || (o = S(t)) || n && t && "number" == typeof t.length) {
    o && (t = o);
    var u = 0;
    return function () {
      return u >= t.length ? {
        done: !0
      } : {
        done: !1,
        value: t[u++]
      };
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function S(t, n) {
  if (t) {
    if ("string" == typeof t) return E(t, n);
    var o = Object.prototype.toString.call(t).slice(8, -1);
    return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? E(t, n) : void 0;
  }
}
function E(t, n) {
  (null == n || n > t.length) && (n = t.length);
  for (var o = 0, u = new Array(n); o < n; o++) u[o] = t[o];
  return u;
}
var x = new Set(),
  A = new Set(),
  L = null,
  I = new Set(),
  k = null,
  D = !1,
  _ = -1,
  O = function (t) {
    return {
      finalFormat: t,
      forceDialogImmediately: !1,
      suppressDialog_LEGACY: !0,
      suppressCompletely: !1,
      monitorEvent: 'unknown',
      monitorListVersion: 0,
      monitorSampleRate: 1
    };
  },
  j = 'An error was thrown when attempting to render log messages via LogBox.';
function M() {
  return {
    logs: I,
    isDisabled: D,
    selectedLogIndex: _
  };
}
function P(t, n) {
  var o = r(d[11]);
  t.forceRedbox = !0, t.message = "An error was thrown when attempting to render log messages via LogBox.\n\n" + t.message, null != n && (t.componentStack = n), o.handleException(t, !0);
}
function R(t) {
  for (var n, o = w(A); !(n = o()).done;) {
    var u = n.value;
    if (u instanceof RegExp && u.test(t) || 'string' == typeof u && t.includes(u)) return !0;
  }
  return !1;
}
function z() {
  null == k && (k = setImmediate(function () {
    k = null;
    var t = M();
    x.forEach(function (n) {
      return (0, n.observer)(t);
    });
  }));
}
function B(t) {
  if (!R(t.message.content)) {
    var n = Array.from(I).pop();
    if (n && n.category === t.category) return n.incrementCount(), void z();
    if ('fatal' === t.level) {
      var o = function () {
          I.add(t), _ <= 0 ? C(I.size - 1) : z(), o = null;
        },
        u = setTimeout(function () {
          o && o();
        }, 1e3);
      t.symbolicate(function (t) {
        o && 'PENDING' !== t ? (o(), clearTimeout(u)) : 'PENDING' !== t && z();
      });
    } else 'syntax' === t.level ? (I.add(t), C(I.size - 1)) : (I.add(t), z());
  }
}
function C(t) {
  for (var n = _, o = t, u = Array.from(I), l = u.length - 1; l >= 0;) {
    if ('syntax' === u[l].level) {
      o = l;
      break;
    }
    l -= 1;
  }
  _ = o, z(), y.default && setTimeout(function () {
    n < 0 && o >= 0 ? y.default.show() : n >= 0 && o < 0 && y.default.hide();
  }, 0);
}
function W(t) {
  I.has(t) && (I.delete(t), z());
}
function N(t) {
  var n = {
    observer: t
  };
  return x.add(n), t(M()), {
    unsubscribe: function () {
      x.delete(n);
    }
  };
}
}
