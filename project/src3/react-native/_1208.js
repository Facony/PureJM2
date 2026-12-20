/*!
 * module 1208
 * deps: [924,1103,936,993,937]
 */
export default function __module_1208__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  o = r(d[2]),
  u = r(d[3]),
  c = r(d[4]),
  l = t(function (t) {
    return null != t && 'function' == typeof t['fantasy-land/empty'] ? t['fantasy-land/empty']() : null != t && null != t.constructor && 'function' == typeof t.constructor['fantasy-land/empty'] ? t.constructor['fantasy-land/empty']() : null != t && 'function' == typeof t.empty ? t.empty() : null != t && null != t.constructor && 'function' == typeof t.constructor.empty ? t.constructor.empty() : o(t) ? [] : c(t) ? '' : u(t) ? {} : n(t) ? function () {
      return arguments;
    }() : void 0;
  });
m.exports = l;
}
