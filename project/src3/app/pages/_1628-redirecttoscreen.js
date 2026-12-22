/*!
 * module 1628
 * deps: [825,740]
 */
export default function __module_1628__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const navigation = r(d[0]);

  // 将数字格式化为带 K/M 单位的字符串。
  const formatNumber = (value, decimals) => {
    let unit = "";
    if (value < 1000) {
      return value;
    }
    unit = "K";
    value /= 1000;
    if (value > 100) {
      value /= 100;
      unit = "M";
    }
    return (
      Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals) + unit
    );
  };

  // 将列表按组切分，可按固定间隔插入横幅对象。
  const modifyData = (
    data,
    groupSize = 3,
    bannerInterval = 6,
    banners = []
  ) => {
    const groups = [];
    let currentGroup = [];
    if (data) {
      data.forEach((item, index) => {
        if (index % groupSize === 0 && index !== 0) {
          groups.push(currentGroup);
          currentGroup = [];
        }
        if (banners.length > 0 && index % bannerInterval === 0 && index !== 0) {
          groups.push({
            type: "banner",
            info: banners,
          });
          currentGroup = [];
        }
        currentGroup.push(item);
      });
    }
    groups.push(currentGroup);
    return groups;
  };

  // 解析形如 a/b/路由名/key/value... 的路径并跳转。
  const redirectToScreen = (path) => {
    const segments = path.split("/");
    const screenName = segments[2];
    const params = {};
    segments.splice(0, 3);
    segments.forEach((segment, index) => {
      if (segment && segments[index + 1]) {
        params[segment] = segments[index + 1];
      }
    });
    navigation.navigate(screenName, params);
  };

  e.default = {
    fomatFloat: formatNumber,
    modifyData,
    redirectToScreen,
  };
}
