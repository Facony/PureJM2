/*!
 * module 1766
 * deps: [1727]
 */
export default function __module_1766__(g,r,i,a,m,e,d) {
var n = r(d[0]).TYPE,
  t = n.WhiteSpace,
  c = n.Semicolon,
  s = n.LeftCurlyBracket,
  o = n.Delim,
  u = 33;
function h() {
  return this.scanner.tokenIndex > 0 && this.scanner.lookupType(-1) === t ? this.scanner.tokenIndex > 1 ? this.scanner.getTokenStart(this.scanner.tokenIndex - 1) : this.scanner.firstCharOffset : this.scanner.tokenStart;
}
function l() {
  return 0;
}
m.exports = {
  name: 'Raw',
  structure: {
    value: String
  },
  parse: function (n, t, c) {
    var s,
      o = this.scanner.getTokenStart(n);
    return this.scanner.skip(this.scanner.getRawLength(n, t || l)), s = c && this.scanner.tokenStart > o ? h.call(this) : this.scanner.tokenStart, {
      type: 'Raw',
      loc: this.getLocation(o, s),
      value: this.scanner.source.substring(o, s)
    };
  },
  generate: function (n) {
    this.chunk(n.value);
  },
  mode: {
    default: l,
    leftCurlyBracket: function (n) {
      return n === s ? 1 : 0;
    },
    leftCurlyBracketOrSemicolon: function (n) {
      return n === s || n === c ? 1 : 0;
    },
    exclamationMarkOrSemicolon: function (n, t, s) {
      return n === o && t.charCodeAt(s) === u ? 1 : n === c ? 1 : 0;
    },
    semicolonIncluded: function (n) {
      return n === c ? 2 : 0;
    }
  }
};

}
