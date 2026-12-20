/*!
 * module 476
 * deps: [1,477]
 */
export default function __module_476__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  return function () {
    if (void 0 !== arguments[0]) throw new Error("Creating a navigator doesn't take an argument. Maybe you are trying to use React Navigation 4 API with React Navigation 5? See https://reactnavigation.org/docs/5.x/upgrading-from-4.x for migration guide.");
    return {
      Navigator: t,
      Screen: n.default
    };
  };
};
var n = t(r(d[1]));
}
