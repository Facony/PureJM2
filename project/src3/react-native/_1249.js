/*!
 * module 1249
 * deps: [1027,987,935,1092,1250]
 */
export default function __module_1249__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  u = r(d[2]),
  s = r(d[3]),
  c = r(d[4]),
  o = {
    '@@transducer/init': Array,
    '@@transducer/step': function (t, n) {
      return t.push(n), t;
    },
    '@@transducer/result': n
  },
  f = {
    '@@transducer/init': String,
    '@@transducer/step': function (t, n) {
      return t + n;
    },
    '@@transducer/result': n
  },
  p = {
    '@@transducer/init': Object,
    '@@transducer/step': function (n, s) {
      return t(n, u(s) ? c(s[0], s[1]) : s);
    },
    '@@transducer/result': n
  };
m.exports = function (t) {
  if (s(t)) return t;
  if (u(t)) return o;
  if ('string' == typeof t) return f;
  if ('object' == typeof t) return p;
  throw new Error('Cannot create transformer for ' + t);
};

}
