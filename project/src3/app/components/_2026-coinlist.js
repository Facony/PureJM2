/*!
 * module 2026
 * deps: []
 */
export default function __module_2026__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    l = t(r(d[2])),
    o = t(r(d[3])),
    s = t(r(d[4])),
    c = t(r(d[5])),
    u = D(r(d[6])),
    f = r(d[7]),
    h = t(r(d[8])),
    y = r(d[9]),
    p = r(d[10]),
    T = t(r(d[11])),
    b = r(d[12]),
    x = r(d[13]),
    S = t(r(d[14])),
    E = r(d[15]),
    k = r(d[16]),
    v = r(d[17]),
    w = D(r(d[18])),
    I = r(d[19]),
    _ = r(d[20]),
    P = t(r(d[21])),
    C = r(d[22]),
    A = t(r(d[23]));
  function L(q) {
    if ("function" != typeof WeakMap) return null;
    var F = new WeakMap(),
      G = new WeakMap();
    return (L = function (H) {
      return H ? G : F;
    })(q);
  }
  function D(q, F) {
    if (!F && q && q.__esModule) return q;
    if (null === q || ("object" != typeof q && "function" != typeof q))
      return {
        default: q,
      };
    var G = L(F);
    if (G && G.has(q)) return G.get(q);
    var H = {},
      J = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var K in q)
      if ("default" !== K && Object.prototype.hasOwnProperty.call(q, K)) {
        var N = J ? Object.getOwnPropertyDescriptor(q, K) : null;
        N && (N.get || N.set) ? Object.defineProperty(H, K, N) : (H[K] = q[K]);
      }
    return (H.default = q), G && G.set(q, H), H;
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
    } catch (q) {
      return false;
    }
  }
  var V = S.default.window.width - 10,
    B = 0.25 * (S.default.window.width - 10),
    O = (function (q) {
      o.default(J, q);
      var F,
        G,
        H =
          ((F = J),
          (G = M()),
          function () {
            var K,
              N = c.default(F);
            if (G) {
              var Q = c.default(this).constructor;
              K = Reflect.construct(N, arguments, Q);
            } else K = N.apply(this, arguments);
            return s.default(this, K);
          });
      function J(K) {
        var N;
        return (
          n.default(this, J),
          ((N = H.call(this, K)).getCoinExpList = function () {
            var Q = {
              type: "coin",
            };
            A.default.fetchGet(w.API_TASKS_LIST, Q, function (U) {
              var W = U.data.list;
              N.setState({
                coinList: W,
              });
            }),
              (Q = {
                type: "exp",
              }),
              A.default.fetchGet(w.API_TASKS_LIST, Q, function (U) {
                var W = U.data.list;
                N.setState({
                  expList: W,
                });
              });
          }),
          (N.initData = function () {
            N.props.achievement(
              w.API_TASKS_LIST,
              {
                task_id: N.state.activeCard,
                type: N.state.selected,
              },
              true
            );
          }),
          (N._onPressButton = function (Q) {
            N.setState(
              {
                isSorting: !Q,
              },
              function () {
                N.props.setBadgeSorting(!Q);
              }
            ),
              "badge" !== N.state.selected ||
                Q ||
                g.toastBottom.show(p.lang("請長按勳章開始排序"), {
                  duration: 5000,
                  style: {
                    padding: 0,
                    zIndex: 9999,
                  },
                  textStyle: {
                    fontSize: 16,
                  },
                  type: "success",
                }),
              "badge" === N.state.selected &&
                Q &&
                N.state.sortArray &&
                N.sendSetTitleBadge(),
              "title" === N.state.selected &&
                Q &&
                N.props.Member.memberInfo.level_name !== N.state.activeCard &&
                N.sendSetTitleBadge();
          }),
          (N._onPressCancel = function (Q) {
            N.setState(
              {
                isSorting: !Q,
              },
              function () {
                N.props.setBadgeSorting(!Q),
                  "title" === N.state.selected &&
                    N.setState({
                      activeCard: N.props.Member.memberInfo.level_name,
                    });
              }
            );
          }),
          (N.sendSetTitleBadge = function () {
            "title" === N.state.selected &&
              N.props.setTitle(
                w.API_TASKS_LIST,
                {
                  type: "title",
                  uid: N.props.Member.memberInfo.uid,
                  task_id: N.state.task_id,
                },
                true
              ),
              "badge" === N.state.selected &&
                N.props.setTitle(
                  w.API_TASKS_LIST,
                  {
                    type: "badge",
                    uid: N.props.Member.memberInfo.uid,
                    new_sort_ids: N.state.sortArray.toString(),
                  },
                  true
                );
          }),
          (N.sendBuyTitleBadge = function () {
            N.props.buyTitle(
              w.API_TASKS_BUY_LIST,
              {
                uid: N.props.Member.memberInfo.uid,
                task_id: N.state.task_id,
              },
              true
            );
          }),
          (N.refresh = function () {
            N.props.login(w.API_MEMBER_LOGIN, {}, true),
              N.props.achievement(
                w.API_TASKS_LIST,
                {
                  filter: N.state.filter,
                  type: N.state.selected,
                },
                true
              );
          }),
          (N.setModal = function (Q) {
            N.setState({
              isVisible: Q,
            });
          }),
          (N._onEndReach = function () {
            setTimeout(function () {
              N.props.onEndReached();
            }, 2000);
          }),
          (N.state = {
            isSorting: false,
            scrollEnabled: true,
            selected: "title",
            filter: "my",
            isVisible: false,
            coinList: [],
            expList: [],
          }),
          N
        );
      }
      return (
        l.default(J, [
          {
            key: "componentDidMount",
            value: function () {
              this.setState({
                activeCard: this.props.Member.memberInfo.level_name,
              }),
                true === this.props.Member.isLogin && this.getCoinExpList();
            },
          },
          {
            key: "componentDidUpdate",
            value: function (K) {
              var N,
                Q = this,
                U = this.props.Achievement;
              true === K.Achievement.isLoading &&
                false === U.isLoading &&
                parseInt(U.achievementList.total, 10) ===
                  (null == (N = U.achievementList.list) ? void 0 : N.length) &&
                this.setState({
                  isAllLoaded: true,
                });
              if (K.Achievement.isSetTitleLoading && !U.isSetTitleLoading) {
                var W =
                    200 === U.setTitleInfo.code
                      ? U.setTitleInfo.data.msg
                      : U.setTitleInfo.errorMsg,
                  X = 200 !== U.setTitleInfo.code ? "danger" : "success",
                  Y = {
                    duration: 3000,
                    style: {
                      padding: 0,
                      zIndex: 9999,
                    },
                    textStyle: {
                      fontSize: 16,
                    },
                    type: X,
                  };
                "success" === X &&
                  setTimeout(function () {
                    return Q.refresh();
                  }, 500),
                  g.toastTop.show(W, Y);
              }
              if (K.Achievement.isBuyTitleLoading && !U.isBuyTitleLoading) {
                var Z =
                    200 === U.buyTitleInfo.code
                      ? U.buyTitleInfo.data.msg
                      : U.buyTitleInfo.errorMsg,
                  aa = 200 !== U.buyTitleInfo.code ? "danger" : "success",
                  ab = {
                    duration: 3000,
                    style: {
                      padding: 0,
                      zIndex: 9999,
                    },
                    textStyle: {
                      fontSize: 16,
                    },
                    type: aa,
                  };
                "success" === aa &&
                  setTimeout(function () {
                    return Q.refresh();
                  }, 500),
                  g.toastTop.show(Z, ab);
              }
            },
          },
          {
            key: "onValueChange",
            value: function (K) {
              this.setState({
                selected: K,
                isSorting: false,
              }),
                this.props.setAchievementSelecting(K);
            },
          },
          {
            key: "onFilterChange",
            value: function (K) {
              this.setState({
                filter: K,
                isSorting: false,
              }),
                this.props.setAchievementFilterSelecting(K);
            },
          },
          {
            key: "render",
            value: function () {
              var K = this,
                N = this.props.Achievement,
                Q = this.state,
                U = Q.isSorting,
                W = Q.isVisible,
                X = Q.coinList,
                Y = Q.expList,
                Z = N.achievementList.list;
              return u.default.createElement(
                f.View,
                {
                  style: [
                    z.listBlock,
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
                    style: z.listTitle,
                  },
                  u.default.createElement(
                    f.View,
                    {
                      style: {
                        flexDirection: "row",
                        margin: 5,
                      },
                    },
                    u.default.createElement(
                      b.Form,
                      null,
                      u.default.createElement(
                        b.Picker,
                        {
                          note: true,
                          mode: "dropdown",
                          style: {
                            width: 100,
                          },
                          selectedValue: this.state.selected,
                          onValueChange: this.onValueChange.bind(this),
                        },
                        u.default.createElement(b.Picker.Item, {
                          label: p.lang("稱號"),
                          value: "title",
                          key: "title",
                        }),
                        u.default.createElement(b.Picker.Item, {
                          label: p.lang("勳章"),
                          value: "badge",
                          key: "badge",
                        })
                      ),
                      "android" === f.Platform.OS &&
                        u.default.createElement(
                          f.Text,
                          {
                            style: {
                              width: "100%",
                              height: 60,
                              position: "absolute",
                              bottom: 0,
                              left: 0,
                            },
                          },
                          "\x20"
                        )
                    ),
                    u.default.createElement(
                      b.Form,
                      {
                        style: {
                          flex: 1,
                        },
                      },
                      "title" === this.state.selected
                        ? u.default.createElement(
                            b.Picker,
                            {
                              note: true,
                              mode: "dropdown",
                              style: {
                                width: 130,
                              },
                              selectedValue: this.state.filter,
                              onValueChange: this.onFilterChange.bind(this),
                            },
                            u.default.createElement(b.Picker.Item, {
                              label: p.lang("我的稱號"),
                              value: "my",
                            }),
                            u.default.createElement(b.Picker.Item, {
                              label: p.lang("全部稱號"),
                              value: "all",
                            })
                          )
                        : u.default.createElement(
                            b.Picker,
                            {
                              note: true,
                              mode: "dropdown",
                              style: {
                                width: 130,
                              },
                              selectedValue: this.state.filter,
                              onValueChange: this.onFilterChange.bind(this),
                            },
                            u.default.createElement(b.Picker.Item, {
                              label: p.lang("我的勳章"),
                              value: "my",
                            }),
                            u.default.createElement(b.Picker.Item, {
                              label: p.lang("全部勳章"),
                              value: "all",
                            })
                          ),
                      "android" === f.Platform.OS &&
                        u.default.createElement(
                          f.Text,
                          {
                            style: {
                              width: "100%",
                              height: 60,
                              position: "absolute",
                              bottom: 0,
                              left: 0,
                            },
                          },
                          "\x20"
                        )
                    ),
                    "all" !== this.state.filter &&
                      u.default.createElement(
                        u.default.Fragment,
                        null,
                        true === U
                          ? u.default.createElement(
                              f.View,
                              {
                                style: {
                                  flexDirection: "row-reverse",
                                  flex: 2,
                                },
                              },
                              u.default.createElement(
                                f.TouchableOpacity,
                                {
                                  style: {
                                    marginLeft: 25,
                                    marginRight: 10,
                                    justifyContent: "center",
                                  },
                                },
                                u.default.createElement(
                                  f.Text,
                                  {
                                    onPress: function () {
                                      return K._onPressButton(U);
                                    },
                                  },
                                  p.lang("完成")
                                )
                              ),
                              u.default.createElement(
                                f.TouchableOpacity,
                                {
                                  style: {
                                    marginLeft: 25,
                                    marginRight: 10,
                                    justifyContent: "center",
                                  },
                                },
                                u.default.createElement(
                                  f.Text,
                                  {
                                    onPress: function () {
                                      return K._onPressCancel(U);
                                    },
                                  },
                                  p.lang("取消")
                                )
                              )
                            )
                          : u.default.createElement(
                              f.View,
                              {
                                style: {
                                  flexDirection: "row",
                                },
                              },
                              u.default.createElement(
                                f.Text,
                                {
                                  onPress: function () {
                                    return K.setModal(true);
                                  },
                                  style: {
                                    color: y.colors.secondary,
                                    marginRight: 24,
                                    marginTop: "auto",
                                    marginBottom: "auto",
                                  },
                                },
                                u.default.createElement(T.default, {
                                  name: "exclamation-circle",
                                  size: 20,
                                })
                              ),
                              u.default.createElement(
                                f.Text,
                                {
                                  onPress: function () {
                                    return K._onPressButton(U);
                                  },
                                  style: {
                                    color: y.colors.secondary,
                                    marginRight: 10,
                                    marginTop: "auto",
                                    marginBottom: "auto",
                                  },
                                },
                                u.default.createElement(T.default, {
                                  name: "edit",
                                  size: 20,
                                })
                              )
                            )
                      )
                  )
                ),
                u.default.createElement(
                  P.default,
                  {
                    isVisible: W,
                    onSwipeComplete: function () {
                      return K.setModal(false);
                    },
                  },
                  u.default.createElement(
                    f.View,
                    {
                      style: [
                        {
                          backgroundColor: "white",
                          justifyContent: "center",
                          padding: 20,
                        },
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
                          flexDirection: "row-reverse",
                        },
                      },
                      u.default.createElement(
                        f.TouchableOpacity,
                        {
                          title: "Hide modal",
                          onPress: function () {
                            return K.setModal(false);
                          },
                        },
                        u.default.createElement(
                          f.Text,
                          {
                            style: {
                              textAlign: "right",
                            },
                          },
                          u.default.createElement(T.default, {
                            style: [C.mainStyle.headerGift],
                            name: "times",
                            size: 20,
                            color:
                              "1" === g.darkMode ? y.colors.textPrimaryDark : "black",
                          })
                        )
                      ),
                      u.default.createElement(
                        f.TouchableOpacity,
                        {
                          style: {
                            marginRight: 30,
                          },
                          title: "Hide modal",
                          onPress: function () {
                            return K.getCoinExpList();
                          },
                        },
                        u.default.createElement(
                          f.Text,
                          {
                            style: {
                              textAlign: "left",
                            },
                          },
                          u.default.createElement(T.default, {
                            style: [C.mainStyle.headerGift],
                            name: "redo-alt",
                            size: 20,
                            color:
                              "1" === g.darkMode ? y.colors.textPrimaryDark : "black",
                          })
                        )
                      )
                    ),
                    u.default.createElement(
                      f.ScrollView,
                      null,
                      X &&
                        X.map(function (aa, ab) {
                          return u.default.createElement(
                            f.View,
                            {
                              key: ab,
                              style: {
                                flexDirection: "row",
                                paddingLeft: 5,
                                paddingRight: 5,
                                marginTop: 10,
                                marginBottom: 10,
                                alignItems: "center",
                              },
                            },
                            u.default.createElement(
                              f.Text,
                              {
                                style: [
                                  j.titleTitle,
                                  "1" === g.darkMode
                                    ? {
                                        color: y.colors.textPrimaryDark,
                                      }
                                    : {},
                                ],
                                numberOfLines: 1,
                              },
                              aa.name
                            ),
                            u.default.createElement(v.ProgressView, {
                              styleAttr: "Horizontal",
                              indeterminate: false,
                              progress: aa.percent / 100,
                              progressTintColor: y.colors.secondary,
                              trackTintColor:
                                "1" === g.darkMode
                                  ? y.colors.textPrimaryDark
                                  : y.colors.main,
                              style: {
                                flex: 1,
                              },
                            }),
                            u.default.createElement(
                              f.Text,
                              {
                                style: j.progressText,
                              },
                              aa.count,
                              "/",
                              aa.rule_data.value
                            ),
                            u.default.createElement(
                              f.View,
                              {
                                style: {
                                  flexDirection: "row",
                                  flex: 1,
                                },
                              },
                              u.default.createElement(h.default, {
                                source: r(d[24]),
                                style: {
                                  width: 15,
                                  height: 15,
                                  alignSelf: "center",
                                  marginRight: 5,
                                },
                              }),
                              u.default.createElement(
                                f.Text,
                                {
                                  style: j.coinText,
                                },
                                aa.content
                              )
                            )
                          );
                        }),
                      Y &&
                        Y.map(function (aa, ab) {
                          return u.default.createElement(
                            f.View,
                            {
                              key: ab,
                              style: {
                                flexDirection: "row",
                                paddingLeft: 5,
                                paddingRight: 5,
                                marginTop: 10,
                                marginBottom: 10,
                                alignItems: "center",
                              },
                            },
                            u.default.createElement(
                              f.Text,
                              {
                                style: [
                                  j.titleTitle,
                                  "1" === g.darkMode
                                    ? {
                                        color: y.colors.textPrimaryDark,
                                      }
                                    : {},
                                ],
                                numberOfLines: 1,
                              },
                              aa.name
                            ),
                            u.default.createElement(v.ProgressView, {
                              styleAttr: "Horizontal",
                              indeterminate: false,
                              progress: aa.percent / 100,
                              progressTintColor: y.colors.secondary,
                              trackTintColor:
                                "1" === g.darkMode
                                  ? y.colors.textPrimaryDark
                                  : y.colors.main,
                              style: {
                                flex: 1,
                              },
                            }),
                            u.default.createElement(
                              f.Text,
                              {
                                style: j.progressText,
                              },
                              aa.count,
                              "/",
                              aa.rule_data.value
                            ),
                            u.default.createElement(
                              f.View,
                              {
                                style: {
                                  flexDirection: "row",
                                  flex: 1,
                                },
                              },
                              u.default.createElement(h.default, {
                                source: r(d[25]),
                                style: {
                                  width: 15,
                                  height: 15,
                                  alignSelf: "center",
                                  marginRight: 5,
                                },
                              }),
                              u.default.createElement(
                                f.Text,
                                {
                                  style: j.coinText,
                                },
                                aa.content
                              )
                            )
                          );
                        })
                    )
                  )
                ),
                N.isLoading
                  ? u.default.createElement(
                      f.View,
                      {
                        style: {
                          height: S.default.window.height,
                          flex: 1,
                          justifyContent: "center",
                          marginTop: 100,
                          flexDirection: "row",
                        },
                      },
                      u.default.createElement(h.default, {
                        source: r(d[26]),
                        style: {
                          width: 150,
                          height: 150,
                        },
                      })
                    )
                  : u.default.createElement(
                      f.View,
                      {
                        scrollEnabled: true,
                        style: j.container,
                      },
                      u.default.createElement(
                        f.View,
                        {
                          style: j.sort,
                        },
                        u.default.createElement(E.DragSortableView, {
                          sortable: true,
                          dataSource: Z,
                          parentWidth: V,
                          childrenWidth: B,
                          childrenHeight: 130,
                          onDragStart: function (aa, ab) {
                            K.setState(
                              {
                                isDragging: true,
                              },
                              function () {
                                K.props.setIsDragging(true);
                              }
                            );
                          },
                          onDragEnd: function (aa, ab) {
                            var ac = Z,
                              ad = ac[aa];
                            ac.splice(aa, 1),
                              ac.splice(ab, 0, ad),
                              K.setState(
                                {
                                  isDragging: false,
                                  listData: ac,
                                },
                                function () {
                                  K.props.setIsDragging(false);
                                  for (var ae = [], af = 0; af < Z.length; af++)
                                    ae.push(Z[af].id);
                                  K.setState({
                                    sortArray: ae,
                                  });
                                }
                              );
                          },
                          keyExtractor: function (aa, ab) {
                            return aa.id;
                          },
                          renderItem: function (aa, ab) {
                            return K.renderItem(aa, ab);
                          },
                        })
                      )
                    )
              );
            },
          },
          {
            key: "renderItem",
            value: function (K, N) {
              var Q = this,
                U = this.props.Setting;
              return u.default.createElement(
                u.default.Fragment,
                null,
                "badge" === this.state.selected
                  ? u.default.createElement(
                      k.TouchableWithoutFeedback,
                      {
                        disabled: "all" !== this.state.filter,
                        onPress:
                          false === K.done
                            ? function () {
                                return Q.setState(
                                  {
                                    task_id: K.id,
                                  },
                                  function () {
                                    f.Alert.alert(
                                      p.lang("提示"),
                                      p.lang(
                                        "確定花費「" +
                                          K.coin +
                                          "」J coin購買「" +
                                          K.name +
                                          "」嗎?"
                                      ),
                                      [
                                        {
                                          text: "Cancel",
                                        },
                                        {
                                          text: "OK",
                                          onPress: function () {
                                            return Q.sendBuyTitleBadge();
                                          },
                                        },
                                      ],
                                      {
                                        cancelable: false,
                                      }
                                    );
                                  }
                                );
                              }
                            : function () {},
                        style:
                          false === K.done
                            ? [
                                j.itemUndone,
                                "1" === g.darkMode
                                  ? {
                                      backgroundColor: y.colors.primaryDark,
                                    }
                                  : {},
                              ]
                            : [
                                j.item,
                                "1" === g.darkMode
                                  ? {
                                      backgroundColor: y.colors.backgroundDark,
                                    }
                                  : {},
                              ],
                      },
                      u.default.createElement(
                        f.View,
                        null,
                        u.default.createElement(h.default, {
                          style: j.item_icon,
                          source: {
                            uri: U.info.img_host + K.content,
                          },
                        })
                      ),
                      u.default.createElement(
                        f.View,
                        null,
                        u.default.createElement(
                          f.Text,
                          {
                            style: false === K.done ? j.undoneItem_text : j.item_text,
                          },
                          K.name
                        )
                      ),
                      false === K.done &&
                        "0" !== K.coin &&
                        u.default.createElement(
                          f.View,
                          {
                            style: {
                              flexDirection: "row",
                            },
                          },
                          u.default.createElement(h.default, {
                            source: r(d[24]),
                            style: {
                              width: 15,
                              height: 15,
                              alignSelf: "center",
                              marginRight: 5,
                            },
                          }),
                          u.default.createElement(
                            f.Text,
                            {
                              style: j.coinText,
                            },
                            K.coin
                          )
                        )
                    )
                  : u.default.createElement(
                      f.View,
                      null,
                      u.default.createElement(
                        k.TouchableWithoutFeedback,
                        {
                          disabled: !this.state.isSorting && "all" !== this.state.filter,
                          onPress: this.state.isSorting
                            ? function () {
                                return Q.setState({
                                  activeCard: K.content,
                                  task_id: K.id,
                                });
                              }
                            : "all" === this.state.filter && false === K.done
                            ? function () {
                                return Q.setState(
                                  {
                                    task_id: K.id,
                                  },
                                  function () {
                                    f.Alert.alert(
                                      p.lang("提示"),
                                      p.lang(
                                        "確定花費「" +
                                          K.coin +
                                          "」J coin購買「" +
                                          K.content +
                                          "」嗎?"
                                      ),
                                      [
                                        {
                                          text: "Cancel",
                                        },
                                        {
                                          text: "OK",
                                          onPress: function () {
                                            return Q.sendBuyTitleBadge();
                                          },
                                        },
                                      ],
                                      {
                                        cancelable: false,
                                      }
                                    );
                                  }
                                );
                              }
                            : function () {},
                          style:
                            false === K.done
                              ? [
                                  j.itemUndone,
                                  "1" === g.darkMode
                                    ? {
                                        backgroundColor: y.colors.primaryDark,
                                      }
                                    : {},
                                ]
                              : [
                                  j.item,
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
                              alignItems: "center",
                            },
                          },
                          u.default.createElement(
                            f.Text,
                            {
                              style:
                                this.state.activeCard === K.content
                                  ? j.activeTitle
                                  : false === K.done
                                  ? [j.undoneTitle]
                                  : [
                                      j.title,
                                      "1" === g.darkMode
                                        ? {
                                            color: y.colors.textPrimaryDark,
                                          }
                                        : {},
                                    ],
                              numberOfLines: 2,
                            },
                            K.content.indexOf("static") < 0 ? K.content : ""
                          ),
                          u.default.createElement(
                            f.Text,
                            {
                              style: false === K.done ? j.undoneItem_text : j.item_text,
                            },
                            K.name
                          )
                        ),
                        false === K.done &&
                          "0" !== K.coin &&
                          u.default.createElement(
                            f.View,
                            {
                              style: {
                                flexDirection: "row",
                                marginTop: 5,
                              },
                            },
                            u.default.createElement(h.default, {
                              source: r(d[24]),
                              style: {
                                width: 15,
                                height: 15,
                                alignSelf: "center",
                                marginRight: 5,
                              },
                            }),
                            u.default.createElement(
                              f.Text,
                              {
                                style: j.coinText,
                              },
                              K.coin
                            )
                          )
                      )
                    )
              );
            },
          },
        ]),
        J
      );
    })(u.Component),
    R = x.connect(
      function (q) {
        return {
          Member: q.Member,
          Favorite: q.Favorite,
          Achievement: q.Achievement,
          Setting: q.Setting,
        };
      },
      {
        achievement: I.achievement,
        setTitle: I.setTitle,
        login: _.login,
        buyTitle: I.buyTitle,
      }
    )(O);
  e.default = R;
  var z = f.StyleSheet.create({
      listBlock: {
        backgroundColor: "white",
        flex: 1,
      },
      listTitle: {
        paddingLeft: 5,
      },
    }),
    j = f.StyleSheet.create({
      container: {
        flex: 1,
      },
      sort: {
        marginLeft: "auto",
        marginRight: "auto",
      },
      item: {
        width: B,
        height: 130,
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: "rgb(236, 236, 236)",
      },
      itemUndone: {
        width: B,
        height: 130,
        backgroundColor: "#ECECEC",
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: "rgb(206, 204, 204)",
      },
      item_icon: {
        width: 50,
        height: 50,
      },
      item_text: {
        marginTop: 7,
        fontSize: 14,
        textAlign: "center",
        color: "#777",
      },
      undoneItem_text: {
        marginTop: 7,
        fontSize: 14,
        textAlign: "center",
        color: "#B3B3B3",
      },
      title: {
        fontSize: 15,
        textAlign: "center",
        color: "black",
      },
      activeTitle: {
        fontSize: 15,
        textAlign: "center",
        color: y.colors.secondary,
      },
      undoneTitle: {
        fontSize: 15,
        textAlign: "center",
        color: "#B3B3B3",
      },
      coinText: {
        fontSize: 14,
        textAlign: "center",
        color: "#777",
      },
      titleTitle: {
        fontWeight: "900",
        flex: 3,
      },
      progressText: {
        fontSize: 14,
        textAlign: "center",
        color: "#777",
        flex: 1,
      },
    });
}
