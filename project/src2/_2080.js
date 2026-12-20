/*!
 * module 2080
 * deps: [2081,2082]
 */
export default function __module_2080__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  o = r(d[1]);
m.exports = function () {
  function p() {
    o(!1, "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
  }
  function n() {
    return p;
  }
  p.isRequired = p;
  var s = {
    array: p,
    bool: p,
    func: p,
    number: p,
    object: p,
    string: p,
    symbol: p,
    any: p,
    arrayOf: n,
    element: p,
    instanceOf: n,
    node: p,
    objectOf: n,
    oneOf: n,
    oneOfType: n,
    shape: n
  };
  return s.checkPropTypes = t, s.PropTypes = s, s;
};

}
