/*!
 * module 414
 * deps: [415]
 */
export default function __module_414__(g,r,i,a,m,e,d) {
"use strict";

e.__esModule = !0, e.default = void 0;
var n = r(d[0]),
  t = {
    notify: function () {}
  };
var s = function () {
  function s(n, s) {
    this.store = n, this.parentSub = s, this.unsubscribe = null, this.listeners = t, this.handleChangeWrapper = this.handleChangeWrapper.bind(this);
  }
  var u = s.prototype;
  return u.addNestedSub = function (n) {
    return this.trySubscribe(), this.listeners.subscribe(n);
  }, u.notifyNestedSubs = function () {
    this.listeners.notify();
  }, u.handleChangeWrapper = function () {
    this.onStateChange && this.onStateChange();
  }, u.isSubscribed = function () {
    return Boolean(this.unsubscribe);
  }, u.trySubscribe = function () {
    var t, s, u;
    this.unsubscribe || (this.unsubscribe = this.parentSub ? this.parentSub.addNestedSub(this.handleChangeWrapper) : this.store.subscribe(this.handleChangeWrapper), this.listeners = (t = (0, n.getBatch)(), s = null, u = null, {
      clear: function () {
        s = null, u = null;
      },
      notify: function () {
        t(function () {
          for (var n = s; n;) n.callback(), n = n.next;
        });
      },
      get: function () {
        for (var n = [], t = s; t;) n.push(t), t = t.next;
        return n;
      },
      subscribe: function (n) {
        var t = !0,
          h = u = {
            callback: n,
            next: null,
            prev: u
          };
        return h.prev ? h.prev.next = h : s = h, function () {
          t && null !== s && (t = !1, h.next ? h.next.prev = h.prev : u = h.prev, h.prev ? h.prev.next = h.next : s = h.next);
        };
      }
    }));
  }, u.tryUnsubscribe = function () {
    this.unsubscribe && (this.unsubscribe(), this.unsubscribe = null, this.listeners.clear(), this.listeners = t);
  }, s;
}();
e.default = s;
}
