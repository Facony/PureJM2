/*!
 * module 879
 * deps: []
 */
export default function __module_879__(g,r,i,a,m,e,d) {
var o = "(".charCodeAt(0),
  t = ")".charCodeAt(0),
  c = "'".charCodeAt(0),
  l = '"'.charCodeAt(0),
  s = "\\".charCodeAt(0),
  h = "/".charCodeAt(0),
  n = ",".charCodeAt(0),
  u = ":".charCodeAt(0),
  f = "*".charCodeAt(0),
  p = "u".charCodeAt(0),
  A = "U".charCodeAt(0),
  C = "+".charCodeAt(0),
  v = /^[a-f0-9?-]+$/i;
m.exports = function (y) {
  for (var x, I, w, O, b, _, q, U, $, j = [], k = y, z = 0, B = k.charCodeAt(z), D = k.length, E = [{
      nodes: j
    }], F = 0, G = "", H = "", J = ""; z < D;) if (B <= 32) {
    x = z;
    do {
      x += 1, B = k.charCodeAt(x);
    } while (B <= 32);
    O = k.slice(z, x), w = j[j.length - 1], B === t && F ? J = O : w && "div" === w.type ? w.after = O : B === n || B === u || B === h && k.charCodeAt(x + 1) !== f && (!$ || $ && "function" === $.type && "calc" !== $.value) ? H = O : j.push({
      type: "space",
      sourceIndex: z,
      value: O
    }), z = x;
  } else if (B === c || B === l) {
    x = z, O = {
      type: "string",
      sourceIndex: z,
      quote: I = B === c ? "'" : '"'
    };
    do {
      if (b = !1, ~(x = k.indexOf(I, x + 1))) for (_ = x; k.charCodeAt(_ - 1) === s;) _ -= 1, b = !b;else x = (k += I).length - 1, O.unclosed = !0;
    } while (b);
    O.value = k.slice(z + 1, x), j.push(O), z = x + 1, B = k.charCodeAt(z);
  } else if (B === h && k.charCodeAt(z + 1) === f) O = {
    type: "comment",
    sourceIndex: z
  }, -1 === (x = k.indexOf("*/", z)) && (O.unclosed = !0, x = k.length), O.value = k.slice(z + 2, x), j.push(O), z = x + 2, B = k.charCodeAt(z);else if (B !== h && B !== f || !$ || "function" !== $.type || "calc" !== $.value) {
    if (B === h || B === n || B === u) O = k[z], j.push({
      type: "div",
      sourceIndex: z - H.length,
      value: O,
      before: H,
      after: ""
    }), H = "", z += 1, B = k.charCodeAt(z);else if (o === B) {
      x = z;
      do {
        x += 1, B = k.charCodeAt(x);
      } while (B <= 32);
      if (U = z, O = {
        type: "function",
        sourceIndex: z - G.length,
        value: G,
        before: k.slice(U + 1, x)
      }, z = x, "url" === G && B !== c && B !== l) {
        x -= 1;
        do {
          if (b = !1, ~(x = k.indexOf(")", x + 1))) for (_ = x; k.charCodeAt(_ - 1) === s;) _ -= 1, b = !b;else x = (k += ")").length - 1, O.unclosed = !0;
        } while (b);
        q = x;
        do {
          q -= 1, B = k.charCodeAt(q);
        } while (B <= 32);
        U < q ? (O.nodes = z !== q + 1 ? [{
          type: "word",
          sourceIndex: z,
          value: k.slice(z, q + 1)
        }] : [], O.unclosed && q + 1 !== x ? (O.after = "", O.nodes.push({
          type: "space",
          sourceIndex: q + 1,
          value: k.slice(q + 1, x)
        })) : O.after = k.slice(q + 1, x)) : (O.after = "", O.nodes = []), z = x + 1, B = k.charCodeAt(z), j.push(O);
      } else F += 1, O.after = "", j.push(O), E.push(O), j = O.nodes = [], $ = O;
      G = "";
    } else if (t === B && F) z += 1, B = k.charCodeAt(z), $.after = J, J = "", F -= 1, E.pop(), j = ($ = E[F]).nodes;else {
      x = z;
      do {
        B === s && (x += 1), x += 1, B = k.charCodeAt(x);
      } while (x < D && !(B <= 32 || B === c || B === l || B === n || B === u || B === h || B === o || B === f && $ && "function" === $.type && "calc" === $.value || B === h && "function" === $.type && "calc" === $.value || B === t && F));
      O = k.slice(z, x), o === B ? G = O : p !== O.charCodeAt(0) && A !== O.charCodeAt(0) || C !== O.charCodeAt(1) || !v.test(O.slice(2)) ? j.push({
        type: "word",
        sourceIndex: z,
        value: O
      }) : j.push({
        type: "unicode-range",
        sourceIndex: z,
        value: O
      }), z = x;
    }
  } else O = k[z], j.push({
    type: "word",
    sourceIndex: z - H.length,
    value: O
  }), z += 1, B = k.charCodeAt(z);
  for (z = E.length - 1; z; z -= 1) E[z].unclosed = !0;
  return E[0].nodes;
};

}
