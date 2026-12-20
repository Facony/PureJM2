/*!
 * module 178
 * deps: [179]
 */
export default function __module_178__(g,r,i,a,m,e,d) {
g.__fetchSegment = function (t, n, c) {
  r(d[0]).default.fetchSegment(t, n, function (t) {
    if (t) {
      var n = new Error(t.message);
      n.code = t.code, c(n);
    }
    c(null);
  });
}, g.__getSegment = function (t, n, c) {
  var f = r(d[0]).default;
  if (!f.getSegment) throw new Error('SegmentFetcher.getSegment must be defined');
  f.getSegment(t, n, function (t, n) {
    if (t) {
      var f = new Error(t.message);
      f.code = t.code, c(f);
    }
    c(null, n);
  });
};

}
