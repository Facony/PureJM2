/*!
 * module 1397
 * deps: [1,456,1045,1054,1071,1379,1044,1053,1070,1378]
 */
export default function __module_1397__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (n, o) {
  var l = o.TDefaultRenderer,
    u = (0, t.default)(o, ["TDefaultRenderer"]);
  if (k(n)) return {
    Renderer: h[n].Element,
    rendererProps: h[n].hook(o)
  };
  return {
    Renderer: l,
    rendererProps: u
  };
};
var t = n(r(d[1])),
  o = n(r(d[2])),
  l = n(r(d[3])),
  u = n(r(d[4])),
  f = n(r(d[5])),
  s = r(d[6]),
  E = r(d[7]),
  p = r(d[8]),
  P = r(d[9]),
  h = {
    img: {
      hook: E.useIMGElementProps,
      Element: l.default
    },
    ol: {
      hook: p.useOLElementProps,
      Element: u.default
    },
    ul: {
      hook: P.useULElementProps,
      Element: f.default
    },
    a: {
      hook: s.useAElementProps,
      Element: o.default
    }
  };
function k(n) {
  return n in h;
}

}
