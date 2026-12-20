/*!
 * module 635
 * deps: [2]
 */
export default function __module_635__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  switch (t) {
    case 'vertical':
      return 1;
    case 'vertical-inverted':
      return -1;
    case 'horizontal':
      return n.I18nManager.isRTL ? -1 : 1;
    case 'horizontal-inverted':
      return n.I18nManager.isRTL ? 1 : -1;
  }
};
var n = r(d[0]);

}
