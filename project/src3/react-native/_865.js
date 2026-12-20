/*!
 * module 865
 * deps: []
 */
export default function __module_865__(g,r,i,a,m,e,d) {
"use strict";

var t;
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.Doctype = e.CDATA = e.Tag = e.Style = e.Script = e.Comment = e.Directive = e.Text = e.Root = e.isTag = e.ElementType = void 0, function (t) {
  t.Root = "root", t.Text = "text", t.Directive = "directive", t.Comment = "comment", t.Script = "script", t.Style = "style", t.Tag = "tag", t.CDATA = "cdata", t.Doctype = "doctype";
}(t = e.ElementType || (e.ElementType = {})), e.isTag = function (o) {
  return o.type === t.Tag || o.type === t.Script || o.type === t.Style;
}, e.Root = t.Root, e.Text = t.Text, e.Directive = t.Directive, e.Comment = t.Comment, e.Script = t.Script, e.Style = t.Style, e.Tag = t.Tag, e.CDATA = t.CDATA, e.Doctype = t.Doctype;
}
