/*!
 * module 1613
 * deps: [1,155,156,157,159,162,55,2]
 */
export default function __module_1613__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.Group = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  f = t(r(d[4])),
  l = t(r(d[5])),
  s = t(r(d[6])),
  c = r(d[7]);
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
var p = function (t) {
  (0, u.default)(_, t);
  var p,
    v,
    y = (p = _, v = h(), function () {
      var t,
        n = (0, l.default)(p);
      if (v) {
        var o = (0, l.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, f.default)(this, t);
    });
  function _(t) {
    var o;
    return (0, n.default)(this, _), (o = y.call(this, t))._currentIndex = 0, o._offset = 0, o._margin = 0, t.initialContentOffset && o.contentConversion(t.initialContentOffset.y, !0), o;
  }
  return (0, o.default)(_, [{
    key: "contentConversion",
    value: function (t) {
      var n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      this._offset = t;
      var o = this.props,
        u = o.input,
        f = o.output,
        l = [];
      f.forEach(function (t) {
        return l.indexOf(t) < 0 && l.push(t);
      });
      for (var s = 0; s < u.length; ++s) if (t >= u[s] && t <= u[s + 1]) {
        this.update(l.indexOf(f[s]), n);
        break;
      }
    }
  }, {
    key: "update",
    value: function (t, n) {
      t < 0 || t >= this.props.indexes.length || this._currentIndex === t || (this._currentIndex = t, !n && this.forceUpdate());
    }
  }, {
    key: "UNSAFE_componentWillReceiveProps",
    value: function (t) {
      t.offset && (this._offset = null, this.contentConversion(t.offset));
    }
  }, {
    key: "render",
    value: function () {
      var t = this,
        n = this.props,
        o = n.indexes,
        u = n.heightForSection,
        f = n.heightForIndexPath,
        l = n.renderIndexPath,
        h = n.inverted;
      return this._currentIndex >= o.length ? null : (this._margin = 0, o[this._currentIndex].map(function (n, o) {
        if (-1 === n.row) return t._margin = u(n.section), null;
        var p = f(n);
        if (0 === p) return null;
        var v = s.default.Children.only(l(n)),
          y = t._margin;
        t._margin = 0;
        var _ = c.StyleSheet.flatten([v.props.style, {
            height: p,
            marginTop: y,
            alignSelf: "stretch",
            flex: 0,
            transform: [{
              scaleY: h ? -1 : 1
            }]
          }]),
          x = v.props.key ? v.props.key : o;
        return s.default.cloneElement(v, {
          key: x,
          style: _
        });
      }));
    }
  }]), _;
}(s.default.Component);
e.Group = p;
}
