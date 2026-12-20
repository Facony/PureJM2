/*!
 * module 1436
 * deps: [1,481,155,156,1433]
 */
export default function __module_1436__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.BOTTOM_LEFT = e.TOP_LEFT = e.BOTTOM_RIGHT = e.TOP_RIGHT = e.BOTTOM = e.TOP = e.RIGHT = e.LEFT = e.VERTICAL = e.HORIZONTAL = e.CORNERS = e.SIDES = void 0;
var o = t(r(d[1])),
  l = t(r(d[2])),
  n = t(r(d[3])),
  u = t(r(d[4])),
  f = function (t, o) {
    return {
      name: t,
      type: u.default.isUndefined(o) ? t : o
    };
  },
  T = f('Sides', '');
e.SIDES = T;
var c = f('Corners', '');
e.CORNERS = c;
var O = f('Horizontal');
e.HORIZONTAL = O;
var v = f('Vertical');
e.VERTICAL = v;
e.LEFT = "Left";
e.RIGHT = "Right";
e.TOP = "Top";
e.BOTTOM = "Bottom";
e.TOP_RIGHT = "TopRight";
e.BOTTOM_RIGHT = "BottomRight";
e.TOP_LEFT = "TopLeft";
e.BOTTOM_LEFT = "BottomLeft";
var s = new (function () {
  function t() {
    var n;
    (0, l.default)(this, t), this.createNormalizersMap = (n = {}, (0, o.default)(n, T.name, this.createAllSidesNormalizer), (0, o.default)(n, c.name, this.createAllCornersNormalizer), (0, o.default)(n, O.name, this.createHorizontalSidesNormalizer), (0, o.default)(n, v.name, this.createVerticalSidesNormalizer), n);
  }
  return (0, n.default)(t, [{
    key: "createAllSidesNormalizer",
    value: function (t, l) {
      var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : '';
      return function (l) {
        var u;
        return u = {}, (0, o.default)(u, t + "Left" + n, l), (0, o.default)(u, t + "Right" + n, l), (0, o.default)(u, t + "Top" + n, l), (0, o.default)(u, t + "Bottom" + n, l), u;
      };
    }
  }, {
    key: "createAllCornersNormalizer",
    value: function (t, l) {
      var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : '';
      return function (l) {
        var u;
        return u = {}, (0, o.default)(u, t + "BottomLeft" + n, l), (0, o.default)(u, t + "BottomRight" + n, l), (0, o.default)(u, t + "TopLeft" + n, l), (0, o.default)(u, t + "TopRight" + n, l), u;
      };
    }
  }, {
    key: "createHorizontalSidesNormalizer",
    value: function (t) {
      return function (l) {
        var n;
        return n = {}, (0, o.default)(n, t + "Left", l), (0, o.default)(n, t + "Right", l), n;
      };
    }
  }, {
    key: "createVerticalSidesNormalizer",
    value: function (t) {
      return function (l) {
        var n;
        return n = {}, (0, o.default)(n, t + "Top", l), (0, o.default)(n, t + "Bottom", l), n;
      };
    }
  }, {
    key: "getNormalizerCreator",
    value: function (t) {
      return this.createNormalizersMap[t.name];
    }
  }, {
    key: "createNormalizer",
    value: function (t, o, l) {
      return this.getNormalizerCreator(o)(t, o, l);
    }
  }]), t;
}())();
e.default = s;
}
