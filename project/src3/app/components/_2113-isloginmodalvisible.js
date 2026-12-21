/*!
 * module 2113
 * deps: [1,155,156,157,159,162,55,2,2048,718,650,410,1655,1639,1629,651,729]
 */
export default function __module_2113__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var o = t(r(d[1])),
    n = t(r(d[2])),
    l = t(r(d[3])),
    u = t(r(d[4])),
    c = t(r(d[5])),
    s = C(r(d[6])),
    f = r(d[7]),
    p = t(r(d[8])),
    h = t(r(d[9])),
    y = C(r(d[10])),
    v = r(d[11]),
    w = r(d[12]),
    M = t(r(d[13])),
    b = t(r(d[14])),
    x = r(d[15]),
    R = r(d[16]);
  function k(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (k = function (A) {
      return A ? z : q;
    })(j);
  }
  function C(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = k(q);
    if (z && z.has(j)) return z.get(j);
    var A = {},
      B = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var D in j)
      if ("default" !== D && Object.prototype.hasOwnProperty.call(j, D)) {
        var E = B ? Object.getOwnPropertyDescriptor(j, D) : null;
        E && (E.get || E.set) ? Object.defineProperty(A, D, E) : (A[D] = j[D]);
      }
    return (A.default = j), z && z.set(j, A), A;
  }
  function L() {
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
  var S = (function (j) {
      l.default(B, j);
      var q,
        z,
        A =
          ((q = B),
          (z = L()),
          function () {
            var D,
              E = c.default(q);
            if (z) {
              var F = c.default(this).constructor;
              D = Reflect.construct(E, arguments, F);
            } else D = E.apply(this, arguments);
            return u.default(this, D);
          });
      function B() {
        var D;
        o.default(this, B);
        for (var E = arguments.length, F = new Array(E), G = 0; G < E; G++)
          F[G] = arguments[G];
        return (
          ((D = A.call.apply(A, [this].concat(F))).state = {
            commentText: "",
            isCommentResultLoading: false,
            isLoginModalVisible: false,
          }),
          (D.toggleLoginModal = function () {
            D.setState({
              isLoginModalVisible: !D.state.isLoginModalVisible,
            });
          }),
          (D.setSpoiled = function (H) {
            D.setState({
              checkBoxValue: H,
            });
          }),
          (D.sendComment = function () {
            var H,
              I,
              J = D.props,
              K = J.comment,
              N = J.route,
              O = {
                comment: D.state.commentText,
                status: D.state.checkBoxValue,
              };
            null != (H = N.params) && H.aid && (O.aid = N.params.aid),
              null != (I = N.params) && I.bid && (O.bid = N.params.bid),
              D.setState({
                commentText: "",
                isCommentResultLoading: true,
              }),
              K(y.API_COMMENT_SEND, O, true);
          }),
          D
        );
      }
      return (
        n.default(B, [
          {
            key: "componentDidUpdate",
            value: function (D) {
              var E = this,
                F = this.props.Forum;
              if (
                D.Forum.isCommentResultLoading &&
                !F.isCommentResultLoading &&
                true === this.state.isCommentResultLoading
              ) {
                var G =
                    200 === F.commentResult.code
                      ? F.commentResult.data.msg
                      : F.commentResult.errorMsg,
                  H = {
                    duration: 3000,
                    style: {
                      padding: 0,
                      zIndex: 9999,
                    },
                    textStyle: {
                      fontSize: 16,
                    },
                    type: 200 !== F.commentResult.code ? "danger" : "success",
                  };
                401 === F.commentResult.code && this.toggleLoginModal(),
                  g.toastTop.show(G, H),
                  this.setState(
                    {
                      isCommentResultLoading: false,
                    },
                    function () {
                      200 === F.commentResult.code && E.props.navigation.goBack();
                    }
                  );
              }
            },
          },
          {
            key: "render",
            value: function () {
              var D = this;
              return s.default.createElement(
                f.View,
                {
                  style: [
                    {
                      flex: 1,
                      flexDirection: "column",
                      paddingTop: 35,
                    },
                    "1" === g.darkMode
                      ? {
                          backgroundColor: R.colors.primaryDark,
                        }
                      : {},
                  ],
                },
                s.default.createElement(p.default, {
                  title: x.lang("開啟新話題"),
                  checkBox: true,
                  rightButtonFunction: function () {
                    return D.sendComment();
                  },
                  rightButtonText: x.lang("發表"),
                  setSpoiled: this.setSpoiled,
                }),
                s.default.createElement(M.default, {
                  isModalVisible: this.state.isLoginModalVisible,
                  toggleModal: this.toggleLoginModal,
                }),
                s.default.createElement(
                  f.View,
                  {
                    style: {
                      height: h.default.window.height - 200,
                    },
                  },
                  s.default.createElement(f.TextInput, {
                    multiline: true,
                    onChangeText: function (E) {
                      return D.setState({
                        commentText: E,
                      });
                    },
                    style: [
                      {
                        width: "100%",
                      },
                      "1" === g.darkMode
                        ? {
                            color: R.colors.textPrimaryDark,
                          }
                        : {},
                    ],
                    placeholder: x.lang("開啟新話題，說點什麼吧！"),
                    placeholderTextColor: "1" === g.darkMode ? "white" : "",
                  })
                ),
                s.default.createElement(b.default, {
                  width: h.default.window.width,
                  height: (h.default.window.width / 728) * 90,
                  group: "app_forum_new_theme_bottom",
                })
              );
            },
          },
        ]),
        B
      );
    })(s.Component),
    _ = v.connect(
      function (j) {
        return {
          Forum: j.Forum,
          Setting: j.Setting,
        };
      },
      {
        forum: w.forum,
        comment: w.comment,
      }
    )(S);
  e.default = _;
}
