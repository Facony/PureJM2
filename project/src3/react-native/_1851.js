/*!
 * module 1851
 * deps: [1837]
 */
export default function __module_1851__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = e.isTag = t.isTag;
e.testElement = function (t, u) {
  for (var f in t) if (t.hasOwnProperty(f)) {
    if ("tag_name" === f) {
      if (!n(u) || !t.tag_name(u.name)) return !1;
    } else if ("tag_type" === f) {
      if (!t.tag_type(u.type)) return !1;
    } else if ("tag_contains" === f) {
      if (n(u) || !t.tag_contains(u.data)) return !1;
    } else if (!u.attribs || !t[f](u.attribs[f])) return !1;
  } else ;
  return !0;
};
var u = {
  tag_name: function (t) {
    return "function" == typeof t ? function (u) {
      return n(u) && t(u.name);
    } : "*" === t ? n : function (u) {
      return n(u) && u.name === t;
    };
  },
  tag_type: function (t) {
    return "function" == typeof t ? function (n) {
      return t(n.type);
    } : function (n) {
      return n.type === t;
    };
  },
  tag_contains: function (t) {
    return "function" == typeof t ? function (u) {
      return !n(u) && t(u.data);
    } : function (u) {
      return !n(u) && u.data === t;
    };
  }
};
function f(t, n) {
  return "function" == typeof n ? function (u) {
    return u.attribs && n(u.attribs[t]);
  } : function (u) {
    return u.attribs && u.attribs[t] === n;
  };
}
function o(t, n) {
  return function (u) {
    return t(u) || n(u);
  };
}
e.getElements = function (t, n, c, s) {
  var y = Object.keys(t).map(function (n) {
    var o = t[n];
    return n in u ? u[n](o) : f(n, o);
  });
  return 0 === y.length ? [] : this.filter(y.reduce(o), n, c, s);
}, e.getElementById = function (t, n, u) {
  return Array.isArray(n) || (n = [n]), this.findOne(f("id", t), n, !1 !== u);
}, e.getElementsByTagName = function (t, n, f, o) {
  return this.filter(u.tag_name(t), n, f, o);
}, e.getElementsByTagType = function (t, n, f, o) {
  return this.filter(u.tag_type(t), n, f, o);
};

}
