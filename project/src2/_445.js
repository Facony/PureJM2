/*!
 * module 445
 * deps: [1,58,446]
 */
export default function __module_445__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var u = t(r(d[1])),
  n = r(d[2]),
  o = {
    getStateForAction: function (t, o) {
      switch (o.type) {
        case 'SET_PARAMS':
          var s = o.source ? t.routes.findIndex(function (t) {
            return t.key === o.source;
          }) : t.index;
          return -1 === s ? null : (0, u.default)({}, t, {
            routes: t.routes.map(function (t, n) {
              return n === s ? (0, u.default)({}, t, {
                params: (0, u.default)({}, t.params, o.payload.params)
              }) : t;
            })
          });
        case 'RESET':
          var l = o.payload;
          return 0 === l.routes.length || l.routes.some(function (u) {
            return !t.routeNames.includes(u.name);
          }) ? null : !1 === l.stale ? t.routeNames.length !== l.routeNames.length || l.routeNames.some(function (u) {
            return !t.routeNames.includes(u);
          }) ? null : (0, u.default)({}, l, {
            routes: l.routes.map(function (t) {
              return t.key ? t : (0, u.default)({}, t, {
                key: t.name + "-" + (0, n.nanoid)()
              });
            })
          }) : l;
        default:
          return null;
      }
    },
    shouldActionChangeFocus: function (t) {
      return 'NAVIGATE' === t.type;
    }
  };
e.default = o;
}
