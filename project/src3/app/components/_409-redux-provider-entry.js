/*!
 * module 409
 * deps: [1,155,156,157,159,162,55,410,439,656,582]
 */
export default function __module_409__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    u = t(r(d[2])),
    f = t(r(d[3])),
    o = t(r(d[4])),
    l = t(r(d[5])),
    c = (function (b, j) {
      if (!j && b && b.__esModule) return b;
      if (null === b || ("object" != typeof b && "function" != typeof b))
        return {
          default: b,
        };
      var k = v(j);
      if (k && k.has(b)) return k.get(b);
      var q = {},
        w = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var x in b)
        if ("default" !== x && Object.prototype.hasOwnProperty.call(b, x)) {
          var z = w ? Object.getOwnPropertyDescriptor(b, x) : null;
          z && (z.get || z.set) ? Object.defineProperty(q, x, z) : (q[x] = b[x]);
        }
      (q.default = b), k && k.set(b, q);
      return q;
    })(r(d[6])),
    p = r(d[7]),
    s = t(r(d[8])),
    y = t(r(d[9]));
  function v(b) {
    if ("function" != typeof WeakMap) return null;
    var j = new WeakMap(),
      k = new WeakMap();
    return (v = function (q) {
      return q ? k : j;
    })(b);
  }
  function O() {
    if ("undefined" == typeof Reflect || !Reflect.construct) return false;
    if (Reflect.construct.sham) return false;
    if ("function" == typeof Proxy) return true;
    try {
      return (
        Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})),
        true
      );
    } catch (b) {
      return false;
    }
  }
  r(d[10]);
  var h = (function (b) {
    f.default(w, b);
    var j,
      k,
      q =
        ((j = w),
        (k = O()),
        function () {
          var x,
            z = l.default(j);
          if (k) {
            var A = l.default(this).constructor;
            x = Reflect.construct(z, arguments, A);
          } else x = z.apply(this, arguments);
          return o.default(this, x);
        });
    function w() {
      return n.default(this, w), q.apply(this, arguments);
    }
    return (
      u.default(w, [
        {
          key: "render",
          value: function () {
            return c.default.createElement(
              p.Provider,
              {
                store: y.default,
              },
              c.default.createElement(s.default, null)
            );
          },
        },
      ]),
      w
    );
  })(c.Component);
  e.default = h;
}
