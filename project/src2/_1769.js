/*!
 * module 1769
 * deps: [1727,1766]
 */
export default function __module_1769__(g,r,i,a,m,e,d) {
var t = r(d[0]).TYPE,
  n = r(d[1]).mode,
  s = t.WhiteSpace,
  c = t.Comment,
  h = t.Semicolon,
  o = t.AtKeyword,
  l = t.LeftCurlyBracket,
  u = t.RightCurlyBracket;
function k(t) {
  return this.Raw(t, null, !0);
}
function f() {
  return this.parseWithFallback(this.Rule, k);
}
function p(t) {
  return this.Raw(t, n.semicolonIncluded, !0);
}
function y() {
  if (this.scanner.tokenType === h) return p.call(this, this.scanner.tokenIndex);
  var t = this.parseWithFallback(this.Declaration, p);
  return this.scanner.tokenType === h && this.scanner.next(), t;
}
m.exports = {
  name: 'Block',
  structure: {
    children: [['Atrule', 'Rule', 'Declaration']]
  },
  parse: function (t) {
    var n = t ? y : f,
      h = this.scanner.tokenStart,
      p = this.createList();
    this.eat(l);
    t: for (; !this.scanner.eof;) switch (this.scanner.tokenType) {
      case u:
        break t;
      case s:
      case c:
        this.scanner.next();
        break;
      case o:
        p.push(this.parseWithFallback(this.Atrule, k));
        break;
      default:
        p.push(n.call(this));
    }
    return this.scanner.eof || this.eat(u), {
      type: 'Block',
      loc: this.getLocation(h, this.scanner.tokenStart),
      children: p
    };
  },
  generate: function (t) {
    this.chunk('{'), this.children(t, function (t) {
      'Declaration' === t.type && this.chunk(';');
    }), this.chunk('}');
  },
  walkContext: 'block'
};

}
