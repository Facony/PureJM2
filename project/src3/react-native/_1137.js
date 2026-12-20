/*!
 * module 1137
 * deps: [1138,935,934,1095]
 */
export default function __module_1137__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  u = r(d[2]),
  c = r(d[3]),
  s = function (n) {
    return {
      '@@transducer/init': c.init,
      '@@transducer/result': function (t) {
        return n['@@transducer/result'](t);
      },
      '@@transducer/step': function (u, c) {
        var s = n['@@transducer/step'](u, c);
        return s['@@transducer/reduced'] ? t(s) : s;
      }
    };
  };
m.exports = function (t) {
  var o = s(t);
  return {
    '@@transducer/init': c.init,
    '@@transducer/result': function (t) {
      return o['@@transducer/result'](t);
    },
    '@@transducer/step': function (t, c) {
      return n(c) ? u(o, t, c) : u(o, t, [c]);
    }
  };
};

}
