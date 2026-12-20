/*!
 * module 771
 * deps: [1,55,742]
 */
export default function __module_771__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (n, f) {
  if (!(t.default.useEffect instanceof Function)) return;
  t.default.useEffect(function () {
    if (!(n instanceof Function)) {
      console.warn('useCode() first argument should be a function that returns an animation node.');
      var t = n;
      n = function () {
        return t;
      };
    }
    var f = n();
    if (f) {
      f instanceof Array && (f = (0, u.block)(f));
      var o = (0, u.always)(f);
      return o.__attach(), function () {
        return o.__detach();
      };
    }
  }, f);
};
var t = n(r(d[1])),
  u = r(d[2]);

}
