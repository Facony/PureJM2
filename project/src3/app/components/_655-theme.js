/*!
 * module 655
 * deps: [1,656]
 */
export default function __module_655__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.getCnWebHost = e.getIpCountry = e.getLanguage = e.isDarkMode = void 0);
  var n = t(r(d[1]));
  (e.isDarkMode = function () {
    return "1" === g.darkMode;
  }),
    (e.getLanguage = function () {
      return "zh_TW" === g.language ? "TW" : "CN";
    }),
    (e.getIpCountry = function () {
      var b,
        c,
        f = n.default.getState();
      return (
        (null == f
          ? void 0
          : null == (b = f.Setting)
          ? void 0
          : null == (c = b.info)
          ? void 0
          : c.ipcountry) || "CN"
      );
    }),
    (e.getCnWebHost = function () {
      var b,
        c,
        f = n.default.getState();
      return (
        (null == f
          ? void 0
          : null == (b = f.Setting)
          ? void 0
          : null == (c = b.info)
          ? void 0
          : c.main_web_host) || "18comic.vip"
      );
    });
}
