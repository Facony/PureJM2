/*!
 * module 1030
 * deps: [1,55]
 */
export default function __module_1030__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.useTNodeChildrenRenderer = function () {
  return t.default.useContext(u).TNodeChildrenRenderer;
}, e.useTChildrenRenderer = function () {
  return t.default.useContext(u).TChildrenRenderer;
}, e.default = void 0;
var t = n(r(d[1])),
  u = t.default.createContext({
    TChildrenRenderer: null,
    TNodeChildrenRenderer: null
  });
var l = u;
e.default = l;
}
