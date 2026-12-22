/*!
 * module 656
 * deps: [1,657,658,660]
 */
export default function __module_656__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const thunkMiddleware = interopDefault(r(d[1]));
  const redux = r(d[2]);
  const rootReducer = interopDefault(r(d[3]));
  // 浏览器/调试环境下接入 Redux DevTools，否则使用透传增强器。
  const devToolsEnhancer = window.devToolsExtension
    ? window.devToolsExtension()
    : (createStore) => createStore;
  const store = redux.createStore(
    rootReducer.default,
    {},
    redux.compose(
      redux.applyMiddleware(thunkMiddleware.default),
      devToolsEnhancer
    )
  );
  e.default = store;
}
