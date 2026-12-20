/*!
 * module 269
 * deps: [8,53,270,25,26,36,38,35,12,49,201,55,83,271,59,3]
 */
export default function __module_269__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  s = t(r(d[4])),
  u = t(r(d[5])),
  c = t(r(d[6])),
  f = t(r(d[7])),
  p = t(r(d[8]));
function h() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
r(d[9]);
var C = r(d[10]),
  v = r(d[11]),
  y = r(d[12]),
  b = r(d[13]),
  _ = r(d[14]),
  w = r(d[15]),
  I = (0, p.default)({}, b.defaultProps, {
    numColumns: 1,
    removeClippedSubviews: !0
  }),
  k = function (t) {
    (0, u.default)(x, t);
    var I,
      k,
      P = (I = x, k = h(), function () {
        var t,
          n = (0, f.default)(I);
        if (k) {
          var o = (0, f.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, c.default)(this, t);
      });
    function x(t) {
      var n;
      return (0, l.default)(this, x), (n = P.call(this, t))._virtualizedListPairs = [], n._captureRef = function (t) {
        n._listRef = t;
      }, n._getItem = function (t, o) {
        var l = n.props.numColumns;
        if (l > 1) {
          for (var s = [], u = 0; u < l; u++) {
            var c = t[o * l + u];
            null != c && s.push(c);
          }
          return s;
        }
        return t[o];
      }, n._getItemCount = function (t) {
        if (t) {
          var o = n.props.numColumns;
          return o > 1 ? Math.ceil(t.length / o) : t.length;
        }
        return 0;
      }, n._keyExtractor = function (t, o) {
        var l = n.props,
          s = l.keyExtractor,
          u = l.numColumns;
        return u > 1 ? (w(Array.isArray(t), "FlatList: Encountered internal consistency error, expected each item to consist of an array with 1-%s columns; instead, received a single item.", u), t.map(function (t, n) {
          return s(t, o * u + n);
        }).join(':')) : s(t, o);
      }, n._renderer = function () {
        var t = n.props,
          l = t.ListItemComponent,
          s = t.renderItem,
          u = t.numColumns,
          c = t.columnWrapperStyle,
          f = l ? 'ListItemComponent' : 'renderItem',
          p = function (t) {
            return l ? v.createElement(l, t) : s ? s(t) : null;
          };
        return (0, o.default)({}, f, function (t) {
          if (u > 1) {
            var n = t.item,
              o = t.index;
            return w(Array.isArray(n), 'Expected array of items with numColumns > 1'), v.createElement(y, {
              style: _.compose(R.row, c)
            }, n.map(function (n, l) {
              var s = p({
                item: n,
                index: o * u + l,
                separators: t.separators
              });
              return null != s ? v.createElement(v.Fragment, {
                key: l
              }, s) : null;
            }));
          }
          return p(t);
        });
      }, n._checkProps(n.props), n.props.viewabilityConfigCallbackPairs ? n._virtualizedListPairs = n.props.viewabilityConfigCallbackPairs.map(function (t) {
        return {
          viewabilityConfig: t.viewabilityConfig,
          onViewableItemsChanged: n._createOnViewableItemsChanged(t.onViewableItemsChanged)
        };
      }) : n.props.onViewableItemsChanged && n._virtualizedListPairs.push({
        viewabilityConfig: n.props.viewabilityConfig,
        onViewableItemsChanged: n._createOnViewableItemsChanged(n.props.onViewableItemsChanged)
      }), n;
    }
    return (0, s.default)(x, [{
      key: "scrollToEnd",
      value: function (t) {
        this._listRef && this._listRef.scrollToEnd(t);
      }
    }, {
      key: "scrollToIndex",
      value: function (t) {
        this._listRef && this._listRef.scrollToIndex(t);
      }
    }, {
      key: "scrollToItem",
      value: function (t) {
        this._listRef && this._listRef.scrollToItem(t);
      }
    }, {
      key: "scrollToOffset",
      value: function (t) {
        this._listRef && this._listRef.scrollToOffset(t);
      }
    }, {
      key: "recordInteraction",
      value: function () {
        this._listRef && this._listRef.recordInteraction();
      }
    }, {
      key: "flashScrollIndicators",
      value: function () {
        this._listRef && this._listRef.flashScrollIndicators();
      }
    }, {
      key: "getScrollResponder",
      value: function () {
        if (this._listRef) return this._listRef.getScrollResponder();
      }
    }, {
      key: "getNativeScrollRef",
      value: function () {
        if (this._listRef) return this._listRef.getScrollRef();
      }
    }, {
      key: "getScrollableNode",
      value: function () {
        if (this._listRef) return this._listRef.getScrollableNode();
      }
    }, {
      key: "setNativeProps",
      value: function (t) {
        this._listRef && this._listRef.setNativeProps(t);
      }
    }, {
      key: "componentDidUpdate",
      value: function (t) {
        w(t.numColumns === this.props.numColumns, "Changing numColumns on the fly is not supported. Change the key prop on FlatList when changing the number of columns to force a fresh render of the component."), w(t.onViewableItemsChanged === this.props.onViewableItemsChanged, 'Changing onViewableItemsChanged on the fly is not supported'), w(!C(t.viewabilityConfig, this.props.viewabilityConfig), 'Changing viewabilityConfig on the fly is not supported'), w(t.viewabilityConfigCallbackPairs === this.props.viewabilityConfigCallbackPairs, 'Changing viewabilityConfigCallbackPairs on the fly is not supported'), this._checkProps(this.props);
      }
    }, {
      key: "_checkProps",
      value: function (t) {
        var n = t.getItem,
          o = t.getItemCount,
          l = t.horizontal,
          s = t.numColumns,
          u = t.columnWrapperStyle,
          c = t.onViewableItemsChanged,
          f = t.viewabilityConfigCallbackPairs;
        w(!n && !o, 'FlatList does not support custom data formats.'), s > 1 ? w(!l, 'numColumns does not support horizontal.') : w(!u, 'columnWrapperStyle not supported for single column lists'), w(!(c && f), "FlatList does not support setting both onViewableItemsChanged and viewabilityConfigCallbackPairs.");
      }
    }, {
      key: "_pushMultiColumnViewable",
      value: function (t, n) {
        var o = this.props,
          l = o.numColumns,
          s = o.keyExtractor;
        n.item.forEach(function (o, u) {
          w(null != n.index, 'Missing index!');
          var c = n.index * l + u;
          t.push((0, p.default)({}, n, {
            item: o,
            key: s(o, c),
            index: c
          }));
        });
      }
    }, {
      key: "_createOnViewableItemsChanged",
      value: function (t) {
        var n = this;
        return function (o) {
          var l = n.props.numColumns;
          if (t) if (l > 1) {
            var s = [],
              u = [];
            o.viewableItems.forEach(function (t) {
              return n._pushMultiColumnViewable(u, t);
            }), o.changed.forEach(function (t) {
              return n._pushMultiColumnViewable(s, t);
            }), t({
              viewableItems: u,
              changed: s
            });
          } else t(o);
        };
      }
    }, {
      key: "render",
      value: function () {
        var t = this.props,
          o = (t.numColumns, t.columnWrapperStyle, (0, n.default)(t, ["numColumns", "columnWrapperStyle"]));
        return v.createElement(b, (0, p.default)({}, o, {
          getItem: this._getItem,
          getItemCount: this._getItemCount,
          keyExtractor: this._keyExtractor,
          ref: this._captureRef,
          viewabilityConfigCallbackPairs: this._virtualizedListPairs
        }, this._renderer()));
      }
    }]), x;
  }(v.PureComponent);
k.defaultProps = I;
var R = _.create({
  row: {
    flexDirection: 'row'
  }
});
m.exports = k;

}
