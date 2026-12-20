/*!
 * module 1500
 * deps: []
 */
export default function __module_1500__(g,r,i,a,m,e,d) {
'use strict';

var n = {
  linear: function (n, t, u, s) {
    return (u - t) * n / s + t;
  },
  easeInQuad: function (n, t, u, s) {
    return (u - t) * (n /= s) * n + t;
  },
  easeOutQuad: function (n, t, u, s) {
    return -(u - t) * (n /= s) * (n - 2) + t;
  },
  easeInOutQuad: function (n, t, u, s) {
    var o = u - t;
    return (n /= s / 2) < 1 ? o / 2 * n * n + t : -o / 2 * (--n * (n - 2) - 1) + t;
  },
  easeInCubic: function (n, t, u, s) {
    return (u - t) * (n /= s) * n * n + t;
  },
  easeOutCubic: function (n, t, u, s) {
    return (u - t) * ((n = n / s - 1) * n * n + 1) + t;
  },
  easeInOutCubic: function (n, t, u, s) {
    var o = u - t;
    return (n /= s / 2) < 1 ? o / 2 * n * n * n + t : o / 2 * ((n -= 2) * n * n + 2) + t;
  },
  easeInQuart: function (n, t, u, s) {
    return (u - t) * (n /= s) * n * n * n + t;
  },
  easeOutQuart: function (n, t, u, s) {
    return -(u - t) * ((n = n / s - 1) * n * n * n - 1) + t;
  },
  easeInOutQuart: function (n, t, u, s) {
    var o = u - t;
    return (n /= s / 2) < 1 ? o / 2 * n * n * n * n + t : -o / 2 * ((n -= 2) * n * n * n - 2) + t;
  },
  easeInQuint: function (n, t, u, s) {
    return (u - t) * (n /= s) * n * n * n * n + t;
  },
  easeOutQuint: function (n, t, u, s) {
    return (u - t) * ((n = n / s - 1) * n * n * n * n + 1) + t;
  },
  easeInOutQuint: function (n, t, u, s) {
    var o = u - t;
    return (n /= s / 2) < 1 ? o / 2 * n * n * n * n * n + t : o / 2 * ((n -= 2) * n * n * n * n + 2) + t;
  },
  easeInSine: function (n, t, u, s) {
    var o = u - t;
    return -o * Math.cos(n / s * (Math.PI / 2)) + o + t;
  },
  easeOutSine: function (n, t, u, s) {
    return (u - t) * Math.sin(n / s * (Math.PI / 2)) + t;
  },
  easeInOutSine: function (n, t, u, s) {
    return -(u - t) / 2 * (Math.cos(Math.PI * n / s) - 1) + t;
  },
  easeInExpo: function (n, t, u, s) {
    return 0 == n ? t : (u - t) * Math.pow(2, 10 * (n / s - 1)) + t;
  },
  easeOutExpo: function (n, t, u, s) {
    var o = u - t;
    return n == s ? t + o : o * (1 - Math.pow(2, -10 * n / s)) + t;
  },
  easeInOutExpo: function (n, t, u, s) {
    var o = u - t;
    return 0 === n ? t : n === s ? t + o : (n /= s / 2) < 1 ? o / 2 * Math.pow(2, 10 * (n - 1)) + t : o / 2 * (2 - Math.pow(2, -10 * --n)) + t;
  },
  easeInCirc: function (n, t, u, s) {
    return -(u - t) * (Math.sqrt(1 - (n /= s) * n) - 1) + t;
  },
  easeOutCirc: function (n, t, u, s) {
    return (u - t) * Math.sqrt(1 - (n = n / s - 1) * n) + t;
  },
  easeInOutCirc: function (n, t, u, s) {
    var o = u - t;
    return (n /= s / 2) < 1 ? -o / 2 * (Math.sqrt(1 - n * n) - 1) + t : o / 2 * (Math.sqrt(1 - (n -= 2) * n) + 1) + t;
  },
  easeInElastic: function (n, t, u, s) {
    var o,
      c,
      h,
      M = u - t;
    return h = 1.70158, c = 0, o = M, 0 === n ? t : 1 == (n /= s) ? t + M : (c || (c = .3 * s), o < Math.abs(M) ? (o = M, h = c / 4) : h = c / (2 * Math.PI) * Math.asin(M / o), -o * Math.pow(2, 10 * (n -= 1)) * Math.sin((n * s - h) * (2 * Math.PI) / c) + t);
  },
  easeOutElastic: function (n, t, u, s) {
    var o,
      c,
      h,
      M = u - t;
    return h = 1.70158, c = 0, o = M, 0 === n ? t : 1 == (n /= s) ? t + M : (c || (c = .3 * s), o < Math.abs(M) ? (o = M, h = c / 4) : h = c / (2 * Math.PI) * Math.asin(M / o), o * Math.pow(2, -10 * n) * Math.sin((n * s - h) * (2 * Math.PI) / c) + M + t);
  },
  easeInOutElastic: function (n, t, u, s) {
    var o,
      c,
      h,
      M = u - t;
    return h = 1.70158, c = 0, o = M, 0 === n ? t : 2 == (n /= s / 2) ? t + M : (c || (c = .44999999999999996 * s), o < Math.abs(M) ? (o = M, h = c / 4) : h = c / (2 * Math.PI) * Math.asin(M / o), n < 1 ? o * Math.pow(2, 10 * (n -= 1)) * Math.sin((n * s - h) * (2 * Math.PI) / c) * -.5 + t : o * Math.pow(2, -10 * (n -= 1)) * Math.sin((n * s - h) * (2 * Math.PI) / c) * .5 + M + t);
  },
  easeInBack: function (n, t, u, s, o) {
    return void 0 === o && (o = 1.70158), (u - t) * (n /= s) * n * ((o + 1) * n - o) + t;
  },
  easeOutBack: function (n, t, u, s, o) {
    return void 0 === o && (o = 1.70158), (u - t) * ((n = n / s - 1) * n * ((o + 1) * n + o) + 1) + t;
  },
  easeInOutBack: function (n, t, u, s, o) {
    var c = u - t;
    return void 0 === o && (o = 1.70158), (n /= s / 2) < 1 ? c / 2 * (n * n * ((1 + (o *= 1.525)) * n - o)) + t : c / 2 * ((n -= 2) * n * ((1 + (o *= 1.525)) * n + o) + 2) + t;
  },
  easeInBounce: function (t, u, s, o) {
    var c = s - u;
    return c - n.easeOutBounce(o - t, 0, c, o) + u;
  },
  easeOutBounce: function (n, t, u, s) {
    var o = u - t;
    return (n /= s) < .36363636363636365 ? o * (7.5625 * n * n) + t : n < .7272727272727273 ? o * (7.5625 * (n -= .5454545454545454) * n + .75) + t : n < .9090909090909091 ? o * (7.5625 * (n -= .8181818181818182) * n + .9375) + t : o * (7.5625 * (n -= .9545454545454546) * n + .984375) + t;
  },
  easeInOutBounce: function (t, u, s, o) {
    var c = s - u;
    return t < o / 2 ? .5 * n.easeInBounce(2 * t, 0, c, o) + u : .5 * n.easeOutBounce(2 * t - o, 0, c, o) + .5 * c + u;
  }
};
m.exports = n;
}
