/*!
 * module 169
 * deps: [8,170]
 */
export default function __module_169__(g,r,i,a,m,e,d) {
var t = r(d[0])(r(d[1])),
  p = {
    captureHeap: function (p) {
      var u = null;
      try {
        g.nativeCaptureHeap(p), console.log('HeapCapture.captureHeap succeeded: ' + p);
      } catch (t) {
        console.log('HeapCapture.captureHeap error: ' + t.toString()), u = t.toString();
      }
      t.default && t.default.captureComplete(p, u);
    }
  };
m.exports = p;

}
