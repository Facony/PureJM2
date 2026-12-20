/*!
 * module 1717
 * deps: []
 */
export default function __module_1717__(g,r,i,a,m,e,d) {
m.exports = function (t, n) {
  var c = Object.create(SyntaxError.prototype),
    o = new Error();
  return c.name = t, c.message = n, Object.defineProperty(c, 'stack', {
    get: function () {
      return (o.stack || '').replace(/^(.+\n){1,3}/, t + ': ' + n + '\n');
    }
  }), c;
};

}
