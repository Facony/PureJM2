/*!
 * module 2096
 * deps: [2092]
 */
export default function __module_2096__(g,r,i,a,m,e,d) {
"use strict";

var t,
  o = this && this.__extends || (t = function (o, p) {
    return (t = Object.setPrototypeOf || {
      __proto__: []
    } instanceof Array && function (t, o) {
      t.__proto__ = o;
    } || function (t, o) {
      for (var p in o) o.hasOwnProperty(p) && (t[p] = o[p]);
    })(o, p);
  }, function (o, p) {
    function n() {
      this.constructor = o;
    }
    t(o, p), o.prototype = null === p ? Object.create(p) : (n.prototype = p.prototype, new n());
  });
Object.defineProperty(e, "__esModule", {
  value: !0
});
var p = function (t) {
  function p() {
    return null !== t && t.apply(this, arguments) || this;
  }
  return o(p, t), p.prototype.shouldComponentUpdate = function (t) {
    var o = this.props.x !== t.x || this.props.y !== t.y,
      p = !t.forceNonDeterministicRendering && (this.props.width !== t.width || this.props.height !== t.height) || this.props.layoutProvider !== t.layoutProvider,
      n = this.props.extendedState !== t.extendedState,
      s = this.props.internalSnapshot !== t.internalSnapshot,
      h = this.props.dataHasChanged && this.props.dataHasChanged(this.props.data, t.data),
      u = p || h || n || s;
    return u ? t.itemAnimator.animateWillUpdate(this.props.x, this.props.y, t.x, t.y, this.getRef(), t.index) : o && (u = !t.itemAnimator.animateShift(this.props.x, this.props.y, t.x, t.y, this.getRef(), t.index)), u;
  }, p.prototype.componentDidMount = function () {
    this.animatorStyleOverrides = void 0, this.props.itemAnimator.animateDidMount(this.props.x, this.props.y, this.getRef(), this.props.index);
  }, p.prototype.componentWillMountCompat = function () {
    this.animatorStyleOverrides = this.props.itemAnimator.animateWillMount(this.props.x, this.props.y, this.props.index);
  }, p.prototype.componentWillUnmount = function () {
    this.props.itemAnimator.animateWillUnmount(this.props.x, this.props.y, this.getRef(), this.props.index);
  }, p.prototype.renderChild = function () {
    return this.props.childRenderer(this.props.layoutType, this.props.data, this.props.index, this.props.extendedState);
  }, p;
}(r(d[0]).ComponentCompat);
e.default = p;
}
