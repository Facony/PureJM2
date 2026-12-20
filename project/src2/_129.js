/*!
 * module 129
 * deps: []
 */
export default function __module_129__(g,r,i,a,m,e,d) {
var n = !('undefined' == typeof window || !window.document || !window.document.createElement),
  t = {
    canUseDOM: n,
    canUseWorkers: 'undefined' != typeof Worker,
    canUseEventListeners: n && !(!window.addEventListener && !window.attachEvent),
    canUseViewport: n && !!window.screen,
    isInWorker: !n
  };
m.exports = t;

}
