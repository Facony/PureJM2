/*!
 * module 2029
 * deps: [1,448,58,155,156,157,159,162,55,2,69]
 */
export default function __module_2029__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var o = t(r(d[1])),
  n = t(r(d[2])),
  s = t(r(d[3])),
  u = t(r(d[4])),
  l = t(r(d[5])),
  c = t(r(d[6])),
  h = t(r(d[7])),
  p = function (t, o) {
    if (!o && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var n = S(o);
    if (n && n.has(t)) return n.get(t);
    var s = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var c = u ? Object.getOwnPropertyDescriptor(t, l) : null;
      c && (c.get || c.set) ? Object.defineProperty(s, l, c) : s[l] = t[l];
    }
    s.default = t, n && n.set(t, s);
    return s;
  }(r(d[8])),
  f = r(d[9]);
function S(t) {
  if ("function" != typeof WeakMap) return null;
  var o = new WeakMap(),
    n = new WeakMap();
  return (S = function (t) {
    return t ? n : o;
  })(t);
}
function v() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var I = r(d[10]),
  y = f.Dimensions.get('window'),
  b = y.width,
  D = (y.height, function (t) {
    (0, l.default)(b, t);
    var S,
      I,
      y = (S = b, I = v(), function () {
        var t,
          o = (0, h.default)(S);
        if (I) {
          var n = (0, h.default)(this).constructor;
          t = Reflect.construct(o, arguments, n);
        } else t = o.apply(this, arguments);
        return (0, c.default)(this, t);
      });
    function b(t) {
      var o;
      (0, s.default)(this, b), (o = y.call(this, t)).autoMeasureHeight = function () {
        o.isHasMeasure || setTimeout(function () {
          o.scrollTo(1, !1), o.scrollTo(0, !1);
        }, 30);
      }, o.initTag = function () {
        o.clearAutoInterval(), o.autoObj = {
          curDy: 0,
          scrollDx: 0,
          scrollDy: 0,
          hasScrollDy: null,
          forceScrollStatus: 0
        };
      }, o.dealtScrollStatus = function () {
        var t = o.curScrollData;
        if (null != t && null != t.offsetY) {
          var n = t.totalHeight,
            s = t.windowHeight,
            u = t.offsetY;
          n <= s + u ? o.autoObj.forceScrollStatus = -2 : u <= 0 && (o.autoObj.forceScrollStatus = 2);
        }
      }, o.clearAutoInterval = function () {
        o.autoInterval && (clearInterval(o.autoInterval), o.autoInterval = null);
      }, o.startAutoScroll = function () {
        null == o.autoInterval && (o.autoInterval = setInterval(function () {
          0 !== o.autoObj.forceScrollStatus && 2 !== o.autoObj.forceScrollStatus && -2 !== o.autoObj.forceScrollStatus ? o.curScrollData.hasScroll && (1 === o.autoObj.forceScrollStatus ? o.autoObj.scrollDy = o.autoObj.scrollDy + o.props.autoThrottle : -1 === o.autoObj.forceScrollStatus && (o.autoObj.scrollDy = o.autoObj.scrollDy - o.props.autoThrottle), o.scrollTo(o.autoObj.scrollDy, !1), o.dealtScrollStatus(), 'android' === f.Platform.OS ? setTimeout(function () {
            o.isHasMove && o.moveTouch(null, {
              dx: o.autoObj.scrollDx,
              dy: o.autoObj.curDy + o.autoObj.scrollDy
            });
          }, 1) : o.moveTouch(null, {
            dx: o.autoObj.scrollDx,
            dy: o.autoObj.curDy + o.autoObj.scrollDy
          })) : o.clearAutoInterval();
        }, o.props.autoThrottleDuration));
      }, o.isStartupAuto = function () {
        return null != o.curScrollData;
      }, o.scrollTo = function (t) {
        var n = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (o.curScrollData) {
          if (o.autoObj.forceScrollStatus < 0 && o.curScrollData.offsetY <= 0) return void (o.autoObj.scrollDy = 0);
          if (o.autoObj.forceScrollStatus > 0 && o.curScrollData.windowHeight + o.curScrollData.offsetY >= o.curScrollData.totalHeight) return void (o.autoObj.scrollDy = o.curScrollData.offsetY);
          o.curScrollData.hasScroll = !1;
        }
        o.scrollRef && o.scrollRef.scrollTo({
          x: 0,
          y: t,
          animated: n
        });
      }, o.onScrollListener = function (t) {
        var n = t.nativeEvent;
        o.curScrollData = {
          totalHeight: n.contentSize.height,
          windowHeight: n.layoutMeasurement.height,
          offsetY: n.contentOffset.y,
          hasScroll: !0
        }, 0 !== n.contentOffset.y && (o.isHasMeasure = !0), o.props.onScrollListener && o.props.onScrollListener(t);
      }, o._getKey = function (t) {
        var n = o.state.dataSource[t];
        return o.props.keyExtractor ? o.props.keyExtractor(n.data, t) : n.originIndex;
      }, o._renderItemView = function () {
        var t = o.props,
          s = t.maxScale,
          u = t.minOpacity,
          l = s >= 1 ? [1, s] : [s, 1],
          c = s >= 1 ? [1, u] : [u, 1];
        return o.state.dataSource.map(function (t, s) {
          var u = {};
          u[o.props.scaleStatus] = t.scaleValue;
          var h = o.props.keyExtractor ? o.props.keyExtractor(t.data, s) : t.originIndex;
          return p.default.createElement(f.Animated.View, (0, n.default)({
            key: h,
            ref: function (t) {
              return o.sortRefs.set(h, t);
            }
          }, o._panResponder.panHandlers, {
            style: [O.item, {
              marginTop: o.props.marginChildrenTop,
              marginBottom: o.props.marginChildrenBottom,
              marginLeft: o.props.marginChildrenLeft,
              marginRight: o.props.marginChildrenRight,
              left: t.position.x,
              top: t.position.y,
              opacity: t.scaleValue.interpolate({
                inputRange: l,
                outputRange: c
              }),
              transform: [u]
            }]
          }), p.default.createElement(f.TouchableOpacity, {
            activeOpacity: 1,
            delayLongPress: o.props.delayLongPress,
            onPressOut: function () {
              return o.onPressOut();
            },
            onLongPress: function () {
              return o.startTouch(s);
            },
            onPress: function () {
              o.props.onClickItem && (o.isHasMeasure = !0, o.props.onClickItem(o.getOriginalData(), t.data, s));
            }
          }, o.props.renderItem(t.data, s)));
        });
      }, o.sortRefs = new Map();
      var u = t.childrenWidth + t.marginChildrenLeft + t.marginChildrenRight,
        l = t.childrenHeight + t.marginChildrenTop + t.marginChildrenBottom,
        c = parseInt(t.parentWidth / u),
        h = t.dataSource.map(function (t, o) {
          var n = {},
            s = o % c * u,
            h = parseInt(o / c) * l;
          return n.data = t, n.originIndex = o, n.originLeft = s, n.originTop = h, n.position = new f.Animated.ValueXY({
            x: parseInt(s + .5),
            y: parseInt(h + .5)
          }), n.scaleValue = new f.Animated.Value(1), n;
        });
      return o.state = {
        dataSource: h,
        curPropsDataSource: t.dataSource,
        height: Math.ceil(h.length / c) * l,
        itemWidth: u,
        itemHeight: l
      }, o._panResponder = f.PanResponder.create({
        onStartShouldSetPanResponder: function (t, o) {
          return !0;
        },
        onStartShouldSetPanResponderCapture: function (t, n) {
          return o.isMovePanResponder = !1, !1;
        },
        onMoveShouldSetPanResponder: function (t, n) {
          return o.isMovePanResponder;
        },
        onMoveShouldSetPanResponderCapture: function (t, n) {
          return o.isMovePanResponder;
        },
        onPanResponderGrant: function (t, o) {},
        onPanResponderMove: function (t, n) {
          return o.moveTouch(t, n);
        },
        onPanResponderRelease: function (t, n) {
          return o.endTouch(t);
        },
        onPanResponderTerminationRequest: function (t, o) {
          return !1;
        },
        onShouldBlockNativeResponder: function (t, o) {
          return !1;
        }
      }), o;
    }
    return (0, u.default)(b, [{
      key: "componentDidMount",
      value: function () {
        this.initTag(), this.autoMeasureHeight();
      }
    }, {
      key: "componentDidUpdate",
      value: function () {
        this.autoMeasureHeight();
      }
    }, {
      key: "startTouch",
      value: function (t) {
        var o = this,
          n = this.props.fixedItems;
        if (!(n.length > 0 && n.includes(t)) && (this.isHasMove = !1, this.isHasMeasure = !0, this.props.sortable)) {
          var s = this._getKey(t);
          this.sortRefs.has(s) && (this.isStartupAuto() && (this.autoObj.scrollDy = this.autoObj.hasScrollDy = this.curScrollData.offsetY), this.setState({
            scrollEnabled: !1
          }), this.props.onDragStart && this.props.onDragStart(t), f.Animated.timing(this.state.dataSource[t].scaleValue, {
            toValue: this.props.maxScale,
            duration: this.props.scaleDuration,
            useNativeDriver: !1
          }).start(function () {
            o.touchCurItem = {
              ref: o.sortRefs.get(s),
              index: t,
              originLeft: o.state.dataSource[t].originLeft,
              originTop: o.state.dataSource[t].originTop,
              moveToIndex: t
            }, o.isMovePanResponder = !0;
          }));
        }
      }
    }, {
      key: "moveTouch",
      value: function (t, o) {
        var n = this;
        if (this.isHasMove = !0, this.touchCurItem) {
          var s = o.dx,
            u = o.dy,
            l = o.vy,
            c = this.state.itemWidth,
            h = this.state.itemHeight,
            p = parseInt(this.props.parentWidth / c),
            S = this.props.parentWidth - c,
            v = h * Math.ceil(this.state.dataSource.length / p) - h;
          if (this.props.isDragFreely || (this.touchCurItem.originLeft + s < 0 ? s = -this.touchCurItem.originLeft : this.touchCurItem.originLeft + s > S && (s = S - this.touchCurItem.originLeft), this.isStartupAuto() || (this.touchCurItem.originTop + u < 0 ? u = -this.touchCurItem.originTop : this.touchCurItem.originTop + u > v && (u = v - this.touchCurItem.originTop))), this.isStartupAuto()) {
            var I = this.touchCurItem.originTop + u - this.autoObj.hasScrollDy;
            if (null != t) {
              var y = this.autoObj.forceScrollStatus,
                b = I + this.props.childrenHeight * (1 + (this.props.maxScale - 1) / 2) + this.props.marginChildrenTop + this.props.headerViewHeight,
                D = I + this.props.marginChildrenTop + this.props.headerViewHeight;
              (0 === y || 2 === y) && l > .01 && b > this.curScrollData.windowHeight ? (this.autoObj.curDy = u, this.autoObj.forceScrollStatus = 1, this.startAutoScroll()) : (0 === y || -2 === y) && -l > .01 && D < 0 && (this.autoObj.curDy = u, this.autoObj.forceScrollStatus = -1, this.startAutoScroll());
            }
            if (null != l && (this.autoObj.forceScrollStatus >= 1 && -l > .01 ? this.autoObj.forceScrollStatus = 0 : this.autoObj.forceScrollStatus <= -1 && l > .01 && (this.autoObj.forceScrollStatus = 0)), this.autoObj.scrollDx = s, u -= this.autoObj.hasScrollDy, null != t && (u += this.autoObj.scrollDy, 1 === this.autoObj.forceScrollStatus || -1 === this.autoObj.forceScrollStatus)) return;
          }
          var O = this.touchCurItem.originLeft + s,
            C = this.touchCurItem.originTop + u;
          this.touchCurItem.ref.setNativeProps({
            style: {
              zIndex: 99
            }
          }), this.state.dataSource[this.touchCurItem.index].position.setValue({
            x: O,
            y: C
          });
          var T = 0,
            x = s / c,
            R = u / h;
          if (x > 0 ? x = parseInt(x + .5) : x < 0 && (x = parseInt(x - .5)), R > 0 ? R = parseInt(R + .5) : R < 0 && (R = parseInt(R - .5)), (T = this.touchCurItem.index + x + R * p) > this.state.dataSource.length - 1 ? T = this.state.dataSource.length - 1 : T < 0 && (T = 0), this.props.onDragging && this.props.onDragging(o, O, C, T), this.touchCurItem.moveToIndex != T) {
            var j = this.props.fixedItems;
            if (j.length > 0 && j.includes(T)) return;
            this.touchCurItem.moveToIndex = T, this.state.dataSource.forEach(function (t, o) {
              var s = null;
              o > n.touchCurItem.index && o <= T ? s = n.state.dataSource[o - 1] : o >= T && o < n.touchCurItem.index ? s = n.state.dataSource[o + 1] : o == n.touchCurItem.index || t.position.x._value == t.originLeft && t.position.y._value == t.originTop ? (n.touchCurItem.index - T > 0 && T == o + 1 || n.touchCurItem.index - T < 0 && T == o - 1) && (s = n.state.dataSource[o]) : s = n.state.dataSource[o], null != s && f.Animated.timing(t.position, {
                toValue: {
                  x: parseInt(s.originLeft + .5),
                  y: parseInt(s.originTop + .5)
                },
                duration: n.props.slideDuration,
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
        var o = this;
        this.isHasMove = !1, this.initTag(), this.touchCurItem && (this.setState({
          scrollEnabled: !0
        }), this.props.onDragEnd && this.props.onDragEnd(this.touchCurItem.index, this.touchCurItem.moveToIndex), f.Animated.timing(this.state.dataSource[this.touchCurItem.index].scaleValue, {
          toValue: 1,
          duration: this.props.scaleDuration,
          useNativeDriver: !1
        }).start(function () {
          o.touchCurItem && (o.touchCurItem.ref.setNativeProps({
            style: {
              zIndex: 8
            }
          }), o.changePosition(o.touchCurItem.index, o.touchCurItem.moveToIndex), o.touchCurItem = null);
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
      value: function (t, s) {
        var u = this;
        if (t != s) {
          var l = !0;
          if (t > s) {
            l = !1;
            var c = t;
            t = s, s = c;
          }
          var h = (0, o.default)(this.state.dataSource).map(function (o, c) {
            var h = null;
            if (l ? s > c && c >= t ? h = c + 1 : s == c && (h = t) : s >= c && c > t ? h = c - 1 : t == c && (h = s), null != h) {
              var p = (0, n.default)({}, u.state.dataSource[h]);
              p.originLeft = o.originLeft, p.originTop = o.originTop, p.position = new f.Animated.ValueXY({
                x: parseInt(o.originLeft + .5),
                y: parseInt(o.originTop + .5)
              }), o = p;
            }
            return o;
          });
          this.setState({
            dataSource: h
          }, function () {
            u.props.onDataChange && u.props.onDataChange(u.getOriginalData());
            var o = u.state.dataSource[t];
            u.state.dataSource[t].position.setValue({
              x: parseInt(o.originLeft + .5),
              y: parseInt(o.originTop + .5)
            });
            var n = u.state.dataSource[s];
            u.state.dataSource[s].position.setValue({
              x: parseInt(n.originLeft + .5),
              y: parseInt(n.originTop + .5)
            });
          });
        } else {
          var p = this.state.dataSource[t];
          null != p && p.position.setValue({
            x: parseInt(p.originLeft + .5),
            y: parseInt(p.originTop + .5)
          });
        }
      }
    }, {
      key: "reComplexDataSource",
      value: function (t, o) {
        var n = this.state.itemWidth,
          s = this.state.itemHeight,
          u = parseInt(o.parentWidth / n),
          l = o.dataSource.map(function (t, o) {
            var l = {},
              c = o % u * n,
              h = parseInt(o / u) * s;
            return l.data = t, l.originIndex = o, l.originLeft = c, l.originTop = h, l.position = new f.Animated.ValueXY({
              x: parseInt(c + .5),
              y: parseInt(h + .5)
            }), l.scaleValue = new f.Animated.Value(1), l;
          });
        t ? this.state = {
          scrollEnabled: !0,
          dataSource: l,
          height: Math.ceil(l.length / u) * s
        } : this.setState({
          dataSource: l,
          height: Math.ceil(l.length / u) * s
        });
      }
    }, {
      key: "getOriginalData",
      value: function () {
        return this.state.dataSource.map(function (t, o) {
          return t.data;
        });
      }
    }, {
      key: "render",
      value: function () {
        var t = this;
        return p.default.createElement(f.ScrollView, {
          bounces: !1,
          scrollEventThrottle: 1,
          scrollIndicatorInsets: this.props.scrollIndicatorInsets,
          ref: function (o) {
            return t.props.onScrollRef && t.props.onScrollRef(o), t.scrollRef = o, t.scrollRef;
          },
          scrollEnabled: this.state.scrollEnabled,
          onScroll: this.onScrollListener,
          style: O.container
        }, this.props.renderHeaderView ? this.props.renderHeaderView : null, p.default.createElement(f.View, {
          style: [O.swipe, {
            width: this.props.parentWidth,
            height: this.state.height
          }]
        }, this._renderItemView()), this.props.renderBottomView ? this.props.renderBottomView : null);
      }
    }, {
      key: "componentWillUnmount",
      value: function () {
        this.isScaleRecovery && clearTimeout(this.isScaleRecovery), this.clearAutoInterval();
      }
    }], [{
      key: "getDerivedStateFromProps",
      value: function (t, o) {
        var n = t.childrenWidth + t.marginChildrenLeft + t.marginChildrenRight,
          s = t.childrenHeight + t.marginChildrenTop + t.marginChildrenBottom;
        if (t.dataSource != o.curPropsDataSource || n !== o.itemWidth || s !== o.itemHeight) {
          var u = parseInt(t.parentWidth / n),
            l = t.dataSource.map(function (t, o) {
              var l = {},
                c = o % u * n,
                h = parseInt(o / u) * s;
              return l.data = t, l.originIndex = o, l.originLeft = c, l.originTop = h, l.position = new f.Animated.ValueXY({
                x: parseInt(c + .5),
                y: parseInt(h + .5)
              }), l.scaleValue = new f.Animated.Value(1), l;
            });
          return {
            dataSource: l,
            curPropsDataSource: t.dataSource,
            height: Math.ceil(l.length / u) * s,
            itemWidth: n,
            itemHeight: s
          };
        }
        return null;
      }
    }]), b;
  }(p.Component));
e.default = D, D.propTypes = {
  dataSource: I.array.isRequired,
  parentWidth: I.number,
  childrenHeight: I.number.isRequired,
  childrenWidth: I.number.isRequired,
  marginChildrenTop: I.number,
  marginChildrenBottom: I.number,
  marginChildrenLeft: I.number,
  marginChildrenRight: I.number,
  sortable: I.bool,
  onClickItem: I.func,
  onDragStart: I.func,
  onDragEnd: I.func,
  onDataChange: I.func,
  renderItem: I.func.isRequired,
  scaleStatus: I.oneOf(['scale', 'scaleX', 'scaleY']),
  fixedItems: I.array,
  keyExtractor: I.func,
  delayLongPress: I.number,
  isDragFreely: I.bool,
  onDragging: I.func,
  maxScale: I.number,
  minOpacity: I.number,
  scaleDuration: I.number,
  slideDuration: I.number,
  autoThrottle: I.number,
  autoThrottleDuration: I.number,
  renderHeaderView: I.element,
  scrollIndicatorInsets: I.shape({
    top: I.number,
    left: I.number,
    bottom: I.number,
    right: I.number
  }),
  headerViewHeight: I.number,
  renderBottomView: I.element,
  bottomViewHeight: I.number,
  onScrollListener: I.func,
  onScrollRef: I.func
}, D.defaultProps = {
  marginChildrenTop: 0,
  marginChildrenBottom: 0,
  marginChildrenLeft: 0,
  marginChildrenRight: 0,
  parentWidth: b,
  sortable: !0,
  scaleStatus: 'scale',
  fixedItems: [],
  isDragFreely: !1,
  maxScale: 1.1,
  minOpacity: .8,
  scaleDuration: 100,
  slideDuration: 300,
  autoThrottle: 2,
  autoThrottleDuration: 10,
  scrollIndicatorInsets: {
    top: 0,
    left: 0,
    bottom: 0,
    right: 1
  },
  headerViewHeight: 0,
  bottomViewHeight: 0
};
var O = f.StyleSheet.create({
  container: {
    flex: 1
  },
  swipe: {
    flexWrap: 'wrap',
    flexDirection: 'row'
  },
  item: {
    position: 'absolute',
    zIndex: 8
  }
});
}
