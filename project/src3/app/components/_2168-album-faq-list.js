/*!
 * module 2168
 * deps: [55,2,651,730,2014,2015,2159]
 */
export default function __module_2168__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactModule = r(d[0]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[1]);
  const lang = r(d[2]).lang;
  const FastImageModule = r(d[3]);
  const FastImage = FastImageModule.default || FastImageModule;
  const jarIcon = r(d[4]);
  const chargeIcon = r(d[5]);
  const styles = r(d[6]).styles;

  // 会员 J 罐/充能 FAQ 静态数据；保持每次调用返回新数组，标题渲染函数与原逻辑一致。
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
            source: jarIcon,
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
            source: chargeIcon,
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
            source: jarIcon,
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
            source: chargeIcon,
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
      body: lang("能量能藉由完成站內任務獲得後進行充能"),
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

  e.createFaqList = createFaqList;
}
