/*!
 * module 2099
 * deps: [2077]
 */
export default function __module_2099__(g,r,i,a,m,e,d) {
var t,
  n = this && this.__extends || (t = function (n, o) {
    return (t = Object.setPrototypeOf || {
      __proto__: []
    } instanceof Array && function (t, n) {
      t.__proto__ = n;
    } || function (t, n) {
      for (var o in n) n.hasOwnProperty(o) && (t[o] = n[o]);
    })(n, o);
  }, function (n, o) {
    function s() {
      this.constructor = n;
    }
    t(n, o), n.prototype = null === o ? Object.create(o) : (s.prototype = o.prototype, new s());
  }),
  o = this && this.__assign || function () {
    return (o = Object.assign || function (t) {
      for (var n, o = 1, s = arguments.length; o < s; o++) for (var p in n = arguments[o]) Object.prototype.hasOwnProperty.call(n, p) && (t[p] = n[p]);
      return t;
    }).apply(this, arguments);
  };
Object.defineProperty(e, "__esModule", {
  value: !0
});
var s = r(d[0]),
  p = function (t) {
    function p() {
      return null !== t && t.apply(this, arguments) || this;
    }
    return n(p, t), p.prototype.componentDidMount = function () {
      t.prototype.componentDidMount && t.prototype.componentDidMount.call(this), this.updateRenderAheadProgessively(this.getCurrentRenderAheadOffset());
    }, p.prototype.updateRenderAheadProgessively = function (t) {
      var n = this;
      this.cancelRenderAheadUpdate(), this.renderAheadUdpateCallbackId = requestAnimationFrame(function () {
        n.updateRenderAheadOffset(t) ? n.incrementRenderAhead() : n.updateRenderAheadProgessively(t);
      });
    }, p.prototype.incrementRenderAhead = function () {
      if (this.props.maxRenderAhead && this.props.renderAheadStep) {
        var t = this.getVirtualRenderer().getLayoutManager(),
          n = this.getCurrentRenderAheadOffset();
        if (t) {
          var o = t.getContentDimension();
          if (n < (this.props.isHorizontal ? o.width : o.height) && n < this.props.maxRenderAhead) {
            var s = n + this.props.renderAheadStep;
            this.updateRenderAheadProgessively(s);
          }
        }
      }
    }, p.prototype.cancelRenderAheadUpdate = function () {
      this.renderAheadUdpateCallbackId && cancelAnimationFrame(this.renderAheadUdpateCallbackId);
    }, p.defaultProps = o({}, s.default.defaultProps, {
      maxRenderAhead: Number.MAX_VALUE,
      renderAheadStep: 300,
      renderAheadOffset: 0
    }), p;
  }(s.default);
e.default = p;

}
