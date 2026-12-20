/*!
 * module 104
 * deps: []
 */
export default function __module_104__(g,r,i,a,m,e,d) {
var t = function (t) {
  "use strict";

  var n,
    o = Object.prototype,
    c = o.hasOwnProperty,
    u = "function" == typeof Symbol ? Symbol : {},
    h = u.iterator || "@@iterator",
    f = u.asyncIterator || "@@asyncIterator",
    l = u.toStringTag || "@@toStringTag";
  function s(t, n, o) {
    return Object.defineProperty(t, n, {
      value: o,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }), t[n];
  }
  try {
    s({}, "");
  } catch (t) {
    s = function (t, n, o) {
      return t[n] = o;
    };
  }
  function p(t, n, o, c) {
    var u = n && n.prototype instanceof E ? n : E,
      h = Object.create(u.prototype),
      f = new R(c || []);
    return h._invoke = S(t, o, f), h;
  }
  function y(t, n, o) {
    try {
      return {
        type: "normal",
        arg: t.call(n, o)
      };
    } catch (t) {
      return {
        type: "throw",
        arg: t
      };
    }
  }
  t.wrap = p;
  var v = "suspendedStart",
    w = "suspendedYield",
    L = "executing",
    x = "completed",
    b = {};
  function E() {}
  function _() {}
  function j() {}
  var O = {};
  O[h] = function () {
    return this;
  };
  var k = Object.getPrototypeOf,
    G = k && k(k(Y([])));
  G && G !== o && c.call(G, h) && (O = G);
  var N = j.prototype = E.prototype = Object.create(O);
  function F(t) {
    ["next", "throw", "return"].forEach(function (n) {
      s(t, n, function (t) {
        return this._invoke(n, t);
      });
    });
  }
  function P(t, n) {
    function o(u, h, f, l) {
      var s = y(t[u], t, h);
      if ("throw" !== s.type) {
        var p = s.arg,
          v = p.value;
        return v && "object" == typeof v && c.call(v, "__await") ? n.resolve(v.__await).then(function (t) {
          o("next", t, f, l);
        }, function (t) {
          o("throw", t, f, l);
        }) : n.resolve(v).then(function (t) {
          p.value = t, f(p);
        }, function (t) {
          return o("throw", t, f, l);
        });
      }
      l(s.arg);
    }
    var u;
    this._invoke = function (t, c) {
      function h() {
        return new n(function (n, u) {
          o(t, c, n, u);
        });
      }
      return u = u ? u.then(h, h) : h();
    };
  }
  function S(t, n, o) {
    var c = v;
    return function (u, h) {
      if (c === L) throw new Error("Generator is already running");
      if (c === x) {
        if ("throw" === u) throw h;
        return q();
      }
      for (o.method = u, o.arg = h;;) {
        var f = o.delegate;
        if (f) {
          var l = T(f, o);
          if (l) {
            if (l === b) continue;
            return l;
          }
        }
        if ("next" === o.method) o.sent = o._sent = o.arg;else if ("throw" === o.method) {
          if (c === v) throw c = x, o.arg;
          o.dispatchException(o.arg);
        } else "return" === o.method && o.abrupt("return", o.arg);
        c = L;
        var s = y(t, n, o);
        if ("normal" === s.type) {
          if (c = o.done ? x : w, s.arg === b) continue;
          return {
            value: s.arg,
            done: o.done
          };
        }
        "throw" === s.type && (c = x, o.method = "throw", o.arg = s.arg);
      }
    };
  }
  function T(t, o) {
    var c = t.iterator[o.method];
    if (c === n) {
      if (o.delegate = null, "throw" === o.method) {
        if (t.iterator.return && (o.method = "return", o.arg = n, T(t, o), "throw" === o.method)) return b;
        o.method = "throw", o.arg = new TypeError("The iterator does not provide a 'throw' method");
      }
      return b;
    }
    var u = y(c, t.iterator, o.arg);
    if ("throw" === u.type) return o.method = "throw", o.arg = u.arg, o.delegate = null, b;
    var h = u.arg;
    return h ? h.done ? (o[t.resultName] = h.value, o.next = t.nextLoc, "return" !== o.method && (o.method = "next", o.arg = n), o.delegate = null, b) : h : (o.method = "throw", o.arg = new TypeError("iterator result is not an object"), o.delegate = null, b);
  }
  function I(t) {
    var n = {
      tryLoc: t[0]
    };
    1 in t && (n.catchLoc = t[1]), 2 in t && (n.finallyLoc = t[2], n.afterLoc = t[3]), this.tryEntries.push(n);
  }
  function A(t) {
    var n = t.completion || {};
    n.type = "normal", delete n.arg, t.completion = n;
  }
  function R(t) {
    this.tryEntries = [{
      tryLoc: "root"
    }], t.forEach(I, this), this.reset(!0);
  }
  function Y(t) {
    if (t) {
      var o = t[h];
      if (o) return o.call(t);
      if ("function" == typeof t.next) return t;
      if (!isNaN(t.length)) {
        var u = -1,
          f = function o() {
            for (; ++u < t.length;) if (c.call(t, u)) return o.value = t[u], o.done = !1, o;
            return o.value = n, o.done = !0, o;
          };
        return f.next = f;
      }
    }
    return {
      next: q
    };
  }
  function q() {
    return {
      value: n,
      done: !0
    };
  }
  return _.prototype = N.constructor = j, j.constructor = _, _.displayName = s(j, l, "GeneratorFunction"), t.isGeneratorFunction = function (t) {
    var n = "function" == typeof t && t.constructor;
    return !!n && (n === _ || "GeneratorFunction" === (n.displayName || n.name));
  }, t.mark = function (t) {
    return Object.setPrototypeOf ? Object.setPrototypeOf(t, j) : (t.__proto__ = j, s(t, l, "GeneratorFunction")), t.prototype = Object.create(N), t;
  }, t.awrap = function (t) {
    return {
      __await: t
    };
  }, F(P.prototype), P.prototype[f] = function () {
    return this;
  }, t.AsyncIterator = P, t.async = function (o, c, u, h, f) {
    f === n && (f = Promise);
    var l = new P(p(o, c, u, h), f);
    return t.isGeneratorFunction(c) ? l : l.next().then(function (t) {
      return t.done ? t.value : l.next();
    });
  }, F(N), s(N, l, "Generator"), N[h] = function () {
    return this;
  }, N.toString = function () {
    return "[object Generator]";
  }, t.keys = function (t) {
    var n = [];
    for (var o in t) n.push(o);
    return n.reverse(), function o() {
      for (; n.length;) {
        var c = n.pop();
        if (c in t) return o.value = c, o.done = !1, o;
      }
      return o.done = !0, o;
    };
  }, t.values = Y, R.prototype = {
    constructor: R,
    reset: function (t) {
      if (this.prev = 0, this.next = 0, this.sent = this._sent = n, this.done = !1, this.delegate = null, this.method = "next", this.arg = n, this.tryEntries.forEach(A), !t) for (var o in this) "t" === o.charAt(0) && c.call(this, o) && !isNaN(+o.slice(1)) && (this[o] = n);
    },
    stop: function () {
      this.done = !0;
      var t = this.tryEntries[0].completion;
      if ("throw" === t.type) throw t.arg;
      return this.rval;
    },
    dispatchException: function (t) {
      if (this.done) throw t;
      var o = this;
      function u(c, u) {
        return l.type = "throw", l.arg = t, o.next = c, u && (o.method = "next", o.arg = n), !!u;
      }
      for (var h = this.tryEntries.length - 1; h >= 0; --h) {
        var f = this.tryEntries[h],
          l = f.completion;
        if ("root" === f.tryLoc) return u("end");
        if (f.tryLoc <= this.prev) {
          var s = c.call(f, "catchLoc"),
            p = c.call(f, "finallyLoc");
          if (s && p) {
            if (this.prev < f.catchLoc) return u(f.catchLoc, !0);
            if (this.prev < f.finallyLoc) return u(f.finallyLoc);
          } else if (s) {
            if (this.prev < f.catchLoc) return u(f.catchLoc, !0);
          } else {
            if (!p) throw new Error("try statement without catch or finally");
            if (this.prev < f.finallyLoc) return u(f.finallyLoc);
          }
        }
      }
    },
    abrupt: function (t, n) {
      for (var o = this.tryEntries.length - 1; o >= 0; --o) {
        var u = this.tryEntries[o];
        if (u.tryLoc <= this.prev && c.call(u, "finallyLoc") && this.prev < u.finallyLoc) {
          var h = u;
          break;
        }
      }
      h && ("break" === t || "continue" === t) && h.tryLoc <= n && n <= h.finallyLoc && (h = null);
      var f = h ? h.completion : {};
      return f.type = t, f.arg = n, h ? (this.method = "next", this.next = h.finallyLoc, b) : this.complete(f);
    },
    complete: function (t, n) {
      if ("throw" === t.type) throw t.arg;
      return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && n && (this.next = n), b;
    },
    finish: function (t) {
      for (var n = this.tryEntries.length - 1; n >= 0; --n) {
        var o = this.tryEntries[n];
        if (o.finallyLoc === t) return this.complete(o.completion, o.afterLoc), A(o), b;
      }
    },
    catch: function (t) {
      for (var n = this.tryEntries.length - 1; n >= 0; --n) {
        var o = this.tryEntries[n];
        if (o.tryLoc === t) {
          var c = o.completion;
          if ("throw" === c.type) {
            var u = c.arg;
            A(o);
          }
          return u;
        }
      }
      throw new Error("illegal catch attempt");
    },
    delegateYield: function (t, o, c) {
      return this.delegate = {
        iterator: Y(t),
        resultName: o,
        nextLoc: c
      }, "next" === this.method && (this.arg = n), b;
    }
  }, t;
}("object" == typeof m ? m.exports : {});
try {
  regeneratorRuntime = t;
} catch (n) {
  Function("r", "regeneratorRuntime = r")(t);
}

}
