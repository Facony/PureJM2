/*!
 * module 660
 * deps: [1,658,661,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678]
 */
export default function __module_660__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const redux = r(d[1]);
  const mainReducer = interopDefault(r(d[2]));
  const chapterReducer = interopDefault(r(d[3]));
  const detailReducer = interopDefault(r(d[4]));
  const memberReducer = interopDefault(r(d[5]));
  const settingReducer = interopDefault(r(d[6]));
  const searchReducer = interopDefault(r(d[7]));
  const categoriesReducer = interopDefault(r(d[8]));
  const loginReducer = interopDefault(r(d[9]));
  const logoutReducer = interopDefault(r(d[10]));
  const forumReducer = interopDefault(r(d[11]));
  const favoriteReducer = interopDefault(r(d[12]));
  const historyReducer = interopDefault(r(d[13]));
  const gamesReducer = interopDefault(r(d[14]));
  const videosReducer = interopDefault(r(d[15]));
  const blogsReducer = interopDefault(r(d[16]));
  const achievementReducer = interopDefault(r(d[17]));
  const notificationsReducer = interopDefault(r(d[18]));

  // 各 slice 的 key 会被组件通过 state.<Key> 读取，名称必须保持不变。
  const rootReducer = redux.combineReducers({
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
