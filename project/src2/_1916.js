/*!
 * module 1916
 * deps: [1,55,2,1887,1915]
 */
export default function __module_1916__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.renderContent = void 0;
var n = t(r(d[1])),
  u = r(d[2]),
  o = r(d[3]),
  c = t(r(d[4]));
e.renderContent = function (t) {
  return n.default.createElement(u.View, {
    style: c.default.content
  }, t.cards.map(function (t, u, c) {
    return n.default.createElement(o.QuizCard, {
      data: t,
      num: u,
      key: t.question,
      cardsAmount: c.length
    });
  }));
};
}
