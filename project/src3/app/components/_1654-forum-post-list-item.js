/*!
 * module 1654
 * deps: []
 */
export default function __module_1654__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var o = t(r(d[1])),
    n = t(r(d[2])),
    l = t(r(d[3])),
    c = t(r(d[4])),
    s = t(r(d[5])),
    u = L(r(d[6])),
    f = r(d[7]),
    p = t(r(d[8])),
    h = t(r(d[9])),
    y = r(d[10]),
    v = L(r(d[11])),
    b = L(r(d[12])),
    k = r(d[13]),
    w = r(d[14]),
    x = t(r(d[15])),
    E = r(d[16]),
    T = t(r(d[17]));
  function D(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (D = function (A) {
      return A ? z : q;
    })(j);
  }
  function L(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = D(q);
    if (z && z.has(j)) return z.get(j);
    var A = {},
      B = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var F in j)
      if ("default" !== F && Object.prototype.hasOwnProperty.call(j, F)) {
        var G = B ? Object.getOwnPropertyDescriptor(j, F) : null;
        G && (G.get || G.set) ? Object.defineProperty(A, F, G) : (A[F] = j[F]);
      }
    return (A.default = j), z && z.set(j, A), A;
  }
  function S() {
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
  var V = (function (j) {
      l.default(B, j);
      var q,
        z,
        A =
          ((q = B),
          (z = S()),
          function () {
            var F,
              G = s.default(q);
            if (z) {
              var H = s.default(this).constructor;
              F = Reflect.construct(G, arguments, H);
            } else F = G.apply(this, arguments);
            return c.default(this, F);
          });
      function B() {
        var F, G, H;
        o.default(this, B);
        for (var I = arguments.length, J = new Array(I), K = 0; K < I; K++)
          J[K] = arguments[K];
        return (
          ((H = A.call.apply(A, [this].concat(J))).state = {
            voteLoading: false,
            isLiked: null != (F = H.props.item.liked) && F,
            likeCount: null != (G = H.props.item.likes) ? G : 0,
            isVisible: false,
            spoiled: H.props.item.spoiler,
          }),
          (H.votingComment = function () {
            var M = H.props,
              N = M.vote,
              O = M.item;
            H.setState(
              {
                voteLoading: true,
              },
              function () {
                N(
                  b.API_COMMENT_VOTE,
                  {
                    c_id: O.CID,
                  },
                  true
                );
              }
            );
          }),
          H
        );
      }
      return (
        n.default(B, [
          {
            key: "componentDidUpdate",
            value: function (F, G) {
              if (
                true === F.Forum.isVoteLoading &&
                false === this.props.Forum.isVoteLoading &&
                true === this.state.voteLoading
              ) {
                var H = this.props.Forum,
                  I = 200 === H.voteData.code ? H.voteData.data.msg : H.voteData.errorMsg,
                  J = 200 !== H.voteData.code ? "danger" : "success",
                  K = {
                    duration: 3000,
                    style: {
                      padding: 0,
                      zIndex: 9999,
                    },
                    textStyle: {
                      fontSize: 16,
                    },
                    type: J,
                  },
                  M = {
                    voteLoading: false,
                    isLiked: "success" === J,
                  };
                "1" === H.voteData.data.status &&
                  (M.likeCount = parseInt(this.state.likeCount) + 1),
                  this.setState(M),
                  g.toastTop.show(I, K);
              }
            },
          },
          {
            key: "render",
            value: function () {
              var F = this,
                G = this.props,
                H = G.item,
                I = G.isReply,
                J = G.hideAvatar,
                K = G.avatarBasePath,
                M = G.Setting,
                N = this.state,
                O = N.isVisible,
                P = N.active,
                Q = "1" === g.darkMode ? y.colors.textPrimaryDark : "black",
                U = {
                  img: {
                    height: "auto",
                  },
                  p: {
                    color: "" + Q,
                  },
                  span: {
                    color: "" + Q,
                  },
                  body: {
                    backgroundColor:
                      "" + ("1" === g.darkMode ? y.colors.backgroundDark : "white"),
                  },
                };
              return u.default.createElement(
                f.View,
                {
                  style: [
                    R.container,
                    "1" === g.darkMode
                      ? {
                          backgroundColor: y.colors.backgroundDark,
                        }
                      : {},
                  ],
                },
                u.default.createElement(
                  f.View,
                  {
                    style: {
                      flexDirection: "row",
                    },
                  },
                  J && true === J
                    ? u.default.createElement(u.default.Fragment, null)
                    : u.default.createElement(
                        f.View,
                        {
                          style: {
                            marginRight: 10,
                          },
                        },
                        u.default.createElement(f.Image, {
                          style: I ? R.replyAvatar : R.avatar,
                          source: {
                            uri: K + H.photo,
                          },
                        }),
                        u.default.createElement(
                          f.Text,
                          {
                            style: R.blockHeaderLevel,
                          },
                          "Lv.",
                          H.expinfo.level
                        )
                      ),
                  u.default.createElement(
                    f.View,
                    {
                      style: R.block,
                    },
                    u.default.createElement(
                      f.View,
                      {
                        style: R.blockHeader,
                      },
                      u.default.createElement(
                        f.View,
                        {
                          style: R.blockHeaderInfo,
                        },
                        u.default.createElement(
                          f.View,
                          {
                            style: {
                              flexDirection: "row",
                              marginBottom: 5,
                            },
                          },
                          u.default.createElement(
                            f.Text,
                            {
                              style: R.blockHeaderUsername,
                            },
                            H.username
                          ),
                          u.default.createElement(
                            f.Text,
                            {
                              style: R.blockHeaderTitle,
                            },
                            " · " + H.expinfo.level_name
                          )
                        ),
                        u.default.createElement(
                          f.View,
                          {
                            style: {
                              width: "100%",
                              flexDirection: "row",
                              marginBottom: 5,
                              alignItems: "center",
                            },
                          },
                          u.default.createElement(
                            f.View,
                            {
                              style: {
                                flexDirection: "row",
                                marginRight: "auto",
                              },
                            },
                            H.expinfo.badges &&
                              H.expinfo.badges.slice(0, 5).map(function (W, X) {
                                return u.default.createElement(
                                  f.View,
                                  {
                                    key: X,
                                    style: {
                                      position: "relative",
                                    },
                                  },
                                  u.default.createElement(
                                    f.TouchableWithoutFeedback,
                                    {
                                      onPress: function () {
                                        F.setState({
                                          isVisible: true,
                                          active: W.id,
                                        });
                                      },
                                    },
                                    u.default.createElement(h.default, {
                                      source: {
                                        uri: M.info.img_host + W.content,
                                      },
                                      style: {
                                        width: 25,
                                        height: 25,
                                        alignSelf: "center",
                                        marginRight: 10,
                                      },
                                    })
                                  ),
                                  u.default.createElement(
                                    f.View,
                                    {
                                      style: {
                                        position: "absolute",
                                        left: 26,
                                        top: 26,
                                      },
                                    },
                                    O &&
                                      P === W.id &&
                                      u.default.createElement(
                                        f.Text,
                                        {
                                          style: {
                                            width: "100%",
                                            paddingHorizontal: 7,
                                            fontSize: 14,
                                            height: 25,
                                            color: "white",
                                            borderWidth: 1,
                                            borderColor: "black",
                                            borderRadius: 7,
                                            borderTopLeftRadius: 0,
                                            backgroundColor: "#232323",
                                            overflow: "hidden",
                                            fontWeight: "bold",
                                          },
                                        },
                                        W.name
                                      )
                                  )
                                );
                              })
                          ),
                          u.default.createElement(
                            f.Text,
                            {
                              style: {
                                color: "#777",
                                marginLeft: "auto",
                                fontSize: 12,
                                fontWeight: "bold",
                              },
                            },
                            H.addtime
                          )
                        )
                      )
                    ),
                    "1" === this.state.spoiled &&
                      u.default.createElement(T.default, {
                        source: {
                          html: "<span>" + H.content + "</span>",
                        },
                        contentWidth: x.default.window.width,
                        tagsStyles: U,
                      }),
                    "2" === this.state.spoiled &&
                      u.default.createElement(
                        f.Text,
                        {
                          style: [
                            R.blockContent,
                            "1" === g.darkMode
                              ? {
                                  color: y.colors.primary,
                                }
                              : {},
                          ],
                        },
                        E.lang("此篇評論有劇透")
                      ),
                    u.default.createElement(
                      f.View,
                      {
                        style: {
                          flexDirection: "row",
                          marginTop: 10,
                        },
                      },
                      "2" === this.state.spoiled &&
                        u.default.createElement(
                          f.Text,
                          {
                            style: {
                              zIndex: 0,
                              color: y.colors.secondary,
                            },
                            onPress: function () {
                              F.setState({
                                spoiled: "1",
                              });
                            },
                          },
                          E.lang("我還是想看")
                        ),
                      "1" === this.state.spoiled &&
                        u.default.createElement(
                          f.TouchableOpacity,
                          {
                            onPress: this.votingComment,
                          },
                          u.default.createElement(
                            f.View,
                            {
                              style: {
                                flexDirection: "row",
                                top: 4,
                              },
                            },
                            this.state.isLiked
                              ? u.default.createElement(p.default, {
                                  name: "heart",
                                  solid: true,
                                  color: "red",
                                })
                              : u.default.createElement(p.default, {
                                  name: "heart",
                                  solid: true,
                                  color: y.colors.secondary,
                                }),
                            u.default.createElement(
                              f.Text,
                              {
                                style: {
                                  color: this.state.voteLoading
                                    ? y.colors.primary
                                    : "#6d6d6d",
                                  paddingLeft: 5,
                                  position: "relative",
                                  top: -4,
                                  marginRight: "auto",
                                },
                              },
                              this.state.likeCount
                            ),
                            this.state.voteLoading &&
                              u.default.createElement(f.ActivityIndicator, {
                                size: "small",
                                color: y.colors.secondary,
                              })
                          )
                        ),
                      "" !== H.name &&
                        H.name &&
                        u.default.createElement(
                          f.TouchableOpacity,
                          {
                            style: {
                              marginLeft: "auto",
                              maxWidth: 0.5 * x.default.window.width,
                            },
                            onPress: function () {
                              return v.navigate("Detail", {
                                id: H.AID,
                              });
                            },
                          },
                          u.default.createElement(
                            f.Text,
                            {
                              style: R.comicTitle,
                              numberOfLines: 1,
                            },
                            H.name
                          )
                        )
                    )
                  )
                )
              );
            },
          },
        ]),
        B
      );
    })(u.Component),
    C = k.connect(
      function (j) {
        var q = j.Setting;
        return {
          Forum: j.Forum,
          Setting: q,
        };
      },
      {
        vote: w.vote,
      }
    )(V);
  e.default = C;
  var R = f.StyleSheet.create({
    container: {
      paddingTop: 10,
      paddingBottom: 10,
      paddingLeft: 15,
      paddingRight: 5,
      backgroundColor: "white",
    },
    comicTitle: {
      fontSize: 12,
      paddingRight: 10,
      color: "#7F7F7F",
      textAlign: "right",
    },
    replyAvatar: {
      width: 30,
      height: 30,
      borderRadius: 30,
      marginRight: 10,
      marginTop: 10,
      marginLeft: 30,
      position: "relative",
      top: -10,
    },
    avatar: {
      width: 50,
      height: 50,
      borderRadius: 50,
      marginTop: 10,
      position: "relative",
      backgroundColor: "white",
      top: -10,
    },
    block: {
      flex: 1,
      flexDirection: "column",
    },
    blockHeader: {
      flex: 1,
      flexDirection: "row",
      justifyContent: "space-between",
      paddingRight: 10,
      zIndex: 10,
    },
    blockHeaderInfo: {
      flexDirection: "column",
    },
    blockHeaderUsername: {
      fontSize: 13,
      color: y.colors.secondary,
      fontWeight: "bold",
    },
    blockHeaderTitle: {
      fontSize: 13,
      color: "#777",
    },
    blockHeaderLevel: {
      fontSize: 13,
      textAlign: "center",
      color: "#777",
    },
    blockHeaderDate: {
      fontSize: 13,
      color: "#7F7F7F",
    },
    blockContent: {
      fontSize: 13,
      color: "#000",
      marginTop: 5,
      zIndex: 0,
    },
  });
}
