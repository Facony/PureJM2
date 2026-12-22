/*!
 * module 2255
 * deps: [1,55,2,729,730,1424,1628,651,2158,2160,825,807]
 */
export default function __module_2255__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const colors = r(d[3]).colors;
  const FastImage = interopDefault(r(d[4])).default;
  const ComicCard = interopDefault(r(d[5])).default;
  const randomUtils = interopDefault(r(d[6])).default;
  const lang = r(d[7]).lang;
  const uiHelper = r(d[8]);
  const { styles } = r(d[9]);
  const navigation = r(d[10]);
  const loadingGif = r(d[11]);

  // 搜索页随机推荐区块：加载状态、随机推荐卡片网格、随机推荐按钮与跳转。
  const renderSearchRecommendSection = ({
    g,
    Search,
    listData,
    randomRecommendList,
  }) =>
    Search.isRandomRecommendLoading
      ? React.createElement(
          ReactNative.View,
          {
            style: {
              justifyContent: "center",
              flexDirection: "row",
            },
          },
          React.createElement(FastImage, {
            source: loadingGif,
            style: {
              width: 50,
              height: 50,
            },
          })
        )
      : listData.content.length === 0 &&
        React.createElement(
          ReactNative.View,
          {
            style: [styles.section, uiHelper.getDarkBackgroundStyle(g, colors)],
          },
          React.createElement(
            ReactNative.Text,
            {
              style: [
                styles.sectionTitle,
                g.darkMode === "1"
                  ? {
                      color: colors.textPrimaryDark,
                      backgroundColor: colors.backgroundDark,
                    }
                  : {},
              ],
            },
            lang("隨機推薦")
          ),
          React.createElement(
            ReactNative.View,
            {
              style: [
                styles.randomBlock,
                uiHelper.getDarkBackgroundStyle(g, colors),
              ],
            },
            randomRecommendList.map((item, index) =>
              React.createElement(ComicCard, {
                key: index,
                item,
                imageStyle: {
                  height: 145,
                },
                contentContainerStyle: {
                  flexDirection: "column",
                  padding: 0,
                },
              })
            )
          ),
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              onPress: () => {
                const targetId =
                  randomRecommendList && randomRecommendList.length > 0
                    ? (() => {
                        const picked =
                          randomRecommendList[
                            randomUtils.getRandom(0, randomRecommendList.length)
                          ];
                        return picked == null ? undefined : picked.id;
                      })()
                    : 10000;
                navigation.navigate("Detail", {
                  id: targetId,
                });
              },
              style: [
                {
                  padding: 15,
                  alignItems: "center",
                  borderColor: colors.primary,
                  borderWidth: 1,
                },
                uiHelper.getDarkBackgroundStyle(g, colors),
              ],
            },
            React.createElement(
              ReactNative.Text,
              {
                style: {
                  color: colors.secondary,
                },
              },
              lang("隨機推薦")
            )
          )
        );

  e.renderSearchRecommendSection = renderSearchRecommendSection;
}
