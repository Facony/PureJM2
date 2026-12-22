/*!
 * module 825
 * deps: [55,441]
 */
export default function __module_825__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const React = r(d[0]);
  const StackActions = r(d[1]).StackActions;
  // 全局导航引用：供非组件模块（utils、action 等）触发页面跳转。
  const navigationRef = React.createRef();
  e.navigationRef = navigationRef;

  e.navigate = (name, params, key) => {
    const route = {
      name,
      params,
    };
    if (key) {
      route.key = key;
    }
    if (navigationRef.current != null) {
      navigationRef.current.navigate(route);
    }
  };
  e.goBack = () => {
    if (navigationRef.current != null) {
      navigationRef.current.goBack();
    }
  };
  e.setParams = (params) => {
    if (navigationRef.current != null) {
      navigationRef.current.setParams(params);
    }
  };
  e.addListener = (event, callback) => {
    if (navigationRef.current != null) {
      navigationRef.current.addListener(event, callback);
    }
  };
  e.push = (...args) => {
    if (navigationRef.current != null) {
      navigationRef.current.dispatch(StackActions.push(...args));
    }
  };
}
