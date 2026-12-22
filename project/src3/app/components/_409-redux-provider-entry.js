/*!
 * module 409
 * deps: [1,155,156,157,159,162,55,410,439,656,582]
 */
export default function __module_409__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const Provider = r(d[7]);
  const App = interopDefault(r(d[8]));
  const store = interopDefault(r(d[9]));

  // 副作用导入：保持与上游一致的模块初始化顺序。
  r(d[10]);

  // 根组件：将 Redux store 注入应用树，并渲染 App。
  class RootProvider extends React.Component {
    render() {
      return React.createElement(
        Provider.Provider,
        {
          store: store.default,
        },
        React.createElement(App.default, null)
      );
    }
  }
  e.default = RootProvider;
}
