/*!
 * module 1735
 * deps: [1727,1718]
 */
export default function __module_1735__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = new (r(d[1]))(),
  o = {
    decorator: function (n) {
      var t = null,
        o = {
          len: 0,
          node: null
        },
        u = [o],
        c = '';
      return {
        children: n.children,
        node: function (o) {
          var l = t;
          t = o, n.node.call(this, o), t = l;
        },
        chunk: function (n) {
          c += n, o.node !== t ? u.push({
            len: n.length,
            node: t
          }) : o.len += n.length;
        },
        result: function () {
          return l(c, u);
        }
      };
    }
  };
function l(o, l) {
  var u = [],
    c = 0,
    f = 0,
    h = l ? l[f].node : null;
  for (n(o, t); !t.eof;) {
    if (l) for (; f < l.length && c + l[f].len <= t.tokenStart;) c += l[f++].len, h = l[f].node;
    u.push({
      type: t.tokenType,
      value: t.getTokenValue(),
      index: t.tokenIndex,
      balance: t.balance[t.tokenIndex],
      node: h
    }), t.next();
  }
  return u;
}
m.exports = function (n, t) {
  return 'string' == typeof n ? l(n, null) : t.generate(n, o);
};

}
