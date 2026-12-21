/*!
 * module 409
 * deps: [1,155,156,157,159,162,55,410,439,656,582]
 */
export default function __module_409__(g, r, i, a, m, e, d) {
  var interopDefault = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);

  // Babel 编译 ES5 class 时产生的继承辅助函数。
  var classCallCheck = interopDefault(r(d[1])),
    createClass = interopDefault(r(d[2])),
    inherits = interopDefault(r(d[3])),
    possibleConstructorReturn = interopDefault(r(d[4])),
    getPrototypeOf = interopDefault(r(d[5])),
    // React 以命名空间方式引入（内部使用 React.default.createElement）
    React = (function (module, cacheOwner) {
      if (!cacheOwner && module && module.__esModule) return module;
      if (null === module || ("object" != typeof module && "function" != typeof module))
        return {
          default: module,
        };
      var cache = getWeakMapCache(cacheOwner);
      if (cache && cache.has(module)) return cache.get(module);
      var namespace = {},
        getOwnPropertyDescriptor =
          Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var key in module)
        if ("default" !== key && Object.prototype.hasOwnProperty.call(module, key)) {
          var descriptor = getOwnPropertyDescriptor
            ? Object.getOwnPropertyDescriptor(module, key)
            : null;
          descriptor && (descriptor.get || descriptor.set)
            ? Object.defineProperty(namespace, key, descriptor)
            : (namespace[key] = module[key]);
        }
      (namespace.default = module), cache && cache.set(module, namespace);
      return namespace;
    })(r(d[6])),
    Provider = r(d[7]),
    App = interopDefault(r(d[8])),
    store = interopDefault(r(d[9]));

  // 副作用导入：保持与上游一致的模块初始化顺序。
  r(d[10]);

  // WeakMap 缓存：避免同一模块被重复包装成命名空间对象。
  function getWeakMapCache(cacheOwner) {
    if ("function" != typeof WeakMap) return null;
    var weakMap = new WeakMap(),
      secondaryWeakMap = new WeakMap();
    return (getWeakMapCache = function (owner) {
      return owner ? secondaryWeakMap : weakMap;
    })(cacheOwner);
  }

  // 判断当前运行环境是否支持带 newTarget 的 Reflect.construct。
  function canUseReflectConstruct() {
    if ("undefined" == typeof Reflect || !Reflect.construct) return false;
    if (Reflect.construct.sham) return false;
    if ("function" == typeof Proxy) return true;
    try {
      return (
        Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})),
        true
      );
    } catch (e) {
      return false;
    }
  }

  // 根组件：将 Redux store 注入应用树，并渲染 App。
  var RootProvider = (function (BaseComponent) {
    inherits.default(RootProvider, BaseComponent);
    var self,
      hasReflectConstruct,
      superCall =
        ((self = RootProvider),
        (hasReflectConstruct = canUseReflectConstruct()),
        function () {
          var instance,
            Super = getPrototypeOf.default(self);
          if (hasReflectConstruct) {
            var NewTarget = getPrototypeOf.default(this).constructor;
            instance = Reflect.construct(Super, arguments, NewTarget);
          } else instance = Super.apply(this, arguments);
          return possibleConstructorReturn.default(this, instance);
        });
    function RootProvider() {
      return (
        classCallCheck.default(this, RootProvider),
        superCall.apply(this, arguments)
      );
    }
    return (
      createClass.default(RootProvider, [
        {
          key: "render",
          value: function () {
            return React.default.createElement(
              Provider.Provider,
              {
                store: store.default,
              },
              React.default.createElement(App.default, null)
            );
          },
        },
      ]),
      RootProvider
    );
  })(React.Component);
  e.default = RootProvider;
}