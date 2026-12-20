/*!
 * module 171
 * deps: [172]
 */
export default function __module_171__(g,r,i,a,m,e,d) {
var o = {
  poke: function (o) {
    var l = null,
      n = null;
    try {
      null === (n = g.pokeSamplingProfiler()) ? console.log('The JSC Sampling Profiler has started') : console.log('The JSC Sampling Profiler has stopped');
    } catch (o) {
      console.log('Error occurred when restarting Sampling Profiler: ' + o.toString()), l = o.toString();
    }
    var t = r(d[0]).default;
    t && t.operationComplete(o, n, l);
  }
};
m.exports = o;

}
