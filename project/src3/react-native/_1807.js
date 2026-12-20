/*!
 * module 1807
 * deps: [1727]
 */
export default function __module_1807__(g,r,i,a,m,e,d) {
var t = r(d[0]).cmpChar,
  n = r(d[0]).cmpStr,
  s = r(d[0]).TYPE,
  c = s.Ident,
  h = s.String,
  o = s.Number,
  u = s.Function,
  S = s.Url,
  k = s.Hash,
  f = s.Dimension,
  p = s.Percentage,
  l = s.LeftParenthesis,
  P = s.LeftSquareBracket,
  q = s.Comma,
  U = s.Delim;
m.exports = function (s) {
  switch (this.scanner.tokenType) {
    case k:
      return this.Hash();
    case q:
      return s.space = null, s.ignoreWSAfter = !0, this.Operator();
    case l:
      return this.Parentheses(this.readSequence, s.recognizer);
    case P:
      return this.Brackets(this.readSequence, s.recognizer);
    case h:
      return this.String();
    case f:
      return this.Dimension();
    case p:
      return this.Percentage();
    case o:
      return this.Number();
    case u:
      return n(this.scanner.source, this.scanner.tokenStart, this.scanner.tokenEnd, 'url(') ? this.Url() : this.Function(this.readSequence, s.recognizer);
    case S:
      return this.Url();
    case c:
      return t(this.scanner.source, this.scanner.tokenStart, 117) && t(this.scanner.source, this.scanner.tokenStart + 1, 43) ? this.UnicodeRange() : this.Identifier();
    case U:
      var x = this.scanner.source.charCodeAt(this.scanner.tokenStart);
      if (47 === x || 42 === x || 43 === x || 45 === x) return this.Operator();
      35 === x && this.error('Hex or identifier is expected', this.scanner.tokenStart + 1);
  }
};

}
