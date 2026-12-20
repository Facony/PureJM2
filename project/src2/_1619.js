/*!
 * module 1619
 * deps: [1,58,155,156,157,159,162,55,1618,2,1601,1614]
 */
export default function __module_1619__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.StickyForm = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  f = t(r(d[3])),
  u = t(r(d[4])),
  s = t(r(d[5])),
  l = t(r(d[6])),
  c = t(r(d[7])),
  h = (r(d[8]), r(d[9])),
  p = r(d[10]),
  v = r(d[11]);
function y() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var _ = function (t) {
  (0, u.default)(O, t);
  var _,
    k,
    x = (_ = O, k = y(), function () {
      var t,
        n = (0, l.default)(_);
      if (k) {
        var o = (0, l.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, s.default)(this, t);
    });
  function O(t) {
    var n;
    return (0, o.default)(this, O), (n = x.call(this, t))._contentOffsetY = 0, n._largeList = c.default.createRef(), n._renderHeader = function () {
      var t = n.props.renderHeader;
      return t && t() ? n._stickyFirstView(n.props.renderHeader()) : null;
    }, n._renderFooter = function () {
      var t = n.props.renderFooter;
      return t && t() ? n._stickyFirstView(t()) : null;
    }, n._renderSection = function (t) {
      return n._stickyFirstView(n.props.renderSection(t));
    }, n._renderIndexPath = function (t) {
      return n._stickyFirstView(n.props.renderIndexPath(t));
    }, n.obtainOffset(), n;
  }
  return (0, f.default)(O, [{
    key: "UNSAFE_componentWillReceiveProps",
    value: function (t) {
      t.onNativeContentOffsetExtract && this.props.onNativeContentOffsetExtract !== t.onNativeContentOffsetExtract && this.obtainOffset();
    }
  }, {
    key: "obtainOffset",
    value: function () {
      this._nativeOffset = (0, n.default)({
        x: new h.Animated.Value(0)
      }, this.props.onNativeContentOffsetExtract), this._offset = this._nativeOffset.x;
    }
  }, {
    key: "render",
    value: function () {
      return c.default.createElement(p.LargeList, (0, n.default)({}, this.props, {
        ref: this._largeList,
        renderHeader: this._renderHeader,
        renderSection: this._renderSection,
        renderIndexPath: this._renderIndexPath,
        renderFooter: this._renderFooter,
        onNativeContentOffsetExtract: this._nativeOffset
      }));
    }
  }, {
    key: "_stickyFirstView",
    value: function (t) {
      var o = c.default.Children.toArray(t.props.children);
      if (!o || o.length < 1) return null;
      var f = o[0],
        u = h.StyleSheet.flatten([f.props.style, {
          zIndex: 9999,
          transform: [{
            translateX: this._offset.interpolate({
              inputRange: [-1, 0, 1],
              outputRange: [0, 0, 1]
            })
          }]
        }]);
      return c.default.cloneElement(t, null, o.map(function (t, o) {
        return o > 0 ? c.default.cloneElement(t, {
          key: o
        }) : c.default.createElement(h.Animated.View, (0, n.default)({}, t.props, {
          style: u,
          key: o
        }));
      }));
    }
  }, {
    key: "scrollTo",
    value: function (t) {
      var n = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return this._largeList.current ? this._largeList.current.scrollTo(t, n).then(function () {
        return Promise.resolve();
      }) : Promise.reject("StickyForm has not been initialized yet!");
    }
  }, {
    key: "endRefresh",
    value: function () {
      var t = this;
      (0, v.idx)(function () {
        return t._largeList.current.endRefresh();
      });
    }
  }, {
    key: "endLoading",
    value: function () {
      var t = this;
      (0, v.idx)(function () {
        return t._largeList.current.endLoading();
      });
    }
  }]), O;
}(c.default.PureComponent);
e.StickyForm = _, _.defaultProps = {
  directionalLockEnabled: !0,
  headerStickyEnabled: !0
};
}
