/*!
 * module 648
 * deps: []
 */
export default function __module_648__(g, r, i, a, m, e, d) {
  var n = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var t = n(r(d[1])),
    s = r(d[2]),
    u = r(d[3]),
    c = (function (q, z) {
      if (!z && q && q.__esModule) return q;
      if (null === q || ("object" != typeof q && "function" != typeof q))
        return {
          default: q,
        };
      var A = l(z);
      if (A && A.has(q)) return A.get(q);
      var B = {},
        D = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var E in q)
        if ("default" !== E && Object.prototype.hasOwnProperty.call(q, E)) {
          var F = D ? Object.getOwnPropertyDescriptor(q, E) : null;
          F && (F.get || F.set) ? Object.defineProperty(B, E, F) : (B[E] = q[E]);
        }
      (B.default = q), A && A.set(q, B);
      return B;
    })(r(d[4])),
    o = r(d[5]),
    p = r(d[6]);
  function l(q) {
    if ("function" != typeof WeakMap) return null;
    var z = new WeakMap(),
      A = new WeakMap();
    return (l = function (B) {
      return B ? A : z;
    })(q);
  }
  var f = 0,
    h = 0,
    v = r(d[7]),
    x = r(d[8]),
    _ = new Date(),
    k = new Date(_.toUTCString()),
    b = Math.floor(k.getTime() / 1000),
    w = b + "," + s.version,
    P = v(String(b) + c.token),
    y = function (q) {
      var z = q.split("/");
      return z[3].includes("?") ? z[3].substr(0, z[3].indexOf("?")) : z[3];
    },
    O = function (q) {
      var z = q.split("/"),
        A = z[2];
      return "setting" === (z[3].includes("?") ? z[3].substr(0, z[3].indexOf("?")) : z[3])
        ? q.replace(A, g.setting_host)
        : g.api_host
        ? q.replace(A, g.api_host)
        : q;
    },
    j = function (q, z, A) {
      var B = "https://" + p.getCnWebHost() + "/stray",
        D = "https://" + p.getCnWebHost() + "/?utm_source=app&utm_medium=app";
      "maxRetries" !== q
        ? u.Alert.alert(
            o.lang("錯誤"),
            z,
            [
              {
                text: o.lang("重試"),
                onPress: function () {
                  var E;
                  (E =
                    (g.api_data.Server.indexOf(g.api_host) + 1) %
                    g.api_data.Server.length),
                    (g.api_host = g.api_data.Server[E]),
                    (g.api_line_index = E + 1),
                    A();
                },
              },
              {
                text: o.lang("網頁"),
                onPress: function () {
                  return u.Linking.openURL(D);
                },
              },
              {
                text: o.lang("APP更新"),
                onPress: function () {
                  return u.Linking.openURL(B);
                },
              },
              {
                text: o.lang("取消"),
                onPress: function () {},
              },
            ],
            {
              cancelable: false,
            }
          )
        : u.Alert.alert(
            o.lang("錯誤"),
            z,
            [
              {
                text: o.lang("網頁"),
                onPress: function () {
                  return u.Linking.openURL(D);
                },
              },
              {
                text: o.lang("APP更新"),
                onPress: function () {
                  return u.Linking.openURL(B);
                },
              },
              {
                text: o.lang("取消"),
                onPress: function () {},
              },
            ],
            {
              cancelable: false,
            }
          );
    },
    T = function (q) {
      var z, A, B;
      return t.default.async(
        function (D) {
          for (;;)
            switch ((D.prev = D.next)) {
              case 0:
                if (q.includes("setting")) {
                  D.next = 2;
                  break;
                }
                return D.abrupt("return", "");
              case 2:
                return (
                  (D.next = 4),
                  t.default.awrap(
                    Promise.all(
                      g.api_data.Server.map(function (E, F) {
                        var G, H;
                        return t.default.async(
                          function (I) {
                            for (;;)
                              switch ((I.prev = I.next)) {
                                case 0:
                                  return (
                                    (I.prev = 0),
                                    (G = q.replace(/\/\/([^\/]+)/, "//" + E)),
                                    (I.next = 4),
                                    t.default.awrap(
                                      fetch(G, {
                                        credentials: "include",
                                        headers: {
                                          Tokenparam: w,
                                          Token: P,
                                          "User-Agent": g.ua,
                                        },
                                      })
                                    )
                                  );
                                case 4:
                                  return (
                                    (H = I.sent),
                                    I.abrupt("return", {
                                      serverIndex: F + 1,
                                      status: H.ok ? "T" : "F",
                                    })
                                  );
                                case 8:
                                  return (
                                    (I.prev = 8),
                                    (I.t0 = I.catch(0)),
                                    I.abrupt("return", {
                                      serverIndex: F + 1,
                                      status: "F",
                                    })
                                  );
                                case 11:
                                case "end":
                                  return I.stop();
                              }
                          },
                          null,
                          null,
                          [[0, 8]],
                          Promise
                        );
                      })
                    )
                  )
                );
              case 4:
                return (
                  (z = D.sent),
                  (A = g.api_data.Server.indexOf(g.api_host)),
                  (B = z
                    .map(function (E) {
                      return "" + E.status;
                    })
                    .join("")),
                  D.abrupt("return", "(" + (A + 1) + "_" + B + ")")
                );
              case 8:
              case "end":
                return D.stop();
            }
        },
        null,
        null,
        null,
        Promise
      );
    },
    S = function (q, z, A) {
      var B, D, E, F, G, H, I, J, K, L;
      return t.default.async(
        function (M) {
          for (;;)
            switch ((M.prev = M.next)) {
              case 0:
                return (M.next = 2), t.default.awrap(q.json());
              case 2:
                (B = M.sent),
                  (D = false),
                  (E = 0),
                  (F = [
                    [49, 56, 53, 72, 99, 111, 109, 105, 99, 51, 80, 65, 80, 80, 55, 82],
                    [
                      49, 56, 99, 111, 109, 105, 99, 65, 80, 80, 67, 111, 110, 116, 101,
                      110, 116,
                    ],
                  ]);
              case 6:
                if (!(E < F.length)) {
                  M.next = 29;
                  break;
                }
                return (
                  (G = F[E]),
                  (H = String.fromCharCode.apply(null, G)),
                  (I = v(b + H)),
                  (J = x.enc.Utf8.parse(I)),
                  (M.prev = 11),
                  (K = x.AES.decrypt(B.data, J, {
                    mode: x.mode.ECB,
                  })),
                  (L = K.toString(x.enc.Utf8)),
                  (M.prev = 14),
                  (B.data = JSON.parse(L)),
                  (D = true),
                  M.abrupt("break", 29)
                );
              case 20:
                (M.prev = 20), (M.t0 = M.catch(14));
              case 22:
                M.next = 26;
                break;
              case 24:
                (M.prev = 24), (M.t1 = M.catch(11));
              case 26:
                E++, (M.next = 6);
                break;
              case 29:
                D || (B.data = ""), z(B);
              case 31:
              case "end":
                return M.stop();
            }
        },
        null,
        null,
        [
          [11, 24],
          [14, 20],
        ],
        Promise
      );
    },
    U = {
      fetchGet: function (q) {
        var z,
          A,
          B,
          D,
          E,
          F,
          G,
          H,
          I,
          J,
          K,
          L = arguments;
        return t.default.async(
          function (M) {
            for (;;)
              switch ((M.prev = M.next)) {
                case 0:
                  return (
                    (z = L.length > 1 && void 0 !== L[1] ? L[1] : {}),
                    (A = L.length > 2 && void 0 !== L[2] ? L[2] : function () {}),
                    (B = L.length > 3 && void 0 !== L[3] ? L[3] : function () {}),
                    (D = y(q)),
                    (q = O(q)),
                    (E = new Date()),
                    (F =
                      g.api_source && g.api_line_index
                        ? "" + g.api_source + g.api_line_index
                        : "未知"),
                    (G = o.lang(
                      "Get 發生錯誤，請回報管理員 \n\n現在時間：" +
                        E +
                        " ,\nsource：" +
                        F +
                        "\nkey：" +
                        D +
                        "\n\n＊目前版本為 " +
                        s.version +
                        "版，最新版本為 " +
                        g.setting_version +
                        "版\n\n若仍有問題請截圖到官方Discord群\nhttps://discord.gg/V74p7HM\n#網站與app問題回報\n\n"
                    )),
                    z &&
                      (H = Object.keys(z)
                        .reduce(function (N, Q) {
                          return N.push(Q + "=" + encodeURIComponent(z[Q])), N;
                        }, [])
                        .join("&")) &&
                      (q += "?" + H),
                    (g.current_url = q),
                    (M.prev = 10),
                    (M.next = 13),
                    t.default.awrap(
                      fetch(q, {
                        credentials: "include",
                        headers: {
                          Tokenparam: w,
                          Token: P,
                          "User-Agent": g.ua,
                        },
                      })
                    )
                  );
                case 13:
                  if ((I = M.sent).ok || 401 === I.status) {
                    M.next = 27;
                    break;
                  }
                  return (M.next = 17), t.default.awrap(T(q));
                case 17:
                  if (((J = M.sent), !(f < 3))) {
                    M.next = 24;
                    break;
                  }
                  return (
                    f++,
                    j(q.split("/")[3], "" + I.status + J + "\x0a" + G, function () {
                      return U.fetchGet(q, z, A, B);
                    }),
                    M.abrupt("return")
                  );
                case 24:
                  return (
                    j("maxRetries", "達到最大重試次數\n" + G, function () {}),
                    B(o.lang("達到最大重試次數")),
                    M.abrupt("return")
                  );
                case 27:
                  return (M.next = 29), t.default.awrap(S(I, A));
                case 29:
                  M.next = 38;
                  break;
                case 31:
                  return (
                    (M.prev = 31),
                    (M.t0 = M.catch(10)),
                    (M.next = 35),
                    t.default.awrap(T(q))
                  );
                case 35:
                  (K = M.sent),
                    j(q.split("/")[3], "" + M.t0 + K + "\x0a" + G, function () {
                      return U.fetchGet(q, z, A, B);
                    }),
                    B(M.t0);
                case 38:
                case "end":
                  return M.stop();
              }
          },
          null,
          null,
          [[10, 31]],
          Promise
        );
      },
      fetchPost: function (q) {
        var z,
          A,
          B,
          D,
          E,
          F,
          G,
          H,
          I,
          J,
          K,
          L = arguments;
        return t.default.async(
          function (M) {
            for (;;)
              switch ((M.prev = M.next)) {
                case 0:
                  return (
                    (z = L.length > 1 && void 0 !== L[1] ? L[1] : {}),
                    (A = L.length > 2 && void 0 !== L[2] ? L[2] : function () {}),
                    (B = L.length > 3 && void 0 !== L[3] ? L[3] : function () {}),
                    (D = y(q)),
                    (q = O(q)),
                    (E = new Date()),
                    (F =
                      g.api_source && g.api_line_index
                        ? "" + g.api_source + g.api_line_index
                        : "未知"),
                    (G = o.lang(
                      "Post 發生錯誤，請回報管理員 \n\n現在時間：" +
                        E +
                        " ,\nsource：" +
                        F +
                        "\nkey：" +
                        D +
                        "\n\n＊目前版本為 " +
                        s.version +
                        "版，最新版本為 " +
                        g.setting_version +
                        "版\n\n若仍有問題請截圖到官方Discord群\nhttps://discord.gg/V74p7HM\n#網站與app問題回報\n\n"
                    )),
                    (H = Object.keys(z)
                      .reduce(function (N, Q) {
                        return N.push(Q + "=" + encodeURIComponent(z[Q])), N;
                      }, [])
                      .join("&")),
                    (M.prev = 9),
                    (M.next = 12),
                    t.default.awrap(
                      fetch(q, {
                        method: "POST",
                        headers: {
                          "Content-Type": "application/x-www-form-urlencoded",
                          Tokenparam: w,
                          Token: P,
                          "User-Agent": g.ua,
                        },
                        credentials: "include",
                        body: H + "&",
                      })
                    )
                  );
                case 12:
                  if ((I = M.sent).ok || 401 === I.status) {
                    M.next = 26;
                    break;
                  }
                  return (M.next = 16), t.default.awrap(T(q));
                case 16:
                  if (((J = M.sent), !(h < 3))) {
                    M.next = 23;
                    break;
                  }
                  return (
                    h++,
                    j(q.split("/")[3], "" + I.status + J + "\x0a" + G, function () {
                      return U.fetchPost(q, z, A, B);
                    }),
                    M.abrupt("return")
                  );
                case 23:
                  return (
                    j("maxRetries", "達到最大重試次數\n" + G, function () {}),
                    B(o.lang("達到最大重試次數")),
                    M.abrupt("return")
                  );
                case 26:
                  return (M.next = 28), t.default.awrap(S(I, A));
                case 28:
                  M.next = 37;
                  break;
                case 30:
                  return (
                    (M.prev = 30),
                    (M.t0 = M.catch(9)),
                    (M.next = 34),
                    t.default.awrap(T(q))
                  );
                case 34:
                  (K = M.sent),
                    j(q.split("/")[3], "" + M.t0 + K + "\x0a" + G, function () {
                      return U.fetchPost(q, z, A, B);
                    }),
                    B(M.t0);
                case 37:
                case "end":
                  return M.stop();
              }
          },
          null,
          null,
          [[9, 30]],
          Promise
        );
      },
      fetchSkipEc: function (q) {
        var z,
          A,
          B,
          D,
          E,
          F,
          G,
          H,
          I,
          J,
          K,
          L,
          M,
          N = arguments;
        return t.default.async(
          function (Q) {
            for (;;)
              switch ((Q.prev = Q.next)) {
                case 0:
                  return (
                    (z = N.length > 1 && void 0 !== N[1] ? N[1] : {}),
                    (A = N.length > 2 && void 0 !== N[2] ? N[2] : function () {}),
                    (B = N.length > 3 && void 0 !== N[3] ? N[3] : function () {}),
                    (q = O(q)),
                    (Q.prev = 4),
                    (D = {
                      credentials: "include",
                      method: z.method || "GET",
                      headers: {
                        Tokenparam: w,
                        Token: P,
                        "User-Agent": g.ua,
                      },
                    }),
                    z &&
                      ((E = Object.keys(z)
                        .reduce(function (R, V) {
                          return R.push(V + "=" + encodeURIComponent(z[V])), R;
                        }, [])
                        .join("&")),
                      (q += E ? "?skipec=1&" + E : "?skipec=1")),
                    (Q.next = 9),
                    t.default.awrap(fetch(q, D))
                  );
                case 9:
                  if ((F = Q.sent).ok) {
                    Q.next = 24;
                    break;
                  }
                  return (Q.next = 13), t.default.awrap(F.json());
                case 13:
                  return (
                    (G = Q.sent),
                    (H = y(q)),
                    (q = O(q)),
                    (I = new Date()),
                    (J =
                      g.api_source && g.api_line_index
                        ? "" + g.api_source + g.api_line_index
                        : "未知"),
                    (K = o.lang(
                      "Post 發生錯誤，請回報管理員 \n\n現在時間：" +
                        I +
                        " ,\nsource：" +
                        J +
                        "\nkey：" +
                        H +
                        "\n\n＊目前版本為 " +
                        s.version +
                        "版，最新版本為 " +
                        g.setting_version +
                        "版\n\n若仍有問題請截圖到官方Discord群\nhttps://discord.gg/V74p7HM\n#網站與app問題回報\n\n"
                    )),
                    (Q.next = 21),
                    t.default.awrap(T(q))
                  );
                case 21:
                  throw (
                    ((L = Q.sent),
                    j(q.split("/")[3], "" + F.status + L + "\x0a" + K, function () {
                      return U.fetchSkipEc(q, z, A, B);
                    }),
                    new Error(
                      "HTTP error! Status:" + F.status + ", Message:" + G.message
                    ))
                  );
                case 24:
                  return (Q.next = 26), t.default.awrap(F.json());
                case 26:
                  (M = Q.sent), A(M), (Q.next = 33);
                  break;
                case 30:
                  (Q.prev = 30), (Q.t0 = Q.catch(4)), B(Q.t0);
                case 33:
                case "end":
                  return Q.stop();
              }
          },
          null,
          null,
          [[4, 30]],
          Promise
        );
      },
    },
    C = U;
  e.default = C;
}
