/*!
 * module 651
 * deps: [652]
 */
export default function __module_651__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.lang = void 0);
  var tongwen = r(d[0]);

  // 文案转换：简体界面（zh_CN）使用 sify 转为简体，其余界面转为繁体。
  e.lang = function (text) {
    return "zh_CN" == g.currentLang ? tongwen.sify(text) : tongwen.tify(text);
  };
}