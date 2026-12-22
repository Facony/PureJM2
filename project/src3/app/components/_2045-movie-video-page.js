/*!
 * module 2045
 * deps: [1,155,156,157,159,162,55,2,729,825,730]
 */
export default function __module_2045__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const colors = r(d[8]).colors;
  const navigation = r(d[9]);
  const FastImage = interopDefault(r(d[10])).default;

  // 视频列表卡片：外链视频点击跳转浏览器，否则进入视频详情页；标题下方展示可点击标签。
  const VideoListItem = (props) => {
    const Setting = props.Setting;
    const video = props.data;
    const videoType = props.video_type;
    const containerStyle = props.containerStyle;
    const hiddenTags = props.hiddenTags;
    const imageStyle = props.imageStyle;
    const titleStyle = props.titleStyle;
    const backlink = video.backlink;
    const imageUri =
      videoType === "movie" || videoType === "cos"
        ? video.photo
        : Setting.info.img_host + video.photo;
    const hasBacklink = Boolean(backlink) && backlink !== "";
    const handlePress = hasBacklink
      ? () => ReactNative.Linking.openURL(backlink)
      : () =>
          navigation.navigate("VideoView", {
            id: video.id,
            video_type: videoType,
          });
    return React.createElement(
      ReactNative.View,
      {
        style: [
          {
            width: "49%",
          },
          containerStyle != null ? containerStyle : {},
        ],
      },
      React.createElement(
        ReactNative.TouchableOpacity,
        {
          onPress: handlePress,
        },
        React.createElement(FastImage, {
          source: {
            uri: imageUri,
          },
          fallback: true,
          style: [
            {
              width: "100%",
              height: 120,
              borderTopLeftRadius: 3,
              borderTopRightRadius: 3,
            },
            imageStyle != null ? imageStyle : {},
          ],
          resizeMode: "cover",
        })
      ),
      React.createElement(
        ReactNative.View,
        {
          style: {
            padding: 10,
            borderBottomLeftRadius: 3,
            borderBottomRightRadius: 3,
          },
        },
        React.createElement(
          ReactNative.TouchableOpacity,
          {
            onPress: handlePress,
          },
          React.createElement(
            ReactNative.View,
            {
              style: {
                minHeight: 35,
              },
            },
            React.createElement(
              ReactNative.Text,
              {
                numberOfLines: 2,
                style: [
                  {
                    fontSize: 14,
                  },
                  titleStyle != null ? titleStyle : {},
                ],
              },
              video.title
            )
          )
        ),
        !hiddenTags &&
          React.createElement(
            ReactNative.ScrollView,
            {
              horizontal: true,
              showsHorizontalScrollIndicator: false,
              style: {
                marginTop: 20,
              },
            },
            video.tags &&
              video.tags.map((tag, index) =>
                React.createElement(
                  ReactNative.TouchableOpacity,
                  {
                    onPress: () =>
                      props.pressTag({
                        video_type: videoType,
                        search_query: tag,
                      }),
                    key: index,
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: {
                        color: colors.secondary,
                        marginRight: 4,
                        fontWeight: "bold",
                      },
                    },
                    tag
                  )
                )
              )
          )
      )
    );
  };

  e.default = VideoListItem;
}
