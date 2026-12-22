/*!
 * module 2158
 * deps: []
 */
export default function __module_2158__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });

  // 统一 Toast 参数：多数接口提示共用相同的 duration/style/textStyle 配置。
  const createToastOptions = (type, duration = 3000) => ({
    duration,
    style: {
      padding: 0,
      zIndex: 9999,
    },
    textStyle: {
      fontSize: 16,
    },
    type,
  });

  e.createToastOptions = createToastOptions;
}
