/*!
 * module 651
 * deps: [652]
 */
export default function __module_651__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.lang = void 0);
  var n = r(d[0]);
  e.lang = function (b) {
    return "zh_CN" == g.currentLang ? n.sify(b) : n.tify(b);
  };
}
