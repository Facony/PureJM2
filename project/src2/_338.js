/*!
 * module 338
 * deps: [8,230,55]
 */
export default function __module_338__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (n) {
  var f = (0, u.useRef)(null);
  null == f.current && (f.current = new t.default(n));
  var c = f.current;
  return (0, u.useEffect)(function () {
    c.configure(n);
  }, [n, c]), (0, u.useEffect)(function () {
    return function () {
      c.reset();
    };
  }, [c]), c.getEventHandlers();
};
var t = n(r(d[1])),
  u = r(d[2]);

}
