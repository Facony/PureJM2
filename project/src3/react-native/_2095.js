/*!
 * module 2095
 * deps: [55,2,2096]
 */
export default function __module_2095__(g,r,i,a,m,e,d) {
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
      for (var o, n = 1, s = arguments.length; n < s; n++) for (var p in o = arguments[n]) Object.prototype.hasOwnProperty.call(o, p) && (t[p] = o[p]);
      return t;
    }).apply(this, arguments);
  };
Object.defineProperty(e, "__esModule", {
  value: !0
});
var s = r(d[0]),
  p = r(d[1]),
  h = function (t) {
    function h() {
      var o = null !== t && t.apply(this, arguments) || this;
      return o._dim = {
        width: 0,
        height: 0
      }, o._viewRef = null, o._setRef = function (t) {
        o._viewRef = t;
      }, o._onLayout = function (t) {
        var n = Math.abs(o.props.x - t.nativeEvent.layout.x),
          s = Math.abs(o.props.y - t.nativeEvent.layout.y);
        n < 1 && s < 1 && (o.props.height !== t.nativeEvent.layout.height || o.props.width !== t.nativeEvent.layout.width) && (o._dim.height = t.nativeEvent.layout.height, o._dim.width = t.nativeEvent.layout.width, o.props.onSizeChanged && o.props.onSizeChanged(o._dim, o.props.index)), o.props.onItemLayout && o.props.onItemLayout(o.props.index);
      }, o;
    }
    return o(h, t), h.prototype.renderCompat = function () {
      return this.props.forceNonDeterministicRendering ? s.createElement(p.View, {
        ref: this._setRef,
        onLayout: this._onLayout,
        style: n({
          flexDirection: this.props.isHorizontal ? "column" : "row",
          left: this.props.x,
          position: "absolute",
          top: this.props.y
        }, this.props.styleOverrides, this.animatorStyleOverrides)
      }, this.renderChild()) : s.createElement(p.View, {
        ref: this._setRef,
        style: n({
          left: this.props.x,
          position: "absolute",
          top: this.props.y,
          height: this.props.height,
          width: this.props.width
        }, this.props.styleOverrides, this.animatorStyleOverrides)
      }, this.renderChild());
    }, h.prototype.getRef = function () {
      return this._viewRef;
    }, h;
  }(r(d[2]).default);
e.default = h;

}
