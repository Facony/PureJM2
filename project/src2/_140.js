/*!
 * module 140
 * deps: [8,12,25,26,36,38,35,141,142,143]
 */
export default function __module_140__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  u = t(r(d[1])),
  n = t(r(d[2])),
  f = t(r(d[3])),
  o = t(r(d[4])),
  c = t(r(d[5])),
  l = t(r(d[6])),
  s = t(r(d[7]));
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
var h = r(d[8]),
  p = r(d[9]);
function y(t) {
  var u = [];
  for (var n in t) u.push([n, t[n]]);
  return u;
}
var R = 1;
var k = function (t) {
  (0, o.default)(D, t);
  var h,
    k,
    q = (h = D, k = v(), function () {
      var t,
        u = (0, l.default)(h);
      if (k) {
        var n = (0, l.default)(this).constructor;
        t = Reflect.construct(u, arguments, n);
      } else t = u.apply(this, arguments);
      return (0, c.default)(this, t);
    });
  function D() {
    return (0, n.default)(this, D), q.call(this, s.default);
  }
  return (0, f.default)(D, [{
    key: "sendRequest",
    value: function (t, n, f, o, c, l, v, h, k, q) {
      var D = p(c);
      D && D.formData && (D.formData = D.formData.map(function (t) {
        return (0, u.default)({}, t, {
          headers: y(t.headers)
        });
      }));
      var b = R++;
      s.default.sendRequest(t, f, b, y(o), (0, u.default)({}, D, {
        trackingName: n
      }), l, v, h, q), k(b);
    }
  }, {
    key: "abortRequest",
    value: function (t) {
      s.default.abortRequest(t);
    }
  }, {
    key: "clearCookies",
    value: function (t) {
      s.default.clearCookies(t);
    }
  }]), D;
}(h);
m.exports = new k();

}
