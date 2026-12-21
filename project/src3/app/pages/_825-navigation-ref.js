/*!
 * module 825
 * deps: [55,441]
 */
export default function __module_825__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var React = r(d[0]),
    StackActions = r(d[1]).StackActions;
  // 全局导航引用：供非组件模块（utils、action 等）触发页面跳转。
  var navigationRef = React.createRef();
  e.navigationRef = navigationRef;

  e.navigate = function (name, params, key) {
    var route = {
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
  e.goBack = function () {
    if (navigationRef.current != null) {
      navigationRef.current.goBack();
    }
  };
  e.setParams = function (params) {
    if (navigationRef.current != null) {
      navigationRef.current.setParams(params);
    }
  };
  e.addListener = function (event, callback) {
    if (navigationRef.current != null) {
      navigationRef.current.addListener(event, callback);
    }
  };
  e.push = function () {
    if (navigationRef.current != null) {
      navigationRef.current.dispatch(StackActions.push.apply(StackActions, arguments));
    }
  };
}