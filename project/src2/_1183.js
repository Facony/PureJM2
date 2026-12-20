/*!
 * module 1183
 * deps: [1156]
 */
export default function __module_1183__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = function () {
    function t() {
      this._nativeSet = 'function' == typeof Set ? new Set() : null, this._items = {};
    }
    return t.prototype.add = function (t) {
      return !s(t, !0, this);
    }, t.prototype.has = function (t) {
      return s(t, !1, this);
    }, t;
  }();
function s(n, s, _) {
  var u,
    o = typeof n;
  switch (o) {
    case 'string':
    case 'number':
      return 0 === n && 1 / n == -1 / 0 ? !!_._items['-0'] || (s && (_._items['-0'] = !0), !1) : null !== _._nativeSet ? s ? (u = _._nativeSet.size, _._nativeSet.add(n), _._nativeSet.size === u) : _._nativeSet.has(n) : o in _._items ? n in _._items[o] || (s && (_._items[o][n] = !0), !1) : (s && (_._items[o] = {}, _._items[o][n] = !0), !1);
    case 'boolean':
      if (o in _._items) {
        var c = n ? 1 : 0;
        return !!_._items[o][c] || (s && (_._items[o][c] = !0), !1);
      }
      return s && (_._items[o] = n ? [!1, !0] : [!0, !1]), !1;
    case 'function':
      return null !== _._nativeSet ? s ? (u = _._nativeSet.size, _._nativeSet.add(n), _._nativeSet.size === u) : _._nativeSet.has(n) : o in _._items ? !!t(n, _._items[o]) || (s && _._items[o].push(n), !1) : (s && (_._items[o] = [n]), !1);
    case 'undefined':
      return !!_._items[o] || (s && (_._items[o] = !0), !1);
    case 'object':
      if (null === n) return !!_._items.null || (s && (_._items.null = !0), !1);
    default:
      return (o = Object.prototype.toString.call(n)) in _._items ? !!t(n, _._items[o]) || (s && _._items[o].push(n), !1) : (s && (_._items[o] = [n]), !1);
  }
}
m.exports = n;

}
