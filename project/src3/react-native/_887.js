/*!
 * module 887
 * deps: [1,448,155,156,888,889]
 */
export default function __module_887__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.CSSProcessedProps = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  l = r(d[4]),
  f = t(r(d[5]));
function c(t, n) {
  var o = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (o) return (o = o.call(t)).next.bind(o);
  if (Array.isArray(t) || (o = s(t)) || n && t && "number" == typeof t.length) {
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
function s(t, n) {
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
var p = ['native', 'web'],
  v = ['text', 'block'],
  h = ['flow', 'retain'],
  b = function () {
    function t() {
      (0, o.default)(this, t), this.native = this.newCompatCategory(), this.web = this.newCompatCategory();
    }
    return (0, u.default)(t, [{
      key: "newCompatCategory",
      value: function () {
        return {
          block: {
            retain: l.emptyProps,
            flow: l.emptyProps
          },
          text: {
            retain: l.emptyProps,
            flow: l.emptyProps
          }
        };
      }
    }, {
      key: "withProperty",
      value: function (t, n, o) {
        var u = o.compatCategory,
          f = o.displayCategory,
          c = o.propagationCategory;
        if (null !== n) {
          var s = this[u][f][c];
          (0, l.isNotEmpty)(s) || (this[u][f][c] = {}), this[u][f][c][t] = n;
        }
        return this;
      }
    }, {
      key: "merge",
      value: function () {
        for (var o = this, u = arguments.length, s = new Array(u), y = 0; y < u; y++) s[y] = arguments[y];
        for (var b, w = s.filter(l.isNotEmpty), C = new t(), P = function (t) {
            for (var u, l = function (u) {
                for (var l, s = function (l) {
                    C[t][u][l] = (0, f.default)([o[t][u][l]].concat((0, n.default)(w.map(function (n) {
                      return n[t][u][l];
                    }))));
                  }, y = c(h); !(l = y()).done;) {
                  s(l.value);
                }
              }, s = c(v); !(u = s()).done;) {
              l(u.value);
            }
          }, S = c(p); !(b = S()).done;) {
          P(b.value);
        }
        return C;
      }
    }], [{
      key: "new",
      value: function () {
        return new t();
      }
    }]), t;
  }();
e.CSSProcessedProps = b;
}
