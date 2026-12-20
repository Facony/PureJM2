/*!
 * module 1601
 * deps: [1,58,155,156,157,159,162,55,2,1602,1603,1613,1614,1615]
 */
export default function __module_1601__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.LargeList = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  s = t(r(d[3])),
  u = t(r(d[4])),
  h = t(r(d[5])),
  l = t(r(d[6])),
  f = t(r(d[7])),
  c = r(d[8]),
  p = r(d[9]),
  _ = r(d[10]),
  y = r(d[11]),
  v = r(d[12]),
  E = r(d[13]);
function S() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var R = c.Dimensions.get("window"),
  L = Math.max(R.width, R.height),
  C = function (t) {
    (0, u.default)(x, t);
    var R,
      C,
      O = (R = x, C = S(), function () {
        var t,
          n = (0, l.default)(R);
        if (C) {
          var o = (0, l.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, h.default)(this, t);
      });
    function x(t) {
      var n;
      (0, o.default)(this, x), (n = O.call(this, t))._groupRefs = [], n._scrollView = f.default.createRef(), n._shouldUpdateContent = !0, n._lastTick = 0, n._contentOffsetY = 0, n._onSizeChange = function (t) {
        n._size = t, n.props.onSizeChange && n.props.onSizeChange(t), n._shouldRenderContent() && n.forceUpdate();
      }, n._onHeaderLayout = function (t) {
        n._headerLayout && n._headerLayout.height === t.nativeEvent.layout.height || (n._headerLayout = t.nativeEvent.layout, n._orgOnHeaderLayout && n._orgOnHeaderLayout(t), n._shouldRenderContent() && n.forceUpdate());
      }, n._onFooterLayout = function (t) {
        n._footerLayout && n._footerLayout.height === t.nativeEvent.layout.height || (n._footerLayout = t.nativeEvent.layout, n._orgOnFooterLayout && n._orgOnFooterLayout(t), n._shouldRenderContent() && n.forceUpdate());
      }, n._onScrollEnd = function () {
        n._groupRefs.forEach(function (t) {
          return (0, v.idx)(function () {
            return t.current.contentConversion(n._contentOffsetY);
          });
        }), (0, v.idx)(function () {
          return n._sectionRefs.forEach(function (t) {
            t.current.updateOffset(n._contentOffsetY);
          });
        }), n.props.onMomentumScrollEnd && n.props.onMomentumScrollEnd();
      }, n._onScroll = function (t) {
        var o = t.nativeEvent.contentOffset.y;
        n._contentOffsetY = o, n._shouldUpdateContent && (0, v.idx)(function () {
          return n._sectionRefs.forEach(function (t) {
            t.current.updateOffset(n._contentOffsetY);
          });
        });
        var s = new Date().getTime();
        n.props.onScroll && n.props.onScroll(t), n._lastTick - s > 30 ? n._lastTick = s : (n._lastTick = s, n._shouldUpdateContent && n._groupRefs.forEach(function (t) {
          return (0, v.idx)(function () {
            return t.current.contentConversion(o);
          });
        }));
      };
      for (var s = 0; s < t.groupCount; ++s) n._groupRefs.push(f.default.createRef());
      return n.obtainOffset(!0), t.initialContentOffset && (n._contentOffsetY = t.initialContentOffset.y), n;
    }
    return (0, s.default)(x, [{
      key: "UNSAFE_componentWillReceiveProps",
      value: function (t) {
        t.onNativeContentOffsetExtract && this.props.onNativeContentOffsetExtract !== t.onNativeContentOffsetExtract && this.obtainOffset();
      }
    }, {
      key: "obtainOffset",
      value: function () {
        this._nativeOffset = (0, n.default)({
          x: new c.Animated.Value(0),
          y: new c.Animated.Value(0)
        }, this.props.onNativeContentOffsetExtract), this._offset = this._nativeOffset.y;
      }
    }, {
      key: "render",
      value: function () {
        var t = this,
          o = this.props,
          s = o.data,
          u = o.heightForSection,
          h = o.heightForIndexPath,
          l = o.groupMinHeight,
          S = o.groupCount,
          R = o.headerStickyEnabled;
        if (this.props.renderEmpty && (0 === s.length || 0 === s[0].items.length)) return this._renderEmpty();
        var C = [],
          O = [],
          x = [],
          k = [],
          w = 0,
          F = [],
          b = [],
          H = [],
          Y = [],
          N = [],
          V = [],
          T = [0],
          z = this._headerLayout ? this._headerLayout.height : 0,
          A = (0, v.idx)(function () {
            return t._size.height;
          }, 700),
          I = this._shouldRenderContent();
        if (I) {
          for (var M = 0, P = this._headerLayout ? this._headerLayout.height : 0, U = 0; U < S; ++U) F.push(0 === U ? [Number.MIN_SAFE_INTEGER] : []), b.push(0 === U ? [z] : []), H.push(z), C.push([]);
          for (var B = 0; B < s.length; ++B) for (var G = -1; G < s[B].items.length; ++G) {
            var W = void 0;
            if (-1 === G ? (W = u(B), k.push(W), x[B] = z) : W = h({
              section: B,
              row: G
            }), M += W, z += W, O.push({
              section: B,
              row: G
            }), M >= l || B === s.length - 1 && G === s[B].items.length - 1) {
              if (C[w].push(O), O = [], M = 0, w++, w %= S, B === s.length - 1 && G === s[B].items.length - 1) break;
              0 === F[w].length && F[w].push(Number.MIN_SAFE_INTEGER), F[w].push(z - A), F[w].push(z + .1 - A), 0 === b[w].length ? (b[w].push(z), b[w].push(z)) : b[w].push(H[w]), b[w].push(z), H[w] = z;
            }
          }
          F.forEach(function (t) {
            return t.push(Number.MAX_SAFE_INTEGER);
          }), b.forEach(function (t) {
            return t.push(t[t.length - 1]);
          });
          var j = [];
          x.forEach(function (t) {
            var n = j[0];
            void 0 !== n && t - n > L && j.splice(0, 1), j.push(t), T.length < j.length + 1 && T.push(T.length);
          }), this._sectionRefs = [], T.forEach(function () {
            Y.push([]), N.push([]), V.push([]), t._sectionRefs.push(f.default.createRef());
          });
          for (var D = 0; D < s.length; D++) {
            var X = D % T.length,
              q = Y[X].length <= 0;
            if (Y[X].push(q ? x[D] - 1 - P : Y[X][Y[X].length - 1] + .1, x[D] - Math.min(P, A), x[D]), V[X].push(D, D, D), N[X].push(x[D], x[D], x[D]), D + 1 < s.length) Y[X].push(x[D + 1] - k[D], x[D + 1]), V[X].push(D, D), N[X].push(x[D + 1] - k[D], x[D + 1] - k[D]);else {
              var J = x[D] + k[D];
              Y[X].push(J), V[X].push(D), N[X].push(J);
            }
          }
          R && (P >= A && console.error("WrapperHeight must be larger than largelist header height when headerStickyEnabled is enabled"), Y.forEach(function (n) {
            return n.forEach(function (o, s) {
              var u = s % 5;
              u > 1 && u < 4 && (n[s] -= (0, v.idx)(function () {
                return t._headerLayout.height;
              }, 0));
            });
          })), Y.forEach(function (t, n) {
            for (; t.length > 1 && t[t.length - 1] === t[t.length - 2];) t.splice(t.length - 1, 1), V[n].splice(V[n].length - 1, 1), N[n].splice(N[n].length - 1, 1);
          });
        }
        this._footerLayout && (z += this._footerLayout.height);
        var K = z > 0 ? {
          height: z > A ? z : A + c.StyleSheet.hairlineWidth
        } : null;
        return f.default.createElement(_.SpringScrollView, (0, n.default)({}, this.props, {
          ref: this._scrollView,
          onSizeChange: this._onSizeChange,
          contentStyle: c.StyleSheet.flatten([this.props.contentStyle, K]),
          onNativeContentOffsetExtract: this._nativeOffset,
          onScroll: this._onScroll,
          onMomentumScrollEnd: this._onScrollEnd
        }), I && C.map(function (o, s) {
          var u;
          F[s].length > 1 && (u = [{
            translateY: t._offset.interpolate({
              inputRange: F[s],
              outputRange: b[s]
            })
          }]);
          var h = c.StyleSheet.flatten([p.styles.abs, {
            transform: u
          }]);
          return f.default.createElement(c.Animated.View, {
            key: s,
            style: h
          }, f.default.createElement(y.Group, (0, n.default)({}, t.props, {
            index: s,
            ref: t._groupRefs[s],
            indexes: o,
            input: F[s],
            output: b[s],
            offset: t._contentOffsetY
          })));
        }), I && T.map(function (o, s) {
          var u;
          Y[s].length > 1 && (u = [{
            translateY: t._offset.interpolate({
              inputRange: Y[s],
              outputRange: N[s]
            })
          }]);
          var h = c.StyleSheet.flatten([p.styles.abs, {
            transform: u
          }]);
          return f.default.createElement(E.Section, (0, n.default)({}, t.props, {
            key: s,
            ref: t._sectionRefs[s],
            style: h,
            input: Y[s],
            output: N[s],
            sectionIndexes: V[s],
            offset: t._contentOffsetY
          }));
        }), this._renderHeaderBackground(), this._renderHeader(), this._renderFooter());
      }
    }, {
      key: "_renderHeaderBackground",
      value: function () {
        var t = this.props.renderScaleHeaderBackground;
        if (!t || !t() || !this._headerLayout) return null;
        var n = this._headerLayout.height,
          o = {
            position: "absolute",
            left: 0,
            top: 0,
            right: 0,
            height: n,
            transform: [{
              scale: this._offset.interpolate({
                inputRange: [-n, 0, 1],
                outputRange: [2, 1, 1]
              })
            }, {
              translateY: c.Animated.divide(this._offset.interpolate({
                inputRange: [-1, 0, 1],
                outputRange: [-.5, 0, 0]
              }), this._offset.interpolate({
                inputRange: [-n, 0, 1],
                outputRange: [2, 1, 1]
              }))
            }]
          };
        return f.default.createElement(c.Animated.View, {
          style: o
        }, t());
      }
    }, {
      key: "_renderEmpty",
      value: function () {
        return f.default.createElement(_.SpringScrollView, (0, n.default)({
          contentStyle: {
            flex: 1
          }
        }, this.props, {
          ref: this._scrollView,
          onSizeChange: this._onSizeChange,
          onNativeContentOffsetExtract: this._nativeOffset,
          onScroll: this._onScroll
        }), this._renderHeader && this._renderHeader(), this.props.renderEmpty && this.props.renderEmpty(), this.props.renderFooter && this.props.renderFooter());
      }
    }, {
      key: "_renderHeader",
      value: function () {
        var t = this.props,
          n = t.renderHeader,
          o = t.inverted,
          s = t.headerStickyEnabled;
        if (!n || !n()) return null;
        var u = [],
          h = s ? 9999 : void 0;
        this._shouldRenderContent() ? (s && u.push({
          translateY: this._offset.interpolate({
            inputRange: [-1, 0, 1],
            outputRange: [0, 0, 1]
          })
        }), o && u.push({
          scaleY: -1
        })) : u.push({
          translateY: 1e4
        });
        var l = f.default.Children.only(n());
        return this._orgOnHeaderLayout = l.onLayout, f.default.createElement(c.Animated.View, {
          style: c.StyleSheet.flatten([l.props.style, {
            transform: u,
            zIndex: h
          }]),
          onLayout: this._onHeaderLayout
        }, l.props.children);
      }
    }, {
      key: "_renderFooter",
      value: function () {
        var t = this.props,
          n = t.renderFooter,
          o = t.inverted;
        if (!n || !n()) return null;
        var s = {
            transform: [{
              translateY: this._shouldRenderContent() ? 0 : 1e4
            }, {
              scaleY: o ? -1 : 1
            }]
          },
          u = f.default.Children.only(n());
        return this._orgOnFooterLayout = u.onLayout, f.default.cloneElement(u, {
          style: c.StyleSheet.flatten([p.styles.footer, u.props.style, s]),
          onLayout: this._onFooterLayout
        });
      }
    }, {
      key: "_shouldRenderContent",
      value: function () {
        var t = this.props,
          n = t.renderHeader,
          o = t.renderFooter;
        return this._size && (!n || !n() || this._headerLayout) && (!o || !o() || this._footerLayout);
      }
    }, {
      key: "scrollTo",
      value: function (t) {
        var n = this,
          o = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this._scrollView.current ? (this._shouldUpdateContent = !1, this._groupRefs.forEach(function (n) {
          return (0, v.idx)(function () {
            return n.current.contentConversion(t.y);
          });
        }), this._sectionRefs.forEach(function (n) {
          return (0, v.idx)(function () {
            return n.current.updateOffset(t.y);
          });
        }), this._scrollView.current.scrollTo(t, o).then(function () {
          return n._shouldUpdateContent = !0, Promise.resolve();
        })) : Promise.reject("LargeList has not been initialized yet!");
      }
    }, {
      key: "scrollToIndexPath",
      value: function (t) {
        for (var n = this, o = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1], s = this.props, u = s.data, h = s.heightForSection, l = s.heightForIndexPath, f = (0, v.idx)(function () {
            return n._headerLayout.height;
          }, 0), c = 0; c < u.length && c <= t.section && (t.section !== c || -1 !== t.row); ++c) {
          f += h(c);
          for (var p = 0; p < u[c].items.length && (t.section !== c || t.row !== p); ++p) f += l({
            section: c,
            row: p
          });
        }
        return this.scrollTo({
          x: 0,
          y: f
        }, o);
      }
    }, {
      key: "endRefresh",
      value: function () {
        var t = this;
        (0, v.idx)(function () {
          return t._scrollView.current.endRefresh();
        });
      }
    }, {
      key: "endLoading",
      value: function () {
        var t = this;
        (0, v.idx)(function () {
          return t._scrollView.current.endLoading();
        });
      }
    }]), x;
  }(f.default.PureComponent);
e.LargeList = C, C.defaultProps = {
  heightForSection: function () {
    return 0;
  },
  renderSection: function () {
    return null;
  },
  groupCount: 4,
  groupMinHeight: L / 3,
  updateTimeInterval: 150
};
}
