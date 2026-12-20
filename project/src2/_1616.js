/*!
 * module 1616
 * deps: [1,58,155,156,157,159,162,55,1603,2,1602,1614,1617]
 */
export default function __module_1616__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.WaterfallList = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  s = t(r(d[4])),
  f = t(r(d[5])),
  h = t(r(d[6])),
  l = t(r(d[7])),
  c = r(d[8]),
  p = r(d[9]),
  _ = r(d[10]),
  y = r(d[11]),
  v = r(d[12]);
function E() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var x = p.Dimensions.get("window"),
  I = Math.max(x.width, x.height),
  L = function (t) {
    (0, s.default)(O, t);
    var x,
      L,
      R = (x = O, L = E(), function () {
        var t,
          n = (0, h.default)(x);
        if (L) {
          var o = (0, h.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, f.default)(this, t);
      });
    function O(t) {
      var n;
      return (0, o.default)(this, O), (n = R.call(this, t))._contentOffsetY = 0, n._shouldUpdateContent = !0, n._scrollView = l.default.createRef(), n._onSizeChange = function (t) {
        n._size = t, n._shouldRenderContent() && n.forceUpdate();
      }, n._onHeaderLayout = function (t) {
        n._headerLayout && n._headerLayout.height === t.nativeEvent.layout.height || (n._headerLayout = t.nativeEvent.layout, n._orgOnHeaderLayout && n._orgOnHeaderLayout(t), n._shouldRenderContent() && n.forceUpdate());
      }, n._onFooterLayout = function (t) {
        n._footerLayout && n._footerLayout.height === t.nativeEvent.layout.height || (n._footerLayout = t.nativeEvent.layout, n._orgOnFooterLayout && n._orgOnFooterLayout(t), n._shouldRenderContent() && n.forceUpdate());
      }, n._onScroll = function (t) {
        n._contentOffsetY = t.nativeEvent.contentOffset.y;
        var o = new Date().getTime();
        n._lastTick - o > 30 ? n._lastTick = o : (n._lastTick = o, n._shouldUpdateContent && n._itemRefs.forEach(function (t) {
          return t.forEach(function (t) {
            return (0, y.idx)(function () {
              return t.current.updateOffset(n._contentOffsetY);
            });
          });
        }), n._shouldUpdateContent && n.props.onScroll && n.props.onScroll(t));
      }, n.obtainOffset(), n;
    }
    return (0, u.default)(O, [{
      key: "UNSAFE_componentWillReceiveProps",
      value: function (t) {
        t.onNativeContentOffsetExtract && this.props.onNativeContentOffsetExtract !== t.onNativeContentOffsetExtract && this.obtainOffset();
      }
    }, {
      key: "obtainOffset",
      value: function () {
        this._nativeOffset = (0, n.default)({
          x: new p.Animated.Value(0),
          y: new p.Animated.Value(0)
        }, this.props.onNativeContentOffsetExtract), this._offset = this._nativeOffset.y;
      }
    }, {
      key: "render",
      value: function () {
        var t = this,
          o = this.props,
          u = o.numColumns,
          s = o.heightForItem,
          f = o.data,
          h = o.preferColumnWidth,
          E = [],
          x = null;
        if (this._shouldRenderContent()) {
          this._itemRefs = [], x = (0, y.idx)(function () {
            return t._headerLayout.height;
          }, 0), u || (u = Math.floor(this._size.width / h));
          for (var L = 0; L < u; ++L) E.push({
            sumHeight: 0,
            indexes: [],
            tops: [],
            heights: [],
            cells: [],
            inputs: [],
            outputs: [],
            itemIndexes: [],
            inputItemIndexes: []
          });
          f.forEach(function (n, o) {
            var u = s(n, o),
              f = Number.MAX_SAFE_INTEGER,
              h = 0;
            E.forEach(function (t, n) {
              f > t.sumHeight && (f = t.sumHeight, h = n);
            });
            var l = (0, y.idx)(function () {
              return E[h].heights[E[h].heights.length - 1];
            }, 0);
            E[h].sumHeight += u, E[h].heights.push(u), E[h].indexes.push(o);
            var c = (0, y.idx)(function () {
              return E[h].tops[E[h].tops.length - 1];
            }, (0, y.idx)(function () {
              return t._headerLayout.height;
            }, 0));
            E[h].tops.push(c + l);
          });
          var R = Number.MIN_SAFE_INTEGER;
          E.forEach(function (t) {
            R < t.sumHeight && (R = t.sumHeight);
            var n = [];
            t.tops.forEach(function (o, u) {
              var s = n[0];
              for (void 0 !== s && o + t.heights[u] - s > I && n.splice(0, 1), n.push(o); t.cells.length < n.length + 2;) t.cells.push(t.cells.length);
            });
          }), x += R, (x += (0, y.idx)(function () {
            return t._footerLayout.height;
          }, 0)) <= this._size.height && (x = this._size.height + p.StyleSheet.hairlineWidth), E.forEach(function (n) {
            n.indexes.forEach(function (o, u) {
              var s = u % n.cells.length;
              n.inputs[s] || (n.inputs[s] = [Number.MIN_SAFE_INTEGER], n.inputItemIndexes[s] = [o]), n.outputs[s] || (n.outputs[s] = [(0, y.idx)(function () {
                return n.tops[u];
              }, 0)]), n.itemIndexes[s] || (n.itemIndexes[s] = []), n.inputs[s].push(n.tops[u] - t._size.height, n.tops[u] - t._size.height + .1), n.inputItemIndexes[s].push(o, o), n.outputs[s].push(n.outputs[s][n.outputs[s].length - 1]), n.outputs[s].push((0, y.idx)(function () {
                return n.tops[u];
              }, n.outputs[s][n.outputs[s].length - 1])), n.itemIndexes[s].push(o);
            }), n.inputs.forEach(function (t, o) {
              t.push(Number.MAX_SAFE_INTEGER), n.inputItemIndexes[o].push(n.inputItemIndexes[o][n.inputItemIndexes[o].length - 1]);
            }), n.outputs.forEach(function (t) {
              return t.push(t[t.length - 1]);
            });
          }), E.forEach(function (n) {
            var o = [];
            n.itemIndexes.forEach(function () {
              o.push(l.default.createRef());
            }), t._itemRefs.push(o);
          });
        }
        return l.default.createElement(c.SpringScrollView, (0, n.default)({}, this.props, {
          contentStyle: {
            height: x
          },
          ref: this._scrollView,
          onScroll: this._onScroll,
          onNativeContentOffsetExtract: this._nativeOffset,
          onSizeChange: this._onSizeChange
        }), this._renderHeader(), E.map(function (o, s) {
          return o.itemIndexes.map(function (f, h) {
            return l.default.createElement(v.WaterfallItem, (0, n.default)({}, t.props, {
              key: o.inputItemIndexes[h][0],
              ref: t._itemRefs[s][h],
              offset: t._contentOffsetY,
              itemIndexes: o.inputItemIndexes[h],
              input: o.inputs[h],
              output: o.outputs[h],
              style: p.StyleSheet.flatten([_.styles.leftTop, {
                width: t._size.width / u,
                transform: [{
                  translateY: t._offset.interpolate({
                    inputRange: o.inputs[h],
                    outputRange: o.outputs[h]
                  })
                }, {
                  translateX: t._size.width / u * s
                }]
              }])
            }));
          });
        }), this._renderFooter());
      }
    }, {
      key: "_renderHeader",
      value: function () {
        var t = this.props.renderHeader;
        if (!t) return null;
        var n = {
            transform: [{
              translateY: this._shouldRenderContent() ? 0 : 1e4
            }]
          },
          o = l.default.Children.only(t());
        return this._orgOnHeaderLayout = o.onLayout, l.default.cloneElement(o, {
          style: p.StyleSheet.flatten([o.props.style, n]),
          onLayout: this._onHeaderLayout
        });
      }
    }, {
      key: "_renderFooter",
      value: function () {
        var t = this.props.renderFooter;
        if (!t) return null;
        var n = {
            transform: [{
              translateY: this._shouldRenderContent() ? 0 : 1e4
            }]
          },
          o = l.default.Children.only(t());
        return this._orgOnFooterLayout = o.onLayout, l.default.cloneElement(o, {
          style: p.StyleSheet.flatten([_.styles.footer, o.props.style, n]),
          onLayout: this._onFooterLayout
        });
      }
    }, {
      key: "_shouldRenderContent",
      value: function () {
        var t = this.props,
          n = t.renderHeader,
          o = t.renderFooter;
        return this._size && (!n || this._headerLayout) && (!o || this._footerLayout);
      }
    }, {
      key: "scrollTo",
      value: function (t) {
        var n = this,
          o = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this._scrollView.current ? (this._shouldUpdateContent = !1, this._itemRefs.forEach(function (n) {
          return n.forEach(function (n) {
            return (0, y.idx)(n.current.updateOffset(t.y));
          });
        }), this._scrollView.current.scrollTo(t, o).then(function () {
          return n._shouldUpdateContent = !0, Promise.resolve();
        })) : Promise.reject("WaterfallList has not been initialized yet!");
      }
    }, {
      key: "endRefresh",
      value: function () {
        var t = this;
        (0, y.idx)(function () {
          return t._scrollView.current.endRefresh();
        });
      }
    }, {
      key: "endLoading",
      value: function () {
        var t = this;
        (0, y.idx)(function () {
          return t._scrollView.current.endLoading();
        });
      }
    }]), O;
  }(l.default.PureComponent);
e.WaterfallList = L;
}
