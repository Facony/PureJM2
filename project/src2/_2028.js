/*!
 * module 2028
 * deps: [1,448,58,155,156,157,159,162,55,2,69]
 */
export default function __module_2028__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  s = t(r(d[4])),
  c = t(r(d[5])),
  h = t(r(d[6])),
  p = t(r(d[7])),
  l = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = v(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      s = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var h = s ? Object.getOwnPropertyDescriptor(t, c) : null;
      h && (h.get || h.set) ? Object.defineProperty(u, c, h) : u[c] = t[c];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[8])),
  f = r(d[9]);
function v(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (v = function (t) {
    return t ? o : n;
  })(t);
}
function I() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var y = r(d[10]),
  S = f.Dimensions.get('window').width,
  C = function (t) {
    (0, c.default)(C, t);
    var v,
      y,
      S = (v = C, y = I(), function () {
        var t,
          n = (0, p.default)(v);
        if (y) {
          var o = (0, p.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, h.default)(this, t);
      });
    function C(t) {
      var n;
      (0, u.default)(this, C), (n = S.call(this, t))._getKey = function (t) {
        var o = n.state.dataSource[t];
        return n.props.keyExtractor ? n.props.keyExtractor(o.data, t) : o.originIndex;
      }, n._renderItemView = function () {
        var t = n.props,
          u = t.maxScale,
          s = t.minOpacity,
          c = u >= 1 ? [1, u] : [u, 1],
          h = u >= 1 ? [1, s] : [s, 1];
        return n.state.dataSource.map(function (t, u) {
          var s = {};
          s[n.props.scaleStatus] = t.scaleValue;
          var p = n._getKey(u);
          return l.default.createElement(f.Animated.View, (0, o.default)({
            key: p,
            ref: function (t) {
              return n.sortRefs.set(p, t);
            }
          }, n._panResponder.panHandlers, {
            style: [x.item, {
              marginTop: n.props.marginChildrenTop,
              marginBottom: n.props.marginChildrenBottom,
              marginLeft: n.props.marginChildrenLeft,
              marginRight: n.props.marginChildrenRight,
              left: t.position.x,
              top: t.position.y,
              opacity: t.scaleValue.interpolate({
                inputRange: c,
                outputRange: h
              }),
              transform: [s]
            }]
          }), l.default.createElement(f.TouchableOpacity, {
            activeOpacity: 1,
            delayLongPress: n.props.delayLongPress,
            onPressOut: function () {
              return n.onPressOut();
            },
            onLongPress: function () {
              return n.startTouch(u);
            },
            onPress: function () {
              n.props.onClickItem && n.props.onClickItem(n.getOriginalData(), t.data, u);
            }
          }, n.props.renderItem(t.data, u)));
        });
      }, n.sortRefs = new Map();
      var s = t.childrenWidth + t.marginChildrenLeft + t.marginChildrenRight,
        c = t.childrenHeight + t.marginChildrenTop + t.marginChildrenBottom,
        h = parseInt(t.parentWidth / s),
        p = t.dataSource.map(function (t, n) {
          var o = {},
            u = n % h * s,
            p = parseInt(n / h) * c;
          return o.data = t, o.originIndex = n, o.originLeft = u, o.originTop = p, o.position = new f.Animated.ValueXY({
            x: parseInt(u + .5),
            y: parseInt(p + .5)
          }), o.scaleValue = new f.Animated.Value(1), o;
        });
      return n.state = {
        dataSource: p,
        curPropsDataSource: t.dataSource,
        height: Math.ceil(p.length / h) * c,
        itemWidth: s,
        itemHeight: c
      }, n._panResponder = f.PanResponder.create({
        onStartShouldSetPanResponder: function (t, n) {
          return !0;
        },
        onStartShouldSetPanResponderCapture: function (t, o) {
          return n.isMovePanResponder = !1, !1;
        },
        onMoveShouldSetPanResponder: function (t, o) {
          return n.isMovePanResponder;
        },
        onMoveShouldSetPanResponderCapture: function (t, o) {
          return n.isMovePanResponder;
        },
        onPanResponderGrant: function (t, n) {},
        onPanResponderMove: function (t, o) {
          return n.moveTouch(t, o);
        },
        onPanResponderRelease: function (t, o) {
          return n.endTouch(t);
        },
        onPanResponderTerminationRequest: function (t, n) {
          return !1;
        },
        onShouldBlockNativeResponder: function (t, n) {
          return !1;
        }
      }), n;
    }
    return (0, s.default)(C, [{
      key: "startTouch",
      value: function (t) {
        var n = this,
          o = this.props.fixedItems;
        if (!(o.length > 0 && o.includes(t)) && (this.isHasMove = !1, this.props.sortable)) {
          var u = this._getKey(t);
          this.sortRefs.has(u) && (this.props.onDragStart && this.props.onDragStart(t), f.Animated.timing(this.state.dataSource[t].scaleValue, {
            toValue: this.props.maxScale,
            duration: this.props.scaleDuration,
            useNativeDriver: !1
          }).start(function () {
            n.touchCurItem = {
              ref: n.sortRefs.get(u),
              index: t,
              originLeft: n.state.dataSource[t].originLeft,
              originTop: n.state.dataSource[t].originTop,
              moveToIndex: t
            }, n.isMovePanResponder = !0;
          }));
        }
      }
    }, {
      key: "moveTouch",
      value: function (t, n) {
        var o = this;
        if (this.isHasMove = !0, this.touchCurItem) {
          var u = n.dx,
            s = n.dy,
            c = this.state.itemWidth,
            h = this.state.itemHeight,
            p = parseInt(this.props.parentWidth / c),
            l = this.props.parentWidth - c,
            v = h * Math.ceil(this.state.dataSource.length / p) - h;
          this.props.isDragFreely || (this.touchCurItem.originLeft + u < 0 ? u = -this.touchCurItem.originLeft : this.touchCurItem.originLeft + u > l && (u = l - this.touchCurItem.originLeft), this.touchCurItem.originTop + s < 0 ? s = -this.touchCurItem.originTop : this.touchCurItem.originTop + s > v && (s = v - this.touchCurItem.originTop));
          var I = this.touchCurItem.originLeft + u,
            y = this.touchCurItem.originTop + s;
          this.touchCurItem.ref.setNativeProps({
            style: {
              zIndex: 99
            }
          }), this.state.dataSource[this.touchCurItem.index].position.setValue({
            x: I,
            y: y
          });
          var S = 0,
            C = u / c,
            x = s / h;
          if (C > 0 ? C = parseInt(C + .5) : C < 0 && (C = parseInt(C - .5)), x > 0 ? x = parseInt(x + .5) : x < 0 && (x = parseInt(x - .5)), (S = this.touchCurItem.index + C + x * p) > this.state.dataSource.length - 1 ? S = this.state.dataSource.length - 1 : S < 0 && (S = 0), this.props.onDragging && this.props.onDragging(n, I, y, S), this.touchCurItem.moveToIndex != S) {
            var R = this.props.fixedItems;
            if (R.length > 0 && R.includes(S)) return;
            this.touchCurItem.moveToIndex = S, this.state.dataSource.forEach(function (t, n) {
              var u = null;
              n > o.touchCurItem.index && n <= S ? u = o.state.dataSource[n - 1] : n >= S && n < o.touchCurItem.index ? u = o.state.dataSource[n + 1] : n == o.touchCurItem.index || t.position.x._value == t.originLeft && t.position.y._value == t.originTop ? (o.touchCurItem.index - S > 0 && S == n + 1 || o.touchCurItem.index - S < 0 && S == n - 1) && (u = o.state.dataSource[n]) : u = o.state.dataSource[n], null != u && f.Animated.timing(t.position, {
                toValue: {
                  x: parseInt(u.originLeft + .5),
                  y: parseInt(u.originTop + .5)
                },
                duration: o.props.slideDuration,
                easing: f.Easing.out(f.Easing.quad),
                useNativeDriver: !1
              }).start();
            });
          }
        }
      }
    }, {
      key: "endTouch",
      value: function (t) {
        var n = this;
        this.touchCurItem && (this.props.onDragEnd && this.props.onDragEnd(this.touchCurItem.index, this.touchCurItem.moveToIndex), f.Animated.timing(this.state.dataSource[this.touchCurItem.index].scaleValue, {
          toValue: 1,
          duration: this.props.scaleDuration,
          useNativeDriver: !1
        }).start(function () {
          n.touchCurItem.ref.setNativeProps({
            style: {
              zIndex: 8
            }
          }), n.changePosition(n.touchCurItem.index, n.touchCurItem.moveToIndex), n.touchCurItem = null;
        }));
      }
    }, {
      key: "onPressOut",
      value: function () {
        var t = this;
        this.isScaleRecovery = setTimeout(function () {
          t.isMovePanResponder && !t.isHasMove && t.endTouch();
        }, 220);
      }
    }, {
      key: "changePosition",
      value: function (t, u) {
        var s = this;
        if (t != u) {
          var c = !0;
          if (t > u) {
            c = !1;
            var h = t;
            t = u, u = h;
          }
          var p = (0, n.default)(this.state.dataSource).map(function (n, h) {
            var p = null;
            if (c ? u > h && h >= t ? p = h + 1 : u == h && (p = t) : u >= h && h > t ? p = h - 1 : t == h && (p = u), null != p) {
              var l = (0, o.default)({}, s.state.dataSource[p]);
              l.originLeft = n.originLeft, l.originTop = n.originTop, l.position = new f.Animated.ValueXY({
                x: parseInt(n.originLeft + .5),
                y: parseInt(n.originTop + .5)
              }), n = l;
            }
            return n;
          });
          this.setState({
            dataSource: p
          }, function () {
            s.props.onDataChange && s.props.onDataChange(s.getOriginalData());
            var n = s.state.dataSource[t];
            s.state.dataSource[t].position.setValue({
              x: parseInt(n.originLeft + .5),
              y: parseInt(n.originTop + .5)
            });
            var o = s.state.dataSource[u];
            s.state.dataSource[u].position.setValue({
              x: parseInt(o.originLeft + .5),
              y: parseInt(o.originTop + .5)
            });
          });
        } else {
          var l = this.state.dataSource[t];
          null != l && l.position.setValue({
            x: parseInt(l.originLeft + .5),
            y: parseInt(l.originTop + .5)
          });
        }
      }
    }, {
      key: "reComplexDataSource",
      value: function (t, n) {
        var o = this.state.itemWidth,
          u = this.state.itemHeight,
          s = parseInt(n.parentWidth / o),
          c = n.dataSource.map(function (t, n) {
            var c = {},
              h = n % s * o,
              p = parseInt(n / s) * u;
            return c.data = t, c.originIndex = n, c.originLeft = h, c.originTop = p, c.position = new f.Animated.ValueXY({
              x: parseInt(h + .5),
              y: parseInt(p + .5)
            }), c.scaleValue = new f.Animated.Value(1), c;
          });
        t ? this.state = {
          dataSource: c,
          height: Math.ceil(c.length / s) * u
        } : this.setState({
          dataSource: c,
          height: Math.ceil(c.length / s) * u
        });
      }
    }, {
      key: "getOriginalData",
      value: function () {
        return this.state.dataSource.map(function (t, n) {
          return t.data;
        });
      }
    }, {
      key: "render",
      value: function () {
        return l.default.createElement(f.View, {
          style: [x.container, {
            width: this.props.parentWidth,
            height: this.state.height
          }]
        }, this._renderItemView());
      }
    }, {
      key: "componentWillUnmount",
      value: function () {
        this.isScaleRecovery && clearTimeout(this.isScaleRecovery);
      }
    }], [{
      key: "getDerivedStateFromProps",
      value: function (t, n) {
        var o = t.childrenWidth + t.marginChildrenLeft + t.marginChildrenRight,
          u = t.childrenHeight + t.marginChildrenTop + t.marginChildrenBottom;
        if (t.dataSource != n.curPropsDataSource || o !== n.itemWidth || u !== n.itemHeight) {
          var s = parseInt(t.parentWidth / o),
            c = t.dataSource.map(function (t, n) {
              var c = {},
                h = n % s * o,
                p = parseInt(n / s) * u;
              return c.data = t, c.originIndex = n, c.originLeft = h, c.originTop = p, c.position = new f.Animated.ValueXY({
                x: parseInt(h + .5),
                y: parseInt(p + .5)
              }), c.scaleValue = new f.Animated.Value(1), c;
            });
          return {
            dataSource: c,
            curPropsDataSource: t.dataSource,
            height: Math.ceil(c.length / s) * u,
            itemWidth: o,
            itemHeight: u
          };
        }
        return null;
      }
    }]), C;
  }(l.Component);
e.default = C, C.propTypes = {
  dataSource: y.array.isRequired,
  parentWidth: y.number,
  childrenHeight: y.number.isRequired,
  childrenWidth: y.number.isRequired,
  marginChildrenTop: y.number,
  marginChildrenBottom: y.number,
  marginChildrenLeft: y.number,
  marginChildrenRight: y.number,
  sortable: y.bool,
  onClickItem: y.func,
  onDragStart: y.func,
  onDragEnd: y.func,
  onDataChange: y.func,
  renderItem: y.func.isRequired,
  scaleStatus: y.oneOf(['scale', 'scaleX', 'scaleY']),
  fixedItems: y.array,
  keyExtractor: y.func,
  delayLongPress: y.number,
  isDragFreely: y.bool,
  onDragging: y.func,
  maxScale: y.number,
  minOpacity: y.number,
  scaleDuration: y.number,
  slideDuration: y.number
}, C.defaultProps = {
  marginChildrenTop: 0,
  marginChildrenBottom: 0,
  marginChildrenLeft: 0,
  marginChildrenRight: 0,
  parentWidth: S,
  sortable: !0,
  scaleStatus: 'scale',
  fixedItems: [],
  isDragFreely: !1,
  maxScale: 1.1,
  minOpacity: .8,
  scaleDuration: 100,
  slideDuration: 300
};
var x = f.StyleSheet.create({
  container: {
    flexWrap: 'wrap',
    flexDirection: 'row'
  },
  item: {
    position: 'absolute',
    zIndex: 8
  }
});
}
