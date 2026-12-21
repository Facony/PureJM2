/*!
 * module 2045
 * deps: [1,155,156,157,159,162,55,2,729,825,730]
 */
export default function __module_2045__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    colors = r(d[8]).colors,
    navigation = r(d[9]),
    FastImage = interopDefault(r(d[10])).default;

  // 视频列表卡片：外链视频点击跳转浏览器，否则进入视频详情页；标题下方展示可点击标签。
  function VideoListItem(props) {
    var Setting = props.Setting;
    var video = props.data;
    var videoType = props.video_type;
    var containerStyle = props.containerStyle;
    var hiddenTags = props.hiddenTags;
    var imageStyle = props.imageStyle;
    var titleStyle = props.titleStyle;
    var backlink = video.backlink;
    var imageUri =
      videoType === "movie" || videoType === "cos"
        ? video.photo
        : Setting.info.img_host + video.photo;
    var hasBacklink = Boolean(backlink) && backlink !== "";
    var handlePress = hasBacklink
      ? function () {
          return ReactNative.Linking.openURL(backlink);
        }
      : function () {
          return navigation.navigate("VideoView", {
            id: video.id,
            video_type: videoType,
          });
        };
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
              video.tags.map(function (tag, index) {
                return React.createElement(
                  ReactNative.TouchableOpacity,
                  {
                    onPress: function () {
                      return props.pressTag({
                        video_type: videoType,
                        search_query: tag,
                      });
                    },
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
                );
              })
          )
      )
    );
  }

  e.default = VideoListItem;
}