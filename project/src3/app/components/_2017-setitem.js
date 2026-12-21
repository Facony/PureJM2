/*!
 * module 2017
 * deps: [1,155,156,157,159,162,55,410,1425,2,2018,650,651,2020,718,729]
 */
export default function __module_2017__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    reactRedux = r(d[7]),
    favoriteActions = r(d[8]),
    ReactNative = r(d[9]),
    FavoriteList = interopDefault(r(d[10])).default,
    apiEndpoints = r(d[11]),
    lang = r(d[12]).lang,
    achievementActions = r(d[13]),
    windowDimensions = interopDefault(r(d[14])).default,
    colors = r(d[15]).colors;

  // 会员收藏标签页：登录后按收藏夹与排序方式加载收藏列表，未登录提示先登录。
  class FavoriteTabItem extends React.Component {
    constructor(props) {
      super(props);
      this.setFolderId = (folderId) => {
        this.setState(
          {
            folder_id: folderId,
            page: 1,
          },
          () => {
            this.initData();
          }
        );
      };
      this.setSort = (sort) => {
        var Member = this.props.Member;
        ReactNative.AsyncStorage.setItem("member_album_favorite_sort", sort, () => {
          this.setState(
            {
              sort,
              page: 1,
            },
            () => {
              if (Member.isLogin) {
                this.initData();
              }
            }
          );
        });
      };
      this.initData = () => {
        this.props.favorite(
          apiEndpoints.API_FAVORITE_LIST,
          {
            page: this.state.page,
            folder_id: this.state.folder_id,
            o: this.state.sort,
          },
          true
        );
      };
      this.state = {
        page: 1,
        isModalVisible: true,
        currentFavoriteId: 0,
        isRefreshing: false,
        isAllLoaded: false,
        folder_id: 0,
        sort: "mr",
      };
    }

    componentDidUpdate(prevProps) {
      var Favorite = this.props.Favorite;
      var Member = this.props.Member;
      if (!prevProps.Favorite.isLoading && Favorite.isLoading === true) {
        var loadedCount =
          Favorite.favoriteList == null ||
          Favorite.favoriteList.list == null
            ? undefined
            : Favorite.favoriteList.list.length;
        var total =
          Favorite.favoriteList == null ? undefined : Favorite.favoriteList.total;
        if (loadedCount >= parseInt(total)) {
          this.setState({
            isAllLoaded: true,
          });
        }
      }
      if (!prevProps.Member.isLogin && Member.isLogin) {
        this.initData();
      }
    }

    componentDidMount() {
      var self = this;
      ReactNative.AsyncStorage.getItem("member_album_favorite_sort").then(function (sort) {
        self.setSort(sort != null ? sort : "mr");
      });
    }

    render() {
      var Favorite = this.props.Favorite;
      var Member = this.props.Member;
      var scrollEnabled = this.props.scrollEnabled;
      var isDarkMode = g.darkMode === "1";
      return React.createElement(
        React.Fragment,
        null,
        Member.isLogin
          ? Favorite.favoriteList != null &&
              Favorite.favoriteList.list &&
              React.createElement(FavoriteList, {
                list: Favorite.favoriteList.list,
                isAllLoaded: this.state.isAllLoaded,
                scrollEnabled: scrollEnabled,
                cardActionType: "removeFavorite",
                refreshData: this.initData,
                setFolderId: this.setFolderId,
                setSort: this.setSort,
                sort: this.state.sort,
                folder_id: this.state.folder_id,
              })
          : React.createElement(
              ReactNative.View,
              {
                style: [
                  {
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                    height: 0.4 * windowDimensions.window.height,
                    backgroundColor: "white",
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
                  style: [
                    {
                      fontSize: 16,
                    },
                    isDarkMode
                      ? {
                          color: colors.textPrimaryDark,
                        }
                      : {},
                  ],
                },
                lang("請先登入")
              )
            )
      );
    }
  }

  var ConnectedFavoriteTabItem = reactRedux.connect(
    function (state) {
      return {
        Member: state.Member,
        Favorite: state.Favorite,
        Achievement: state.Achievement,
      };
    },
    {
      favorite: favoriteActions.favorite,
      achievement: achievementActions.achievement,
    }
  )(FavoriteTabItem);
  e.default = ConnectedFavoriteTabItem;
}