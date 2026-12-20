/*!
 * module 872
 * deps: [1,58,873,944,945]
 */
export default function __module_872__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  s = r(d[2]),
  l = t(r(d[3])),
  o = t(r(d[4]));
function h(t, n) {
  var s = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (s) return (s = s.call(t)).next.bind(s);
  if (Array.isArray(t) || (s = u(t)) || n && t && "number" == typeof t.length) {
    s && (t = s);
    var l = 0;
    return function () {
      return l >= t.length ? {
        done: !0
      } : {
        done: !1,
        value: t[l++]
      };
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function u(t, n) {
  if (t) {
    if ("string" == typeof t) return c(t, n);
    var s = Object.prototype.toString.call(t).slice(8, -1);
    return "Object" === s && t.constructor && (s = t.constructor.name), "Map" === s || "Set" === s ? Array.from(t) : "Arguments" === s || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(s) ? c(t, n) : void 0;
  }
}
function c(t, n) {
  (null == n || n > t.length) && (n = t.length);
  for (var s = 0, l = new Array(n); s < n; s++) l[s] = t[s];
  return l;
}
function f(t, n) {
  t.nodeIndex = n;
}
var v = Object.freeze({}),
  p = Object.freeze([]);
function y(t, n, s) {
  var l = s.attributes;
  'dir' in l && (t.direction = l.dir), 'lang' in l && (t.lang = l.lang);
}
function b(t) {
  return t ? {
    text: (0, n.default)({}, t.all, t.text),
    view: (0, n.default)({}, t.all, t.view)
  } : null;
}
var _ = {
    children: Object.freeze([]),
    init: Object.freeze({}),
    classes: Object.freeze([]),
    styles: Object.freeze(s.TStyles.empty()),
    markers: l.default,
    __nodeIndex: null,
    __trimmedLeft: !1,
    __trimmedRight: !1,
    __nativeProps: !1,
    __generateNativeProps: function () {
      var t = this.elementModel;
      if (t) {
        if (!t.getDynamicReactNativeProps && !t.reactNativeProps) return null;
        var s = b(t.reactNativeProps);
        if (!t.getDynamicReactNativeProps) return s;
        var l = b(t.getDynamicReactNativeProps(this) || null);
        return s && l ? {
          view: (0, n.default)({}, s.view, l.view),
          text: (0, n.default)({}, s.text, l.text)
        } : l;
      }
      return null;
    },
    get attributes() {
      var t;
      return (null == (t = this.domNode) ? void 0 : t.attribs) || v;
    },
    get hasWhiteSpaceCollapsingEnabled() {
      return 'string' != typeof this.styles.webTextFlow.whiteSpace || 'normal' === this.styles.webTextFlow.whiteSpace;
    },
    get contentModel() {
      var t;
      return (null == (t = this.elementModel) ? void 0 : t.contentModel) || null;
    },
    get parentStyles() {
      var t;
      return this.init.parentStyles || (null == (t = this.parent) ? void 0 : t.styles) || null;
    },
    get id() {
      return this.attributes.id || null;
    },
    get domNode() {
      return this.init.domNode || null;
    },
    get elementModel() {
      return this.init.elementModel;
    },
    get tagName() {
      var t;
      return (null == (t = this.init.domNode) ? void 0 : t.name) || null;
    },
    get parent() {
      return this.init.parent || null;
    },
    get nodeIndex() {
      return null === this.__nodeIndex && (this.__nodeIndex = this.init.nodeIndex || 0), this.__nodeIndex;
    },
    get isUnregistered() {
      return this.init.isUnregistered || !1;
    },
    set nodeIndex(t) {
      this.__nodeIndex = t;
    },
    bindChildren: function (t) {
      var n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      this.children = t, n && t.forEach(f);
    },
    cloneInitParams: function (t) {
      return (0, n.default)({}, this.init, t);
    },
    isCollapsibleLeft: function () {
      return !!this.children.length && this.hasWhiteSpaceCollapsingEnabled && this.children[0].isCollapsibleLeft();
    },
    isCollapsibleRight: function () {
      return !!this.children.length && this.hasWhiteSpaceCollapsingEnabled && this.children[this.children.length - 1].isCollapsibleRight();
    },
    isEmpty: function () {
      return !1;
    },
    trimLeft: function () {
      if (!this.__trimmedLeft && this.children.length) {
        var t = this.children[0];
        t.trimLeft(), t.isEmpty() && this.children.splice(0, 1), this.__trimmedLeft = !0;
      }
    },
    trimRight: function () {
      if (!this.__trimmedRight && this.children.length) {
        var t = this.children[this.children.length - 1];
        t.trimRight(), t.isEmpty() && this.children.splice(-1, 1), this.__trimmedRight = !0;
      }
    },
    matchContentModel: function () {
      return !1;
    },
    spliceChildren: function (t) {
      for (var n, s = 0, l = h(t); !(n = l()).done;) {
        var o = n.value;
        this.children.splice(o - s, 1), s += 1;
      }
    },
    collapse: function () {
      this.collapseChildren(), this.bindChildren(this.children, !0);
    },
    getNativeStyles: function () {
      return (0, n.default)({}, this.styles.nativeBlockFlow, this.styles.nativeBlockRet, this.styles.nativeTextFlow, this.styles.nativeTextRet);
    },
    getWebStyles: function () {
      return (0, n.default)({}, this.styles.webTextFlow, this.styles.webBlockRet);
    },
    collapseChildren: function () {},
    snapshot: function () {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        n = t.withStyles,
        s = void 0 !== n && n,
        l = t.withNodeIndex,
        h = void 0 !== l && l;
      return (0, o.default)(this, {
        withStyles: s,
        withNodeIndex: h
      });
    },
    hasClass: function (t) {
      return this.classes.indexOf(t) > -1;
    },
    toString: function () {
      return this.snapshot();
    },
    setMarkers: function (t, n) {
      var s, l, o;
      null != (s = this.elementModel) && s.setMarkersForTNode && this.elementModel.setMarkersForTNode(t, n, this), y(t, 0, this), null == (l = (o = this.init.context).setMarkersForTNode) || l.call(o, t, n, this);
    },
    getReactNativeProps: function () {
      return !1 === this.__nativeProps && (this.__nativeProps = this.__generateNativeProps()), this.__nativeProps;
    },
    initialize: function (t) {
      var n;
      this.init = t, this.classes = (null == (n = this.attributes.class) ? void 0 : n.split(/\s+/)) || p;
      var s = t.parent ? t.parent.markers : l.default.extend();
      this.markers = s.extend(), this.setMarkers(this.markers, s, this), 0 === Object.keys(this.markers).length && (this.markers = s), this.styles = t.styles || t.context.stylesMerger.buildStyles(this.attributes.style, this.parentStyles || null, this);
    }
  },
  x = function (t, n, s) {
    this.type = t, this.displayName = n, s && Object.defineProperties(this, s);
  };
x.prototype = _;
var w = x;
e.default = w;
}
