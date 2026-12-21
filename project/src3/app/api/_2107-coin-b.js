/*!
 * module 2107
 * deps: []
 */
export default function __module_2107__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = r(d[2]),
    l = t(r(d[3])),
    c = r(d[4]),
    u = r(d[5]),
    f = t(r(d[6])),
    s = (function (b, h) {
      if (!h && b && b.__esModule) return b;
      if (null === b || ("object" != typeof b && "function" != typeof b))
        return {
          default: b,
        };
      var j = p(h);
      if (j && j.has(b)) return j.get(b);
      var k = {},
        q = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var v in b)
        if ("default" !== v && Object.prototype.hasOwnProperty.call(b, v)) {
          var w = q ? Object.getOwnPropertyDescriptor(b, v) : null;
          w && (w.get || w.set) ? Object.defineProperty(k, v, w) : (k[v] = b[v]);
        }
      (k.default = b), j && j.set(b, k);
      return k;
    })(r(d[7]));
  function p(b) {
    if ("function" != typeof WeakMap) return null;
    var h = new WeakMap(),
      j = new WeakMap();
    return (p = function (k) {
      return k ? j : h;
    })(b);
  }
  var y = function (b) {
    var h = b.modalVisible,
      j = b.data,
      k = b.memberCoin,
      q = b.handleModal,
      v = b.refreshData;
    return n.default.createElement(
      o.Modal,
      {
        animationType: "slide",
        visible: h,
        transparent: true,
      },
      n.default.createElement(
        o.View,
        {
          style: T.modalContainer,
        },
        n.default.createElement(
          o.Text,
          {
            style: T.modalTitle,
          },
          u.lang("JCoin兌換")
        ),
        n.default.createElement(
          o.View,
          {
            style: T.coinInfo,
          },
          n.default.createElement(l.default, {
            source: r(d[8]),
            style: T.coinImage,
          }),
          n.default.createElement(o.Text, null, j.price + u.lang("JCoin"))
        ),
        n.default.createElement(
          o.Text,
          {
            style: T.modalText,
          },
          u.lang("兌換禁漫去碼漫畫")
        ),
        n.default.createElement(
          o.Text,
          {
            style: T.modalSubText,
          },
          u.lang("現有") + (k || "????") + " JCoin"
        ),
        n.default.createElement(
          o.TouchableOpacity,
          {
            style: T.confirmButton,
            onPress: function () {
              f.default.fetchPost(
                s.API_COIN_BUY_COMICS,
                {
                  id: j.id,
                },
                function (w) {
                  var x = w.data.msg,
                    z = {
                      duration: 3000,
                      style: {
                        padding: 0,
                        zIndex: 9999,
                      },
                      textStyle: {
                        fontSize: 16,
                      },
                      type: "fail" === w.data.status ? "danger" : "success",
                    };
                  "fail" === w.data.status && g.toastTop.show(x, z),
                    "ok" === w.data.status &&
                      (q(),
                      g.toastTop.show(x, z),
                      setTimeout(function () {
                        return v();
                      }, 1000));
                }
              );
            },
          },
          n.default.createElement(
            o.Text,
            {
              style: T.confirmButtonText,
            },
            u.lang("確認兌換")
          )
        ),
        n.default.createElement(
          o.TouchableOpacity,
          {
            style: T.cancelButton,
            onPress: q,
          },
          n.default.createElement(o.Text, null, u.lang("考慮一下"))
        )
      )
    );
  };
  e.default = y;
  var T = o.StyleSheet.create({
    modalContainer: {
      paddingVertical: 10,
      backgroundColor: "white",
      marginTop: "auto",
      marginBottom: "auto",
      marginHorizontal: 20,
      alignItems: "center",
    },
    modalTitle: {
      color: c.colors.secondary,
      fontWeight: "bold",
      fontSize: 24,
      marginVertical: 10,
    },
    coinInfo: {
      flexDirection: "row",
      marginVertical: 5,
    },
    coinImage: {
      width: 15,
      height: 15,
      alignSelf: "center",
      marginRight: 5,
    },
    modalText: {
      marginVertical: 5,
    },
    modalSubText: {
      color: c.colors.tertiary,
      fontSize: 11,
      marginBottom: 20,
    },
    confirmButton: {
      paddingVertical: 10,
      paddingHorizontal: 20,
      backgroundColor: c.colors.secondary,
      marginVertical: 5,
      borderRadius: 5,
    },
    confirmButtonText: {
      color: "white",
    },
    cancelButton: {
      paddingVertical: 10,
      paddingHorizontal: 20,
      color: c.colors.tertiary,
      borderRadius: 5,
    },
  });
}
