/*!
 * module 1657
 * deps: [1,155,156,157,159,162,55,2,810,825,650,410,1655,1639,651,729]
 */
export default function __module_1657__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    l = t(r(d[3])),
    u = t(r(d[4])),
    c = t(r(d[5])),
    s = R(r(d[6])),
    f = r(d[7]),
    p = t(r(d[8])),
    h = R(r(d[9])),
    b = R(r(d[10])),
    y = r(d[11]),
    v = r(d[12]),
    w = t(r(d[13])),
    M = r(d[14]),
    C = r(d[15]);
  function L(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      x = new WeakMap();
    return (L = function (z) {
      return z ? x : q;
    })(j);
  }
  function R(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var x = L(q);
    if (x && x.has(j)) return x.get(j);
    var z = {},
      A = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var B in j)
      if ("default" !== B && Object.prototype.hasOwnProperty.call(j, B)) {
        var D = A ? Object.getOwnPropertyDescriptor(j, B) : null;
        D && (D.get || D.set) ? Object.defineProperty(z, B, D) : (z[B] = j[B]);
      }
    return (z.default = j), x && x.set(j, z), z;
  }
  function E() {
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
      l.default(A, j);
      var q,
        x,
        z =
          ((q = A),
          (x = E()),
          function () {
            var B,
              D = c.default(q);
            if (x) {
              var F = c.default(this).constructor;
              B = Reflect.construct(D, arguments, F);
            } else B = D.apply(this, arguments);
            return u.default(this, B);
          });
      function A() {
        var B;
        n.default(this, A);
        for (var D = arguments.length, F = new Array(D), G = 0; G < D; G++)
          F[G] = arguments[G];
        return (
          ((B = z.call.apply(z, [this].concat(F))).state = {
            commentText: "",
            isCommentResultLoading: false,
            isLoginModalVisible: false,
          }),
          (B.toggleLoginModal = function () {
            B.setState({
              isLoginModalVisible: !B.state.isLoginModalVisible,
            });
          }),
          (B.sendComment = function () {
            var H = B.props,
              I = H.comment,
              J = H.aid,
              K = H.bid,
              N = {
                comment: B.state.commentText,
              };
            J && (N.aid = J),
              K && (N.bid = K),
              B.setState({
                commentText: "",
                isCommentResultLoading: true,
              }),
              I(b.API_COMMENT_SEND, N, true);
          }),
          B
        );
      }
      return (
        o.default(A, [
          {
            key: "componentDidUpdate",
            value: function (B) {
              var D = this.props.Forum;
              if (
                B.Forum.isCommentResultLoading &&
                !D.isCommentResultLoading &&
                true === this.state.isCommentResultLoading
              ) {
                var F =
                    200 === D.commentResult.code
                      ? D.commentResult.data.msg
                      : D.commentResult.errorMsg,
                  G = {
                    duration: 3000,
                    style: {
                      padding: 0,
                      zIndex: 9999,
                    },
                    textStyle: {
                      fontSize: 16,
                    },
                    type: 200 !== D.commentResult.code ? "danger" : "success",
                  };
                401 === D.commentResult.code && this.toggleLoginModal(),
                  g.toastTop.show(F, G),
                  200 === D.commentResult.code && h.goBack(),
                  this.setState({
                    isCommentResultLoading: false,
                  });
              }
            },
          },
          {
            key: "componentDidMount",
            value: function () {
              var B = this;
              f.DeviceEventEmitter.addListener("onNewThemeBack", function (D) {
                B.props.initData(), f.DeviceEventEmitter.removeCurrentListener();
              });
            },
          },
          {
            key: "render",
            value: function () {
              var B = this,
                D = this.props,
                F = D.placeholder,
                G = D.icon,
                H = D.newTheme,
                I = D.aid,
                J = D.bid,
                K = D.Member,
                N = (D.initData, D.footerInputContainerStyle);
              return s.default.createElement(
                s.default.Fragment,
                null,
                s.default.createElement(w.default, {
                  isModalVisible: this.state.isLoginModalVisible,
                  toggleModal: this.toggleLoginModal,
                }),
                H
                  ? s.default.createElement(
                      f.TouchableHighlight,
                      {
                        onPress: function () {
                          false === K.isLogin
                            ? B.toggleLoginModal()
                            : h.navigate("NewThemeModal", {
                                aid: I,
                                bid: J,
                              });
                        },
                        style: [
                          {
                            position: "absolute",
                            bottom: 0,
                            zIndex: 10,
                          },
                          null != N ? N : {},
                        ],
                      },
                      s.default.createElement(
                        f.View,
                        {
                          style: {
                            flexDirection: "row",
                            backgroundColor: "black",
                            padding: 10,
                            paddingHorizontal: 15,
                          },
                        },
                        s.default.createElement(
                          f.View,
                          {
                            style: {
                              width: "87%",
                              height: 40,
                              borderRadius: 5,
                              paddingLeft: 5,
                              backgroundColor: "white",
                              borderColor: "transparent",
                              borderWidth: 1,
                              justifyContent: "center",
                            },
                          },
                          s.default.createElement(
                            f.Text,
                            {
                              style: {
                                color: C.colors.tertiary,
                              },
                            },
                            null != F ? F : M.lang("開啟新話題")
                          )
                        ),
                        s.default.createElement(
                          f.View,
                          {
                            style: {
                              padding: 5,
                              paddingLeft: 10,
                              paddingTop: 3,
                            },
                          },
                          s.default.createElement(p.default, {
                            name: "" + (null != G ? G : "paper-plane"),
                            size: 20,
                            color: "white",
                            style: {
                              backgroundColor: "#ff7a00",
                              borderRadius: 20,
                              padding: 7,
                            },
                            solid: true,
                          })
                        )
                      )
                    )
                  : s.default.createElement(
                      f.View,
                      {
                        style: [
                          {
                            position: "absolute",
                            bottom: 0,
                            zIndex: 10,
                          },
                          null != N ? N : {},
                        ],
                      },
                      s.default.createElement(
                        f.View,
                        {
                          style: {
                            flexDirection: "row",
                            marginTop: 5,
                            backgroundColor: "black",
                            padding: 10,
                            paddingLeft: 15,
                            paddingRight: 15,
                            paddingBottom: 5,
                          },
                        },
                        s.default.createElement(f.TextInput, {
                          placeholder: "" + (null != F ? F : M.lang("開啟新話題")),
                          onChangeText: function (O) {
                            return B.setState({
                              commentText: O,
                            });
                          },
                          style: {
                            width: "87%",
                            height: 40,
                            borderRadius: 5,
                            paddingLeft: 5,
                            backgroundColor: "white",
                            borderColor: "transparent",
                            borderWidth: 1,
                          },
                        }),
                        s.default.createElement(
                          f.TouchableOpacity,
                          {
                            onPress: function () {
                              return B.sendComment();
                            },
                          },
                          s.default.createElement(
                            f.View,
                            {
                              style: {
                                padding: 5,
                                paddingLeft: 10,
                                paddingTop: 3,
                              },
                            },
                            s.default.createElement(p.default, {
                              name: "" + (null != G ? G : "paper-plane"),
                              size: 20,
                              color: "white",
                              style: {
                                backgroundColor: "#ff7a00",
                                borderRadius: 20,
                                padding: 7,
                              },
                              solid: true,
                            })
                          )
                        )
                      )
                    )
              );
            },
          },
        ]),
        A
      );
    })(s.Component),
    k = y.connect(
      function (j) {
        return {
          Forum: j.Forum,
          Setting: j.Setting,
          Member: j.Member,
        };
      },
      {
        forum: v.forum,
        comment: v.comment,
      }
    )(T);
  e.default = k;
}
