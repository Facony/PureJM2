/*!
 * module 2142
 * deps: [1,155,156,157,159,162,55,2,730,651,1628,825,810,729]
 */
export default function __module_2142__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const FastImage = interopDefault(r(d[8])).default;
  const lang = r(d[9]).lang;
  const utils = interopDefault(r(d[10])).default;
  const navigation = r(d[11]);
  const Icon = interopDefault(r(d[12])).default;
  const colors = r(d[13]).colors;

  // 博客卡片：作者头像、标题、是否直接游玩入口、封面图以及点赞/评论/日期信息。
  const BlogCard = (props) => {
    const blog = props.data;
    const Setting = props.Setting;
    const blogType = props.blog_type;
    const containerStyle = props.containerStyle;
    const titleStyle = props.titleStyle;
    const coverUri =
      blog.photo.indexOf("http") < 0
        ? Setting.info.img_host + blog.photo
        : blog.photo;
    return React.createElement(
      ReactNative.View,
      {
        style: [
          {
            backgroundColor: "white",
            height: "100%",
            width: "100%",
            borderRadius: 5,
          },
          containerStyle,
        ],
      },
      React.createElement(
        ReactNative.View,
        {
          style: {
            flexDirection: "row",
            height: 40,
            alignItems: "center",
            marginTop: 5,
            marginBottom: 5,
            paddingRight: 10,
          },
        },
        React.createElement(
          ReactNative.View,
          {
            style: {
              flex: 1,
            },
          },
          React.createElement(FastImage, {
            style: {
              width: 35,
              height: 35,
              borderRadius: 35,
              margin: 10,
            },
            source: {
              uri: Setting.info.img_host + "/media/users/" + blog.user_photo,
            },
          })
        ),
        React.createElement(
          ReactNative.TouchableOpacity,
          {
            style: {
              flex: 4,
            },
            onPress: () =>
              navigation.navigate("BlogView", {
                id: blog.id,
                blog_type: blogType,
              }),
          },
          React.createElement(
            ReactNative.View,
            {
              style: {
                width: "90%",
              },
            },
            React.createElement(
              ReactNative.Text,
              {
                style: [
                  {
                    fontSize: 14,
                  },
                  titleStyle != null ? titleStyle : {},
                ],
                numberOfLines: 2,
              },
              blog.title
            )
          )
        ),
        blog.category.slug === "raiders" &&
          blog.gid !== "0" &&
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              onPress: () =>
                navigation.navigate("GameView", {
                  gid: blog.gid,
                }),
            },
            React.createElement(
              ReactNative.View,
              {
                style: {
                  flexDirection: "row",
                },
              },
              React.createElement(Icon, {
                style: {
                  marginRight: 5,
                },
                name: "gamepad",
                color: colors.secondary,
                size: 20,
              }),
              React.createElement(
                ReactNative.Text,
                {
                  style: [
                    {
                      fontSize: 14,
                    },
                    titleStyle != null ? titleStyle : {},
                  ],
                  numberOfLines: 1,
                },
                lang("直接遊玩")
              )
            )
          )
      ),
      React.createElement(
        ReactNative.View,
        {
          style: {
            flex: 1,
          },
        },
        React.createElement(
          ReactNative.TouchableOpacity,
          {
            onPress: () => {
              if (props.isPushStack) {
                navigation.push("BlogView", {
                  id: blog.id,
                  blog_type: blogType,
                });
              } else {
                navigation.navigate("BlogView", {
                  id: blog.id,
                  blog_type: blogType,
                });
              }
            },
          },
          React.createElement(FastImage, {
            style: {
              width: "100%",
              height: "100%",
            },
            source: {
              uri: coverUri,
            },
          })
        )
      ),
      React.createElement(
        ReactNative.View,
        {
          style: {
            flexDirection: "row",
            justifyContent: "space-between",
            padding: 8,
          },
        },
        React.createElement(
          ReactNative.Text,
          {
            style: {
              color: "#7F7F7F",
              fontSize: 13,
            },
          },
          utils.fomatFloat(blog.total_likes, 1),
          lang("喜歡"),
          " ",
          utils.fomatFloat(blog.total_comments, 1),
          lang("留言")
        ),
        React.createElement(
          ReactNative.Text,
          {
            style: {
              color: "#7F7F7F",
              fontSize: 13,
            },
          },
          blog.date
        )
      )
    );
  };

  e.default = BlogCard;
}
