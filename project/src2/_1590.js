/*!
 * module 1590
 * deps: [55,2,1591]
 */
export default function __module_1590__(g,r,i,a,m,e,d) {
var n = Object.assign || function (n) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t];
    for (var c in o) Object.prototype.hasOwnProperty.call(o, c) && (n[c] = o[c]);
  }
  return n;
};
function t(n, t) {
  var o = {};
  for (var c in n) t.indexOf(c) >= 0 || Object.prototype.hasOwnProperty.call(n, c) && (o[c] = n[c]);
  return o;
}
var o = r(d[0]),
  c = r(d[1]),
  s = (o.Component, c.View),
  l = (c.StyleSheet, r(d[2]));
m.exports = function (c) {
  var u = c.shouldUpdated,
    p = t(c, ['shouldUpdated']);
  return o.createElement(s, n({}, p, {
    __source: {
      fileName: "src/basic/Tabs/SceneComponent.js",
      lineNumber: 11
    }
  }), o.createElement(l, {
    shouldUpdate: u,
    __source: {
      fileName: "src/basic/Tabs/SceneComponent.js",
      lineNumber: 12
    }
  }, p.children));
};

}
