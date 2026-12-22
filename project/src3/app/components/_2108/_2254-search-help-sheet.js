/*!
 * module 2254
 * deps: [1,55,2,729,827,1920,718,2158,2160,2110,651]
 */
export default function __module_2254__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const colors = r(d[3]).colors;
  const BottomSheet = interopDefault(r(d[4])).default;
  const Divider = r(d[5]).Divider;
  const Dimensions = interopDefault(r(d[6])).default;
  const uiHelper = r(d[7]);
  const { styles } = r(d[8]);
  const searchEmptyImage = r(d[9]);
  const lang = r(d[10]).lang;

  // 搜索帮助 BottomSheet 渲染：搜索语法说明与“我都学会了”按钮。
  const renderSearchHelpSheet = ({ g, isVisible, ctx }) =>
    React.createElement(
      BottomSheet,
      {
        isVisible,
      },
      React.createElement(
        ReactNative.View,
        {
          style: uiHelper.getBottomSheetContainerStyle(g, colors),
        },
        React.createElement(
          ReactNative.Text,
          {
            style: [
              {
                margin: 10,
                fontSize: 16,
                marginLeft: "auto",
                marginRight: "auto",
              },
              uiHelper.getDarkTextStyle(g, colors),
            ],
          },
          lang("搜尋的最佳姿勢？")
        ),
        React.createElement(Divider, {
          style: {
            width: "90%",
            marginLeft: "auto",
            marginRight: "auto",
          },
        }),
        React.createElement(
          ReactNative.ScrollView,
          {
            style: {
              maxHeight: 0.7 * Dimensions.window.height,
            },
          },
          React.createElement(
            ReactNative.View,
            {
              style: {
                width: "100%",
                marginTop: 20,
              },
            },
            React.createElement(ReactNative.Image, {
              style: {
                width: 0.6 * Dimensions.window.width,
                height: ((0.6 * Dimensions.window.width) / 756) * 766,
                marginLeft: "auto",
                marginRight: "auto",
              },
              resizeMode: "contain",
              source: searchEmptyImage,
            })
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: [styles.modalTitle, uiHelper.getDarkTextStyle(g, colors)],
            },
            lang("【包含搜尋】")
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: [
                styles.modalContent,
                uiHelper.getDarkTextStyle(g, colors),
              ],
            },
            lang("搜尋全彩[空格][+]人妻,僅顯示全彩且是人妻的本本")
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: [
                styles.modalContent,
                uiHelper.getDarkTextStyle(g, colors),
              ],
            },
            lang("範例:全彩 +人妻")
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: [styles.modalTitle, uiHelper.getDarkTextStyle(g, colors)],
            },
            lang("【排除搜尋】")
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: [
                styles.modalContent,
                uiHelper.getDarkTextStyle(g, colors),
              ],
            },
            lang("搜尋全彩[空格][-]人妻,顯示全彩並排除人妻的本本")
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: [
                styles.modalContent,
                uiHelper.getDarkTextStyle(g, colors),
              ],
            },
            lang("範例:全彩 -人妻")
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: [styles.modalTitle, uiHelper.getDarkTextStyle(g, colors)],
            },
            lang("【我都要搜尋】")
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: [
                styles.modalContent,
                uiHelper.getDarkTextStyle(g, colors),
              ],
            },
            lang("搜尋全彩[空格]人妻,會顯示所有包含全彩及人妻的本本")
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: [
                styles.modalContent,
                uiHelper.getDarkTextStyle(g, colors),
              ],
            },
            lang("範例:全彩 人妻")
          )
        ),
        React.createElement(
          ReactNative.View,
          {
            style: {
              marginTop: 10,
              marginHorizontal: 50,
            },
          },
          React.createElement(ReactNative.Button, {
            title: lang("我都學會了！"),
            onPress: () => ctx.setModal(false),
            color: "" + colors.secondary,
          })
        )
      )
    );

  e.renderSearchHelpSheet = renderSearchHelpSheet;
}
