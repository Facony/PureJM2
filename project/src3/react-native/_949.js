/*!
 * module 949
 * deps: [1,58,947,946,871,950,863,951]
 */
export default function __module_949__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.mapNodeList = f, e.bindChildren = x, e.translateNode = N, e.translateDocument = function (t, n) {
  var o = new u.TDocumentCtor({
    context: n,
    styles: n.baseStyles,
    domNode: t
  });
  return x(o, t.children, n), o.parseChildren(), o;
};
var n = t(r(d[1])),
  o = r(d[2]),
  l = r(d[3]),
  s = r(d[4]),
  u = r(d[5]),
  p = r(d[6]),
  c = r(d[7]);
function f(t) {
  var n = t.nodeList,
    o = t.parent,
    l = t.parentStyles,
    s = t.params,
    u = [];
  for (var p in n) {
    var c = N({
      node: n[p],
      parentStyles: l,
      params: s,
      nodeIndex: Number(p),
      parent: o
    });
    c && u.push(c);
  }
  return u;
}
function x(t, n, o) {
  t.elementModel && t.elementModel.isOpaque || t.bindChildren(f({
    nodeList: n,
    parent: t,
    params: o
  }));
}
function T(t) {
  var u = t.node,
    f = t.nodeIndex,
    T = t.params,
    N = t.parent,
    y = t.parentStyles,
    h = u.tagName,
    v = {
      nodeIndex: f,
      parentStyles: y,
      context: T,
      domNode: u,
      parent: N
    },
    C = T.modelRegistry.getElementModelFromTagName(h);
  if (!C) return new c.TEmptyCtor((0, n.default)({}, v, {
    isUnregistered: !0,
    elementModel: C,
    domNode: u
  }));
  if (C.isTranslatableTextual()) {
    if (1 === u.children.length) {
      var M = u.children[0];
      if ((0, p.isDomText)(M)) return new o.TTextCtor((0, n.default)({}, v, {
        elementModel: C,
        textNode: M,
        domNode: u
      }));
    } else if (0 === u.children.length) return new o.TTextCtor((0, n.default)({}, v, {
      elementModel: C,
      domNode: u,
      textNode: new p.Text('')
    }));
    var w = new l.TPhrasingCtor((0, n.default)({}, v, {
      domNode: u,
      elementModel: C
    }));
    return x(w, u.children, T), w;
  }
  if (C.isTranslatableBlock()) {
    var S = new s.TBlockCtor((0, n.default)({}, v, {
      elementModel: C,
      parentStyles: y,
      domNode: u
    }));
    return x(S, u.children, T), S;
  }
  return new c.TEmptyCtor((0, n.default)({}, v, {
    isUnregistered: !1,
    elementModel: C,
    domNode: u
  }));
}
function N(t) {
  var n = t.node,
    l = t.parentStyles,
    s = t.params,
    u = t.nodeIndex,
    c = t.parent;
  return (0, p.isDomText)(n) ? new o.TTextCtor({
    textNode: n,
    context: s,
    parentStyles: l,
    domNode: null,
    elementModel: null,
    nodeIndex: u,
    parent: c
  }) : (0, p.isDomElement)(n) ? T({
    node: n,
    parentStyles: l,
    params: s,
    nodeIndex: u,
    parent: c
  }) : null;
}

}
