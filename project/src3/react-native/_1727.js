/*!
 * module 1727
 * deps: [1718,1728,1719,1721,1720]
 */
export default function __module_1727__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  c = r(d[1]),
  n = r(d[2]),
  s = n.TYPE,
  o = r(d[3]),
  u = o.isNewline,
  f = o.isName,
  k = o.isValidEscape,
  b = o.isNumberStart,
  h = o.isIdentifierStart,
  l = o.charCodeCategory,
  v = o.isBOM,
  C = r(d[4]),
  S = C.cmpStr,
  B = C.getNewlineLength,
  D = C.findWhiteSpaceEnd,
  p = C.consumeEscaped,
  y = C.consumeName,
  E = C.consumeNumber,
  N = C.consumeBadUrlRemnants,
  w = 16777215,
  O = 24;
function A(n, o) {
  function C(t) {
    return t < U ? n.charCodeAt(t) : 0;
  }
  function A() {
    return x = E(n, x), h(C(x), C(x + 1), C(x + 2)) ? (K = s.Dimension, void (x = y(n, x))) : 37 === C(x) ? (K = s.Percentage, void x++) : void (K = s.Number);
  }
  function L() {
    var t = x;
    return x = y(n, x), S(n, t, x, 'url') && 40 === C(x) ? 34 === C(x = D(n, x + 1)) || 39 === C(x) ? (K = s.Function, void (x = t + 4)) : void R() : 40 === C(x) ? (K = s.Function, void x++) : void (K = s.Ident);
  }
  function P(t) {
    for (t || (t = C(x++)), K = s.String; x < n.length; x++) {
      var c = n.charCodeAt(x);
      switch (l(c)) {
        case t:
          return void x++;
        case l.Eof:
          return;
        case l.WhiteSpace:
          if (u(c)) return x += B(n, x, c), void (K = s.BadString);
          break;
        case 92:
          if (x === n.length - 1) break;
          var o = C(x + 1);
          u(o) ? x += B(n, x + 1, o) : k(c, o) && (x = p(n, x) - 1);
      }
    }
  }
  function R() {
    for (K = s.Url, x = D(n, x); x < n.length; x++) {
      var t = n.charCodeAt(x);
      switch (l(t)) {
        case 41:
          return void x++;
        case l.Eof:
          return;
        case l.WhiteSpace:
          return 41 === C(x = D(n, x)) || x >= n.length ? void (x < n.length && x++) : (x = N(n, x), void (K = s.BadUrl));
        case 34:
        case 39:
        case 40:
        case l.NonPrintable:
          return x = N(n, x), void (K = s.BadUrl);
        case 92:
          if (k(t, C(x + 1))) {
            x = p(n, x) - 1;
            break;
          }
          return x = N(n, x), void (K = s.BadUrl);
      }
    }
  }
  o || (o = new t());
  for (var U = (n = String(n || '')).length, W = c(o.offsetAndType, U + 1), q = c(o.balance, U + 1), F = 0, j = v(C(0)), x = j, T = 0, I = 0, _ = 0; x < U;) {
    var H = n.charCodeAt(x),
      K = 0;
    switch (q[F] = U, l(H)) {
      case l.WhiteSpace:
        K = s.WhiteSpace, x = D(n, x + 1);
        break;
      case 34:
        P();
        break;
      case 35:
        f(C(x + 1)) || k(C(x + 1), C(x + 2)) ? (K = s.Hash, x = y(n, x + 1)) : (K = s.Delim, x++);
        break;
      case 39:
        P();
        break;
      case 40:
        K = s.LeftParenthesis, x++;
        break;
      case 41:
        K = s.RightParenthesis, x++;
        break;
      case 43:
        b(H, C(x + 1), C(x + 2)) ? A() : (K = s.Delim, x++);
        break;
      case 44:
        K = s.Comma, x++;
        break;
      case 45:
        b(H, C(x + 1), C(x + 2)) ? A() : 45 === C(x + 1) && 62 === C(x + 2) ? (K = s.CDC, x += 3) : h(H, C(x + 1), C(x + 2)) ? L() : (K = s.Delim, x++);
        break;
      case 46:
        b(H, C(x + 1), C(x + 2)) ? A() : (K = s.Delim, x++);
        break;
      case 47:
        42 === C(x + 1) ? (K = s.Comment, 1 === (x = n.indexOf('*/', x + 2) + 2) && (x = n.length)) : (K = s.Delim, x++);
        break;
      case 58:
        K = s.Colon, x++;
        break;
      case 59:
        K = s.Semicolon, x++;
        break;
      case 60:
        33 === C(x + 1) && 45 === C(x + 2) && 45 === C(x + 3) ? (K = s.CDO, x += 4) : (K = s.Delim, x++);
        break;
      case 64:
        h(C(x + 1), C(x + 2), C(x + 3)) ? (K = s.AtKeyword, x = y(n, x + 1)) : (K = s.Delim, x++);
        break;
      case 91:
        K = s.LeftSquareBracket, x++;
        break;
      case 92:
        k(H, C(x + 1)) ? L() : (K = s.Delim, x++);
        break;
      case 93:
        K = s.RightSquareBracket, x++;
        break;
      case 123:
        K = s.LeftCurlyBracket, x++;
        break;
      case 125:
        K = s.RightCurlyBracket, x++;
        break;
      case l.Digit:
        A();
        break;
      case l.NameStart:
        L();
        break;
      case l.Eof:
        break;
      default:
        K = s.Delim, x++;
    }
    switch (K) {
      case T:
        for (T = (I = q[_ = I & w]) >> O, q[F] = _, q[_++] = F; _ < F; _++) q[_] === U && (q[_] = F);
        break;
      case s.LeftParenthesis:
      case s.Function:
        q[F] = I, I = (T = s.RightParenthesis) << O | F;
        break;
      case s.LeftSquareBracket:
        q[F] = I, I = (T = s.RightSquareBracket) << O | F;
        break;
      case s.LeftCurlyBracket:
        q[F] = I, I = (T = s.RightCurlyBracket) << O | F;
    }
    W[F++] = K << O | x;
  }
  for (W[F] = s.EOF << O | x, q[F] = U, q[U] = U; 0 !== I;) I = q[_ = I & w], q[_] = U;
  return o.source = n, o.firstCharOffset = j, o.offsetAndType = W, o.tokenCount = F, o.balance = q, o.reset(), o.next(), o;
}
Object.keys(n).forEach(function (t) {
  A[t] = n[t];
}), Object.keys(o).forEach(function (t) {
  A[t] = o[t];
}), Object.keys(C).forEach(function (t) {
  A[t] = C[t];
}), m.exports = A;
}
