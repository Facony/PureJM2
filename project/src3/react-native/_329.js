/*!
 * module 329
 * deps: [8,330]
 */
export default function __module_329__(g,r,i,a,m,e,d) {
var t = r(d[0])(r(d[1])),
  n = t.default ? t.default.getConstants() : {
    isRTL: !1,
    doLeftAndRightSwapInRTL: !0
  };
m.exports = {
  getConstants: function () {
    return n;
  },
  allowRTL: function (n) {
    t.default && t.default.allowRTL(n);
  },
  forceRTL: function (n) {
    t.default && t.default.forceRTL(n);
  },
  swapLeftAndRightInRTL: function (n) {
    t.default && t.default.swapLeftAndRightInRTL(n);
  },
  isRTL: n.isRTL,
  doLeftAndRightSwapInRTL: n.doLeftAndRightSwapInRTL
};

}
