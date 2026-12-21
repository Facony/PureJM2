/*!
 * module 2112
 * deps: [1,155,156,157,159,162,55,2,2048,729,1653,1657,825,410,2102,650,651]
 */
export default function __module_2112__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    HeaderBar = interopDefault(r(d[8])).default,
    colors = r(d[9]).colors,
    CommentsList = interopDefault(r(d[10])).default,
    ReplyInput = interopDefault(r(d[11])).default,
    navigation = r(d[12]),
    reactRedux = r(d[13]),
    detailActions = r(d[14]),
    apiEndpoints = r(d[15]),
    lang = r(d[16]).lang;

  var styles = ReactNative.StyleSheet.create({
    container: {
      flex: 1,
      flexDirection: "column",
      paddingTop: 35 + ReactNative.StatusBar.currentHeight,
      paddingBottom: 50,
    },
    comicCard: {
      padding: 8,
      backgroundColor: "white",
      borderRadius: 7,
      flexDirection: "row",
      marginLeft: 5,
      marginRight: 5,
      marginTop: 5,
    },
    comicCardImage: {
      width: 100,
      height: 150,
      borderRadius: 5,
    },
    comicCardInfo: {
      flex: 1,
      flexDirection: "column",
      paddingLeft: 8,
      justifyContent: "space-between",
    },
    comicCardHeader: {
      fontSize: 12,
      color: "#212121",
      paddingTop: 5,
    },
    comicCardAuthor: {
      fontSize: 12,
      color: "#7F7F7F",
    },
    comicCardButton: {
      flexDirection: "row",
    },
    comicCardButtonText: {
      paddingLeft: 15,
      paddingRight: 15,
      paddingTop: 10,
      paddingBottom: 10,
      borderRadius: 5,
      backgroundColor: colors.secondary,
      color: "white",
      fontSize: 13,
    },
  });

  // 话题回复弹窗：顶部漫画卡片 + 评论列表 + 底部回复输入。
  class TopicReplyModal extends React.Component {
    constructor(props) {
      super(props);
      this.renderHeader = () => {
        var Detail = this.props.Detail;
        var Setting = this.props.Setting;
        var comic = Detail.detailList;
        var imageUri = Setting.info.img_host + "/media/albums/" + comic.id + ".jpg";
        return React.createElement(
          ReactNative.View,
          {
            style: styles.comicCard,
          },
          !Detail.isLoading &&
            React.createElement(ReactNative.Image, {
              style: styles.comicCardImage,
              source: {
                uri: imageUri,
              },
            }),
          !Detail.isLoading &&
            React.createElement(
              ReactNative.View,
              {
                style: styles.comicCardInfo,
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.comicCardHeader,
                  numberOfLines: 2,
                },
                comic.name
              ),
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.comicCardAuthor,
                },
                comic.author
              ),
              React.createElement(
                ReactNative.TouchableHighlight,
                {
                  style: styles.comicCardButton,
                  onPress: function () {
                    return navigation.navigate("Detail", {
                      id: comic.id,
                    });
                  },
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.comicCardButtonText,
                  },
                  lang("觀看漫畫")
                )
              )
            )
        );
      };
    }

    componentDidMount() {
      var detail = this.props.detail;
      var params = {};
      params.id = this.props.route.params.aid;
      detail(apiEndpoints.API_COMBIC_DETAIL, params, true);
    }

    render() {
      var Detail = this.props.Detail;
      return React.createElement(
        ReactNative.View,
        {
          style: styles.container,
        },
        React.createElement(HeaderBar, {
          title: lang("回覆話題"),
        }),
        React.createElement(CommentsList, {
          listHeaderComponent: this.renderHeader,
          comments: null,
          hideReplyInput: true,
          hideFooter: true,
        }),
        !Detail.isLoading &&
          React.createElement(ReplyInput, {
            aid: Detail.detailList.id,
            placeholder: lang("給個回覆"),
            icon: "reply",
          })
      );
    }
  }

  var ConnectedTopicReplyModal = reactRedux.connect(
    function (state) {
      return {
        Detail: state.Detail,
        Setting: state.Setting,
      };
    },
    {
      detail: detailActions.detail,
    }
  )(TopicReplyModal);
  e.default = ConnectedTopicReplyModal;
}