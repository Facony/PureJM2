/*!
 * module 554
 * deps: [1,448,155,156,161,157,159,162,546]
 */
export default function __module_554__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  l = t(r(d[3])),
  o = t(r(d[4])),
  f = t(r(d[5])),
  c = t(r(d[6])),
  s = t(r(d[7]));
function v() {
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
  (0, f.default)(j, t);
  var p,
    b,
    y = (p = j, b = v(), function () {
      var t,
        n = (0, s.default)(p);
      if (b) {
        var u = (0, s.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, c.default)(this, t);
    });
  function j(t, n, l) {
    var f;
    (0, u.default)(this, j), f = y.call(this);
    var c = t.userInfo;
    return Object.defineProperty((0, o.default)(f), 'namespace', {
      enumerable: !1,
      value: l
    }), Object.defineProperty((0, o.default)(f), 'code', {
      enumerable: !1,
      value: f.namespace + "/" + (c.code || 'unknown')
    }), Object.defineProperty((0, o.default)(f), 'message', {
      enumerable: !1,
      value: "[" + f.code + "] " + (c.message || t.message)
    }), Object.defineProperty((0, o.default)(f), 'jsStack', {
      enumerable: !1,
      value: n
    }), Object.defineProperty((0, o.default)(f), 'userInfo', {
      enumerable: !1,
      value: c
    }), Object.defineProperty((0, o.default)(f), 'nativeErrorCode', {
      enumerable: !1,
      value: c.nativeErrorCode || null
    }), Object.defineProperty((0, o.default)(f), 'nativeErrorMessage', {
      enumerable: !1,
      value: c.nativeErrorMessage || null
    }), f.stack = f.getStackWithMessage("NativeFirebaseError: " + f.message), f;
  }
  return (0, l.default)(j, [{
    key: "getStackWithMessage",
    value: function (t) {
      return [t].concat((0, n.default)(this.jsStack.split('\n').slice(2, 13))).join('\n');
    }
  }], [{
    key: "fromEvent",
    value: function (t, n, u) {
      return new j({
        userInfo: t
      }, u || new Error().stack, n);
    }
  }]), j;
}((0, t(r(d[8])).default)(Error));
e.default = p;
}
