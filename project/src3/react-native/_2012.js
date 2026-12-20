/*!
 * module 2012
 * deps: [1,412,58,459,456,55,2,2013,2009,2011,2010]
 */
export default function __module_2012__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var o = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  f = n(r(d[5])),
  c = r(d[6]),
  s = t(r(d[7])),
  v = t(r(d[8])),
  x = t(r(d[9])),
  _ = t(r(d[10])),
  b = "/home/runner/work/Accordion-Collapse-react-native/Accordion-Collapse-react-native/src/components/AccordionList/index.js",
  p = function (t) {
    return null == t;
  },
  E = f.default.forwardRef(function (t, n) {
    var E = t.data,
      y = t.list,
      N = void 0 === y ? [] : y,
      k = t.header,
      D = void 0 === k ? function () {} : k,
      M = t.body,
      h = void 0 === M ? function () {} : M,
      A = t.onToggle,
      I = void 0 === A ? function () {} : A,
      T = t.isDisabled,
      j = void 0 === T ? function () {} : T,
      w = t.keyExtractor,
      C = t.expandedKey,
      K = t.expandedIndex,
      L = (t.extraData, (0, l.default)(t, ["data", "list", "header", "body", "onToggle", "isDisabled", "keyExtractor", "expandedKey", "expandedIndex", "extraData"])),
      F = (0, f.useMemo)(function () {
        return w || function (t, n) {
          return n;
        };
      }, [w]),
      O = (0, f.useMemo)(function () {
        return E || N;
      }, [E, N]),
      P = (0, f.useMemo)(function () {
        var t = (0, s.default)(O, K),
          n = t ? F(t, K) : void 0;
        return p(C) ? p(n) ? void 0 : n : C;
      }, [O, C, K, F]),
      R = (0, f.useState)(P),
      S = (0, u.default)(R, 2),
      q = S[0],
      z = S[1];
    return (0, f.useEffect)(function () {
      z(P);
    }, [P]), f.default.createElement(c.FlatList, (0, o.default)({
      ref: n,
      data: O,
      renderItem: function (t) {
        var n = t.item,
          o = t.index,
          u = F(n, o) === q;
        return f.default.createElement(v.default, {
          isExpanded: u,
          onToggle: function (t) {
            var u = F(n, o);
            I(u, o, t), z(t && !p(u) ? u : void 0);
          },
          disabled: j(n, o),
          __source: {
            fileName: b,
            lineNumber: 65
          }
        }, f.default.createElement(_.default, {
          __source: {
            fileName: b,
            lineNumber: 77
          }
        }, D(n, o, u)), f.default.createElement(x.default, {
          __source: {
            fileName: b,
            lineNumber: 80
          }
        }, h(n, o, u)));
      },
      keyExtractor: w
    }, L, {
      __source: {
        fileName: b,
        lineNumber: 59
      }
    }));
  });
e.default = E;
}
