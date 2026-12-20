/*!
 * module 283
 * deps: [8,284,55,61,285,287,86,183,45,49,3,127]
 */
export default function __module_283__(g,r,i,a,m,e,d) {
'use strict';

var o = r(d[0])(r(d[1])),
  l = (r(d[2]), r(d[3])),
  s = r(d[4]),
  n = r(d[5]),
  t = r(d[6]),
  c = r(d[7]),
  p = r(d[8]),
  u = (r(d[9]), r(d[10])),
  h = r(d[11]),
  S = {
    Mixin: {
      _subscriptionKeyboardWillShow: null,
      _subscriptionKeyboardWillHide: null,
      _subscriptionKeyboardDidShow: null,
      _subscriptionKeyboardDidHide: null,
      scrollResponderMixinGetInitialState: function () {
        return {
          isTouching: !1,
          lastMomentumScrollBeginTime: 0,
          lastMomentumScrollEndTime: 0,
          observedScrollSinceBecomingResponder: !1,
          becameResponderWhileAnimating: !1
        };
      },
      scrollResponderHandleScrollShouldSetResponder: function () {
        return !0 !== this.props.disableScrollViewPanResponder && this.state.isTouching;
      },
      scrollResponderHandleStartShouldSetResponder: function (o) {
        if (!0 === this.props.disableScrollViewPanResponder) return !1;
        var l = c.currentlyFocusedInput();
        return 'handled' === this.props.keyboardShouldPersistTaps && null != l && o.target !== l;
      },
      scrollResponderHandleStartShouldSetResponderCapture: function (o) {
        if (this.scrollResponderIsAnimating()) return !0;
        if (!0 === this.props.disableScrollViewPanResponder) return !1;
        var l = c.currentlyFocusedInput(),
          s = this.props.keyboardShouldPersistTaps,
          n = !s || 'never' === s;
        return 'number' != typeof o.target && !(!n || null == l || null == o.target || c.isTextInput(o.target));
      },
      scrollResponderHandleResponderReject: function () {},
      scrollResponderHandleTerminationRequest: function () {
        return !this.state.observedScrollSinceBecomingResponder;
      },
      scrollResponderHandleTouchEnd: function (o) {
        var l = o.nativeEvent;
        this.state.isTouching = 0 !== l.touches.length, this.props.onTouchEnd && this.props.onTouchEnd(o);
      },
      scrollResponderHandleTouchCancel: function (o) {
        this.state.isTouching = !1, this.props.onTouchCancel && this.props.onTouchCancel(o);
      },
      scrollResponderHandleResponderRelease: function (o) {
        if (this.props.onResponderRelease && this.props.onResponderRelease(o), 'number' != typeof o.target) {
          var l = c.currentlyFocusedInput();
          !0 === this.props.keyboardShouldPersistTaps || 'always' === this.props.keyboardShouldPersistTaps || null == l || o.target === l || this.state.observedScrollSinceBecomingResponder || this.state.becameResponderWhileAnimating || (this.props.onScrollResponderKeyboardDismissed && this.props.onScrollResponderKeyboardDismissed(o), c.blurTextInput(l));
        }
      },
      scrollResponderHandleScroll: function (o) {
        this.state.observedScrollSinceBecomingResponder = !0, this.props.onScroll && this.props.onScroll(o);
      },
      scrollResponderHandleResponderGrant: function (o) {
        this.state.observedScrollSinceBecomingResponder = !1, this.props.onResponderGrant && this.props.onResponderGrant(o), this.state.becameResponderWhileAnimating = this.scrollResponderIsAnimating();
      },
      scrollResponderHandleScrollBeginDrag: function (o) {
        s.beginScroll(), this.props.onScrollBeginDrag && this.props.onScrollBeginDrag(o);
      },
      scrollResponderHandleScrollEndDrag: function (o) {
        var l = o.nativeEvent.velocity;
        this.scrollResponderIsAnimating() || l && (0 !== l.x || 0 !== l.y) || s.endScroll(), this.props.onScrollEndDrag && this.props.onScrollEndDrag(o);
      },
      scrollResponderHandleMomentumScrollBegin: function (o) {
        this.state.lastMomentumScrollBeginTime = h(), this.props.onMomentumScrollBegin && this.props.onMomentumScrollBegin(o);
      },
      scrollResponderHandleMomentumScrollEnd: function (o) {
        s.endScroll(), this.state.lastMomentumScrollEndTime = h(), this.props.onMomentumScrollEnd && this.props.onMomentumScrollEnd(o);
      },
      scrollResponderHandleTouchStart: function (o) {
        this.state.isTouching = !0, this.props.onTouchStart && this.props.onTouchStart(o);
      },
      scrollResponderHandleTouchMove: function (o) {
        this.props.onTouchMove && this.props.onTouchMove(o);
      },
      scrollResponderIsAnimating: function () {
        return h() - this.state.lastMomentumScrollEndTime < 16 || this.state.lastMomentumScrollEndTime < this.state.lastMomentumScrollBeginTime;
      },
      scrollResponderGetScrollableNode: function () {
        return this.getScrollableNode ? this.getScrollableNode() : t.findNodeHandle(this);
      },
      scrollResponderScrollTo: function (l, s, n) {
        if ('number' == typeof l) console.warn('`scrollResponderScrollTo(x, y, animated)` is deprecated. Use `scrollResponderScrollTo({x: 5, y: 5, animated: true})` instead.');else {
          var t = l || {};
          l = t.x, s = t.y, n = t.animated;
        }
        u(null != this.getNativeScrollRef, 'Expected scrollTo to be called on a scrollViewRef. If this exception occurs it is likely a bug in React Native');
        var c = this.getNativeScrollRef();
        null != c && o.default.scrollTo(c, l || 0, s || 0, !1 !== n);
      },
      scrollResponderScrollToEnd: function (l) {
        var s = !1 !== (l && l.animated);
        u(null != this.getNativeScrollRef, 'Expected scrollToEnd to be called on a scrollViewRef. If this exception occurs it is likely a bug in React Native');
        var n = this.getNativeScrollRef();
        null != n && o.default.scrollToEnd(n, s);
      },
      scrollResponderZoomTo: function (l, s) {
        u(!1, 'zoomToRect is not implemented'), 'animated' in l ? (s = l.animated, delete l.animated) : void 0 !== s && console.warn('`scrollResponderZoomTo` `animated` argument is deprecated. Use `options.animated` instead');
        u(null != this.getNativeScrollRef, 'Expected zoomToRect to be called on a scrollViewRef. If this exception occurs it is likely a bug in React Native');
        var n = this.getNativeScrollRef();
        null != n && o.default.zoomToRect(n, l, !1 !== s);
      },
      scrollResponderFlashScrollIndicators: function () {
        u(null != this.getNativeScrollRef, 'Expected flashScrollIndicators to be called on a scrollViewRef. If this exception occurs it is likely a bug in React Native');
        var l = this.getNativeScrollRef();
        null != l && o.default.flashScrollIndicators(l);
      },
      scrollResponderScrollNativeHandleToKeyboard: function (o, l, s) {
        if (this.additionalScrollOffset = l || 0, this.preventNegativeScrollOffset = !!s, 'number' == typeof o) p.measureLayout(o, t.findNodeHandle(this.getInnerViewNode()), this.scrollResponderTextInputFocusError, this.scrollResponderInputMeasureAndScrollToKeyboard);else {
          var n = this.getInnerViewRef();
          if (null == n) return;
          o.measureLayout(n, this.scrollResponderInputMeasureAndScrollToKeyboard, this.scrollResponderTextInputFocusError);
        }
      },
      scrollResponderInputMeasureAndScrollToKeyboard: function (o, s, n, t) {
        var c = l.get('window').height;
        this.keyboardWillOpenTo && (c = this.keyboardWillOpenTo.endCoordinates.screenY);
        var p = s - c + t + this.additionalScrollOffset;
        this.preventNegativeScrollOffset && (p = Math.max(0, p)), this.scrollResponderScrollTo({
          x: 0,
          y: p,
          animated: !0
        }), this.additionalOffset = 0, this.preventNegativeScrollOffset = !1;
      },
      scrollResponderTextInputFocusError: function (o) {
        console.error('Error measuring text field: ', o);
      },
      UNSAFE_componentWillMount: function () {
        var o = this.props.keyboardShouldPersistTaps;
        'boolean' == typeof o && console.warn("'keyboardShouldPersistTaps={" + (!0 === o ? 'true' : 'false') + "}' is deprecated. Use 'keyboardShouldPersistTaps=\"" + (o ? 'always' : 'never') + "\"' instead"), this.keyboardWillOpenTo = null, this.additionalScrollOffset = 0, this._subscriptionKeyboardWillShow = n.addListener('keyboardWillShow', this.scrollResponderKeyboardWillShow), this._subscriptionKeyboardWillHide = n.addListener('keyboardWillHide', this.scrollResponderKeyboardWillHide), this._subscriptionKeyboardDidShow = n.addListener('keyboardDidShow', this.scrollResponderKeyboardDidShow), this._subscriptionKeyboardDidHide = n.addListener('keyboardDidHide', this.scrollResponderKeyboardDidHide);
      },
      componentWillUnmount: function () {
        null != this._subscriptionKeyboardWillShow && this._subscriptionKeyboardWillShow.remove(), null != this._subscriptionKeyboardWillHide && this._subscriptionKeyboardWillHide.remove(), null != this._subscriptionKeyboardDidShow && this._subscriptionKeyboardDidShow.remove(), null != this._subscriptionKeyboardDidHide && this._subscriptionKeyboardDidHide.remove();
      },
      scrollResponderKeyboardWillShow: function (o) {
        this.keyboardWillOpenTo = o, this.props.onKeyboardWillShow && this.props.onKeyboardWillShow(o);
      },
      scrollResponderKeyboardWillHide: function (o) {
        this.keyboardWillOpenTo = null, this.props.onKeyboardWillHide && this.props.onKeyboardWillHide(o);
      },
      scrollResponderKeyboardDidShow: function (o) {
        o && (this.keyboardWillOpenTo = o), this.props.onKeyboardDidShow && this.props.onKeyboardDidShow(o);
      },
      scrollResponderKeyboardDidHide: function (o) {
        this.keyboardWillOpenTo = null, this.props.onKeyboardDidHide && this.props.onKeyboardDidHide(o);
      }
    }
  };
m.exports = S;
}
