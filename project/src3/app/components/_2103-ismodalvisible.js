/*!
 * module 2103
 * deps: []
 */
export default function __module_2103__(g, r, i, a, m, e, d) {
  // 本地破解：跳过客户端金币购买校验，允许未购买的去码漫画直接进入下载流程。
  var SKIP_COIN_PURCHASE_CHECK = true;
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    likeAction = r(d[8]).like,
    RelatedList = interopDefault(r(d[9])).default,
    Icon = interopDefault(r(d[10])).default,
    navigationActions = r(d[11]),
    reactRedux = r(d[12]),
    endpoints = r(d[13]),
    ActionButton = interopDefault(r(d[14])).default,
    lang = r(d[15]).lang,
    BottomSheetModal = interopDefault(r(d[16])).default,
    globalStyles = r(d[17]),
    Dimensions = interopDefault(r(d[18])).default,
    ChapterSelectList = interopDefault(r(d[19])).default,
    colors = r(d[20]).colors,
    HtmlView = interopDefault(r(d[21])).default,
    apiClient = interopDefault(r(d[22])).default,
    uiElements = r(d[23]),
    AppInfo = r(d[24]),
    LoginModal = interopDefault(r(d[25])).default;

  var styles = ReactNative.StyleSheet.create({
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
    introRowTag: {
      color: "#7F7F7F",
      borderWidth: 1,
      borderColor: "#7F7F7F",
      margin: 5,
      padding: 5,
      borderRadius: 5,
      backgroundColor: "#ececec",
      fontSize: 12,
      marginLeft: 0,
      overflow: "hidden",
    },
    modalTitle: {
      marginLeft: "auto",
      marginRight: "auto",
      marginTop: 15,
      lineHeight: 20,
    },
  });

  // 标签列表：默认最多展示 7 个，可展开全部/收起。
  class TagList extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        showAll: false,
      };
      this.handleShowAll = () => {
        this.setState(function (state) {
          return {
            showAll: !state.showAll,
          };
        });
      };
    }

    render() {
      var tags = this.props.tag;
      var showAll = this.state.showAll;
      var visibleTags = showAll ? tags : tags.slice(0, 7);
      return React.createElement(
        React.Fragment,
        null,
        visibleTags.map(function (tag, index) {
          return React.createElement(
            ReactNative.TouchableOpacity,
            {
              key: index,
              onPress: function () {
                return navigationActions.navigate("Search", {
                  searchText: tag,
                });
              },
            },
            React.createElement(
              ReactNative.Text,
              {
                style: [
                  styles.introRowTag,
                  g.darkMode === "1"
                    ? {
                        color: colors.textPrimaryDark,
                        backgroundColor: colors.backgroundDark,
                      }
                    : {},
                ],
              },
              "#" + tag
            )
          );
        }),
        tags.length > 7 &&
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              onPress: this.handleShowAll,
            },
            React.createElement(
              ReactNative.Text,
              {
                style: [
                  styles.introRowTag,
                  {
                    color: colors.secondary,
                    borderColor: colors.secondary,
                  },
                  g.darkMode === "1"
                    ? {
                        color: colors.textPrimaryDark,
                        backgroundColor: colors.backgroundDark,
                      }
                    : {},
                ],
              },
              showAll ? lang("顯示較少") : lang("顯示全部")
            )
          )
      );
    }
  }

  // 漫画详情简介区：点赞/评论/浏览/收藏/下载/追更提醒、下载话数选择、收藏引导弹窗、标签简介与相关推荐。
  class AlbumIntro extends React.Component {
    constructor(props) {
      super(props);
      var data = props.data;
      this.state = {
        isModalVisible: false,
        currentModal: 0,
        bannerData: [],
        isLiked: data.liked,
        tracking_state: false,
        isTrackLoading: false,
        isSeries:
          "0" !== (data == null ? undefined : data.series_id) ||
          ((data == null ? undefined : data.series == null
            ? undefined
            : data.series.length) > 0),
        loginModalVisible: false,
      };
      this.getTrackingState = () => {
        var data = this.props.data;
        apiClient.fetchGet(
          endpoints.API_ALBUM_SET_TRACKING,
          {
            id: data.id,
          },
          (response) => {
            if ((response == null ? undefined : response.data) !== undefined) {
              this.setState({
                tracking_state: response.data,
              });
            }
          }
        );
      };
      this.handleTracking = () => {
        if (this.props.Member.isLogin) {
          this.setState({
            isTrackLoading: true,
          });
          var data = this.props.data;
          var nextTrackingState = !this.state.tracking_state;
          apiClient.fetchPost(
            endpoints.API_ALBUM_SET_TRACKING,
            {
              id: data.id,
            },
            (response) => {
              if ((response == null ? undefined : response.data) !== undefined) {
                this.setState({
                  tracking_state: nextTrackingState,
                  isTrackLoading: false,
                });
                var message =
                  response == null ? undefined : response.data;
                g.toastTop.show(message, {
                  duration: 3000,
                  style: {
                    padding: 0,
                    zIndex: 9999,
                  },
                  textStyle: {
                    fontSize: 16,
                  },
                  type: nextTrackingState ? "success" : "danger",
                });
              }
            }
          );
        } else {
          this.toggleModal();
        }
      };
      this.toggleModal = () => {
        this.setState({
          loginModalVisible: !this.state.loginModalVisible,
        });
      };
      this.getAdData = () => {
        ReactNative.AsyncStorage.getItem(
          "app_detail_between_author_and_related"
        ).then((cachedValue) => {
          var cached = cachedValue ? JSON.parse(cachedValue) : [];
          if (
            cached.ad_version &&
            cached.ad_version === g.ad_cache_version
          ) {
            this.setState({
              bannerData: cached.ad_data,
            });
          } else {
            apiClient.fetchSkipEc(
              endpoints.API_ADVERTISE,
              {
                type: "stype",
                group: "app_detail_between_author_and_related",
                v: g.ad_cache_version,
                lang: AppInfo.getLanguage(),
                ipcountry: AppInfo.getIpCountry(),
              },
              (response) => {
                if (response.data && response.data.adv.length > 0) {
                  this.setState({
                    bannerData: response.data.adv,
                  });
                  var cacheData = {
                    ad_version: g.ad_cache_version,
                    ad_data: response.data.adv,
                  };
                  this.setAdData(cacheData);
                }
              }
            );
          }
        });
      };
      this.setAdData = (cacheData) => {
        if (cacheData !== "") {
          ReactNative.AsyncStorage.setItem(
            "app_detail_between_author_and_related",
            JSON.stringify(cacheData)
          );
        }
      };
      this.fomatFloat = (value, digits) => {
        var suffix = "";
        if (value < 1000) {
          return value;
        }
        suffix = "K";
        value /= 1000;
        if (value > 100) {
          value /= 100;
          suffix = "M";
        }
        return (
          Math.round(value * Math.pow(10, digits)) /
            Math.pow(10, digits) +
          suffix
        );
      };
      this.setModalState = (visible) => {
        this.setState({
          isModalVisible: visible,
        });
      };
      this.handleModal = () => {
        this.props.handleModal();
      };
      this.handleDownload = () => {
        var data = this.props.data;
        if (!SKIP_COIN_PURCHASE_CHECK && data.is_aids && !data.purchased) {
          this.handleModal();
        } else if (data.series.length === 0) {
          navigationActions.navigate("DownloadPage", {
            id: data.id,
          });
        } else {
          this.setState({
            isModalVisible: true,
            currentModal: 0,
          });
        }
      };
      this.renderAdvBanner = () => {
        var bannerData = this.state.bannerData;
        var banner =
          bannerData[Math.floor(Math.random() * bannerData.length)] || {};
        var title = banner.title;
        var text = banner.text;
        var recommend = banner.recommend;
        var image = banner.image;
        var link = banner.link;
        var screenWidth = Dimensions.window.width;
        var bannerHeight = (5 * screenWidth) / 9 / 3;
        var badgeSize = Dimensions.window.width / 8;
        var recommendText = recommend
          ? recommend.length > 2
            ? recommend.substring(0, 2) + "\n" + recommend.substring(2)
            : recommend
          : "";
        return React.createElement(
          ReactNative.TouchableOpacity,
          {
            onPress: function () {
              return ReactNative.Linking.openURL(link);
            },
            style: {
              flexDirection: "row",
              flex: 1,
              height: bannerHeight,
            },
          },
          React.createElement(
            ReactNative.View,
            {
              style: {
                flex: 4,
                backgroundColor: "white",
                overflow: "hidden",
              },
            },
            React.createElement(
              ReactNative.View,
              {
                style: {
                  padding: 8,
                  paddingRight: 0.1 * screenWidth + 8,
                },
              },
              React.createElement(HtmlView, {
                source: {
                  html: title,
                },
                contentWidth: Dimensions.window.width,
              }),
              React.createElement(HtmlView, {
                source: {
                  html: text,
                },
                contentWidth: Dimensions.window.width,
              })
            )
          ),
          React.createElement(
            ReactNative.View,
            {
              style: {
                flex: 5,
              },
            },
            React.createElement(ReactNative.Image, {
              style: {
                width: "100%",
                height: "100%",
              },
              resizeMode: "cover",
              source: {
                uri: image,
              },
            })
          ),
          React.createElement(
            ReactNative.View,
            {
              style: {
                width: badgeSize,
                height: badgeSize,
                backgroundColor: "white",
                position: "absolute",
                left: (4 * screenWidth) / 9 - (badgeSize / 4) * 3,
                top: bannerHeight / 2 - badgeSize / 2,
                borderRadius: badgeSize / 2,
                alignItems: "center",
                justifyContent: "center",
                shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 5,
                },
                shadowOpacity: 0.34,
                shadowRadius: 6.27,
                elevation: 10,
              },
            },
            React.createElement(
              ReactNative.View,
              {
                style: {
                  width: badgeSize - 4,
                  height: badgeSize - 4,
                  backgroundColor: colors.secondary,
                  borderRadius: badgeSize / 2,
                  alignItems: "center",
                  justifyContent: "center",
                },
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: {
                    color: "white",
                    fontSize: 13,
                  },
                },
                recommendText
              )
            )
          )
        );
      };
    }

    componentDidMount() {
      this.getAdData();
      var isSeries = this.state.isSeries;
      var Member = this.props.Member;
      if (isSeries && Member.isLogin) {
        this.getTrackingState();
      }
    }

    componentDidUpdate(prevProps) {
      var Favorite = this.props.Favorite;
      if (
        prevProps.Favorite.isLikeLoading &&
        !Favorite.isLikeLoading
      ) {
        var message =
          Favorite.likeResult.code === 200
            ? Favorite.likeResult.data.msg
            : Favorite.likeResult.errorMsg;
        var type = Favorite.likeResult.code !== 200 ? "danger" : "success";
        g.toastTop.show(message, {
          duration: 3000,
          style: {
            padding: 0,
            zIndex: 9999,
          },
          textStyle: {
            fontSize: 16,
          },
          type,
        });
        if (type === "success") {
          this.setState({
            isLiked: true,
          });
        }
      }
      var Member = this.props.Member;
      if (
        prevProps.Member.isLogin !== Member.isLogin &&
        Member.isLogin
      ) {
        this.getTrackingState();
      }
    }

    render() {
      var self = this;
      var props = this.props;
      var data = props.data;
      var like = props.like;
      var state = this.state;
      var isModalVisible = state.isModalVisible;
      var currentModal = state.currentModal;
      var bannerData = state.bannerData;
      var trackingState = state.tracking_state;
      var isTrackLoading = state.isTrackLoading;
      var isSeries = state.isSeries;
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
              onPress: function () {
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
                    g.darkMode === "1"
                      ? {
                          color: colors.textPrimaryDark,
                        }
                      : {},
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
              onPress: function () {
                return self.props.goToPage();
              },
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
                    g.darkMode === "1"
                      ? {
                          color: colors.textPrimaryDark,
                        }
                      : {},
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
                    g.darkMode === "1"
                      ? {
                          color: colors.textPrimaryDark,
                        }
                      : {},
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
                    g.darkMode === "1"
                      ? {
                          color: colors.textPrimaryDark,
                        }
                      : {},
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
                          g.darkMode === "1"
                            ? {
                                color: colors.textPrimaryDark,
                              }
                            : {},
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
                    onPress: function () {
                      return self.setModalState(false);
                    },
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
                  style: [
                    {
                      backgroundColor: "white",
                      justifyContent: "center",
                      padding: 20,
                    },
                    g.darkMode === "1"
                      ? {
                          backgroundColor: colors.backgroundDark,
                        }
                      : {},
                  ],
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
                      g.darkMode === "1"
                        ? {
                            color: colors.textPrimaryDark,
                          }
                        : {},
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
                        height:
                          ((0.6 * Dimensions.window.width) / 1064) * 880,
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
                        g.darkMode === "1"
                          ? {
                              color: colors.textPrimaryDark,
                            }
                          : {},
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
                        g.darkMode === "1"
                          ? {
                              color: colors.textPrimaryDark,
                            }
                          : {},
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
                    onPress: function () {
                      return self.setModalState(false);
                    },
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
                      g.darkMode === "1"
                        ? {
                            color: colors.textPrimaryDark,
                          }
                        : {},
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
                      g.darkMode === "1"
                        ? {
                            color: colors.textPrimaryDark,
                          }
                        : {},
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
                        onPress: function () {
                          return self.setState({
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
                      g.darkMode === "1"
                        ? {
                            color: colors.textPrimaryDark,
                          }
                        : {},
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
                      g.darkMode === "1"
                        ? {
                            color: colors.textPrimaryDark,
                          }
                        : {},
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
                      g.darkMode === "1"
                        ? {
                            color: colors.textPrimaryDark,
                          }
                        : {},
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

  var ConnectedAlbumIntro = reactRedux.connect(
    function (state) {
      return {
        Favorite: state.Favorite,
        Member: state.Member,
      };
    },
    {
      like: likeAction,
    }
  )(AlbumIntro);
  e.default = ConnectedAlbumIntro;
}