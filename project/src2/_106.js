/*!
 * module 106
 * deps: [8,105]
 */
export default function __module_106__(g,r,i,a,m,e,d) {
'use strict';

var t,
  n = r(d[0])(r(d[1])),
  l = 'http://localhost:8081/';
m.exports = function () {
  if (void 0 === t) {
    var o = n.default.getConstants().scriptURL.match(/^https?:\/\/.*?\//);
    t = o ? o[0] : null;
  }
  return {
    url: t || l,
    bundleLoadedFromServer: null !== t
  };
};
}
