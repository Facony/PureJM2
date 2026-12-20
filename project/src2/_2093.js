/*!
 * module 2093
 * deps: [55,2,2094,2090]
 */
export default function __module_2093__(g,r,i,a,m,e,d) {
var t,
  o = this && this.__extends || (t = function (o, n) {
    return (t = Object.setPrototypeOf || {
      __proto__: []
    } instanceof Array && function (t, o) {
      t.__proto__ = o;
    } || function (t, o) {
      for (var n in o) o.hasOwnProperty(n) && (t[n] = o[n]);
    })(o, n);
  }, function (o, n) {
    function s() {
      this.constructor = o;
    }
    t(o, n), o.prototype = null === n ? Object.create(n) : (s.prototype = n.prototype, new s());
  }),
  n = this && this.__assign || function () {
    return (n = Object.assign || function (t) {
      for (var o, n = 1, s = arguments.length; n < s; n++) for (var l in o = arguments[n]) Object.prototype.hasOwnProperty.call(o, l) && (t[l] = o[l]);
      return t;
    }).apply(this, arguments);
  };
Object.defineProperty(e, "__esModule", {
  value: !0
});
var s = r(d[0]),
  l = r(d[1]),
  h = r(d[2]),
  p = r(d[3]),
  c = function (t) {
    function h(o) {
      var n = t.call(this, o) || this;
      return n._scrollViewRef = null, n._getScrollViewRef = function (t) {
        n._scrollViewRef = t;
      }, n._onScroll = function (t) {
        if (t) {
          var o = t.nativeEvent.contentOffset;
          n._offset = n.props.isHorizontal ? o.x : o.y, n.props.onScroll(o.x, o.y, t);
        }
      }, n._onLayout = function (t) {
        n._height === t.nativeEvent.layout.height && n._width === t.nativeEvent.layout.width || (n._height = t.nativeEvent.layout.height, n._width = t.nativeEvent.layout.width, n.props.onSizeChanged && (n._isSizeChangedCalledOnce = !0, n.props.onSizeChanged(t.nativeEvent.layout))), n.props.onLayout && n.props.onLayout(t);
      }, n._height = 0, n._width = 0, n._offset = 0, n._isSizeChangedCalledOnce = !1, n;
    }
    return o(h, t), h.prototype.scrollTo = function (t, o, n) {
      this._scrollViewRef && this._scrollViewRef.scrollTo({
        x: t,
        y: o,
        animated: n
      });
    }, h.prototype.render = function () {
      var t = p.default.cast(this.props.externalScrollView),
        o = this.props.renderContentContainer ? this.props.renderContentContainer : this._defaultContainer,
        h = {
          style: {
            height: this.props.contentHeight,
            width: this.props.contentWidth
          },
          horizontal: this.props.isHorizontal,
          scrollOffset: this._offset,
          windowSize: (this.props.isHorizontal ? this._width : this._height) + this.props.renderAheadOffset
        };
      return s.createElement(t, n({
        ref: this._getScrollViewRef,
        removeClippedSubviews: !1,
        scrollEventThrottle: this.props.scrollThrottle
      }, this.props, {
        horizontal: this.props.isHorizontal,
        onScroll: this._onScroll,
        onLayout: !this._isSizeChangedCalledOnce || this.props.canChangeSize ? this._onLayout : this.props.onLayout
      }), s.createElement(l.View, {
        style: {
          flexDirection: this.props.isHorizontal ? "row" : "column"
        }
      }, o(h, this.props.children), this.props.renderFooter ? this.props.renderFooter() : null));
    }, h.prototype._defaultContainer = function (t, o) {
      return s.createElement(l.View, n({}, t), o);
    }, h.defaultProps = {
      contentHeight: 0,
      contentWidth: 0,
      externalScrollView: p.default.cast(l.ScrollView),
      isHorizontal: !1,
      scrollThrottle: 16
    }, h;
  }(h.default);
e.default = c;

}
