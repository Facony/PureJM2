/*!
 * module 863
 * deps: [864,865]
 */
export default function __module_863__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.isDomText = function (t) {
  return t && t.type === n.Text;
}, e.isDomElement = function (t) {
  return t && t.type === n.Tag;
}, Object.defineProperty(e, "Text", {
  enumerable: !0,
  get: function () {
    return t.Text;
  }
}), Object.defineProperty(e, "Element", {
  enumerable: !0,
  get: function () {
    return t.Element;
  }
}), Object.defineProperty(e, "Node", {
  enumerable: !0,
  get: function () {
    return t.Node;
  }
}), Object.defineProperty(e, "Document", {
  enumerable: !0,
  get: function () {
    return t.Document;
  }
}), Object.defineProperty(e, "NodeWithChildren", {
  enumerable: !0,
  get: function () {
    return t.NodeWithChildren;
  }
});
var t = r(d[0]),
  n = r(d[1]);

}
