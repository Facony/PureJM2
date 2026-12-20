/*!
 * module 956
 * deps: [957,958]
 */
export default function __module_956__(g,r,i,a,m,e,d) {
"use strict";

var t = this && this.__importDefault || function (t) {
  return t && t.__esModule ? t : {
    default: t
  };
};
Object.defineProperty(e, "__esModule", {
  value: !0
});
var s = t(r(d[0])),
  h = r(d[1]);
function n(t) {
  return 32 === t || 10 === t || 9 === t || 12 === t || 13 === t;
}
function o(t) {
  return t >= 97 && t <= 122 || t >= 65 && t <= 90;
}
function c(t, s, h) {
  var n = t.charCodeAt(0),
    o = t.toLowerCase().charCodeAt(0);
  return function (t, c) {
    c === o || c === n ? t._state = s : (t._state = h, t._index--);
  };
}
var _ = c("C", 24, 16),
  u = c("D", 25, 16),
  f = c("A", 26, 16),
  p = c("T", 27, 16),
  l = c("A", 28, 16),
  b = c("R", 35, 3),
  S = c("I", 36, 3),
  x = c("P", 37, 3),
  y = c("T", 38, 3),
  I = c("R", 40, 1),
  A = c("I", 41, 1),
  C = c("P", 42, 1),
  E = c("T", 43, 1),
  N = c("Y", 45, 3),
  T = c("L", 46, 3),
  B = c("E", 47, 3),
  L = c("Y", 49, 1),
  v = c("L", 50, 1),
  D = c("E", 51, 1),
  V = c("I", 54, 3),
  M = c("T", 55, 3),
  P = c("L", 56, 3),
  w = c("E", 57, 3),
  Q = c("I", 58, 1),
  R = c("T", 59, 1),
  O = c("L", 60, 1),
  H = c("E", 61, 1),
  Y = c("X", 66, 65),
  F = function () {
    function t(t, s) {
      var n = t.xmlMode,
        o = void 0 !== n && n,
        c = t.decodeEntities,
        _ = void 0 === c || c;
      this.cbs = s, this._state = 1, this.buffer = "", this.sectionStart = 0, this._index = 0, this.bufferOffset = 0, this.baseState = 1, this.special = 1, this.running = !0, this.ended = !1, this.trieIndex = 0, this.trieCurrent = 0, this.trieResult = null, this.trieExcess = 0, this.xmlMode = o, this.decodeEntities = _, this.entityTrie = o ? h.xmlDecodeTree : h.htmlDecodeTree;
    }
    return t.prototype.reset = function () {
      this._state = 1, this.buffer = "", this.sectionStart = 0, this._index = 0, this.bufferOffset = 0, this.baseState = 1, this.special = 1, this.running = !0, this.ended = !1;
    }, t.prototype.write = function (t) {
      if (this.ended) return this.cbs.onerror(Error(".write() after done!"));
      this.buffer.length ? this.buffer += t : this.buffer = t, this.parse();
    }, t.prototype.end = function (t) {
      if (this.ended) return this.cbs.onerror(Error(".end() after done!"));
      t && this.write(t), this.ended = !0, this.running && this.finish();
    }, t.prototype.pause = function () {
      this.running = !1;
    }, t.prototype.resume = function () {
      this.running = !0, this._index < this.buffer.length && this.parse(), this.ended && this.finish();
    }, t.prototype.getAbsoluteSectionStart = function () {
      return this.sectionStart + this.bufferOffset;
    }, t.prototype.getAbsoluteIndex = function () {
      return this.bufferOffset + this._index;
    }, t.prototype.stateText = function (t) {
      60 === t ? (this._index > this.sectionStart && this.cbs.ontext(this.getSection()), this._state = 2, this.sectionStart = this._index) : !this.decodeEntities || 38 !== t || 1 !== this.special && 4 !== this.special || (this._index > this.sectionStart && this.cbs.ontext(this.getSection()), this.baseState = 1, this._state = 62, this.sectionStart = this._index);
    }, t.prototype.isTagStartChar = function (t) {
      return o(t) || this.xmlMode && !n(t) && 47 !== t && 62 !== t;
    }, t.prototype.stateBeforeTagName = function (t) {
      47 === t ? this._state = 5 : 60 === t ? (this.cbs.ontext(this.getSection()), this.sectionStart = this._index) : 62 === t || 1 !== this.special || n(t) ? this._state = 1 : 33 === t ? (this._state = 15, this.sectionStart = this._index + 1) : 63 === t ? (this._state = 17, this.sectionStart = this._index + 1) : this.isTagStartChar(t) ? (this._state = this.xmlMode || 115 !== t && 83 !== t ? this.xmlMode || 116 !== t && 84 !== t ? 3 : 52 : 32, this.sectionStart = this._index) : this._state = 1;
    }, t.prototype.stateInTagName = function (t) {
      (47 === t || 62 === t || n(t)) && (this.cbs.onopentagname(this.getSection()), this.sectionStart = -1, this._state = 8, this.stateBeforeAttributeName(t));
    }, t.prototype.stateBeforeClosingTagName = function (t) {
      n(t) || (62 === t ? this._state = 1 : 1 !== this.special ? 4 === this.special || 115 !== t && 83 !== t ? 4 !== this.special || 116 !== t && 84 !== t ? (this._state = 1, this.stateText(t)) : this._state = 53 : this._state = 33 : this.isTagStartChar(t) ? (this._state = 6, this.sectionStart = this._index) : (this._state = 20, this.sectionStart = this._index));
    }, t.prototype.stateInClosingTagName = function (t) {
      (62 === t || n(t)) && (this.cbs.onclosetag(this.getSection()), this.sectionStart = -1, this._state = 7, this.stateAfterClosingTagName(t));
    }, t.prototype.stateAfterClosingTagName = function (t) {
      62 === t && (this._state = 1, this.sectionStart = this._index + 1);
    }, t.prototype.stateBeforeAttributeName = function (t) {
      62 === t ? (this.cbs.onopentagend(), this._state = 1, this.sectionStart = this._index + 1) : 47 === t ? this._state = 4 : n(t) || (this._state = 9, this.sectionStart = this._index);
    }, t.prototype.stateInSelfClosingTag = function (t) {
      62 === t ? (this.cbs.onselfclosingtag(), this._state = 1, this.sectionStart = this._index + 1, this.special = 1) : n(t) || (this._state = 8, this.stateBeforeAttributeName(t));
    }, t.prototype.stateInAttributeName = function (t) {
      (61 === t || 47 === t || 62 === t || n(t)) && (this.cbs.onattribname(this.getSection()), this.sectionStart = -1, this._state = 10, this.stateAfterAttributeName(t));
    }, t.prototype.stateAfterAttributeName = function (t) {
      61 === t ? this._state = 11 : 47 === t || 62 === t ? (this.cbs.onattribend(void 0), this._state = 8, this.stateBeforeAttributeName(t)) : n(t) || (this.cbs.onattribend(void 0), this._state = 9, this.sectionStart = this._index);
    }, t.prototype.stateBeforeAttributeValue = function (t) {
      34 === t ? (this._state = 12, this.sectionStart = this._index + 1) : 39 === t ? (this._state = 13, this.sectionStart = this._index + 1) : n(t) || (this.sectionStart = this._index, this._state = 14, this.stateInAttributeValueNoQuotes(t));
    }, t.prototype.handleInAttributeValue = function (t, s) {
      t === s ? (this.cbs.onattribdata(this.getSection()), this.sectionStart = -1, this.cbs.onattribend(String.fromCharCode(s)), this._state = 8) : this.decodeEntities && 38 === t && (this.cbs.onattribdata(this.getSection()), this.baseState = this._state, this._state = 62, this.sectionStart = this._index);
    }, t.prototype.stateInAttributeValueDoubleQuotes = function (t) {
      this.handleInAttributeValue(t, 34);
    }, t.prototype.stateInAttributeValueSingleQuotes = function (t) {
      this.handleInAttributeValue(t, 39);
    }, t.prototype.stateInAttributeValueNoQuotes = function (t) {
      n(t) || 62 === t ? (this.cbs.onattribdata(this.getSection()), this.sectionStart = -1, this.cbs.onattribend(null), this._state = 8, this.stateBeforeAttributeName(t)) : this.decodeEntities && 38 === t && (this.cbs.onattribdata(this.getSection()), this.baseState = this._state, this._state = 62, this.sectionStart = this._index);
    }, t.prototype.stateBeforeDeclaration = function (t) {
      this._state = 91 === t ? 23 : 45 === t ? 18 : 16;
    }, t.prototype.stateInDeclaration = function (t) {
      62 === t && (this.cbs.ondeclaration(this.getSection()), this._state = 1, this.sectionStart = this._index + 1);
    }, t.prototype.stateInProcessingInstruction = function (t) {
      62 === t && (this.cbs.onprocessinginstruction(this.getSection()), this._state = 1, this.sectionStart = this._index + 1);
    }, t.prototype.stateBeforeComment = function (t) {
      45 === t ? (this._state = 19, this.sectionStart = this._index + 1) : this._state = 16;
    }, t.prototype.stateInComment = function (t) {
      45 === t && (this._state = 21);
    }, t.prototype.stateInSpecialComment = function (t) {
      62 === t && (this.cbs.oncomment(this.buffer.substring(this.sectionStart, this._index)), this._state = 1, this.sectionStart = this._index + 1);
    }, t.prototype.stateAfterComment1 = function (t) {
      this._state = 45 === t ? 22 : 19;
    }, t.prototype.stateAfterComment2 = function (t) {
      62 === t ? (this.cbs.oncomment(this.buffer.substring(this.sectionStart, this._index - 2)), this._state = 1, this.sectionStart = this._index + 1) : 45 !== t && (this._state = 19);
    }, t.prototype.stateBeforeCdata6 = function (t) {
      91 === t ? (this._state = 29, this.sectionStart = this._index + 1) : (this._state = 16, this.stateInDeclaration(t));
    }, t.prototype.stateInCdata = function (t) {
      93 === t && (this._state = 30);
    }, t.prototype.stateAfterCdata1 = function (t) {
      this._state = 93 === t ? 31 : 29;
    }, t.prototype.stateAfterCdata2 = function (t) {
      62 === t ? (this.cbs.oncdata(this.buffer.substring(this.sectionStart, this._index - 2)), this._state = 1, this.sectionStart = this._index + 1) : 93 !== t && (this._state = 29);
    }, t.prototype.stateBeforeSpecialS = function (t) {
      99 === t || 67 === t ? this._state = 34 : 116 === t || 84 === t ? this._state = 44 : (this._state = 3, this.stateInTagName(t));
    }, t.prototype.stateBeforeSpecialSEnd = function (t) {
      2 !== this.special || 99 !== t && 67 !== t ? 3 !== this.special || 116 !== t && 84 !== t ? this._state = 1 : this._state = 48 : this._state = 39;
    }, t.prototype.stateBeforeSpecialLast = function (t, s) {
      (47 === t || 62 === t || n(t)) && (this.special = s), this._state = 3, this.stateInTagName(t);
    }, t.prototype.stateAfterSpecialLast = function (t, s) {
      62 === t || n(t) ? (this.sectionStart = this._index - s, this.special = 1, this._state = 6, this.stateInClosingTagName(t)) : this._state = 1;
    }, t.prototype.stateBeforeEntity = function (t) {
      35 === t ? this._state = 63 : 38 === t ? (this.emitPartial(this.getSection()), this.sectionStart = this._index) : (this._state = 64, this.trieIndex = 0, this.trieCurrent = this.entityTrie[0], this.trieResult = null, this.trieExcess = 1, this._index--);
    }, t.prototype.stateInNamedEntity = function (t) {
      if (this.trieExcess += 1, this.trieIndex = (0, h.determineBranch)(this.entityTrie, this.trieCurrent, this.trieIndex + 1, t), this.trieIndex < 0) return this.emitNamedEntity(), void this._index--;
      this.trieCurrent = this.entityTrie[this.trieIndex], this.trieCurrent & h.BinTrieFlags.HAS_VALUE && (this.allowLegacyEntity() || 59 === t ? (this.trieResult = this.trieCurrent & h.BinTrieFlags.MULTI_BYTE ? String.fromCharCode(this.entityTrie[++this.trieIndex], this.entityTrie[++this.trieIndex]) : String.fromCharCode(this.entityTrie[++this.trieIndex]), this.trieExcess = 0) : this.trieIndex += 1);
    }, t.prototype.emitNamedEntity = function () {
      this.trieResult && this.emitPartial(this.trieResult), this.sectionStart = this._index - this.trieExcess + 1, this._state = this.baseState;
    }, t.prototype.decodeNumericEntity = function (t, h) {
      var n = this.sectionStart + 2 + (t >> 4);
      if (n !== this._index) {
        var o = this.buffer.substring(n, this._index),
          c = parseInt(o, t);
        this.emitPartial((0, s.default)(c)), this.sectionStart = this._index + Number(h);
      }
      this._state = this.baseState;
    }, t.prototype.stateInNumericEntity = function (t) {
      59 === t ? this.decodeNumericEntity(10, !0) : (t < 48 || t > 57) && (this.allowLegacyEntity() ? this.decodeNumericEntity(10, !1) : this._state = this.baseState, this._index--);
    }, t.prototype.stateInHexEntity = function (t) {
      59 === t ? this.decodeNumericEntity(16, !0) : (t < 97 || t > 102) && (t < 65 || t > 70) && (t < 48 || t > 57) && (this.allowLegacyEntity() ? this.decodeNumericEntity(16, !1) : this._state = this.baseState, this._index--);
    }, t.prototype.allowLegacyEntity = function () {
      return !this.xmlMode && 1 === this.baseState;
    }, t.prototype.cleanup = function () {
      this.running && 1 === this._state && this.sectionStart !== this._index && (this.cbs.ontext(this.buffer.substr(this.sectionStart)), this.sectionStart = this._index);
      var t = this.sectionStart < 0 ? this._index : this.sectionStart;
      this.buffer = t === this.buffer.length ? "" : this.buffer.substr(t), this._index -= t, this.bufferOffset += t, this.sectionStart > 0 && (this.sectionStart = 0);
    }, t.prototype.parse = function () {
      for (; this._index < this.buffer.length && this.running;) {
        var t = this.buffer.charCodeAt(this._index);
        1 === this._state ? this.stateText(t) : 12 === this._state ? this.stateInAttributeValueDoubleQuotes(t) : 9 === this._state ? this.stateInAttributeName(t) : 19 === this._state ? this.stateInComment(t) : 20 === this._state ? this.stateInSpecialComment(t) : 8 === this._state ? this.stateBeforeAttributeName(t) : 3 === this._state ? this.stateInTagName(t) : 6 === this._state ? this.stateInClosingTagName(t) : 2 === this._state ? this.stateBeforeTagName(t) : 10 === this._state ? this.stateAfterAttributeName(t) : 13 === this._state ? this.stateInAttributeValueSingleQuotes(t) : 11 === this._state ? this.stateBeforeAttributeValue(t) : 5 === this._state ? this.stateBeforeClosingTagName(t) : 7 === this._state ? this.stateAfterClosingTagName(t) : 32 === this._state ? this.stateBeforeSpecialS(t) : 21 === this._state ? this.stateAfterComment1(t) : 14 === this._state ? this.stateInAttributeValueNoQuotes(t) : 4 === this._state ? this.stateInSelfClosingTag(t) : 16 === this._state ? this.stateInDeclaration(t) : 15 === this._state ? this.stateBeforeDeclaration(t) : 22 === this._state ? this.stateAfterComment2(t) : 18 === this._state ? this.stateBeforeComment(t) : 33 === this._state ? this.stateBeforeSpecialSEnd(t) : 53 === this._state ? Q(this, t) : 39 === this._state ? I(this, t) : 40 === this._state ? A(this, t) : 41 === this._state ? C(this, t) : 34 === this._state ? b(this, t) : 35 === this._state ? S(this, t) : 36 === this._state ? x(this, t) : 37 === this._state ? y(this, t) : 38 === this._state ? this.stateBeforeSpecialLast(t, 2) : 42 === this._state ? E(this, t) : 43 === this._state ? this.stateAfterSpecialLast(t, 6) : 44 === this._state ? N(this, t) : 29 === this._state ? this.stateInCdata(t) : 45 === this._state ? T(this, t) : 46 === this._state ? B(this, t) : 47 === this._state ? this.stateBeforeSpecialLast(t, 3) : 48 === this._state ? L(this, t) : 49 === this._state ? v(this, t) : 50 === this._state ? D(this, t) : 51 === this._state ? this.stateAfterSpecialLast(t, 5) : 52 === this._state ? V(this, t) : 54 === this._state ? M(this, t) : 55 === this._state ? P(this, t) : 56 === this._state ? w(this, t) : 57 === this._state ? this.stateBeforeSpecialLast(t, 4) : 58 === this._state ? R(this, t) : 59 === this._state ? O(this, t) : 60 === this._state ? H(this, t) : 61 === this._state ? this.stateAfterSpecialLast(t, 5) : 17 === this._state ? this.stateInProcessingInstruction(t) : 64 === this._state ? this.stateInNamedEntity(t) : 23 === this._state ? _(this, t) : 62 === this._state ? this.stateBeforeEntity(t) : 24 === this._state ? u(this, t) : 25 === this._state ? f(this, t) : 30 === this._state ? this.stateAfterCdata1(t) : 31 === this._state ? this.stateAfterCdata2(t) : 26 === this._state ? p(this, t) : 27 === this._state ? l(this, t) : 28 === this._state ? this.stateBeforeCdata6(t) : 66 === this._state ? this.stateInHexEntity(t) : 65 === this._state ? this.stateInNumericEntity(t) : Y(this, t), this._index++;
      }
      this.cleanup();
    }, t.prototype.finish = function () {
      this.sectionStart < this._index && this.handleTrailingData(), this.cbs.onend();
    }, t.prototype.handleTrailingData = function () {
      var t = this.buffer.substr(this.sectionStart);
      29 === this._state || 30 === this._state || 31 === this._state ? this.cbs.oncdata(t) : 19 === this._state || 21 === this._state || 22 === this._state ? this.cbs.oncomment(t) : 64 !== this._state || this.xmlMode ? 65 !== this._state || this.xmlMode ? 66 !== this._state || this.xmlMode ? 3 === this._state || 8 === this._state || 11 === this._state || 10 === this._state || 9 === this._state || 13 === this._state || 12 === this._state || 14 === this._state || 6 === this._state || this.cbs.ontext(t) : this.decodeNumericEntity(16, !1) : this.decodeNumericEntity(10, !1) : (this.trieExcess++, this.emitNamedEntity(), this.sectionStart < this._index && (this._state = this.baseState, this.handleTrailingData()));
    }, t.prototype.getSection = function () {
      return this.buffer.substring(this.sectionStart, this._index);
    }, t.prototype.emitPartial = function (t) {
      1 !== this.baseState ? this.cbs.onattribdata(t) : this.cbs.ontext(t);
    }, t;
  }();
e.default = F;
}
