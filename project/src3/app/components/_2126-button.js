/*!
 * module 2126
 * deps: []
 */
export default function __module_2126__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var o = t(r(d[1])),
    n = t(r(d[2])),
    l = t(r(d[3])),
    c = t(r(d[4])),
    u = t(r(d[5])),
    s = T(r(d[6])),
    f = r(d[7]),
    h = r(d[8]),
    y = t(r(d[9])),
    p = T(r(d[10])),
    k = r(d[11]),
    x = r(d[12]),
    C = r(d[13]),
    b = t(r(d[14])),
    E = r(d[15]);
  function M(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (M = function (A) {
      return A ? z : q;
    })(j);
  }
  function T(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = M(q);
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
  function D() {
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
  var v = (function (j) {
      l.default(B, j);
      var q,
        z,
        A =
          ((q = B),
          (z = D()),
          function () {
            var F,
              G = u.default(q);
            if (z) {
              var H = u.default(this).constructor;
              F = Reflect.construct(G, arguments, H);
            } else F = G.apply(this, arguments);
            return c.default(this, F);
          });
      function B(F) {
        var G;
        return (
          o.default(this, B),
          ((G = A.call(this, F)).onChangeNickName = function (H) {
            G.setState({
              nickName: H,
            });
          }),
          (G.onChangePassword = function (H) {
            G.setState({
              password: H,
            });
          }),
          (G.onChangePassword_confirm = function (H) {
            G.setState({
              password_confirm: H,
            });
          }),
          (G.onChangeFirstName = function (H) {
            G.setState({
              firstName: H,
            });
          }),
          (G.onChangeLastName = function (H) {
            G.setState({
              lastName: H,
            });
          }),
          (G.onChangeBirthYear = function (H) {
            G.setState({
              birthYear: H,
            });
          }),
          (G.onChangeBirthMonth = function (H) {
            G.setState({
              birthMonth: H,
            });
          }),
          (G.onChangeBirthDay = function (H) {
            G.setState({
              birthDay: H,
            });
          }),
          (G.onChangeWebsite = function (H) {
            G.setState({
              website: H,
            });
          }),
          (G.onChangeBirthPlace = function (H) {
            G.setState({
              birthPlace: H,
            });
          }),
          (G.onChangeCity = function (H) {
            G.setState({
              city: H,
            });
          }),
          (G.onChangeCountry = function (H) {
            G.setState({
              country: H,
            });
          }),
          (G.onChangeOccupation = function (H) {
            G.setState({
              occupation: H,
            });
          }),
          (G.onChangeCompany = function (H) {
            G.setState({
              company: H,
            });
          }),
          (G.onChangeSchool = function (H) {
            G.setState({
              school: H,
            });
          }),
          (G.onChangeAboutMe = function (H) {
            G.setState({
              aboutMe: H,
            });
          }),
          (G.onChangeInfoHere = function (H) {
            G.setState({
              infoHere: H,
            });
          }),
          (G.onChangeCollections = function (H) {
            G.setState({
              collections: H,
            });
          }),
          (G.onChangeIdeal = function (H) {
            G.setState({
              ideal: H,
            });
          }),
          (G.onChangeErogenic = function (H) {
            G.setState({
              erogenic: H,
            });
          }),
          (G.onChangeFavorite = function (H) {
            G.setState({
              favorite: H,
            });
          }),
          (G.onChangeHate = function (H) {
            G.setState({
              hate: H,
            });
          }),
          (G.send = function () {
            var H = G.state,
              I = H.nickName,
              J = H.password,
              K = H.password_confirm,
              L = H.firstName,
              N = H.lastName,
              O = H.gender,
              Q = H.birthYear,
              R = H.birthMonth,
              U = H.birthDay,
              V = H.relations,
              W = H.sexuality,
              X = H.website,
              Y = H.birthPlace,
              Z = H.city,
              aa = H.country,
              ab = H.occupation,
              ac = H.company,
              ad = H.school,
              ae = H.aboutMe,
              af = H.infoHere,
              ag = H.collections,
              ah = H.ideal,
              ai = H.erogenic,
              aj = H.favorite,
              ak = H.hate,
              al = G.props.Member,
              am = {
                nickName: I,
                firstName: L,
                lastName: N,
                gender: O,
                birthday: Q + "-" + R + "-" + U,
                relations: V,
                sexuality: W,
                website: X,
                birthPlace: Y,
                city: Z,
                country: aa,
                occupation: ab,
                company: ac,
                school: ad,
                aboutMe: ae,
                infoHere: af,
                collections: ag,
                ideal: ah,
                erogenic: ai,
                favorite: aj,
                hate: ak,
              };
            "" !== J && null !== J && (am.password = J),
              "" !== K && null !== K && (am.password_confirm = K),
              y.default.fetchPost(
                p.API_USEREDIT + "/" + al.memberInfo.uid,
                am,
                function (an) {
                  var ao = an.errorMsg,
                    ap = {
                      duration: 3000,
                      style: {
                        padding: 0,
                        zIndex: 9999,
                      },
                      textStyle: {
                        fontSize: 16,
                      },
                      type: "0" === an.data.status ? "danger" : "success",
                    };
                  g.toastTop.show(ao, ap);
                }
              );
          }),
          (G.initData = function () {
            var H = G.props.Member;
            y.default.fetchGet(p.API_USEREDIT + "/" + H.memberInfo.uid, {}, function (I) {
              var J = I.data,
                K = J.birthday,
                L = null == K ? void 0 : K.split("-");
              G.setState({
                nickName: J.nickName,
                firstName: J.firstName,
                lastName: J.lastName,
                gender: J.gender,
                birthYear: L[0],
                birthMonth: L[1],
                birthDay: L[2],
                relations: J.relations,
                sexuality: J.sexuality,
                website: J.website,
                birthPlace: J.birthPlace,
                city: J.city,
                country: J.country,
                occupation: J.occupation,
                company: J.company,
                school: J.school,
                aboutMe: J.aboutMe,
                infoHere: J.infoHere,
                collections: J.collections,
                ideal: J.ideal,
                erogenic: J.erogenic,
                favorite: J.favorite,
                hate: J.hate,
              });
            });
          }),
          (G.state = {
            nickName: null,
            password: null,
            password_confirm: null,
            firstName: null,
            lastName: null,
            gender: null,
            birthYear: null,
            birthMonth: null,
            birthDay: null,
            relations: null,
            sexuality: null,
            website: null,
            birthPlace: null,
            city: null,
            country: null,
            occupation: null,
            company: null,
            school: null,
            aboutMe: null,
            infoHere: null,
            collections: null,
            ideal: null,
            erogenic: null,
            favorite: null,
            hate: null,
          }),
          G
        );
      }
      return (
        n.default(B, [
          {
            key: "componentDidMount",
            value: function () {
              (this._isMounted = true), this.initData();
            },
          },
          {
            key: "componentWillUnmount",
            value: function () {
              this._isMounted = false;
            },
          },
          {
            key: "render",
            value: function () {
              var F = this,
                G = this.state,
                H = G.nickName,
                I = G.password,
                J = G.password_confirm,
                K = G.firstName,
                L = G.lastName,
                N = (G.gender, G.birthYear),
                O = G.birthMonth,
                Q = G.birthDay,
                R = G.relations,
                U = G.sexuality,
                V = G.website,
                W = G.birthPlace,
                X = G.city,
                Y = G.country,
                Z = G.occupation,
                aa = G.company,
                ab = G.school,
                ac = G.aboutMe,
                ad = G.infoHere,
                ae = G.collections,
                af = G.ideal,
                ag = G.erogenic,
                ah = G.favorite,
                ai = G.hate,
                aj = this.props.Member.memberInfo;
              return s.default.createElement(
                f.SafeAreaView,
                {
                  style: S.AndroidSafeArea,
                },
                s.default.createElement(b.default, {
                  title: C.lang("個人"),
                }),
                s.default.createElement(
                  f.ScrollView,
                  {
                    style: [
                      "1" === g.darkMode
                        ? {
                            backgroundColor: x.colors.primaryDark,
                          }
                        : {
                            backgroundColor: x.colors.primary,
                          },
                    ],
                  },
                  s.default.createElement(
                    f.View,
                    {
                      style: [
                        P.mainContainer,
                        "1" === g.darkMode
                          ? {
                              backgroundColor: x.colors.main,
                            }
                          : {
                              backgroundColor: "white",
                            },
                      ],
                    },
                    s.default.createElement(
                      f.View,
                      {
                        style: P.section,
                      },
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            {
                              fontSize: 18,
                            },
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("帳戶信息")
                      ),
                      s.default.createElement(h.Divider, {
                        style: {
                          width: "100%",
                          marginLeft: "auto",
                          marginRight: "auto",
                          marginVertical: 10,
                        },
                      }),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("用戶名")
                      ),
                      s.default.createElement(f.TextInput, {
                        style: [
                          P.input,
                          "1" === g.darkMode
                            ? {
                                backgroundColor: x.colors.primaryDark,
                                color: "white",
                              }
                            : {},
                        ],
                        value: aj.username,
                        editable: false,
                      }),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("EMAIL")
                      ),
                      s.default.createElement(f.TextInput, {
                        style: [
                          P.input,
                          "1" === g.darkMode
                            ? {
                                backgroundColor: x.colors.primaryDark,
                                color: "white",
                              }
                            : {},
                        ],
                        value: aj.email,
                        editable: false,
                      }),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("暱稱")
                      ),
                      s.default.createElement(f.TextInput, {
                        style: [
                          P.input,
                          "1" === g.darkMode
                            ? {
                                backgroundColor: x.colors.primaryDark,
                                color: "white",
                              }
                            : {},
                        ],
                        value: H,
                        onChangeText: this.onChangeNickName,
                      }),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("密碼")
                      ),
                      s.default.createElement(f.TextInput, {
                        style: [
                          P.input,
                          "1" === g.darkMode
                            ? {
                                backgroundColor: x.colors.primaryDark,
                                color: "white",
                              }
                            : {},
                        ],
                        value: I,
                        onChangeText: this.onChangePassword,
                      }),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("重新輸入密碼")
                      ),
                      s.default.createElement(f.TextInput, {
                        style: [
                          P.input,
                          "1" === g.darkMode
                            ? {
                                backgroundColor: x.colors.primaryDark,
                                color: "white",
                              }
                            : {},
                        ],
                        value: J,
                        onChangeText: this.onChangePassword_confirm,
                      })
                    ),
                    s.default.createElement(
                      f.View,
                      {
                        style: P.section,
                      },
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            {
                              fontSize: 18,
                            },
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("個人信息")
                      ),
                      s.default.createElement(h.Divider, {
                        style: {
                          width: "100%",
                          marginLeft: "auto",
                          marginRight: "auto",
                          marginVertical: 10,
                        },
                      }),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("名字")
                      ),
                      s.default.createElement(f.TextInput, {
                        style: [
                          P.input,
                          "1" === g.darkMode
                            ? {
                                backgroundColor: x.colors.primaryDark,
                                color: "white",
                              }
                            : {},
                        ],
                        value: K,
                        onChangeText: this.onChangeFirstName,
                      }),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("姓")
                      ),
                      s.default.createElement(f.TextInput, {
                        style: [
                          P.input,
                          "1" === g.darkMode
                            ? {
                                backgroundColor: x.colors.primaryDark,
                                color: "white",
                              }
                            : {},
                        ],
                        value: L,
                        onChangeText: this.onChangeLastName,
                      }),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("生日")
                      ),
                      s.default.createElement(
                        f.View,
                        {
                          style: {
                            flexDirection: "row",
                            alignItems: "center",
                          },
                        },
                        s.default.createElement(f.TextInput, {
                          style: [
                            P.input,
                            "1" === g.darkMode
                              ? {
                                  backgroundColor: x.colors.primaryDark,
                                  color: "white",
                                }
                              : {},
                          ],
                          placeholder: "yyyy",
                          value: N,
                          maxLength: 4,
                          onChangeText: this.onChangeBirthYear,
                          keyboardType: "numeric",
                        }),
                        s.default.createElement(f.Text, null, " - "),
                        s.default.createElement(f.TextInput, {
                          style: [
                            P.input,
                            "1" === g.darkMode
                              ? {
                                  backgroundColor: x.colors.primaryDark,
                                  color: "white",
                                }
                              : {},
                          ],
                          placeholder: "mm",
                          value: O,
                          maxLength: 2,
                          onChangeText: this.onChangeBirthMonth,
                          keyboardType: "numeric",
                        }),
                        s.default.createElement(f.Text, null, " - "),
                        s.default.createElement(f.TextInput, {
                          style: [
                            P.input,
                            "1" === g.darkMode
                              ? {
                                  backgroundColor: x.colors.primaryDark,
                                  color: "white",
                                }
                              : {},
                          ],
                          placeholder: "dd",
                          value: Q,
                          maxLength: 2,
                          onChangeText: this.onChangeBirthDay,
                          keyboardType: "numeric",
                        })
                      ),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("關係")
                      ),
                      s.default.createElement(
                        E.Picker,
                        {
                          selectedValue: R,
                          onValueChange: function (ak, al) {
                            return F.setState({
                              relations: ak,
                            });
                          },
                        },
                        s.default.createElement(E.Picker.Item, {
                          label: "---",
                          value: "",
                        }),
                        s.default.createElement(E.Picker.Item, {
                          label: C.lang("單身"),
                          value: "Single",
                        }),
                        s.default.createElement(E.Picker.Item, {
                          label: C.lang("非單身"),
                          value: "Taken",
                        }),
                        s.default.createElement(E.Picker.Item, {
                          label: C.lang("開放"),
                          value: "Open",
                        })
                      ),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("興趣")
                      ),
                      s.default.createElement(
                        E.Picker,
                        {
                          selectedValue: U,
                          onValueChange: function (ak, al) {
                            return F.setState({
                              sexuality: ak,
                            });
                          },
                        },
                        s.default.createElement(E.Picker.Item, {
                          label: "---",
                          value: "",
                        }),
                        s.default.createElement(E.Picker.Item, {
                          label: C.lang("男"),
                          value: "Guys",
                        }),
                        s.default.createElement(E.Picker.Item, {
                          label: C.lang("女"),
                          value: "Girls",
                        }),
                        s.default.createElement(E.Picker.Item, {
                          label: C.lang("男+女"),
                          value: "Guys + Girls",
                        })
                      ),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("網站")
                      ),
                      s.default.createElement(f.TextInput, {
                        style: [
                          P.input,
                          "1" === g.darkMode
                            ? {
                                backgroundColor: x.colors.primaryDark,
                                color: "white",
                              }
                            : {},
                        ],
                        value: V,
                        onChangeText: this.onChangeWebsite,
                      })
                    ),
                    s.default.createElement(
                      f.View,
                      {
                        style: P.section,
                      },
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            {
                              fontSize: 18,
                            },
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("位置信息")
                      ),
                      s.default.createElement(h.Divider, {
                        style: {
                          width: "100%",
                          marginLeft: "auto",
                          marginRight: "auto",
                          marginVertical: 10,
                        },
                      }),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("出生地")
                      ),
                      s.default.createElement(f.TextInput, {
                        style: [
                          P.input,
                          "1" === g.darkMode
                            ? {
                                backgroundColor: x.colors.primaryDark,
                                color: "white",
                              }
                            : {},
                        ],
                        value: W,
                        onChangeText: this.onChangeBirthPlace,
                      }),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("城市")
                      ),
                      s.default.createElement(f.TextInput, {
                        style: [
                          P.input,
                          "1" === g.darkMode
                            ? {
                                backgroundColor: x.colors.primaryDark,
                                color: "white",
                              }
                            : {},
                        ],
                        value: X,
                        onChangeText: this.onChangeCity,
                      }),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("國家")
                      ),
                      s.default.createElement(f.TextInput, {
                        style: [
                          P.input,
                          "1" === g.darkMode
                            ? {
                                backgroundColor: x.colors.primaryDark,
                                color: "white",
                              }
                            : {},
                        ],
                        value: Y,
                        onChangeText: this.onChangeCountry,
                      }),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("職業")
                      ),
                      s.default.createElement(f.TextInput, {
                        style: [
                          P.input,
                          "1" === g.darkMode
                            ? {
                                backgroundColor: x.colors.primaryDark,
                                color: "white",
                              }
                            : {},
                        ],
                        value: Z,
                        onChangeText: this.onChangeOccupation,
                      }),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("公司")
                      ),
                      s.default.createElement(f.TextInput, {
                        style: [
                          P.input,
                          "1" === g.darkMode
                            ? {
                                backgroundColor: x.colors.primaryDark,
                                color: "white",
                              }
                            : {},
                        ],
                        value: aa,
                        onChangeText: this.onChangeCompany,
                      }),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("學校")
                      ),
                      s.default.createElement(f.TextInput, {
                        style: [
                          P.input,
                          "1" === g.darkMode
                            ? {
                                backgroundColor: x.colors.primaryDark,
                                color: "white",
                              }
                            : {},
                        ],
                        value: ab,
                        onChangeText: this.onChangeSchool,
                      })
                    ),
                    s.default.createElement(
                      f.View,
                      {
                        style: P.section,
                      },
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            {
                              fontSize: 18,
                            },
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("隨機信息")
                      ),
                      s.default.createElement(h.Divider, {
                        style: {
                          width: "100%",
                          marginLeft: "auto",
                          marginRight: "auto",
                          marginVertical: 10,
                        },
                      }),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("關於我")
                      ),
                      s.default.createElement(f.TextInput, {
                        numberOfLines: 5,
                        multiline: true,
                        style: [
                          P.inputBlock,
                          "1" === g.darkMode
                            ? {
                                backgroundColor: x.colors.primaryDark,
                                color: "white",
                              }
                            : {},
                        ],
                        value: ac,
                        onChangeText: this.onChangeAboutMe,
                      }),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("這裡的")
                      ),
                      s.default.createElement(f.TextInput, {
                        numberOfLines: 5,
                        multiline: true,
                        style: [
                          P.inputBlock,
                          "1" === g.darkMode
                            ? {
                                backgroundColor: x.colors.primaryDark,
                                color: "white",
                              }
                            : {},
                        ],
                        value: ad,
                        onChangeText: this.onChangeInfoHere,
                      }),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("收藏性類別")
                      ),
                      s.default.createElement(f.TextInput, {
                        numberOfLines: 5,
                        multiline: true,
                        style: [
                          P.inputBlock,
                          "1" === g.darkMode
                            ? {
                                backgroundColor: x.colors.primaryDark,
                                color: "white",
                              }
                            : {},
                        ],
                        value: ae,
                        onChangeText: this.onChangeCollections,
                      }),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("最喜歡的理想性伴侶")
                      ),
                      s.default.createElement(f.TextInput, {
                        numberOfLines: 5,
                        multiline: true,
                        style: [
                          P.inputBlock,
                          "1" === g.darkMode
                            ? {
                                backgroundColor: x.colors.primaryDark,
                                color: "white",
                              }
                            : {},
                        ],
                        value: af,
                        onChangeText: this.onChangeIdeal,
                      }),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("我的Erogenic區")
                      ),
                      s.default.createElement(f.TextInput, {
                        numberOfLines: 5,
                        multiline: true,
                        style: [
                          P.inputBlock,
                          "1" === g.darkMode
                            ? {
                                backgroundColor: x.colors.primaryDark,
                                color: "white",
                              }
                            : {},
                        ],
                        value: ag,
                        onChangeText: this.onChangeErogenic,
                      }),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("最喜歡")
                      ),
                      s.default.createElement(f.TextInput, {
                        numberOfLines: 5,
                        multiline: true,
                        style: [
                          P.inputBlock,
                          "1" === g.darkMode
                            ? {
                                backgroundColor: x.colors.primaryDark,
                                color: "white",
                              }
                            : {},
                        ],
                        value: ah,
                        onChangeText: this.onChangeFavorite,
                      }),
                      s.default.createElement(
                        f.Text,
                        {
                          style: [
                            P.options,
                            "1" === g.darkMode
                              ? {
                                  color: x.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        C.lang("最討厭")
                      ),
                      s.default.createElement(f.TextInput, {
                        numberOfLines: 5,
                        multiline: true,
                        style: [
                          P.inputBlock,
                          "1" === g.darkMode
                            ? {
                                backgroundColor: x.colors.primaryDark,
                                color: "white",
                              }
                            : {},
                        ],
                        value: ai,
                        onChangeText: this.onChangeHate,
                      })
                    ),
                    s.default.createElement(
                      f.View,
                      {
                        style: [P.section],
                      },
                      s.default.createElement(f.Button, {
                        title: C.lang("保存使用偏好"),
                        onPress: this.send,
                        color: "" + x.colors.secondary,
                      })
                    )
                  )
                )
              );
            },
          },
        ]),
        B
      );
    })(s.Component),
    w = k.connect(function (j) {
      return {
        Member: j.Member,
      };
    })(v);
  e.default = w;
  var P = f.StyleSheet.create({
      mainContainer: {
        padding: 10,
        marginTop: 10,
      },
      section: {
        marginHorizontal: 7,
        marginVertical: 10,
      },
      options: {
        fontSize: 16,
        marginVertical: 3,
      },
      input: {
        marginVertical: 5,
        backgroundColor: x.colors.primary,
        padding: 5,
      },
      inputBlock: {
        marginVertical: 5,
        backgroundColor: x.colors.primary,
        padding: 5,
        textAlignVertical: "top",
      },
      content: {
        marginVertical: 3,
      },
      repliesContent: {
        marginVertical: 3,
        color: x.colors.secondary,
      },
    }),
    S = f.StyleSheet.create({
      AndroidSafeArea: {
        flex: 1,
        backgroundColor: x.colors.main,
        paddingTop: "android" === f.Platform.OS ? f.StatusBar.currentHeight : 0,
      },
    });
}
