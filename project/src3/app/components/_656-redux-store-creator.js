/*!
 * module 656
 * deps: [1,657,658,660]
 */
export default function __module_656__(g, r, i, a, m, e, d) {
  var interopDefault = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var thunkMiddleware = interopDefault(r(d[1])),
    redux = r(d[2]),
    rootReducer = interopDefault(r(d[3])),
    // 浏览器/调试环境下接入 Redux DevTools，否则使用透传增强器。
    devToolsEnhancer = window.devToolsExtension
      ? window.devToolsExtension()
      : function (createStore) {
          return createStore;
        },
    store = redux.createStore(
      rootReducer.default,
      {},
      redux.compose(
        redux.applyMiddleware(thunkMiddleware.default),
        devToolsEnhancer
      )
    );
  e.default = store;
}