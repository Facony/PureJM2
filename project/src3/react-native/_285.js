/*!
 * module 285
 * deps: [8,286,3]
 */
export default function __module_285__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0])(r(d[1])),
  o = r(d[2]),
  l = {
    setGlobalOptions: function (l) {
      if (void 0 !== l.debug && o(t.default, 'Trying to debug FrameRateLogger without the native module!'), t.default) {
        var u = {
          debug: !!l.debug,
          reportStackTraces: !!l.reportStackTraces
        };
        t.default.setGlobalOptions(u);
      }
    },
    setContext: function (o) {
      t.default && t.default.setContext(o);
    },
    beginScroll: function () {
      t.default && t.default.beginScroll();
    },
    endScroll: function () {
      t.default && t.default.endScroll();
    }
  };
m.exports = l;
}
