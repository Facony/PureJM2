/*!
 * module 947
 * deps: [1,862,927,948,872]
 */
export default function __module_947__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.TTextCtor = e.default = void 0;
var s = t(r(d[1])),
  n = t(r(d[2])),
  o = r(d[3]),
  l = t(r(d[4])),
  h = (0, n.default)(o.normalizeWhitespaces, o.replaceSegmentBreaks, o.normalizeZeroWidthWhitespaces, o.removeConsecutiveSegmentBreaks, o.removeCollapsibleAroundSegmentBreak),
  p = (0, n.default)(o.normalizeWhitespaces, o.replaceSegmentBreaks, o.removeLineBreaksAroundEastAsianDiscardSet, o.normalizeZeroWidthWhitespaces, o.removeConsecutiveSegmentBreaks, o.removeCollapsibleAroundSegmentBreak),
  u = function (t) {
    this.initialize(t), this.isVoid = !!this.elementModel && this.elementModel.isVoid;
  };
e.TTextCtor = u, (u.prototype = new l.default('text', 'TText', {
  data: {
    get: function () {
      return this.init.textNode.data;
    },
    set: function (t) {
      this.init.textNode.data = t;
    }
  }
})).matchContentModel = function (t) {
  return t === s.default.textual || t === s.default.mixed;
}, u.prototype.isCollapsibleLeft = function () {
  return this.hasWhiteSpaceCollapsingEnabled && !this.isEmpty() && ' ' === this.data[0];
}, u.prototype.isCollapsibleRight = function () {
  return this.hasWhiteSpaceCollapsingEnabled && !this.isEmpty() && (this.isVoid || ' ' === this.data[this.data.length - 1]);
}, u.prototype.isEmpty = function () {
  return null === this.tagName && !this.data.length;
}, u.prototype.trimLeft = function () {
  this.isCollapsibleLeft() && (this.data = this.data.slice(1));
}, u.prototype.trimRight = function () {
  this.isCollapsibleRight() && (this.data = this.data.substr(0, this.data.length - 1));
}, u.prototype.collapseChildren = function () {
  return this.hasWhiteSpaceCollapsingEnabled && (this.init.context.removeLineBreaksAroundEastAsianDiscardSet ? this.data = p(this.data) : this.data = h(this.data)), null;
};
var c = u;
e.default = c;
}
