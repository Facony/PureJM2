/*!
 * module 7
 * deps: [8,9,32,45]
 */
export default function __module_7__(g,r,i,a,m,e,d) {
var n = r(d[0])(r(d[1])),
  t = r(d[2]),
  s = r(d[3]),
  o = new Map(),
  c = {
    isBoldTextEnabled: function () {
      return Promise.resolve(!1);
    },
    isGrayscaleEnabled: function () {
      return Promise.resolve(!1);
    },
    isInvertColorsEnabled: function () {
      return Promise.resolve(!1);
    },
    isReduceMotionEnabled: function () {
      return new Promise(function (t, s) {
        n.default ? n.default.isReduceMotionEnabled(t) : s(!1);
      });
    },
    isReduceTransparencyEnabled: function () {
      return Promise.resolve(!1);
    },
    isScreenReaderEnabled: function () {
      return new Promise(function (t, s) {
        n.default ? n.default.isTouchExplorationEnabled(t) : s(!1);
      });
    },
    get fetch() {
      return console.warn('AccessibilityInfo.fetch is deprecated, call AccessibilityInfo.isScreenReaderEnabled instead'), this.isScreenReaderEnabled;
    },
    addEventListener: function (n, s) {
      var c;
      'change' === n || 'screenReaderChanged' === n ? c = t.addListener("touchExplorationDidChange", function (n) {
        s(n);
      }) : 'reduceMotionChanged' === n && (c = t.addListener("reduceMotionDidChange", function (n) {
        s(n);
      })), o.set(s, c);
    },
    removeEventListener: function (n, t) {
      var s = o.get(t);
      s && (s.remove(), o.delete(t));
    },
    setAccessibilityFocus: function (n) {
      s.sendAccessibilityEvent(n, s.getConstants().AccessibilityEventTypes.typeViewFocused);
    },
    announceForAccessibility: function (t) {
      n.default && n.default.announceForAccessibility(t);
    }
  };
m.exports = c;

}
