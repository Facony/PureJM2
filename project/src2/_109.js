/*!
 * module 109
 * deps: [8,12,13,21,110,30]
 */
export default function __module_109__(g,r,i,a,m,e,d) {
'use strict';

var u = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.parseInterpolation = B, e.parseComponentStack = E, e.parseLogBoxException = function (u) {
  var F = null != u.originalMessage ? u.originalMessage : 'Unknown',
    o = F.match(C);
  if (o) {
    var s = o.slice(1),
      D = (0, n.default)(s, 5),
      l = D[0],
      c = D[1],
      v = D[2],
      h = D[3],
      x = D[4];
    return {
      level: 'fatal',
      type: 'Metro Error',
      stack: [],
      isComponentError: !1,
      componentStack: [],
      codeFrame: {
        fileName: c,
        location: {
          row: parseInt(v, 10),
          column: parseInt(h, 10)
        },
        content: x
      },
      message: {
        content: l,
        substitutions: []
      },
      category: c + "-" + v + "-" + h
    };
  }
  var k = F.match(f);
  if (k) {
    var b = k.slice(1),
      S = (0, n.default)(b, 5),
      A = S[0],
      I = S[1],
      j = S[2],
      w = S[3],
      M = S[4];
    return {
      level: 'syntax',
      stack: [],
      isComponentError: !1,
      componentStack: [],
      codeFrame: {
        fileName: A,
        location: {
          row: parseInt(j, 10),
          column: parseInt(w, 10)
        },
        content: M
      },
      message: {
        content: I,
        substitutions: []
      },
      category: A + "-" + j + "-" + w
    };
  }
  var O = F.match(p);
  if (O) {
    var N = O.slice(1),
      T = (0, n.default)(N, 3),
      _ = T[0],
      L = T[1],
      U = T[2];
    return {
      level: 'syntax',
      stack: [],
      isComponentError: !1,
      componentStack: [],
      codeFrame: {
        fileName: _,
        location: null,
        content: U
      },
      message: {
        content: L,
        substitutions: []
      },
      category: _ + "-1-1"
    };
  }
  if (F.match(/^TransformError /)) return {
    level: 'syntax',
    stack: u.stack,
    isComponentError: u.isComponentError,
    componentStack: [],
    message: {
      content: F,
      substitutions: []
    },
    category: F
  };
  var P = u.componentStack;
  if (u.isFatal || u.isComponentError) return (0, t.default)({
    level: 'fatal',
    stack: u.stack,
    isComponentError: u.isComponentError,
    componentStack: null != P ? E(P) : []
  }, B([F]));
  if (null != P) return (0, t.default)({
    level: 'error',
    stack: u.stack,
    isComponentError: u.isComponentError,
    componentStack: E(P)
  }, B([F]));
  return (0, t.default)({
    level: 'error',
    stack: u.stack,
    isComponentError: u.isComponentError
  }, y([F]));
}, e.parseLogBoxLog = y;
var t = u(r(d[1])),
  n = u(r(d[2])),
  F = u(r(d[3])),
  o = u(r(d[4])),
  s = u(r(d[5]));
function D(u, t) {
  var n = "undefined" != typeof Symbol && u[Symbol.iterator] || u["@@iterator"];
  if (n) return (n = n.call(u)).next.bind(n);
  if (Array.isArray(u) || (n = l(u)) || t && u && "number" == typeof u.length) {
    n && (u = n);
    var F = 0;
    return function () {
      return F >= u.length ? {
        done: !0
      } : {
        done: !1,
        value: u[F++]
      };
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function l(u, t) {
  if (u) {
    if ("string" == typeof u) return c(u, t);
    var n = Object.prototype.toString.call(u).slice(8, -1);
    return "Object" === n && u.constructor && (n = u.constructor.name), "Map" === n || "Set" === n ? Array.from(u) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? c(u, t) : void 0;
  }
}
function c(u, t) {
  (null == t || t > u.length) && (t = u.length);
  for (var n = 0, F = new Array(t); n < t; n++) F[n] = u[n];
  return F;
}
var f = /^(?:TransformError )?(?:SyntaxError: |ReferenceError: )(.*): (.*) \((\d+):(\d+)\)\n\n([\s\S]+)/,
  p = /^(?:TransformError )?(?:(?:[\0-\t\x0B\f\x0E-\u2027\u202A-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])*):? (?:(?:[\0-\t\x0B\f\x0E-\u2027\u202A-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])*?)(\/(?:[\0-\t\x0B\f\x0E-\u2027\u202A-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])*): ((?:[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])+?)\n([ >]{2}[\t-\r 0-9\xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]+ \|(?:[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])+|\x1B(?:[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])+)/,
  C = /^(?:InternalError Metro has encountered an error:) ((?:[\0-\t\x0B\f\x0E-\u2027\u202A-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])*): ((?:[\0-\t\x0B\f\x0E-\u2027\u202A-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])*) \(([0-9]+):([0-9]+)\)\n\n((?:[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])+)/,
  v = o.default.BOM + '%s';
function B(u) {
  var t = [],
    n = [],
    o = [],
    l = (0, F.default)(u);
  if ('string' == typeof l[0]) {
    for (var c, f = String(l.shift()).split('%s'), p = f.length - 1, C = l.splice(0, p), B = '', E = '', y = 0, h = D(f); !(c = h()).done;) {
      var x = c.value;
      if (B += x, E += x, y < p) {
        if (y < C.length) {
          var k = 'string' == typeof C[y] ? C[y] : (0, s.default)(C[y]);
          o.push({
            length: k.length,
            offset: E.length
          }), B += v, E += k;
        } else o.push({
          length: 2,
          offset: E.length
        }), B += '%s', E += '%s';
        y++;
      }
    }
    t.push(B), n.push(E);
  }
  var b = l.map(function (u) {
    return 'string' == typeof u ? u : (0, s.default)(u);
  });
  return t.push.apply(t, (0, F.default)(b)), n.push.apply(n, (0, F.default)(b)), {
    category: t.join(' '),
    message: {
      content: n.join(' '),
      substitutions: o
    }
  };
}
function E(u) {
  return u.split(/\n {4}in /g).map(function (u) {
    if (!u) return null;
    var t = u.match(/(.*) \(at (.*\.js):([\d]+)\)/);
    if (!t) return null;
    var F = t.slice(1),
      o = (0, n.default)(F, 3),
      s = o[0],
      D = o[1],
      l = o[2];
    return {
      content: s,
      fileName: D,
      location: {
        column: -1,
        row: parseInt(l, 10)
      }
    };
  }).filter(Boolean);
}
function y(u) {
  var n = u[0],
    F = [],
    o = [];
  if ('string' == typeof n && '%s' === n.slice(-2) && u.length > 0) {
    var s = u[u.length - 1];
    'string' == typeof s && /\s{4}in/.test(s) && ((F = u.slice(0, -1))[0] = n.slice(0, -2), o = E(s));
  }
  if (0 === o.length) for (var l, c = D(u); !(l = c()).done;) {
    var f = l.value;
    if ('string' == typeof f && /\n {4}in /.exec(f)) {
      var p = f.indexOf('\n    in ');
      p > 0 && F.push(f.slice(0, p)), o = E(f);
    } else F.push(f);
  }
  return (0, t.default)({}, B(F), {
    componentStack: o
  });
}
}
