/*!
 * module 746
 * deps: [1,58,155,156,747,2]
 */
export default function __module_746__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.getCallID = function () {
  return v;
}, e.setCallID = function (t) {
  v = t;
}, e.default = void 0;
var n = t(r(d[1])),
  _ = t(r(d[2])),
  o = t(r(d[3])),
  l = t(r(d[4])),
  u = r(d[5]),
  s = [],
  h = 1,
  f = null,
  c = 0,
  v = "";
function y(t) {
  if ('web' === u.Platform.OS || 'windows' === u.Platform.OS || 'macos' === u.Platform.OS || ['undefined', 'string', 'function', 'boolean', 'number'].includes(typeof t)) return t;
  if (Array.isArray(t)) return t.map(y);
  if (t instanceof k) return t.__nodeID;
  if ('object' == typeof t) {
    var n = {};
    for (var _ in t) _ in t && (n[_] = y(t[_]));
    return n;
  }
  return t;
}
function p() {
  for (var t = new Set(), n = function n(_) {
      if (_) {
        if (!t.has(_)) if (t.add(_), 'function' == typeof _.update) _.update();else {
          var o = _.__getChildren();
          if (o) for (var l = 0, u = o.length; l < u; l++) n(o[l]);
        }
      } else console.warn('findAndUpdateNodes was passed a nullish node');
    }, _ = 0; _ < s.length; _++) {
    n(s[_]);
  }
  s.length = 0, f = null, h += 1;
}
var I = 'web' === u.Platform.OS ? requestAnimationFrame : setImmediate,
  k = function () {
    function t(n, o) {
      (0, _.default)(this, t), this.__lastLoopID = {
        "": -1
      }, this.__memoizedValue = {
        "": null
      }, this.__children = [], this.__nodeID = ++c, this.__nodeConfig = y(n), this.__initialized = !1, this.__inputNodes = o && o.filter(function (n) {
        return n instanceof t;
      });
    }
    return (0, o.default)(t, [{
      key: "toString",
      value: function () {
        return "AnimatedNode, id: " + this.__nodeID;
      }
    }, {
      key: "__attach",
      value: function () {
        this.__nativeInitialize();
        var t = this.__inputNodes;
        if (t) for (var n = 0, _ = t.length; n < _; n++) t[n].__addChild(this);
      }
    }, {
      key: "__detach",
      value: function () {
        var t = this.__inputNodes;
        if (t) for (var n = 0, _ = t.length; n < _; n++) t[n].__removeChild(this);
        this.__nativeTearDown();
      }
    }, {
      key: "__getValue",
      value: function () {
        if (!(v in this.__lastLoopID) || this.__lastLoopID[v] < h) {
          this.__lastLoopID[v] = h;
          var t = this.__onEvaluate();
          return this.__memoizedValue[v] = t, t;
        }
        return this.__memoizedValue[v];
      }
    }, {
      key: "__forceUpdateCache",
      value: function (t) {
        this.__memoizedValue[v] = t, this.__markUpdated();
      }
    }, {
      key: "__dangerouslyRescheduleEvaluate",
      value: function () {
        this.__lastLoopID[v] = -1, this.__markUpdated();
      }
    }, {
      key: "__markUpdated",
      value: function () {
        s.push(this), f || (f = I(p));
      }
    }, {
      key: "__nativeInitialize",
      value: function () {
        this.__initialized || (l.default.createNode(this.__nodeID, (0, n.default)({}, this.__nodeConfig)), this.__initialized = !0);
      }
    }, {
      key: "__nativeTearDown",
      value: function () {
        this.__initialized && (l.default.dropNode(this.__nodeID), this.__initialized = !1);
      }
    }, {
      key: "isNativelyInitialized",
      value: function () {
        return this.__initialized;
      }
    }, {
      key: "__onEvaluate",
      value: function () {
        throw new Error('Missing implementation of onEvaluate');
      }
    }, {
      key: "__getProps",
      value: function () {
        return this.__getValue();
      }
    }, {
      key: "__getChildren",
      value: function () {
        return this.__children;
      }
    }, {
      key: "__addChild",
      value: function (t) {
        0 === this.__children.length && this.__attach(), this.__children.push(t), t.__nativeInitialize(), l.default.connectNodes ? l.default.connectNodes(this.__nodeID, t.__nodeID) : t.__dangerouslyRescheduleEvaluate();
      }
    }, {
      key: "__removeChild",
      value: function (t) {
        var n = this.__children.indexOf(t);
        -1 !== n ? (l.default.disconnectNodes && l.default.disconnectNodes(this.__nodeID, t.__nodeID), this.__children.splice(n, 1), 0 === this.__children.length && this.__detach()) : console.warn("Trying to remove a child that doesn't exist");
      }
    }, {
      key: "_connectAnimatedView",
      value: function (t) {
        l.default.connectNodeToView ? l.default.connectNodeToView(this.__nodeID, t) : this.__dangerouslyRescheduleEvaluate();
      }
    }, {
      key: "_disconnectAnimatedView",
      value: function (t) {
        l.default.disconnectNodeFromView(this.__nodeID, t);
      }
    }]), t;
  }();
e.default = k;
}
