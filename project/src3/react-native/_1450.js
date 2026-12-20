/*!
 * module 1450
 * deps: [1433,1451,1452,1453,1454,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1495,1496,1494,1455]
 */
export default function __module_1450__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var t = Object.assign || function (t) {
    for (var u = 1; u < arguments.length; u++) {
      var f = arguments[u];
      for (var l in f) Object.prototype.hasOwnProperty.call(f, l) && (t[l] = f[l]);
    }
    return t;
  },
  u = Z(r(d[0])),
  f = Z(r(d[1])),
  l = Z(r(d[2])),
  s = Z(r(d[3])),
  B = Z(r(d[4])),
  v = Z(r(d[5])),
  N = Z(r(d[6])),
  n = Z(r(d[7])),
  o = Z(r(d[8])),
  c = Z(r(d[9])),
  b = Z(r(d[10])),
  T = Z(r(d[11])),
  p = Z(r(d[12])),
  h = Z(r(d[13])),
  I = Z(r(d[14])),
  x = Z(r(d[15])),
  C = Z(r(d[16])),
  O = Z(r(d[17])),
  S = Z(r(d[18])),
  _ = Z(r(d[19])),
  w = Z(r(d[20])),
  y = Z(r(d[21])),
  H = Z(r(d[22])),
  j = Z(r(d[23])),
  F = Z(r(d[24])),
  L = Z(r(d[25])),
  P = Z(r(d[26])),
  R = Z(r(d[27])),
  k = Z(r(d[28])),
  M = Z(r(d[29])),
  V = Z(r(d[30])),
  E = Z(r(d[31])),
  G = Z(r(d[32])),
  q = Z(r(d[33])),
  z = Z(r(d[34])),
  A = Z(r(d[35])),
  D = Z(r(d[36])),
  J = Z(r(d[37])),
  K = Z(r(d[38])),
  Q = Z(r(d[39])),
  U = Z(r(d[40])),
  W = Z(r(d[41])),
  X = Z(r(d[42])),
  Y = Z(r(d[43]));
function Z(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
e.default = function () {
  var Z = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Y.default,
    $ = {
      variables: Z,
      'NativeBase.Left': t({}, (0, l.default)(Z)),
      'NativeBase.Right': t({}, (0, s.default)(Z)),
      'NativeBase.Body': t({}, (0, f.default)(Z)),
      'NativeBase.Header': t({}, (0, B.default)(Z)),
      'NativeBase.Button': t({}, (0, c.default)(Z)),
      'NativeBase.Title': t({}, (0, b.default)(Z)),
      'NativeBase.Subtitle': t({}, (0, T.default)(Z)),
      'NativeBase.InputGroup': t({}, (0, p.default)(Z)),
      'NativeBase.Input': t({}, (0, z.default)(Z)),
      'NativeBase.Badge': t({}, (0, h.default)(Z)),
      'NativeBase.CheckBox': t({}, (0, I.default)(Z)),
      'NativeBase.Radio': t({}, (0, C.default)(Z)),
      'NativeBase.Card': t({}, (0, x.default)(Z)),
      'NativeBase.CardItem': t({}, (0, K.default)(Z)),
      'NativeBase.Toast': t({}, (0, R.default)(Z)),
      'NativeBase.H1': t({}, (0, _.default)(Z)),
      'NativeBase.H2': t({}, (0, S.default)(Z)),
      'NativeBase.H3': t({}, (0, O.default)(Z)),
      'NativeBase.Form': t({}, (0, U.default)(Z)),
      'NativeBase.Container': t({}, (0, n.default)(Z)),
      'NativeBase.Content': t({}, (0, o.default)(Z)),
      'NativeBase.Footer': t({}, (0, w.default)(Z)),
      'NativeBase.Tabs': {
        flex: 1
      },
      'NativeBase.FooterTab': t({}, (0, y.default)(Z)),
      'NativeBase.ListItem': t({}, (0, Q.default)(Z)),
      'NativeBase.ListItem1': t({}, (0, Q.default)(Z)),
      'NativeBase.Icon': t({}, (0, q.default)(Z)),
      'NativeBase.IconNB': t({}, (0, q.default)(Z)),
      'NativeBase.Text': t({}, (0, P.default)(Z)),
      'NativeBase.Spinner': t({}, (0, J.default)(Z)),
      'NativeBase.Fab': t({}, (0, H.default)(Z)),
      'NativeBase.Item': t({}, (0, j.default)(Z)),
      'NativeBase.Label': t({}, (0, F.default)(Z)),
      'NativeBase.Textarea': t({}, (0, L.default)(Z)),
      'NativeBase.PickerNB': t({}, (0, X.default)(Z), {
        'NativeBase.Button': {
          'NativeBase.Text': {}
        }
      }),
      'NativeBase.Tab': t({}, (0, k.default)(Z)),
      'NativeBase.Segment': t({}, (0, D.default)(Z)),
      'NativeBase.TabBar': t({}, (0, M.default)(Z)),
      'NativeBase.ViewNB': t({}, (0, E.default)(Z)),
      'NativeBase.TabHeading': t({}, (0, G.default)(Z)),
      'NativeBase.TabContainer': t({}, (0, V.default)(Z)),
      'NativeBase.Switch': t({}, (0, v.default)(Z)),
      'NativeBase.Separator': t({}, (0, W.default)(Z)),
      'NativeBase.SwipeRow': t({}, (0, A.default)(Z)),
      'NativeBase.Thumbnail': t({}, (0, N.default)(Z))
    };
  return function t(f, l, s) {
    u.default.forEach(l, function (u, B) {
      0 === B.indexOf('.') && s && 0 === s.indexOf('.') && f && (f[B] ? f[B][s] = u : f[B] = {}), u && 'object' == typeof u && 'fontVariant' !== B && 'transform' !== B && t(l, u, B);
    });
  }(null, $, null), $;
};
}
