/*!
 * module 307
 * deps: [25,26,36,38,35,12,49,55,308]
 */
export default function __module_307__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  o = r(d[2]),
  s = r(d[3]),
  c = r(d[4]),
  f = r(d[5]);
function u() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
r(d[6]);
var l = r(d[7]),
  p = r(d[8]),
  R = f({}, p.defaultProps, {
    stickySectionHeadersEnabled: !1
  }),
  h = function (R) {
    o(_, R);
    var h,
      v,
      L = (h = _, v = u(), function () {
        var t,
          n = c(h);
        if (v) {
          var o = c(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return s(this, t);
      });
    function _() {
      var n;
      t(this, _);
      for (var o = arguments.length, s = new Array(o), c = 0; c < o; c++) s[c] = arguments[c];
      return (n = L.call.apply(L, [this].concat(s)))._captureRef = function (t) {
        n._wrapperListRef = t;
      }, n;
    }
    return n(_, [{
      key: "scrollToLocation",
      value: function (t) {
        null != this._wrapperListRef && this._wrapperListRef.scrollToLocation(t);
      }
    }, {
      key: "recordInteraction",
      value: function () {
        var t = this._wrapperListRef && this._wrapperListRef.getListRef();
        t && t.recordInteraction();
      }
    }, {
      key: "flashScrollIndicators",
      value: function () {
        var t = this._wrapperListRef && this._wrapperListRef.getListRef();
        t && t.flashScrollIndicators();
      }
    }, {
      key: "getScrollResponder",
      value: function () {
        var t = this._wrapperListRef && this._wrapperListRef.getListRef();
        if (t) return t.getScrollResponder();
      }
    }, {
      key: "getScrollableNode",
      value: function () {
        var t = this._wrapperListRef && this._wrapperListRef.getListRef();
        if (t) return t.getScrollableNode();
      }
    }, {
      key: "setNativeProps",
      value: function (t) {
        var n = this._wrapperListRef && this._wrapperListRef.getListRef();
        n && n.setNativeProps(t);
      }
    }, {
      key: "render",
      value: function () {
        return l.createElement(p, f({}, this.props, {
          ref: this._captureRef,
          getItemCount: function (t) {
            return t.length;
          },
          getItem: function (t, n) {
            return t[n];
          }
        }));
      }
    }]), _;
  }(l.PureComponent);
h.defaultProps = R, m.exports = h;

}
