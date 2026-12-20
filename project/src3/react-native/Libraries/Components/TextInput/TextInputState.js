/*!
 * module 183
 * deps: [184,199,55,49,86]
 */
export default function __module_183__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  u = (r(d[1]), r(d[2]), r(d[3]), r(d[4]).findNodeHandle),
  t = null,
  o = new Set();
function l(n) {
  t !== n && null != n && (t = n);
}
function f(n) {
  t === n && null != n && (t = null);
}
m.exports = {
  currentlyFocusedInput: function () {
    return t;
  },
  focusInput: l,
  blurInput: f,
  currentlyFocusedField: function () {
    return u(t);
  },
  focusField: function (n) {},
  blurField: function (n) {},
  focusTextInput: function (u) {
    'number' != typeof u && t !== u && null != u && (l(u), n.Commands.focus(u));
  },
  blurTextInput: function (u) {
    'number' != typeof u && t === u && null != u && (f(u), n.Commands.blur(u));
  },
  registerInput: function (n) {
    'number' != typeof n && o.add(n);
  },
  unregisterInput: function (n) {
    'number' != typeof n && o.delete(n);
  },
  isTextInput: function (n) {
    return 'number' != typeof n && o.has(n);
  }
};

}
