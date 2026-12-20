/*!
 * module 366
 * deps: [8,367,32]
 */
export default function __module_366__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = n(r(d[1])),
  f = [];
n(r(d[2])).default.addListener('hardwareBackPress', function () {
  for (var n = f.length - 1; n >= 0; n--) if (f[n]()) return;
  u.exitApp();
});
var u = {
  exitApp: function () {
    t.default && t.default.invokeDefaultBackPressHandler();
  },
  addEventListener: function (n, t) {
    return -1 === f.indexOf(t) && f.push(t), {
      remove: function () {
        return u.removeEventListener(n, t);
      }
    };
  },
  removeEventListener: function (n, t) {
    -1 !== f.indexOf(t) && f.splice(f.indexOf(t), 1);
  }
};
m.exports = u;

}
