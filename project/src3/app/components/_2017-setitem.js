/*!
 * module 2017
 * deps: [1,55,410,1425,2,2018,650,651,2020,718,729]
 */
export default function __module_2017__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const reactRedux = r(d[2]);
  const favoriteActions = r(d[3]);
  const ReactNative = r(d[4]);
  const FavoriteList = interopDefault(r(d[5])).default;
  const apiEndpoints = r(d[6]);
  const lang = r(d[7]).lang;
  const achievementActions = r(d[8]);
  const windowDimensions = interopDefault(r(d[9])).default;
  const colors = r(d[10]).colors;

  // 会员收藏标签页：登录后按收藏夹与排序方式加载收藏列表，未登录提示先登录。
  class FavoriteTabItem extends React.Component {
    constructor(props) {
      super(props);
      this.setFolderId = (folderId) => {
        this.setState(
          {
            folder_id: folderId,
            page: 1,
            isAllLoaded: false,
          },
          () => {
            this.initData();
          }
        );
      };
      this.setSort = (sort) => {
        const Member = this.props.Member;
        ReactNative.AsyncStorage.setItem(
          "member_album_favorite_sort",
          sort,
          () => {
            this.setState(
              {
                sort,
                page: 1,
                isAllLoaded: false,
              },
              () => {
                if (Member.isLogin) {
                  this.initData();
                }
              }
            );
          }
        );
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
      const Favorite = this.props.Favorite;
      const Member = this.props.Member;
      if (!prevProps.Favorite.isLoading && Favorite.isLoading === true) {
        const loadedCount =
          Favorite.favoriteList == null || Favorite.favoriteList.list == null
            ? undefined
            : Favorite.favoriteList.list.length;
        const total =
          Favorite.favoriteList == null
            ? undefined
            : Favorite.favoriteList.total;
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
      ReactNative.AsyncStorage.getItem("member_album_favorite_sort").then(
        (sort) => {
          this.setSort(sort != null ? sort : "mr");
        }
      );
    }

    render() {
      const Favorite = this.props.Favorite;
      const Member = this.props.Member;
      const scrollEnabled = this.props.scrollEnabled;
      const isDarkMode = g.darkMode === "1";
      return React.createElement(
        React.Fragment,
        null,
        Member.isLogin
          ? Favorite.favoriteList != null &&
              Favorite.favoriteList.list &&
              React.createElement(FavoriteList, {
                list: Favorite.favoriteList.list,
                isAllLoaded: this.state.isAllLoaded,
                scrollEnabled,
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

  const ConnectedFavoriteTabItem = reactRedux.connect(
    (state) => ({
      Member: state.Member,
      Favorite: state.Favorite,
      Achievement: state.Achievement,
    }),
    {
      favorite: favoriteActions.favorite,
      achievement: achievementActions.achievement,
    }
  )(FavoriteTabItem);
  e.default = ConnectedFavoriteTabItem;
}
