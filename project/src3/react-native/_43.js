/*!
 * module 43
 * deps: [25,26]
 */
export default function __module_43__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  s = r(d[1]),
  n = function () {
    function n(s) {
      t(this, n), this.subscriber = s;
    }
    return s(n, [{
      key: "remove",
      value: function () {
        this.subscriber.removeSubscription(this);
      }
    }]), n;
  }();
m.exports = n;

}
