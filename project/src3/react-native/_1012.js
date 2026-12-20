/*!
 * module 1012
 * deps: [1,1000]
 */
export default function __module_1012__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var l = t(r(d[1])).default.additive({
  1000: 'm',
  900: 'cm',
  500: 'd',
  400: 'cd',
  100: 'c',
  90: 'xc',
  50: 'l',
  40: 'xl',
  10: 'x',
  9: 'ix',
  5: 'v',
  4: 'iv',
  1: 'i'
}).withRange(1, 3999);
e.default = l;
}
