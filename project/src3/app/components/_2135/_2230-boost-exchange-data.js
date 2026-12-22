/*!
 * module 2230
 * deps: [1,55,2,730,651,2136,2137,2014,2015,2164]
 */
export default function __module_2230__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const FastImage = interopDefault(r(d[3])).default;
  const lang = r(d[4]).lang;
  const { styles } = r(d[9]);

  // 免广告权益兑换页静态数据：套餐项与 J罐/充能 FAQ。
  const createBoostPackages = () => [
    {
      title: lang("全站無廣告\n1J罐/30天"),
      imgUrl: r(d[5]),
    },
    {
      title: lang("全站無廣告\n3充能/1天"),
      imgUrl: r(d[6]),
    },
  ];

  const createFaqList = () => [
    {
      id: 1,
      title: () =>
        React.createElement(
          ReactNative.View,
          {
            style: {
              flexDirection: "row",
              alignItems: "center",
            },
          },
          React.createElement(
            ReactNative.Text,
            {
              style: styles.headText,
            },
            lang("什麼是J罐")
          ),
          React.createElement(FastImage, {
            source: r(d[7]),
            style: styles.headJarIcon,
          }),
          React.createElement(
            ReactNative.Text,
            {
              style: styles.headText,
            },
            lang("?什麼是充能")
          ),
          React.createElement(FastImage, {
            source: r(d[8]),
            style: styles.headChargeIcon,
          }),
          React.createElement(
            ReactNative.Text,
            {
              style: styles.headText,
            },
            lang("?")
          )
        ),
      body: lang(
        "J罐是一種禁漫天堂專屬的能源道具，只要將J罐充能至滿後使用就能長時間隱蔽站內所有廣告"
      ),
    },
    {
      id: 2,
      title: () =>
        React.createElement(
          ReactNative.View,
          {
            style: {
              flexDirection: "row",
              alignItems: "center",
            },
          },
          React.createElement(
            ReactNative.Text,
            {
              style: styles.headText,
            },
            lang("如何賺取J罐")
          ),
          React.createElement(FastImage, {
            source: r(d[7]),
            style: styles.headJarIcon,
          }),
          React.createElement(
            ReactNative.Text,
            {
              style: styles.headText,
            },
            lang("or充能")
          ),
          React.createElement(FastImage, {
            source: r(d[8]),
            style: styles.headChargeIcon,
          }),
          React.createElement(
            ReactNative.Text,
            {
              style: styles.headText,
            },
            lang("?")
          )
        ),
      body: lang(
        "1.觀看漫畫10分鐘\n2.10000 J幣 換1充能 (無限制)\n3.邀請碼 (邀請1人 / +3充能)"
      ),
    },
    {
      id: 3,
      title: () =>
        React.createElement(
          ReactNative.Text,
          {
            style: styles.headText,
          },
          lang("未到期再兌換是否累加?")
        ),
      body: lang(
        "未到期的能量都可以進行累加，但一旦到期便作廢，請注意使用期限"
      ),
    },
    {
      id: 4,
      title: () =>
        React.createElement(
          ReactNative.Text,
          {
            style: styles.headText,
          },
          lang("APP和網頁是否需要分開兌換?")
        ),
      body: lang("APP和網頁可以合併使用喔"),
    },
  ];

  e.createBoostPackages = createBoostPackages;
  e.createFaqList = createFaqList;
}
