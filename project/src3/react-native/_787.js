/*!
 * module 787
 * deps: [1,155,156,748]
 */
export default function __module_787__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  f = t(r(d[3])),
  l = function () {
    function t() {
      (0, n.default)(this, t);
    }
    return (0, u.default)(t, null, [{
      key: "springDefaultState",
      value: function () {
        return {
          position: new f.default(0),
          finished: new f.default(0),
          velocity: new f.default(0),
          time: new f.default(0)
        };
      }
    }, {
      key: "decayDefaultState",
      value: function () {
        return {
          position: new f.default(0),
          finished: new f.default(0),
          velocity: new f.default(0),
          time: new f.default(0)
        };
      }
    }, {
      key: "timingDefaultState",
      value: function () {
        return {
          position: new f.default(0),
          finished: new f.default(0),
          time: new f.default(0),
          frameTime: new f.default(0)
        };
      }
    }]), t;
  }();
e.default = l;
}
