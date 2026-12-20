/*!
 * module 948
 * deps: []
 */
export default function __module_948__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.removeCollapsibleAroundSegmentBreak = function (F) {
  return F.replace(u, '\n');
}, e.removeConsecutiveSegmentBreaks = function (u) {
  return u.replace(F, '\n');
}, e.normalizeZeroWidthWhitespaces = function (u) {
  return u.replace(n, "\u200b");
}, e.removeLineBreaksAroundEastAsianDiscardSet = function (u) {
  return u.replace(t, '$1$2');
}, e.replaceSegmentBreaks = function (u) {
  return u.replace(E, ' ');
}, e.normalizeWhitespaces = function (u) {
  return u.replace(c, ' ');
};
var u = /[ \t]*[\r\n\f]+[ \t]*/g,
  F = /[\r\n\f]+/g,
  n = /(\u200b\n\u200b?|\u200b?\n\u200b)/g,
  t = /([\u2E80-\u2EFF\u2F00-\u2FDF\u2FF0-\u2FFF\u3000-\u303F\u3040-\u309F\u30A0-\u30FF\u3130-\u318F\u3190-\u319F\u31C0-\u31EF\u31F0-\u31FF\u3300-\u33FF\u3400-\u4DBF\u4E00-\u9FFF\uA000-\uA48F\uA490-\uA4CF\uF900-\uFAFF\uFE10-\uFE1F\uFE30-\uFE4F\uFE50-\uFE6F\uFF00-\uFFEF])\n([\u2E80-\u2EFF\u2F00-\u2FDF\u2FF0-\u2FFF\u3000-\u303F\u3040-\u309F\u30A0-\u30FF\u3130-\u318F\u3190-\u319F\u31C0-\u31EF\u31F0-\u31FF\u3300-\u33FF\u3400-\u4DBF\u4E00-\u9FFF\uA000-\uA48F\uA490-\uA4CF\uF900-\uFAFF\uFE10-\uFE1F\uFE30-\uFE4F\uFE50-\uFE6F\uFF00-\uFFEF])/g,
  E = /\n/g,
  c = /[ \t]+/g;

}
