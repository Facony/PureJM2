/*!
 * module 1803
 * deps: [1727]
 */
export default function __module_1803__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE.WhiteSpace,
  n = Object.freeze({
    type: 'WhiteSpace',
    loc: null,
    value: ' '
  });
m.exports = {
  name: 'WhiteSpace',
  structure: {
    value: String
  },
  parse: function () {
    return this.eat(t), n;
  },
  generate: function (t) {
    this.chunk(t.value);
  }
};

}
