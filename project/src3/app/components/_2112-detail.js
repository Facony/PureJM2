/*!
 * module 2112
 * deps: [1,155,156,157,159,162,55,2,2048,729,1653,1657,825,410,2102,650,651]
 */
export default function __module_2112__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    c = t(r(d[3])),
    l = t(r(d[4])),
    u = t(r(d[5])),
    f = O(r(d[6])),
    s = r(d[7]),
    p = t(r(d[8])),
    h = r(d[9]),
    y = t(r(d[10])),
    v = t(r(d[11])),
    C = O(r(d[12])),
    b = r(d[13]),
    w = r(d[14]),
    D = r(d[15]),
    x = r(d[16]);
  function E(j) {
    if ("function" != typeof WeakMap) return null;
    var k = new WeakMap(),
      q = new WeakMap();
    return (E = function (z) {
      return z ? q : k;
    })(j);
  }
  function O(j, k) {
    if (!k && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var q = E(k);
    if (q && q.has(j)) return q.get(j);
    var z = {},
      A = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var F in j)
      if ("default" !== F && Object.prototype.hasOwnProperty.call(j, F)) {
        var G = A ? Object.getOwnPropertyDescriptor(j, F) : null;
        G && (G.get || G.set) ? Object.defineProperty(z, F, G) : (z[F] = j[F]);
      }
    return (z.default = j), q && q.set(j, z), z;
  }
  function R() {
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
  var T = (function (j) {
      c.default(A, j);
      var k,
        q,
        z =
          ((k = A),
          (q = R()),
          function () {
            var F,
              G = u.default(k);
            if (q) {
              var H = u.default(this).constructor;
              F = Reflect.construct(G, arguments, H);
            } else F = G.apply(this, arguments);
            return l.default(this, F);
          });
      function A() {
        var F;
        n.default(this, A);
        for (var G = arguments.length, H = new Array(G), I = 0; I < G; I++)
          H[I] = arguments[I];
        return (
          ((F = z.call.apply(z, [this].concat(H)))._renderHeader = function () {
            var J = F.props,
              K = J.Detail,
              L = J.Setting,
              M = K.detailList,
              N = L.info.img_host + "/media/albums/" + M.id + ".jpg";
            return f.default.createElement(
              s.View,
              {
                style: B.comicCard,
              },
              !K.isLoading &&
                f.default.createElement(s.Image, {
                  style: B.comicCardImage,
                  source: {
                    uri: N,
                  },
                }),
              !K.isLoading &&
                f.default.createElement(
                  s.View,
                  {
                    style: B.comicCardInfo,
                  },
                  f.default.createElement(
                    s.Text,
                    {
                      style: B.comicCardHeader,
                      numberOfLines: 2,
                    },
                    M.name
                  ),
                  f.default.createElement(
                    s.Text,
                    {
                      style: B.comicCardAuthor,
                    },
                    M.author
                  ),
                  f.default.createElement(
                    s.TouchableHighlight,
                    {
                      style: B.comicCardButton,
                      onPress: function () {
                        return C.navigate("Detail", {
                          id: M.id,
                        });
                      },
                    },
                    f.default.createElement(
                      s.Text,
                      {
                        style: B.comicCardButtonText,
                      },
                      x.lang("觀看漫畫")
                    )
                  )
                )
            );
          }),
          F
        );
      }
      return (
        o.default(A, [
          {
            key: "componentDidMount",
            value: function () {
              var F = this.props.detail,
                G = {};
              (G.id = this.props.route.params.aid), F(D.API_COMBIC_DETAIL, G, true);
            },
          },
          {
            key: "render",
            value: function () {
              var F = this.props.Detail;
              return f.default.createElement(
                s.View,
                {
                  style: B.container,
                },
                f.default.createElement(p.default, {
                  title: x.lang("回覆話題"),
                }),
                f.default.createElement(y.default, {
                  listHeaderComponent: this._renderHeader,
                  comments: null,
                  hideReplyInput: true,
                  hideFooter: true,
                }),
                !F.isLoading &&
                  f.default.createElement(v.default, {
                    aid: F.detailList.id,
                    placeholder: x.lang("給個回覆"),
                    icon: "reply",
                  })
              );
            },
          },
        ]),
        A
      );
    })(f.Component),
    _ = b.connect(
      function (j) {
        return {
          Detail: j.Detail,
          Setting: j.Setting,
        };
      },
      {
        detail: w.detail,
      }
    )(T);
  e.default = _;
  var B = s.StyleSheet.create({
    container: {
      flex: 1,
      flexDirection: "column",
      paddingTop: 35 + s.StatusBar.currentHeight,
      paddingBottom: 50,
    },
    comicCard: {
      padding: 8,
      backgroundColor: "white",
      borderRadius: 7,
      flexDirection: "row",
      marginLeft: 5,
      marginRight: 5,
      marginTop: 5,
    },
    comicCardImage: {
      width: 100,
      height: 150,
      borderRadius: 5,
    },
    comicCardInfo: {
      flex: 1,
      flexDirection: "column",
      paddingLeft: 8,
      justifyContent: "space-between",
    },
    comicCardHeader: {
      fontSize: 12,
      color: "#212121",
      paddingTop: 5,
    },
    comicCardAuthor: {
      fontSize: 12,
      color: "#7F7F7F",
    },
    comicCardButton: {
      flexDirection: "row",
    },
    comicCardButtonText: {
      paddingLeft: 15,
      paddingRight: 15,
      paddingTop: 10,
      paddingBottom: 10,
      borderRadius: 5,
      backgroundColor: h.colors.secondary,
      color: "white",
      fontSize: 13,
    },
  });
}
