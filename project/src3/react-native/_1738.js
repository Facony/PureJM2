/*!
 * module 1738
 * deps: []
 */
export default function __module_1738__(g,r,i,a,m,e,d) {
function t(t) {
  function n(t) {
    return null !== t && ('Type' === t.type || 'Property' === t.type || 'Keyword' === t.type);
  }
  var u = null;
  return null !== this.matched && function o(y) {
    if (Array.isArray(y.match)) {
      for (var c = 0; c < y.match.length; c++) if (o(y.match[c])) return n(y.syntax) && u.unshift(y.syntax), !0;
    } else if (y.node === t) return u = n(y.syntax) ? [y.syntax] : [], !0;
    return !1;
  }(this.matched), u;
}
function n(n, u, o) {
  var y = t.call(n, u);
  return null !== y && y.some(o);
}
m.exports = {
  getTrace: t,
  isType: function (t, u) {
    return n(this, t, function (t) {
      return 'Type' === t.type && t.name === u;
    });
  },
  isProperty: function (t, u) {
    return n(this, t, function (t) {
      return 'Property' === t.type && t.name === u;
    });
  },
  isKeyword: function (t) {
    return n(this, t, function (t) {
      return 'Keyword' === t.type;
    });
  }
};

}
