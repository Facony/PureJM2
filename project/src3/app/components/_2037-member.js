/*!
 * module 2037
 * deps: [1,155,156,157,159,162,55,2,410,1653,651,718]
 */
export default function __module_2037__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    u = t(r(d[3])),
    f = t(r(d[4])),
    l = t(r(d[5])),
    c = (function (j, k) {
      if (!k && j && j.__esModule) return j;
      if (null === j || ("object" != typeof j && "function" != typeof j))
        return {
          default: j,
        };
      var q = b(k);
      if (q && q.has(j)) return q.get(j);
      var x = {},
        z = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var A in j)
        if ("default" !== A && Object.prototype.hasOwnProperty.call(j, A)) {
          var B = z ? Object.getOwnPropertyDescriptor(j, A) : null;
          B && (B.get || B.set) ? Object.defineProperty(x, A, B) : (x[A] = j[A]);
        }
      (x.default = j), q && q.set(j, x);
      return x;
    })(r(d[6])),
    p = r(d[7]),
    s = r(d[8]),
    y = t(r(d[9])),
    h = r(d[10]),
    v = t(r(d[11]));
  function b(j) {
    if ("function" != typeof WeakMap) return null;
    var k = new WeakMap(),
      q = new WeakMap();
    return (b = function (x) {
      return x ? q : k;
    })(j);
  }
  function M() {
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
  var O = (function (j) {
      u.default(z, j);
      var k,
        q,
        x =
          ((k = z),
          (q = M()),
          function () {
            var A,
              B = l.default(k);
            if (q) {
              var C = l.default(this).constructor;
              A = Reflect.construct(B, arguments, C);
            } else A = B.apply(this, arguments);
            return f.default(this, A);
          });
      function z() {
        return n.default(this, z), x.apply(this, arguments);
      }
      return (
        o.default(z, [
          {
            key: "componentDidMount",
            value: function () {},
          },
          {
            key: "render",
            value: function () {
              var A = this.props.Member;
              return A.isLogin
                ? A.isLogin &&
                    c.default.createElement(y.default, {
                      scrollEnabled: false,
                      hideReplyInput: true,
                      hideFooter: true,
                      uid: A.isLogin ? A.memberInfo.uid : 0,
                      commentOpenModal: true,
                      isMemberSite: true,
                    })
                : c.default.createElement(
                    p.View,
                    {
                      style: {
                        flex: 1,
                        justifyContent: "center",
                        alignItems: "center",
                        height: 0.4 * v.default.window.height,
                        backgroundColor: "white",
                      },
                    },
                    c.default.createElement(
                      p.Text,
                      {
                        style: {
                          fontSize: 16,
                        },
                      },
                      h.lang("請先登入")
                    )
                  );
            },
          },
        ]),
        z
      );
    })(c.Component),
    w = s.connect(function (j) {
      return {
        Member: j.Member,
      };
    }, {})(O);
  e.default = w;
}
