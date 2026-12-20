/*!
 * module 1596
 * deps: [55,2,1455,1507,1541]
 */
export default function __module_1596__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.Accordion = void 0;
var t = Object.assign || function (t) {
    for (var n = 1; n < arguments.length; n++) {
      var o = arguments[n];
      for (var c in o) Object.prototype.hasOwnProperty.call(o, c) && (t[c] = o[c]);
    }
    return t;
  },
  n = 'src/basic/Accordion.js',
  o = function () {
    function t(t, n) {
      for (var o = 0; o < n.length; o++) {
        var c = n[o];
        c.enumerable = c.enumerable || !1, c.configurable = !0, "value" in c && (c.writable = !0), Object.defineProperty(t, c.key, c);
      }
    }
    return function (n, o, c) {
      return o && t(n.prototype, o), c && t(n, c), n;
    };
  }(),
  c = p(r(d[0])),
  l = r(d[1]),
  u = p(r(d[2])),
  s = r(d[3]),
  f = r(d[4]);
function p(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function y(t, n) {
  if (!(t instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function h(t, n) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !n || "object" != typeof n && "function" != typeof n ? t : n;
}
function _(t, n) {
  if ("function" != typeof n && null !== n) throw new TypeError("Super expression must either be null or a function, not " + typeof n);
  t.prototype = Object.create(n && n.prototype, {
    constructor: {
      value: t,
      enumerable: !1,
      writable: !0,
      configurable: !0
    }
  }), n && (Object.setPrototypeOf ? Object.setPrototypeOf(t, n) : t.__proto__ = n);
}
var b = function (t) {
    function p() {
      return y(this, p), h(this, (p.__proto__ || Object.getPrototypeOf(p)).apply(this, arguments));
    }
    return _(p, c.default.Component), o(p, [{
      key: 'render',
      value: function () {
        var t = this.props,
          o = t.expanded,
          p = t.expandedIcon,
          y = t.expandedIconStyle,
          h = t.headerStyle,
          _ = t.icon,
          b = t.iconStyle,
          S = t.title,
          v = this.context.theme ? this.context.theme['@@shoutem.theme/themeStyle'].variables : u.default;
        return c.default.createElement(l.View, {
          style: [N.defaultHeader, h || {
            backgroundColor: v.headerStyle
          }],
          __source: {
            fileName: n,
            lineNumber: 34
          }
        }, c.default.createElement(s.Text, {
          __source: {
            fileName: n,
            lineNumber: 41
          }
        }, ' ', S), c.default.createElement(f.Icon, {
          style: [{
            fontSize: v.accordionIconFontSize
          }, o ? p && y ? y : {
            color: v.expandedIconStyle
          } : _ && b ? b : {
            color: v.iconStyle
          }],
          name: o ? p || 'ios-arrow-up' : _ || 'ios-arrow-down',
          __source: {
            fileName: n,
            lineNumber: 42
          }
        }));
      }
    }]), p;
  }(),
  S = function (t) {
    function l() {
      return y(this, l), h(this, (l.__proto__ || Object.getPrototypeOf(l)).apply(this, arguments));
    }
    return _(l, c.default.Component), o(l, [{
      key: 'render',
      value: function () {
        var t = this.props,
          o = t.content,
          l = t.contentStyle,
          f = this.context.theme ? this.context.theme['@@shoutem.theme/themeStyle'].variables : u.default;
        return c.default.createElement(s.Text, {
          style: [{
            padding: u.default.accordionContentPadding
          }, l || {
            backgroundColor: f.contentStyle
          }],
          __source: {
            fileName: n,
            lineNumber: 69
          }
        }, o);
      }
    }]), l;
  }(),
  v = function (u) {
    function s() {
      var t, n, o;
      y(this, s);
      for (var c = arguments.length, u = Array(c), f = 0; f < c; f++) u[f] = arguments[f];
      return n = o = h(this, (t = s.__proto__ || Object.getPrototypeOf(s)).call.apply(t, [this].concat(u))), o.state = {
        fadeAnim: new l.Animated.Value(.3)
      }, h(o, n);
    }
    return _(s, c.default.Component), o(s, [{
      key: 'componentDidMount',
      value: function () {
        l.Animated.timing(this.state.fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: !0
        }).start();
      }
    }, {
      key: 'render',
      value: function () {
        var o = this.props,
          u = o.children,
          s = o.style,
          f = this.state.fadeAnim;
        return c.default.createElement(l.Animated.View, {
          style: t({}, s, {
            opacity: f
          }),
          __source: {
            fileName: n,
            lineNumber: 96
          }
        }, u);
      }
    }]), s;
  }(),
  x = function (t) {
    function u() {
      return y(this, u), h(this, (u.__proto__ || Object.getPrototypeOf(u)).apply(this, arguments));
    }
    return _(u, c.default.Component), o(u, [{
      key: 'render',
      value: function () {
        var t = this.props,
          o = t.contentStyle,
          u = t.expanded,
          s = t.expandedIcon,
          f = t.expandedIconStyle,
          p = t.headerStyle,
          y = t.icon,
          h = t.iconStyle,
          _ = t.index,
          x = t.item,
          N = t.onAccordionClose,
          O = t.onAccordionOpen,
          w = t.renderContent,
          C = t.renderHeader,
          A = t.setSelected;
        return c.default.createElement(l.View, {
          __source: {
            fileName: n,
            lineNumber: 123
          }
        }, c.default.createElement(l.TouchableWithoutFeedback, {
          onPress: function () {
            O && !u && O(x, _), N && u && N(x, _), A(_);
          },
          __source: {
            fileName: n,
            lineNumber: 124
          }
        }, c.default.createElement(l.View, {
          __source: {
            fileName: n,
            lineNumber: 131
          }
        }, C ? C(x, u) : c.default.createElement(b, {
          expanded: u,
          expandedIcon: s,
          expandedIconStyle: f,
          headerStyle: p,
          icon: y,
          iconStyle: h,
          title: x.title,
          __source: {
            fileName: n,
            lineNumber: 135
          }
        }))), u ? c.default.createElement(v, {
          __source: {
            fileName: n,
            lineNumber: 148
          }
        }, w ? w(x) : c.default.createElement(S, {
          content: x.content,
          contentStyle: o,
          __source: {
            fileName: n,
            lineNumber: 152
          }
        })) : null);
      }
    }]), u;
  }(),
  N = (e.Accordion = function (s) {
    function f(t) {
      y(this, f);
      var n = h(this, (f.__proto__ || Object.getPrototypeOf(f)).call(this, t));
      return n.state = {
        selected: t.expanded
      }, n;
    }
    return _(f, c.default.Component), o(f, [{
      key: 'setSelected',
      value: function (t) {
        this.state.selected === t ? this.setState({
          selected: void 0
        }) : this.setState({
          selected: t
        });
      }
    }, {
      key: 'render',
      value: function () {
        var o = this,
          s = this.props,
          f = s.contentStyle,
          p = s.dataArray,
          y = s.expandedIcon,
          h = s.expandedIconStyle,
          _ = s.headerStyle,
          b = s.icon,
          S = s.iconStyle,
          v = s.onAccordionClose,
          N = s.onAccordionOpen,
          O = s.renderContent,
          w = s.renderHeader,
          C = s.style,
          A = this.context.theme ? this.context.theme['@@shoutem.theme/themeStyle'].variables : u.default;
        return c.default.createElement(l.FlatList, t({
          data: p,
          extraData: this.state,
          style: [{
            borderColor: A.accordionBorderColor,
            borderWidth: A.borderWidth
          }, C],
          keyExtractor: function (t, n) {
            return String(n);
          },
          renderItem: function (t) {
            var l = t.item,
              u = t.index;
            return c.default.createElement(x, {
              key: String(u),
              contentStyle: f,
              expanded: o.state.selected === u,
              expandedIcon: y,
              expandedIconStyle: h,
              headerStyle: _,
              icon: b,
              iconStyle: S,
              index: u,
              item: l,
              renderContent: O,
              renderHeader: w,
              onAccordionOpen: N,
              onAccordionClose: v,
              setSelected: function (t) {
                return o.setSelected(t);
              },
              __source: {
                fileName: n,
                lineNumber: 212
              }
            });
          }
        }, this.props, {
          __source: {
            fileName: n,
            lineNumber: 200
          }
        }));
      }
    }]), f;
  }(), l.StyleSheet.create({
    defaultHeader: {
      flexDirection: 'row',
      padding: u.default.accordionContentPadding,
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }));
}
