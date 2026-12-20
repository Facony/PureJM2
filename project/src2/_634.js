/*!
 * module 634
 * deps: [1,635]
 */
export default function __module_634__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t, c) {
  var l = (0, n.default)(c);
  switch (c) {
    case 'vertical':
    case 'vertical-inverted':
      return t.height * l;
    case 'horizontal':
    case 'horizontal-inverted':
      return t.width * l;
  }
};
var n = t(r(d[1]));

}
