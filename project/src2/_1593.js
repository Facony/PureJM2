/*!
 * module 1593
 * deps: [55,2]
 */
export default function __module_1593__(g,r,i,a,m,e,d) {
var n = Object.assign || function (n) {
    for (var t = 1; t < arguments.length; t++) {
      var c = arguments[t];
      for (var o in c) Object.prototype.hasOwnProperty.call(c, o) && (n[o] = c[o]);
    }
    return n;
  },
  t = r(d[0]),
  c = r(d[1]),
  o = c.TouchableNativeFeedback;
c.View;
m.exports = function (c) {
  return t.createElement(o, n({
    delayPressIn: 0
  }, c, {
    __source: {
      fileName: "src/basic/Tabs/Button.android.js",
      lineNumber: 7
    }
  }), c.children);
};

}
