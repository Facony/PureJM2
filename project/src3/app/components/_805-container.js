/*!
 * module 805
 * deps: [1,155,156,157,159,162,55,2,730,806,651,807]
 */
export default function __module_805__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    u = t(r(d[2])),
    l = t(r(d[3])),
    o = t(r(d[4])),
    f = t(r(d[5])),
    c = (function (j, k) {
      if (!k && j && j.__esModule) return j;
      if (null === j || ("object" != typeof j && "function" != typeof j))
        return {
          default: j,
        };
      var q = h(k);
      if (q && q.has(j)) return q.get(j);
      var w = {},
        x = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var z in j)
        if ("default" !== z && Object.prototype.hasOwnProperty.call(j, z)) {
          var A = x ? Object.getOwnPropertyDescriptor(j, z) : null;
          A && (A.get || A.set) ? Object.defineProperty(w, z, A) : (w[z] = j[z]);
        }
      (w.default = j), q && q.set(j, w);
      return w;
    })(r(d[6])),
    p = r(d[7]),
    s = t(r(d[8])),
    y = r(d[9]),
    v = r(d[10]);
  function h(j) {
    if ("function" != typeof WeakMap) return null;
    var k = new WeakMap(),
      q = new WeakMap();
    return (h = function (w) {
      return w ? q : k;
    })(j);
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
    } catch (j) {
      return false;
    }
  }
  var b = (function (j) {
    l.default(x, j);
    var k,
      q,
      w =
        ((k = x),
        (q = O()),
        function () {
          var z,
            A = f.default(k);
          if (q) {
            var B = f.default(this).constructor;
            z = Reflect.construct(A, arguments, B);
          } else z = A.apply(this, arguments);
          return o.default(this, z);
        });
    function x() {
      return n.default(this, x), w.apply(this, arguments);
    }
    return (
      u.default(x, [
        {
          key: "render",
          value: function () {
            var z = this.props.customStyle;
            return c.default.createElement(
              p.View,
              {
                style: [y.loadingStyle.container, z],
              },
              c.default.createElement(s.default, {
                source: r(d[11]),
                style: y.loadingStyle.img,
              }),
              c.default.createElement(
                p.Text,
                {
                  style: y.loadingStyle.title,
                },
                v.lang("加载中...")
              )
            );
          },
        },
      ]),
      x
    );
  })(c.Component);
  e.default = b;
}
