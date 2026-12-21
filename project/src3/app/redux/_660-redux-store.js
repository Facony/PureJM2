/*!
 * module 660
 * deps: [1,658,661,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678]
 */
export default function __module_660__(g, r, i, a, m, e, d) {
  var interopDefault = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var redux = r(d[1]),
    mainReducer = interopDefault(r(d[2])),
    chapterReducer = interopDefault(r(d[3])),
    detailReducer = interopDefault(r(d[4])),
    memberReducer = interopDefault(r(d[5])),
    settingReducer = interopDefault(r(d[6])),
    searchReducer = interopDefault(r(d[7])),
    categoriesReducer = interopDefault(r(d[8])),
    loginReducer = interopDefault(r(d[9])),
    logoutReducer = interopDefault(r(d[10])),
    forumReducer = interopDefault(r(d[11])),
    favoriteReducer = interopDefault(r(d[12])),
    historyReducer = interopDefault(r(d[13])),
    gamesReducer = interopDefault(r(d[14])),
    videosReducer = interopDefault(r(d[15])),
    blogsReducer = interopDefault(r(d[16])),
    achievementReducer = interopDefault(r(d[17])),
    notificationsReducer = interopDefault(r(d[18]));

  // 各 slice 的 key 会被组件通过 state.<Key> 读取，名称必须保持不变。
  var rootReducer = redux.combineReducers({
    Main: mainReducer.default,
    Chapter: chapterReducer.default,
    Detail: detailReducer.default,
    Member: memberReducer.default,
    Setting: settingReducer.default,
    Search: searchReducer.default,
    CategoriesState: categoriesReducer.default,
    Login: loginReducer.default,
    Logout: logoutReducer.default,
    Forum: forumReducer.default,
    Favorite: favoriteReducer.default,
    History: historyReducer.default,
    Games: gamesReducer.default,
    Videos: videosReducer.default,
    Blogs: blogsReducer.default,
    Achievement: achievementReducer.default,
    Notifications: notificationsReducer.default,
  });
  e.default = rootReducer;
}