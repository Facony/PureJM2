/*!
 * module 1578
 * deps: [55,1579]
 */
export default function __module_1578__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  o = r(d[1]);
if (void 0 === t) throw Error("create-react-class could not find the React object. If you are using script tags, make sure that React is being loaded before create-react-class.");
var c = new t.Component().updater;
m.exports = o(t.Component, t.isValidElement, c);
}
