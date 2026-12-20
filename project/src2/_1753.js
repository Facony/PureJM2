/*!
 * module 1753
 * deps: [1715]
 */
export default function __module_1753__(g,r,i,a,m,e,d) {
var n = r(d[0]);
m.exports = function (c) {
  return {
    fromPlainObject: function (t) {
      return c(t, {
        enter: function (c) {
          c.children && c.children instanceof n == !1 && (c.children = new n().fromArray(c.children));
        }
      }), t;
    },
    toPlainObject: function (t) {
      return c(t, {
        leave: function (c) {
          c.children && c.children instanceof n && (c.children = c.children.toArray());
        }
      }), t;
    }
  };
};

}
