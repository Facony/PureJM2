/*!
 * module 121
 * deps: [120]
 */
export default function __module_121__(g,r,i,a,m,e,d) {
var t = r(d[0]);
m.exports = t, t.prototype.done = function (t, n) {
  (arguments.length ? this.then.apply(this, arguments) : this).then(null, function (t) {
    setTimeout(function () {
      throw t;
    }, 0);
  });
};

}
