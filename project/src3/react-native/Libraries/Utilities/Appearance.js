/*!
 * module 353
 * deps: [8,41,142,354,3,355]
 */
export default function __module_353__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = n(r(d[1])),
  l = n(r(d[2])),
  o = n(r(d[3])),
  c = n(r(d[4])),
  u = (r(d[5]), new t.default());
o.default && new l.default(o.default).addListener('appearanceChanged', function (n) {
  var t = n.colorScheme;
  (0, c.default)('dark' === t || 'light' === t || null == t, "Unrecognized color scheme. Did you mean 'dark' or 'light'?"), u.emit('change', {
    colorScheme: t
  });
});
m.exports = {
  getColorScheme: function () {
    var n = null == o.default ? null : o.default.getColorScheme() || null;
    return (0, c.default)('dark' === n || 'light' === n || null == n, "Unrecognized color scheme. Did you mean 'dark' or 'light'?"), n;
  },
  addChangeListener: function (n) {
    u.addListener('change', n);
  },
  removeChangeListener: function (n) {
    u.removeListener('change', n);
  }
};

}
