/*!
 * module 655
 * deps: [1,656]
 */
export default function __module_655__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const store = interopDefault(r(d[1]));

  // 读取远程设置接口返回的 Setting.info，未加载完成时返回 undefined。
  const getSettingInfo = () => {
    const state = store.default.getState();
    return state && state.Setting && state.Setting.info;
  };

  // 是否为深色模式：设置项存储为字符串 "1" / "0"。
  e.isDarkMode = () => g.darkMode === "1";

  // 当前语言对应站点语言：繁体（TW）或简体（CN）。
  e.getLanguage = () => (g.language === "zh_TW" ? "TW" : "CN");

  // 当前出口 IP 所属国家/地区，缺省按中国大陆处理。
  e.getIpCountry = () => {
    const settingInfo = getSettingInfo();
    return (settingInfo && settingInfo.ipcountry) || "CN";
  };

  // 当前 CN 线路使用的主站域名，缺省回退到内置域名。
  e.getCnWebHost = () => {
    const settingInfo = getSettingInfo();
    return (settingInfo && settingInfo.main_web_host) || "18comic.vip";
  };
}
