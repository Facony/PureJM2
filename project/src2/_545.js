/*!
 * module 545
 * deps: [459,155,156,161,157,159,162,546]
 */
export default function __module_545__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  n = r(d[1]),
  o = r(d[2]),
  u = r(d[3]),
  c = r(d[4]),
  f = r(d[5]),
  s = r(d[6]),
  v = r(d[7]);
function l(t, n) {
  var o = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (o) return (o = o.call(t)).next.bind(o);
  if (Array.isArray(t) || (o = p(t)) || n && t && "number" == typeof t.length) {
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
function p(t, n) {
  if (t) {
    if ("string" == typeof t) return y(t, n);
    var o = Object.prototype.toString.call(t).slice(8, -1);
    return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? y(t, n) : void 0;
  }
}
function y(t, n) {
  (null == n || n > t.length) && (n = t.length);
  for (var o = 0, u = new Array(n); o < n; o++) u[o] = t[o];
  return u;
}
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
Object.defineProperty(e, '__esModule', {
  value: !0
});
var w = function (t) {
    c(y, t);
    var v,
      l,
      p = (v = y, l = h(), function () {
        var t,
          n = s(v);
        if (l) {
          var o = s(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return f(this, t);
      });
    function y(t) {
      var o;
      n(this, y);
      var c = y.format(t);
      o = p.call(this, c);
      var f = t.data,
        s = t.path,
        v = t.value,
        l = t.reason,
        h = t.type,
        w = t.errors,
        b = void 0 === w ? [] : w;
      return o.data = f, o.path = s, o.value = v, o.reason = l, o.type = h, o.errors = b, b.length || b.push(u(o)), Error.captureStackTrace ? Error.captureStackTrace(u(o), o.constructor) : o.stack = new Error().stack, o;
    }
    return o(y, null, [{
      key: "format",
      value: function (t) {
        var n = t.type,
          o = t.path,
          u = t.value;
        return "Expected a value of type `" + n + "`" + (o.length ? " for `" + o.join('.') + "`" : '') + " but received `" + JSON.stringify(u) + "`.";
      }
    }]), y;
  }(v(TypeError)),
  b = Object.prototype.toString,
  j = function (t) {
    if (void 0 === t) return 'undefined';
    if (null === t) return 'null';
    var n = typeof t;
    if ('boolean' === n) return 'boolean';
    if ('string' === n) return 'string';
    if ('number' === n) return 'number';
    if ('symbol' === n) return 'symbol';
    if ('function' === n) return O(t) ? 'generatorfunction' : 'function';
    if (I(t)) return 'array';
    if (R(t)) return 'buffer';
    if (x(t)) return 'arguments';
    if (k(t)) return 'date';
    if (S(t)) return 'error';
    if (A(t)) return 'regexp';
    switch (E(t)) {
      case 'Symbol':
        return 'symbol';
      case 'Promise':
        return 'promise';
      case 'WeakMap':
        return 'weakmap';
      case 'WeakSet':
        return 'weakset';
      case 'Map':
        return 'map';
      case 'Set':
        return 'set';
      case 'Int8Array':
        return 'int8array';
      case 'Uint8Array':
        return 'uint8array';
      case 'Uint8ClampedArray':
        return 'uint8clampedarray';
      case 'Int16Array':
        return 'int16array';
      case 'Uint16Array':
        return 'uint16array';
      case 'Int32Array':
        return 'int32array';
      case 'Uint32Array':
        return 'uint32array';
      case 'Float32Array':
        return 'float32array';
      case 'Float64Array':
        return 'float64array';
    }
    if (_(t)) return 'generator';
    switch (n = b.call(t)) {
      case '[object Object]':
        return 'object';
      case '[object Map Iterator]':
        return 'mapiterator';
      case '[object Set Iterator]':
        return 'setiterator';
      case '[object String Iterator]':
        return 'stringiterator';
      case '[object Array Iterator]':
        return 'arrayiterator';
    }
    return n.slice(8, -1).toLowerCase().replace(/\s/g, '');
  };
function E(t) {
  return t.constructor ? t.constructor.name : null;
}
function I(t) {
  return Array.isArray ? Array.isArray(t) : t instanceof Array;
}
function S(t) {
  return t instanceof Error || 'string' == typeof t.message && t.constructor && 'number' == typeof t.constructor.stackTraceLimit;
}
function k(t) {
  return t instanceof Date || 'function' == typeof t.toDateString && 'function' == typeof t.getDate && 'function' == typeof t.setDate;
}
function A(t) {
  return t instanceof RegExp || 'string' == typeof t.flags && 'boolean' == typeof t.ignoreCase && 'boolean' == typeof t.multiline && 'boolean' == typeof t.global;
}
function O(t, n) {
  return 'GeneratorFunction' === E(t);
}
function _(t) {
  return 'function' == typeof t.throw && 'function' == typeof t.return && 'function' == typeof t.next;
}
function x(t) {
  try {
    if ('number' == typeof t.length && 'function' == typeof t.callee) return !0;
  } catch (t) {
    if (-1 !== t.message.indexOf('callee')) return !0;
  }
  return !1;
}
function R(t) {
  return !(!t.constructor || 'function' != typeof t.constructor.isBuffer) && t.constructor.isBuffer(t);
}
var T = '@@__STRUCT__@@',
  M = '@@__KIND__@@';
function N(t) {
  return !(!t || !t[T]);
}
function P(t, n) {
  return 'function' == typeof t ? t(n) : t;
}
var U = Object.assign || function (t) {
    for (var n = 1; n < arguments.length; n++) {
      var o = arguments[n];
      for (var u in o) Object.prototype.hasOwnProperty.call(o, u) && (t[u] = o[u]);
    }
    return t;
  },
  C = function t(o, u, c) {
    n(this, t), this.name = o, this.type = u, this.validate = c;
  };
function D(t, n, o) {
  if (N(t)) return t[M];
  if (t instanceof C) return t;
  switch (j(t)) {
    case 'array':
      return t.length > 1 ? G(t, n, o) : F(t, n, o);
    case 'function':
      return z(t, n, o);
    case 'object':
      return J(t, n, o);
    case 'string':
      var u,
        c = !0;
      if (t.endsWith('?') && (c = !1, t = t.slice(0, -1)), t.includes('|')) u = K(t.split(/\s*\|\s*/g), n, o);else if (t.includes('&')) {
        u = $(t.split(/\s*&\s*/g), n, o);
      } else u = L(t, n, o);
      return c || (u = W(u, void 0, o)), u;
  }
  throw new Error("Invalid schema: " + t);
}
function B(t, n, o) {
  if ('array' !== j(t)) throw new Error("Invalid schema: " + t);
  var u = t.map(function (t) {
    try {
      return JSON.stringify(t);
    } catch (n) {
      return String(t);
    }
  }).join(' | ');
  return new C('enum', u, function () {
    var o = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : P(n);
    return t.includes(o) ? [void 0, o] : [{
      data: o,
      path: [],
      value: o,
      type: u
    }];
  });
}
function z(t, n, o) {
  if ('function' !== j(t)) throw new Error("Invalid schema: " + t);
  return new C('function', "<function>", function () {
    var o,
      u = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : P(n),
      c = arguments.length > 1 ? arguments[1] : void 0,
      f = t(u, c),
      s = {
        path: [],
        reason: null
      };
    switch (j(f)) {
      case 'boolean':
        o = f;
        break;
      case 'string':
        o = !1, s.reason = f;
        break;
      case 'object':
        o = !1, s = U({}, s, f);
        break;
      default:
        throw new Error("Invalid result: " + f);
    }
    return o ? [void 0, u] : [U({
      type: "<function>",
      value: u,
      data: u
    }, s)];
  });
}
function F(n, o, u) {
  if ('array' !== j(n) || 1 !== n.length) throw new Error("Invalid schema: " + n);
  var c = L('array', void 0, u),
    f = D(n[0], void 0, u),
    s = "[" + f.type + "]";
  return new C('list', s, function () {
    var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : P(o),
      u = c.validate(n),
      v = t(u, 2),
      l = v[0],
      p = v[1];
    if (l) return l.type = s, [l];
    n = p;
    for (var y = [], h = [], w = function (o) {
        var u = n[o],
          c = f.validate(u),
          s = t(c, 2),
          v = s[0],
          l = s[1];
        if (v) return (v.errors || [v]).forEach(function (t) {
          t.path = [o].concat(t.path), t.data = n, y.push(t);
        }), "continue";
        h[o] = l;
      }, b = 0; b < n.length; b++) w(b);
    return y.length ? [U({}, y[0], {
      errors: y
    })] : [void 0, h];
  });
}
function J(n, o, u) {
  if ('object' !== j(n)) throw new Error("Invalid schema: " + n);
  var c = L('object', void 0, u),
    f = [],
    s = {};
  for (var v in n) {
    f.push(v);
    var l = D(n[v], void 0, u);
    s[v] = l;
  }
  var p = "{" + f.join() + "}";
  return new C('object', p, function () {
    var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : P(o),
      u = c.validate(n),
      f = t(u, 1)[0];
    if (f) return f.type = p, [f];
    var v = [],
      l = {},
      y = Object.keys(n),
      h = Object.keys(s);
    return new Set(y.concat(h)).forEach(function (u) {
      var c = n[u],
        f = s[u];
      if (void 0 === c && (c = P(o && o[u], n)), f) {
        var p = f.validate(c, n),
          y = t(p, 2),
          h = y[0],
          w = y[1];
        h ? (h.errors || [h]).forEach(function (t) {
          t.path = [u].concat(t.path), t.data = n, v.push(t);
        }) : (u in n || void 0 !== w) && (l[u] = w);
      } else {
        var b = {
          data: n,
          path: [u],
          value: c
        };
        v.push(b);
      }
    }), v.length ? [U({}, v[0], {
      errors: v
    })] : [void 0, l];
  });
}
function W(t, n, o) {
  return K([t, 'undefined'], n, o);
}
function L(n, o, u) {
  if ('string' !== j(n)) throw new Error("Invalid schema: " + n);
  var c = u.types[n];
  if ('function' !== j(c)) throw new Error("Invalid type: " + n);
  var f = z(c, o),
    s = n;
  return new C('scalar', s, function (n) {
    var o = f.validate(n),
      u = t(o, 2),
      c = u[0],
      v = u[1];
    return c ? (c.type = s, [c]) : [void 0, v];
  });
}
function G(n, o, u) {
  if ('array' !== j(n)) throw new Error("Invalid schema: " + n);
  var c = n.map(function (t) {
      return D(t, void 0, u);
    }),
    f = L('array', void 0, u),
    s = "[" + c.map(function (t) {
      return t.type;
    }).join() + "]";
  return new C('tuple', s, function () {
    var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : P(o),
      u = f.validate(n),
      v = t(u, 1)[0];
    if (v) return v.type = s, [v];
    for (var l = [], p = [], y = Math.max(n.length, c.length), h = function (o) {
        var u = c[o],
          f = n[o];
        if (!u) {
          var s = {
            data: n,
            path: [o],
            value: f
          };
          return p.push(s), "continue";
        }
        var v = u.validate(f),
          y = t(v, 2),
          h = y[0],
          w = y[1];
        if (h) return (h.errors || [h]).forEach(function (t) {
          t.path = [o].concat(t.path), t.data = n, p.push(t);
        }), "continue";
        l[o] = w;
      }, w = 0; w < y; w++) h(w);
    return p.length ? [U({}, p[0], {
      errors: p
    })] : [void 0, l];
  });
}
function K(n, o, u) {
  if ('array' !== j(n)) throw new Error("Invalid schema: " + n);
  var c = n.map(function (t) {
      return D(t, void 0, u);
    }),
    f = c.map(function (t) {
      return t.type;
    }).join(' | ');
  return new C('union', f, function () {
    for (var n, u = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : P(o), s = [], v = l(c); !(n = v()).done;) {
      var p = n.value.validate(u),
        y = t(p, 2),
        h = y[0],
        w = y[1];
      if (!h) return [void 0, w];
      s.push(h);
    }
    return s[0].type = f, s;
  });
}
function $(n, o, u) {
  if ('array' !== j(n)) throw new Error("Invalid schema: " + n);
  var c = n.map(function (t) {
      return D(t, void 0, u);
    }),
    f = c.map(function (t) {
      return t.type;
    }).join(' & ');
  return new C('intersection', f, function () {
    for (var n, u = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : P(o), s = l(c); !(n = s()).done;) {
      var v = n.value.validate(u),
        p = t(v, 2),
        y = p[0],
        h = p[1];
      if (y) return y.type = f, [y];
      u = h;
    }
    return [void 0, u];
  });
}
var q = {
    any: D,
    dict: function (n, o, u) {
      if ('array' !== j(n) || 2 !== n.length) throw new Error("Invalid schema: " + n);
      var c = L('object', void 0, u),
        f = D(n[0], void 0, u),
        s = D(n[1], void 0, u),
        v = "dict<" + f.type + "," + s.type + ">";
      return new C('dict', v, function (n) {
        var u = P(o);
        n = u ? U({}, u, n) : n;
        var l = c.validate(n),
          p = t(l, 1)[0];
        if (p) return p.type = v, [p];
        var y = {},
          h = [],
          w = function (o) {
            var u = n[o],
              c = f.validate(o),
              v = t(c, 2),
              l = v[0],
              p = v[1];
            if (l) return (l.errors || [l]).forEach(function (t) {
              t.path = [o].concat(t.path), t.data = n, h.push(t);
            }), b = o, "continue";
            o = p;
            var w = s.validate(u),
              j = t(w, 2),
              E = j[0],
              I = j[1];
            if (E) return (E.errors || [E]).forEach(function (t) {
              t.path = [o].concat(t.path), t.data = n, h.push(t);
            }), b = o, "continue";
            y[o] = I, b = o;
          };
        for (var b in n) w(b);
        return h.length ? [U({}, h[0], {
          errors: h
        })] : [void 0, y];
      });
    },
    enum: B,
    enums: function (t, n, o) {
      return F([B(t, void 0)], n, o);
    },
    function: z,
    instance: function (t, n, o) {
      var u = "instance<" + t.name + ">";
      return new C('instance', u, function () {
        var o = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : P(n);
        return o instanceof t ? [void 0, o] : [{
          data: o,
          path: [],
          value: o,
          type: u
        }];
      });
    },
    interface: function (n, o, u) {
      if ('object' !== j(n)) throw new Error("Invalid schema: " + n);
      var c = L('object', void 0, u),
        f = [],
        s = {};
      for (var v in n) {
        f.push(v);
        var l = D(n[v], void 0, u);
        s[v] = l;
      }
      var p = "{" + f.join() + "}";
      return new C('interface', p, function () {
        var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : P(o),
          u = c.validate(n),
          f = t(u, 1)[0];
        if (f) return f.type = p, [f];
        var v = [],
          l = n,
          y = function (u) {
            var c = n[u],
              f = s[u];
            void 0 === c && (c = P(o && o[u], n));
            var p = f.validate(c, n),
              y = t(p, 2),
              h = y[0],
              w = y[1];
            if (h) return (h.errors || [h]).forEach(function (t) {
              t.path = [u].concat(t.path), t.data = n, v.push(t);
            }), "continue";
            (u in n || void 0 !== w) && (l[u] = w);
          };
        for (var h in s) y(h);
        return v.length ? [U({}, v[0], {
          errors: v
        })] : [void 0, l];
      });
    },
    lazy: function (t, n, o) {
      if ('function' !== j(t)) throw new Error("Invalid schema: " + t);
      var u, c;
      return u = new C('lazy', "lazy...", function (n) {
        return c = t(), u.name = c.kind, u.type = c.type, u.validate = c.validate, u.validate(n);
      });
    },
    list: F,
    literal: function (t, n, o) {
      var u = "literal: " + JSON.stringify(t);
      return new C('literal', u, function () {
        var o = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : P(n);
        return o === t ? [void 0, o] : [{
          data: o,
          path: [],
          value: o,
          type: u
        }];
      });
    },
    object: J,
    optional: W,
    partial: function (n, o, u) {
      if ('object' !== j(n)) throw new Error("Invalid schema: " + n);
      var c = L('object', void 0, u),
        f = [],
        s = {};
      for (var v in n) {
        f.push(v);
        var l = D(n[v], void 0, u);
        s[v] = l;
      }
      var p = "{" + f.join() + ",...}";
      return new C('partial', p, function () {
        var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : P(o),
          u = c.validate(n),
          f = t(u, 1)[0];
        if (f) return f.type = p, [f];
        var v = [],
          l = {},
          y = function (u) {
            var c = n[u],
              f = s[u];
            void 0 === c && (c = P(o && o[u], n));
            var p = f.validate(c, n),
              y = t(p, 2),
              h = y[0],
              w = y[1];
            if (h) return (h.errors || [h]).forEach(function (t) {
              t.path = [u].concat(t.path), t.data = n, v.push(t);
            }), "continue";
            (u in n || void 0 !== w) && (l[u] = w);
          };
        for (var h in s) y(h);
        return v.length ? [U({}, v[0], {
          errors: v
        })] : [void 0, l];
      });
    },
    scalar: L,
    tuple: G,
    union: K,
    intersection: $,
    dynamic: function (n, o, u) {
      if ('function' !== j(n)) throw new Error("Invalid schema: " + n);
      return new C('dynamic', 'dynamic...', function () {
        var u = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : P(o),
          c = arguments.length > 1 ? arguments[1] : void 0,
          f = n(u, c);
        if ('function' !== j(f)) throw new Error("Invalid schema: " + f);
        var s = f.validate(u),
          v = t(s, 2),
          l = v[0],
          p = v[1];
        return l ? [l] : [void 0, p];
      });
    }
  },
  H = {
    any: function (t) {
      return void 0 !== t;
    }
  };
function Q() {
  var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    o = U({}, H, n.types || {});
  function u(n, u) {
    var c = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    N(n) && (n = n.schema);
    var f = q.any(n, u, U({}, c, {
      types: o
    }));
    function s(t) {
      if (this instanceof s) throw new Error('Invalid `new` keyword!');
      return s.assert(t);
    }
    return Object.defineProperty(s, T, {
      value: !0
    }), Object.defineProperty(s, M, {
      value: f
    }), s.kind = f.name, s.type = f.type, s.schema = n, s.defaults = u, s.options = c, s.assert = function (n) {
      var o = f.validate(n),
        u = t(o, 2),
        c = u[0],
        s = u[1];
      if (c) throw new w(c);
      return s;
    }, s.test = function (n) {
      var o = f.validate(n);
      return !t(o, 1)[0];
    }, s.validate = function (n) {
      var o = f.validate(n),
        u = t(o, 2),
        c = u[0],
        s = u[1];
      return c ? [new w(c)] : [void 0, s];
    }, s;
  }
  return Object.keys(q).forEach(function (t) {
    var n = q[t];
    u[t] = function (t, c, f) {
      return u(n(t, c, U({}, f, {
        types: o
      })), c, f);
    };
  }), u;
}
['arguments', 'array', 'boolean', 'buffer', 'error', 'float32array', 'float64array', 'function', 'generatorfunction', 'int16array', 'int32array', 'int8array', 'map', 'null', 'number', 'object', 'promise', 'regexp', 'set', 'string', 'symbol', 'uint16array', 'uint32array', 'uint8array', 'uint8clampedarray', 'undefined', 'weakmap', 'weakset'].forEach(function (t) {
  H[t] = function (n) {
    return j(n) === t;
  };
}), H.date = function (t) {
  return 'date' === j(t) && !isNaN(t);
};
var V = Q();
e.struct = V, e.superstruct = Q, e.isStruct = N, e.StructError = w;
}
