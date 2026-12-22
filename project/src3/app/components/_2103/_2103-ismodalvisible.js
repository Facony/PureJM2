/*!
 * module 2103
 * deps: [1,155,156,157,159,162,55,2,1425,1422,810,825,410,650,2060,651,827,809,718,2104,729,852,648,1920,655,1639,2105,2158,2166,2174,2175,2176,2186]
 */
export default function __module_2103__(g, r, i, a, m, e, d) {
  // 本地破解：跳过客户端金币购买校验，允许未购买的去码漫画直接进入下载流程。
  const SKIP_COIN_PURCHASE_CHECK = true;
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const uiHelper = r(d[27]);
  const TagList = interopDefault(r(d[28])).default;
  const renderAdvBanner = r(d[29]).renderAdvBanner;
  const { getAdData, setAdData } = r(d[30]);
  const { getTrackingState, handleTracking, toggleModal } = r(d[31]);
  const { fomatFloat, setModalState, handleModal, handleDownload } = r(d[32]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const likeAction = r(d[8]).like;
  const RelatedList = interopDefault(r(d[9])).default;
  const Icon = interopDefault(r(d[10])).default;
  const reactRedux = r(d[12]);
  const endpoints = r(d[13]);
  const ActionButton = interopDefault(r(d[14])).default;
  const lang = r(d[15]).lang;
  const BottomSheetModal = interopDefault(r(d[16])).default;
  const globalStyles = r(d[17]);
  const Dimensions = interopDefault(r(d[18])).default;
  const ChapterSelectList = interopDefault(r(d[19])).default;
  const colors = r(d[20]).colors;
  const uiElements = r(d[23]);
  const LoginModal = interopDefault(r(d[25])).default;

  const styles = ReactNative.StyleSheet.create({
    introContainer: {
      flex: 1,
    },
    introIconContainer: {
      flex: 1,
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: 10,
    },
    introIconRow: {
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
    },
    introIconText: {
      marginTop: 5,
      fontSize: 12,
    },
    introRowContainer: {
      padding: 10,
      flexDirection: "column",
    },
    introRow: {
      marginTop: 10,
      marginBottom: 10,
    },
    introRowTitle: {
      fontWeight: "normal",
      fontSize: 16,
    },
    introRowContent: {
      color: "#7F7F7F",
      paddingVertical: 10,
      fontSize: 14,
      lineHeight: 20,
    },
    introRowTags: {
      paddingTop: 5,
      flexDirection: "row",
      flexWrap: "wrap",
      alignItems: "center",
    },
    modalTitle: {
      marginLeft: "auto",
      marginRight: "auto",
      marginTop: 15,
      lineHeight: 20,
    },
  });

  // 漫画详情简介区：点赞/评论/浏览/收藏/下载/追更提醒、下载话数选择、收藏引导弹窗、标签简介与相关推荐。
  class AlbumIntro extends React.Component {
    constructor(props) {
      super(props);
      const data = props.data;
      this.state = {
        isModalVisible: false,
        currentModal: 0,
        bannerData: [],
        isLiked: data.liked,
        tracking_state: false,
        isTrackLoading: false,
        isSeries:
          "0" !== (data == null ? undefined : data.series_id) ||
          (data == null
            ? undefined
            : data.series == null
            ? undefined
            : data.series.length) > 0,
        loginModalVisible: false,
      };
      this.getTrackingState = () => getTrackingState(this);
      this.handleTracking = () => handleTracking(this, g);
      this.toggleModal = () => toggleModal(this);
      this.getAdData = () => getAdData(this, g);
      this.setAdData = (cacheData) => setAdData(cacheData);
      this.fomatFloat = (value, digits) => fomatFloat(value, digits);
      this.setModalState = (visible) => setModalState(this, visible);
      this.handleModal = () => handleModal(this);
      this.handleDownload = () =>
        handleDownload(this, SKIP_COIN_PURCHASE_CHECK);
      this.renderAdvBanner = () => renderAdvBanner(this);
    }

    componentDidMount() {
      this.getAdData();
      const isSeries = this.state.isSeries;
      const Member = this.props.Member;
      if (isSeries && Member.isLogin) {
        this.getTrackingState();
      }
    }

    componentDidUpdate(prevProps) {
      const Favorite = this.props.Favorite;
      if (prevProps.Favorite.isLikeLoading && !Favorite.isLikeLoading) {
        const message =
          Favorite.likeResult.code === 200
            ? Favorite.likeResult.data.msg
            : Favorite.likeResult.errorMsg;
        const type = Favorite.likeResult.code !== 200 ? "danger" : "success";
        g.toastTop.show(message, uiHelper.createToastOptions(type));
        if (type === "success") {
          this.setState({
            isLiked: true,
          });
        }
      }
      const Member = this.props.Member;
      if (prevProps.Member.isLogin !== Member.isLogin && Member.isLogin) {
        this.getTrackingState();
      }
    }

    render() {
      const props = this.props;
      const data = props.data;
      const like = props.like;
      const state = this.state;
      const isModalVisible = state.isModalVisible;
      const currentModal = state.currentModal;
      const bannerData = state.bannerData;
      const trackingState = state.tracking_state;
      const isTrackLoading = state.isTrackLoading;
      const isSeries = state.isSeries;
      return React.createElement(
        ReactNative.View,
        {
          style: [
            styles.introContainer,
            g.darkMode === "1"
              ? {
                  backgroundColor: colors.primaryDark,
                }
              : {},
          ],
        },
        React.createElement(
          ReactNative.View,
          {
            style: styles.introIconContainer,
          },
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              style: {
                flex: 1,
              },
              onPress: () => {
                like(
                  endpoints.API_LIKE_DATA,
                  {
                    id: data.id,
                  },
                  true
                );
              },
            },
            React.createElement(
              ReactNative.View,
              {
                style: styles.introIconRow,
              },
              React.createElement(Icon, {
                name: "heart",
                size: 17,
                solid: this.state.isLiked,
                color: "#7f7f7f",
              }),
              React.createElement(
                ReactNative.Text,
                {
                  style: [
                    styles.introIconText,
                    uiHelper.getDarkTextStyle(g, colors),
                  ],
                },
                "" + this.fomatFloat(data.likes, 1)
              )
            )
          ),
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              style: {
                flex: 1,
              },
              onPress: () => this.props.goToPage(),
            },
            React.createElement(
              ReactNative.View,
              {
                style: styles.introIconRow,
              },
              React.createElement(Icon, {
                name: "comment-dots",
                size: 17,
                solid: true,
                color: "#7f7f7f",
              }),
              React.createElement(
                ReactNative.Text,
                {
                  style: [
                    styles.introIconText,
                    uiHelper.getDarkTextStyle(g, colors),
                  ],
                },
                "" + this.fomatFloat(data.comment_total, 1)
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
              ReactNative.View,
              {
                style: styles.introIconRow,
              },
              React.createElement(Icon, {
                name: "eye",
                size: 17,
                solid: true,
                color: "#7f7f7f",
              }),
              React.createElement(
                ReactNative.Text,
                {
                  style: [
                    styles.introIconText,
                    uiHelper.getDarkTextStyle(g, colors),
                  ],
                },
                "" + this.fomatFloat(data.total_views, 1)
              )
            )
          ),
          React.createElement(ActionButton, {
            style: {
              flex: 1,
            },
            containerStyle: styles.introIconRow,
            textStyle: styles.introIconText,
            iconStyle: {
              color: "#7f7f7f",
            },
            data,
          }),
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              style: {
                flex: 1,
              },
              onPress: this.handleDownload,
            },
            React.createElement(
              ReactNative.View,
              {
                style: styles.introIconRow,
              },
              React.createElement(Icon, {
                name: "download",
                size: 17,
                solid: true,
                color: "#7f7f7f",
              }),
              React.createElement(
                ReactNative.Text,
                {
                  style: [
                    styles.introIconText,
                    uiHelper.getDarkTextStyle(g, colors),
                  ],
                },
                lang("下載")
              )
            )
          ),
          isSeries &&
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                style: {
                  flex: 1,
                },
                disabled: isTrackLoading,
                onPress: this.handleTracking,
              },
              isTrackLoading
                ? React.createElement(ReactNative.ActivityIndicator, {
                    size: "small",
                  })
                : React.createElement(
                    ReactNative.View,
                    {
                      style: styles.introIconRow,
                    },
                    React.createElement(Icon, {
                      name: "bell",
                      size: 17,
                      solid: trackingState,
                      color: trackingState ? colors.secondary : "#7f7f7f",
                    }),
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: [
                          styles.introIconText,
                          uiHelper.getDarkTextStyle(g, colors),
                        ],
                      },
                      trackingState ? lang("已追蹤") : lang("連載通知")
                    )
                  )
            ),
          React.createElement(LoginModal, {
            isModalVisible: this.state.loginModalVisible,
            toggleModal: this.toggleModal,
          }),
          React.createElement(
            BottomSheetModal,
            {
              animationType: "slide",
              isVisible: isModalVisible,
            },
            currentModal === 0 &&
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    paddingTop: 15,
                    backgroundColor: "white",
                  },
                },
                React.createElement(
                  ReactNative.View,
                  {
                    style: {
                      flexDirection: "row",
                      paddingLeft: 15,
                      paddingRight: 15,
                      marginBottom: 10,
                    },
                    key: "space-between",
                    title: "Hide modal",
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: {
                        marginRight: "auto",
                      },
                    },
                    lang("請選擇下載話數")
                  ),
                  React.createElement(Icon, {
                    onPress: () => this.setModalState(false),
                    style: [globalStyles.mainStyle.headerGift],
                    name: "times",
                    size: 20,
                    color: "black",
                  })
                ),
                React.createElement(
                  ReactNative.ScrollView,
                  {
                    style: {
                      maxHeight: 0.8 * Dimensions.window.height,
                    },
                    nestedScrollEnabled: true,
                    tabLabel: lang("目錄"),
                    scrollEnabled: true,
                  },
                  React.createElement(ChapterSelectList, {
                    data,
                    setModalState: this.setModalState,
                  })
                )
              ),
            currentModal === 1 &&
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
                  lang("收藏正確姿勢")
                ),
                React.createElement(uiElements.Divider, {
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
                        height: ((0.6 * Dimensions.window.width) / 1064) * 880,
                        marginLeft: "auto",
                        marginRight: "auto",
                      },
                      resizeMode: "contain",
                      source: r(d[26]),
                    })
                  ),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: [
                        styles.modalTitle,
                        uiHelper.getDarkTextStyle(g, colors),
                      ],
                    },
                    lang(
                      "1.點 [漫畫] 點 [收藏] 即可選你要的標籤 全都要就點 [收藏全部標籤]"
                    )
                  ),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: [
                        styles.modalTitle,
                        uiHelper.getDarkTextStyle(g, colors),
                      ],
                    },
                    lang(
                      "2.如何使用標籤 點 [個人中心]  點[收藏標籤] 點[標籤] 即可使用"
                    )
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
                    onPress: () => this.setModalState(false),
                    color: "" + colors.secondary,
                  })
                )
              )
          )
        ),
        Object.keys(data).length !== 0 &&
          React.createElement(
            ReactNative.View,
            {
              style: styles.introRowContainer,
            },
            data.series_id &&
              data.series_id.length > 0 &&
              React.createElement(
                ReactNative.View,
                {
                  style: styles.introRow,
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.introRowTitle,
                      uiHelper.getDarkTextStyle(g, colors),
                    ],
                  },
                  lang("禁漫車")
                ),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.introRowContent,
                  },
                  "JM" + data.id
                )
              ),
            ((data.description !== "" && data.description.length > 0) ||
              (data.tags && data.tags.length > 0)) &&
              React.createElement(
                ReactNative.View,
                {
                  style: styles.introRow,
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.introRowTitle,
                      uiHelper.getDarkTextStyle(g, colors),
                    ],
                  },
                  lang("描述")
                ),
                data.description !== "" &&
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.introRowContent,
                    },
                    data.description
                  ),
                (bannerData == null ? undefined : bannerData.length) > 0 &&
                  this.renderAdvBanner(),
                data.tags &&
                  React.createElement(
                    ReactNative.View,
                    {
                      style: styles.introRowTags,
                    },
                    React.createElement(TagList, {
                      tag: data.tags,
                    }),
                    React.createElement(
                      ReactNative.TouchableOpacity,
                      {
                        style: {
                          marginLeft: 10,
                        },
                        onPress: () => {
                          this.setState({
                            isModalVisible: true,
                            currentModal: 1,
                          });
                        },
                      },
                      React.createElement(Icon, {
                        name: "question-circle",
                        size: 20,
                        color: colors.secondary,
                      })
                    )
                  )
              ),
            data.author !== "" &&
              data.author.length > 0 &&
              React.createElement(
                ReactNative.View,
                {
                  style: styles.introRow,
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.introRowTitle,
                      uiHelper.getDarkTextStyle(g, colors),
                    ],
                  },
                  lang("作者")
                ),
                React.createElement(
                  ReactNative.View,
                  {
                    style: styles.introRowTags,
                  },
                  React.createElement(TagList, {
                    tag: data.author,
                  })
                )
              ),
            data.actors !== "" &&
              data.actors.length > 0 &&
              React.createElement(
                ReactNative.View,
                {
                  style: styles.introRow,
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.introRowTitle,
                      uiHelper.getDarkTextStyle(g, colors),
                    ],
                  },
                  lang("登場人物")
                ),
                React.createElement(
                  ReactNative.View,
                  {
                    style: styles.introRowTags,
                  },
                  React.createElement(TagList, {
                    tag: data.actors,
                  })
                )
              ),
            data.works !== "" &&
              data.works.length > 0 &&
              React.createElement(
                ReactNative.View,
                {
                  style: styles.introRow,
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.introRowTitle,
                      uiHelper.getDarkTextStyle(g, colors),
                    ],
                  },
                  lang("作品")
                ),
                React.createElement(
                  ReactNative.View,
                  {
                    style: styles.introRowTags,
                  },
                  React.createElement(TagList, {
                    tag: data.works,
                  })
                )
              )
          ),
        React.createElement(
          ReactNative.View,
          {
            style: styles.introRowContainer,
          },
          React.createElement(RelatedList, {
            item: {
              id: "related",
              title: lang("更多相關"),
              content: data.related_list,
            },
          })
        )
      );
    }
  }

  const ConnectedAlbumIntro = reactRedux.connect(
    (state) => ({
      Favorite: state.Favorite,
      Member: state.Member,
    }),
    {
      like: likeAction,
    }
  )(AlbumIntro);
  e.default = ConnectedAlbumIntro;
}
