/*!
 * module 1653
 * deps: [1,55,2,410,1655,1639,805,729,651,2234,2235]
 */
export default function __module_1653__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const reactRedux = r(d[3]);
  const forumActions = r(d[4]);
  const LoginModal = interopDefault(r(d[5])).default;
  const LoadingSpinner = interopDefault(r(d[6])).default;
  const colors = r(d[7]).colors;
  const lang = r(d[8]).lang;

  const {
    toggleLoginModal,
    setReplyEditing,
    initData,
    sendComment,
    onRefresh,
    handleLoadMore,
    onEndReached,
    didUpdate,
    didMount,
  } = r(d[9]);
  const { renderItem, renderFooter, renderLoadMore } = r(d[10]);

  // 通用评论列表组件：支持帖子/回复渲染、内嵌回复输入、分页加载、下拉刷新及评论成功后回到首页。
  class CommentsScreen extends React.Component {
    constructor(props) {
      super(props);
      this._isMounted = false;
      this.state = {
        page: 1,
        list: [],
        isLoading: true,
        isReplyEditing: false,
        isCommentResultLoading: false,
        isRefreshing: false,
        isLoadFinishedAll: false,
        commentText: "",
        commentIndex: 0,
        onEnd: false,
        commentOnEnd: false,
      };
      this.onEndReachedCalledDuringMomentum = false;
      this.toggleLoginModal = () => toggleLoginModal(this);
      this.renderItem = (renderProps) => renderItem(this, renderProps);
      this.setReplyEditing = (isReplyEditing, commentText) =>
        setReplyEditing(this, isReplyEditing, commentText);
      this.renderFooter = () => renderFooter(this);
      this.initData = () => initData(this);
      this.sendComment = (item, explicitText) =>
        sendComment(this, item, explicitText);
      this.onRefresh = () => onRefresh(this);
      this.renderLoadMore = () => renderLoadMore(this);
      this.handleLoadMore = () => handleLoadMore(this);
      this.onEndReached = () => onEndReached(this);
    }

    componentDidUpdate(prevProps) {
      didUpdate(this, prevProps);
    }

    componentDidMount() {
      this._isMounted = true;
      didMount(this);
    }

    componentWillUnmount() {
      this._isMounted = false;
    }

    render() {
      const props = this.props;
      const hideFooter = props.hideFooter;
      const listHeaderComponent = props.listHeaderComponent;
      const scrollEnabled = props.scrollEnabled;
      const Forum = props.Forum;
      const scroll = props.scroll;
      const isDarkMode = g.darkMode === "1";
      const hasList = this.state.list.length > 0 && this.state.list[0];
      return React.createElement(
        ReactNative.View,
        {
          style: {
            flex: 1,
          },
        },
        Forum.isLoading &&
          !Forum.isLoadMore &&
          React.createElement(LoadingSpinner, null),
        (hideFooter && hideFooter === true) || this.state.isReplyEditing
          ? React.createElement(React.Fragment, null)
          : this.renderFooter(),
        hasList &&
          React.createElement(
            ReactNative.View,
            {
              style: [
                {
                  flex: 1,
                },
                isDarkMode
                  ? {
                      backgroundColor: colors.primaryDark,
                    }
                  : {},
              ],
            },
            React.createElement(LoginModal, {
              isModalVisible: this.state.isLoginModalVisible,
              toggleModal: this.toggleLoginModal,
            }),
            React.createElement(ReactNative.FlatList, {
              data: this.state.list,
              ListHeaderComponent:
                listHeaderComponent != null
                  ? listHeaderComponent
                  : React.createElement(React.Fragment, null),
              renderItem: this.renderItem,
              keyExtractor: (item, index) => item.CID + "_" + item.UID + index,
              onEndReached: this.onEndReached,
              onEndReachedThreshold: 0.3,
              onMomentumScrollBegin: () => {
                this.onEndReachedCalledDuringMomentum = false;
              },
              ListFooterComponent: () => this.renderLoadMore(),
              contentContainerStyle: {
                paddingBottom: 20,
              },
              scrollEnabled: scrollEnabled == null || scrollEnabled,
              keyboardDismissMode: "interactive",
              initialNumToRender: 10,
              windowSize: 3,
              removeClippedSubviews: true,
              maxToRenderPerBatch: 10,
              updateCellsBatchingPeriod: 50,
              refreshControl: React.createElement(ReactNative.RefreshControl, {
                refreshing: this.state.isRefreshing,
                onRefresh: this.onRefresh,
                progressViewOffset: 10,
              }),
              onScroll: scroll
                ? ReactNative.Animated.event(
                    [
                      {
                        nativeEvent: {
                          contentOffset: {
                            y: scroll,
                          },
                        },
                      },
                    ],
                    {
                      useNativeDriver: true,
                    }
                  )
                : () => {},
            })
          ),
        !(this.state.list.length > 0) &&
          !Forum.isLoading &&
          React.createElement(
            ReactNative.View,
            {
              style: [
                {
                  height: 65,
                  justifyContent: "center",
                  alignItems: "center",
                },
                isDarkMode
                  ? {
                      backgroundColor: colors.backgroundDark,
                    }
                  : {},
              ],
            },
            React.createElement(
              ReactNative.Text,
              {
                style: isDarkMode
                  ? {
                      color: colors.textPrimaryDark,
                    }
                  : {},
              },
              lang("目前沒有留言")
            )
          )
      );
    }
  }

  const ConnectedCommentsScreen = reactRedux.connect(
    (state) => ({
      Forum: state.Forum,
      Setting: state.Setting,
      Member: state.Member,
    }),
    {
      forum: forumActions.forum,
      comment: forumActions.comment,
    }
  )(CommentsScreen);
  e.default = ConnectedCommentsScreen;
}
