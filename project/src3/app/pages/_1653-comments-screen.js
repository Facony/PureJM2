/*!
 * module 1653
 * deps: []
 */
export default function __module_1653__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    l = t(r(d[3])),
    s = t(r(d[4])),
    u = t(r(d[5])),
    c = O(r(d[6])),
    f = r(d[7]),
    p = t(r(d[8])),
    h = O(r(d[9])),
    y = t(r(d[10])),
    E = t(r(d[11])),
    L = t(r(d[12])),
    b = O(r(d[13])),
    R = r(d[14]),
    M = r(d[15]),
    v = t(r(d[16])),
    C = t(r(d[17])),
    S = t(r(d[18])),
    I = t(r(d[19])),
    k = r(d[20]),
    T = r(d[21]);
  function D(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (D = function (A) {
      return A ? z : q;
    })(j);
  }
  function O(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = D(q);
    if (z && z.has(j)) return z.get(j);
    var A = {},
      B = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var G in j)
      if ("default" !== G && Object.prototype.hasOwnProperty.call(j, G)) {
        var H = B ? Object.getOwnPropertyDescriptor(j, G) : null;
        H && (H.get || H.set) ? Object.defineProperty(A, G, H) : (A[G] = j[G]);
      }
    return (A.default = j), z && z.set(j, A), A;
  }
  function x() {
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
  var F = (function (j) {
      l.default(B, j);
      var q,
        z,
        A =
          ((q = B),
          (z = x()),
          function () {
            var G,
              H = u.default(q);
            if (z) {
              var J = u.default(this).constructor;
              G = Reflect.construct(H, arguments, J);
            } else G = H.apply(this, arguments);
            return s.default(this, G);
          });
      function B(G) {
        var H;
        return (
          n.default(this, B),
          ((H = A.call(this, G)).toggleLoginModal = function () {
            H.setState({
              isLoginModalVisible: !H.state.isLoginModalVisible,
            });
          }),
          (H._renderItem = function (J) {
            var K = J.item,
              N = J.index,
              P = H.props,
              Q = P.hideReplyInput,
              U = P.commentOpenModal,
              V = P.Setting,
              W = P.Member,
              X = P.Forum;
            return c.default.createElement(
              f.View,
              {
                style: [
                  {
                    flex: 1,
                    flexDirection: "column",
                    paddingBottom: 5,
                    paddingTop: 5,
                  },
                  "1" === g.darkMode
                    ? {
                        backgroundColor: k.colors.primaryDark,
                      }
                    : {},
                ],
              },
              N > 0 &&
                N % 7 == 0 &&
                c.default.createElement(E.default, {
                  avatarBasePath: V.info.img_host + "/media/users/",
                }),
              c.default.createElement(y.default, {
                avatarBasePath: V.info.img_host + "/media/users/",
                item: K,
                isReply: false,
              }),
              K.replys &&
                K.replys.length > 0 &&
                K.replys.map(function (Y, Z) {
                  return c.default.createElement(y.default, {
                    avatarBasePath: V.info.img_host + "/media/users/",
                    key: Z,
                    item: Y,
                    isReply: true,
                  });
                }),
              !Q && U
                ? c.default.createElement(
                    f.TouchableOpacity,
                    {
                      style: [
                        {
                          flexDirection: "row",
                          backgroundColor: "rgba(236, 236, 236, 0.6)",
                          padding: 10,
                          paddingLeft: 15,
                          paddingRight: 15,
                        },
                        "1" === g.darkMode
                          ? {
                              backgroundColor: "rgba(200, 200, 200, 0.6)",
                            }
                          : {},
                      ],
                      onPress: function () {
                        return true === W.isLogin
                          ? h.navigate("CommentModal", {
                              aid: K.AID,
                            })
                          : H.toggleLoginModal();
                      },
                    },
                    c.default.createElement(f.TextInput, {
                      editable: false,
                      placeholder: T.lang("給個回應"),
                      dismiss: true,
                      disableFullscreenUI: true,
                      style: {
                        width: "90%",
                        height: 40,
                        borderRadius: 10,
                        paddingLeft: 5,
                        backgroundColor: "white",
                        borderColor: "transparent",
                        borderWidth: 1,
                      },
                    }),
                    c.default.createElement(
                      f.View,
                      {
                        style: {
                          padding: 3,
                          paddingLeft: 10,
                        },
                      },
                      c.default.createElement(p.default, {
                        name: "reply",
                        size: 15,
                        color: "#ececec",
                        style: {
                          backgroundColor: "#aaa",
                          borderRadius: 20,
                          padding: 8,
                        },
                      })
                    )
                  )
                : !Q &&
                    c.default.createElement(
                      f.View,
                      {
                        style: [
                          {
                            flexDirection: "row",
                            backgroundColor: "rgba(236, 236, 236, 0.6)",
                            padding: 10,
                            paddingLeft: 15,
                            paddingRight: 15,
                          },
                          "1" === g.darkMode
                            ? {
                                backgroundColor: "rgba(100, 100, 100, 0.6)",
                              }
                            : {},
                        ],
                      },
                      c.default.createElement(S.default, {
                        isLogin: W.isLogin,
                        toggleLoginModal: H.toggleLoginModal,
                        item: K,
                        sendComment: H.sendComment,
                        isReplyEditing: H.state.isReplyEditing,
                        setReplyEditing: H.setReplyEditing,
                      }),
                      c.default.createElement(
                        f.TouchableOpacity,
                        {
                          onPress: function () {
                            return W.isLogin ? H.sendComment(K) : H.toggleLoginModal();
                          },
                          disabled: X.isCommentResultLoading,
                        },
                        c.default.createElement(
                          f.View,
                          {
                            style: {
                              padding: 3,
                              paddingLeft: 10,
                            },
                          },
                          c.default.createElement(p.default, {
                            name: "reply",
                            size: 15,
                            color: "#ececec",
                            style: {
                              backgroundColor: "#aaa",
                              borderRadius: 20,
                              padding: 8,
                            },
                          })
                        )
                      )
                    )
            );
          }),
          (H.setReplyEditing = function (J, K) {
            H.setState({
              isReplyEditing: J,
              commentText: K,
            });
          }),
          (H._renderFooter = function () {
            var J = H.props.footerInputContainerStyle;
            return c.default.createElement(L.default, {
              initData: function () {
                return H.initData();
              },
              aid: H.props.aid,
              bid: H.props.bid,
              newTheme: true,
              footerInputContainerStyle: J,
            });
          }),
          (H.initData = function () {
            var J = H.props,
              K = J.forum,
              N = J.mode,
              P = J.aid,
              Q = J.uid,
              U = J.bid,
              V = {
                page: 1,
                mode: N,
              };
            P && (V.aid = P),
              U && (V.bid = U),
              Q && parseInt(Q, 10) > 0 && (V.uid = Q),
              H.setState(
                {
                  isLoading: true,
                  page: 1,
                  list: [],
                },
                function () {
                  return K(b.API_FORUM_LIST, V, true);
                }
              );
          }),
          (H.sendComment = function (J, K) {
            var N = H.props,
              P = N.comment,
              Q = N.aid,
              U = N.bid,
              V = {
                comment: null != K ? K : H.state.commentText,
              };
            Q && (V.aid = Q),
              J.CID && (V.comment_id = parseInt(J.CID, 10)),
              U && (V.bid = U),
              H.setState({
                commentText: "",
                isCommentResultLoading: true,
              }),
              P(b.API_COMMENT_SEND, V, true);
          }),
          (H.onRefresh = function () {
            H.setState(
              {
                isRefreshing: true,
              },
              function () {
                H.initData(),
                  setTimeout(function () {
                    return H.setState({
                      isRefreshing: false,
                      page: 1,
                    });
                  }, 500);
              }
            );
          }),
          (H.renderLoadMore = function () {
            var J = H.props,
              K = J.isBlogView,
              N = J.isMemberSite,
              P = J.Forum,
              Q = H.state.isLoadFinishedAll;
            return !N || Q || P.isLoading
              ? N && !Q && P.isLoading && P.isLoadMore
                ? c.default.createElement(v.default, {
                    source: r(d[22]),
                    style: {
                      width: 50,
                      height: 50,
                      alignSelf: "center",
                      marginTop: 20,
                    },
                  })
                : N && Q
                ? c.default.createElement(
                    f.Text,
                    {
                      style: [
                        {
                          flex: 1,
                          alignSelf: "center",
                          alignItems: "center",
                          justifyContent: "center",
                          marginTop: 20,
                        },
                        "1" === g.darkMode
                          ? {
                              color: k.colors.textPrimaryDark,
                            }
                          : {},
                      ],
                    },
                    T.lang("已經到底啦")
                  )
                : H.state.isLoadFinishedAll
                ? H.state.isLoadFinishedAll
                  ? c.default.createElement(
                      f.Text,
                      {
                        style: [
                          {
                            flex: 1,
                            alignSelf: "center",
                            alignItems: "center",
                            justifyContent: "center",
                            marginTop: 20,
                          },
                          "1" === g.darkMode
                            ? {
                                color: k.colors.textPrimaryDark,
                              }
                            : {},
                        ],
                      },
                      T.lang("已經到底啦")
                    )
                  : void 0
                : c.default.createElement(v.default, {
                    source: r(d[22]),
                    style: [
                      {
                        width: 50,
                        height: 50,
                        alignSelf: "center",
                        marginTop: 20,
                        marginBottom: 40,
                      },
                      K && {
                        width: 40,
                        height: 40,
                        marginTop: 10,
                        marginBottom: 0,
                      },
                    ],
                  })
              : c.default.createElement(
                  f.View,
                  {
                    style: {
                      alignItems: "center",
                    },
                  },
                  c.default.createElement(
                    f.TouchableOpacity,
                    {
                      onPress: function () {
                        H.handleLoadMore();
                      },
                      style: _.loadMoreButton,
                    },
                    c.default.createElement(
                      f.Text,
                      {
                        style: _.loadMoreText,
                      },
                      T.lang("加載更多")
                    )
                  )
                );
          }),
          (H.handleLoadMore = function () {
            var J = H.props,
              K = J.forum,
              N = J.mode,
              P = J.aid,
              Q = J.uid,
              U = J.bid,
              V = {
                page: H.state.page + 1,
                mode: N,
              };
            H.state.isLoadFinishedAll ||
              (P && (V.aid = P),
              parseInt(Q, 10) > 0 && (V.uid = Q),
              U && (V.bid = U),
              K(b.API_FORUM_LIST, V, true, true),
              H.setState({
                page: H.state.page + 1,
                isLoading: true,
                onEnd: false,
              }));
          }),
          (H.onEndReached = function () {
            var J = H.props,
              K = J.forum,
              N = J.mode,
              P = J.aid,
              Q = J.uid,
              U = J.bid,
              V = {
                page: H.state.page + 1,
                mode: N,
              };
            !H.state.isLoadFinishedAll &&
              H.state.onEnd &&
              (P && (V.aid = P),
              parseInt(Q, 10) > 0 && (V.uid = Q),
              U && (V.bid = U),
              K(b.API_FORUM_LIST, V, true, true),
              H.setState({
                page: H.state.page + 1,
                isLoading: true,
                onEnd: false,
              }),
              (H.onEndReachedCalledDuringMomentum = true)),
              H.onEndReachedCalledDuringMomentum ||
                (P && (V.aid = P),
                parseInt(Q) > 0 && (V.uid = Q),
                U && (V.bid = U),
                K(b.API_FORUM_LIST, V, true, true),
                H.setState({
                  page: H.state.page + 1,
                  isLoading: true,
                }),
                (H.onEndReachedCalledDuringMomentum = true)),
              H.state.commentOnEnd &&
                (P && (V.aid = P),
                parseInt(Q, 10) > 0 && (V.uid = Q),
                U && (V.bid = U),
                K(b.API_FORUM_LIST, V, true, true),
                H.setState({
                  page: H.state.page + 1,
                  isLoading: true,
                  commentOnEnd: false,
                }));
          }),
          (H.state = {
            page: 1,
            list: [],
            isLoading: true,
            isReplyEditing: false,
            isCommentResultLoading: false,
            isRefreshing: false,
            isLoadFinishedAll: false,
            commentText: "",
            commentIndex: 0,
            onEnd: false,
            commentOnEnd: false,
          }),
          (H.onEndReachedCalledDuringMomentum = false),
          H
        );
      }
      return (
        o.default(B, [
          {
            key: "componentDidUpdate",
            value: function (G) {
              var H = this,
                J = this.props.Forum;
              if (G.Forum.isLoading && !J.isLoading && true === this.state.isLoading) {
                var K =
                  this.state.list.length !== parseInt(J.forumList.total, 10)
                    ? this.state.list.concat(J.forumList.list)
                    : this.state.list;
                K.length !== parseInt(J.forumList.total, 10) ||
                this.state.isLoadFinishedAll
                  ? this.setState({
                      list: K,
                      isLoading: false,
                    })
                  : this.setState({
                      list: K,
                      isLoadFinishedAll: true,
                      isLoading: false,
                    });
              }
              if (
                G.Forum.isCommentResultLoading &&
                !J.isCommentResultLoading &&
                true === this.state.isCommentResultLoading
              ) {
                var N =
                    200 === J.commentResult.code
                      ? J.commentResult.data.msg
                      : J.commentResult.errorMsg,
                  P = {
                    duration: 3000,
                    style: {
                      padding: 0,
                      zIndex: 9999,
                    },
                    textStyle: {
                      fontSize: 16,
                    },
                    type: 200 !== J.commentResult.code ? "danger" : "success",
                  };
                401 === J.commentResult.code && this.toggleLoginModal(),
                  g.toastTop.show(N, P),
                  this.setState(
                    {
                      isCommentResultLoading: false,
                      list: [],
                    },
                    function () {
                      H.initData();
                    }
                  );
              }
              var Q = this.props.favOnEnd;
              Q &&
                !G.favOnEnd === Q &&
                (this.setState({
                  onEnd: true,
                }),
                setTimeout(function () {
                  H.onEndReached();
                }, 1000));
              var U = this.props.commentOnEnd;
              U &&
                !G.commentOnEnd === U &&
                (this.setState({
                  commentOnEnd: true,
                }),
                setTimeout(function () {
                  H.onEndReached();
                }, 1000)),
                this.props.bid && this.props.bid !== G.bid && this.initData();
            },
          },
          {
            key: "componentDidMount",
            value: function () {
              this.initData();
            },
          },
          {
            key: "render",
            value: function () {
              var G = this,
                H = this.props,
                J = H.hideFooter,
                K = H.listHeaderComponent,
                N = H.scrollEnabled,
                P = H.Forum,
                Q = H.scroll;
              return c.default.createElement(
                f.View,
                {
                  style: {
                    flex: 1,
                  },
                },
                P.isLoading && !P.isLoadMore && c.default.createElement(I.default, null),
                (J && true === J) || this.state.isReplyEditing
                  ? c.default.createElement(c.default.Fragment, null)
                  : this._renderFooter(),
                this.state.list.length > 0 &&
                  this.state.list[0] &&
                  c.default.createElement(
                    f.View,
                    {
                      style: [
                        {
                          flex: 1,
                        },
                        "1" === g.darkMode
                          ? {
                              backgroundColor: k.colors.primaryDark,
                            }
                          : {},
                      ],
                    },
                    c.default.createElement(C.default, {
                      isModalVisible: this.state.isLoginModalVisible,
                      toggleModal: this.toggleLoginModal,
                    }),
                    c.default.createElement(f.FlatList, {
                      data: this.state.list,
                      ListHeaderComponent:
                        null != K ? K : c.default.createElement(c.default.Fragment, null),
                      renderItem: this._renderItem,
                      keyExtractor: function (U, V) {
                        return U.CID + "_" + U.UID + V;
                      },
                      onEndReached: this.onEndReached,
                      onEndReachedThreshold: 0.3,
                      onMomentumScrollBegin: function () {
                        G.onEndReachedCalledDuringMomentum = false;
                      },
                      ListFooterComponent: function () {
                        return G.renderLoadMore();
                      },
                      contentContainerStyle: {
                        paddingBottom: 20,
                      },
                      scrollEnabled: null == N || N,
                      keyboardDismissMode: "interactive",
                      initialNumToRender: 10,
                      windowSize: 3,
                      removeClippedSubviews: true,
                      maxToRenderPerBatch: 10,
                      updateCellsBatchingPeriod: 50,
                      refreshControl: c.default.createElement(f.RefreshControl, {
                        refreshing: this.state.isRefreshing,
                        onRefresh: this.onRefresh,
                        progressViewOffset: 10,
                      }),
                      onScroll: Q
                        ? f.Animated.event(
                            [
                              {
                                nativeEvent: {
                                  contentOffset: {
                                    y: Q,
                                  },
                                },
                              },
                            ],
                            {
                              useNativeDriver: true,
                            }
                          )
                        : function () {},
                    })
                  ),
                !this.state.list.length > 0 &&
                  !P.isLoading &&
                  c.default.createElement(
                    f.View,
                    {
                      style: [
                        {
                          height: 65,
                          justifyContent: "center",
                          alignItems: "center",
                        },
                        "1" === g.darkMode
                          ? {
                              backgroundColor: k.colors.backgroundDark,
                            }
                          : {},
                      ],
                    },
                    c.default.createElement(
                      f.Text,
                      {
                        style:
                          "1" === g.darkMode
                            ? {
                                color: k.colors.textPrimaryDark,
                              }
                            : {},
                      },
                      T.lang("目前沒有留言")
                    )
                  )
              );
            },
          },
        ]),
        B
      );
    })(c.Component),
    w = R.connect(
      function (j) {
        return {
          Forum: j.Forum,
          Setting: j.Setting,
          Member: j.Member,
        };
      },
      {
        forum: M.forum,
        comment: M.comment,
      }
    )(F);
  e.default = w;
  var _ = f.StyleSheet.create({
    loadMoreButton: {
      padding: 10,
      backgroundColor: k.colors.secondary,
      borderRadius: 8,
      margin: 10,
    },
    loadMoreText: {
      color: "#fff",
    },
  });
}
