/*!
 * module 998
 * deps: [1,999,1010,1011,1012,1013,1014,1015,1016,1017,1019,1020,1021,1022]
 */
export default function __module_998__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  l = t(r(d[2])),
  u = t(r(d[3])),
  o = t(r(d[4])),
  y = t(r(d[5])),
  p = t(r(d[6])),
  c = t(r(d[7])),
  f = t(r(d[8])),
  S = t(r(d[9])),
  R = t(r(d[10])),
  s = t(r(d[11])),
  x = t(r(d[12])),
  w = t(r(d[13])),
  C = n.default.cyclic('*').withSuffix(' '),
  h = {
    type: 'textual',
    counterStyleRenderer: y.default
  },
  v = {
    type: 'textual',
    counterStyleRenderer: c.default
  },
  _ = {
    'decimal-leading-zero': {
      type: 'textual',
      counterStyleRenderer: u.default
    },
    'disclosure-closed': {
      counterStyleRenderer: C,
      type: 'unitary',
      Component: S.default
    },
    'disclosure-open': {
      counterStyleRenderer: C,
      type: 'unitary',
      Component: R.default
    },
    'lower-alpha': h,
    'lower-greek': {
      type: 'textual',
      counterStyleRenderer: p.default
    },
    'lower-latin': h,
    'lower-roman': {
      type: 'textual',
      counterStyleRenderer: o.default
    },
    'upper-alpha': v,
    'upper-latin': v,
    'upper-roman': {
      type: 'textual',
      counterStyleRenderer: f.default
    },
    circle: {
      counterStyleRenderer: C,
      type: 'unitary',
      Component: s.default
    },
    decimal: {
      type: 'textual',
      counterStyleRenderer: l.default
    },
    disc: {
      counterStyleRenderer: C,
      type: 'unitary',
      Component: x.default
    },
    none: {
      counterStyleRenderer: n.default.symbolic('').withSuffix(null),
      type: 'unitary',
      Component: function () {
        return null;
      }
    },
    square: {
      counterStyleRenderer: C,
      type: 'unitary',
      Component: w.default
    }
  };
e.default = _;
}
