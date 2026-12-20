/*!
 * module 984
 * deps: [1,58,862,861]
 */
export default function __module_984__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var o = t(r(d[1])),
  l = t(r(d[2])),
  f = t(r(d[3])),
  u = {
    marginTop: '1em',
    marginBottom: '1em'
  },
  N = {
    textDecorationLine: 'line-through'
  },
  c = {
    fontStyle: 'italic'
  },
  n = {
    fontFamily: 'monospace'
  },
  s = {
    fontWeight: 'bold'
  },
  y = (0, o.default)({}, u, {
    marginLeft: 30,
    marginRight: 30
  }),
  v = {
    color: "#245dc1",
    textDecorationLine: 'underline',
    textDecorationColor: "#245dc1"
  },
  M = {
    borderLeftWidth: 2,
    borderLeftColor: "#CCC"
  },
  x = {
    textDecorationLine: 'underline',
    textDecorationStyle: 'dotted'
  },
  b = {
    textDecorationLine: 'underline',
    textDecorationStyle: 'solid'
  },
  p = (0, o.default)({}, u, {
    paddingLeft: 30
  }),
  S = (0, o.default)({
    whiteSpace: 'pre'
  }, n, u),
  A = {
    all: {
      accessibilityRole: 'header'
    }
  };
function U(t, l) {
  return (0, o.default)({
    fontSize: t,
    marginTop: l,
    marginBottom: l
  }, s);
}
var h = {
    address: f.default.fromNativeModel({
      category: 'sectioning',
      tagName: 'address',
      mixedUAStyles: c
    }),
    article: f.default.fromNativeModel({
      category: 'sectioning',
      tagName: 'article'
    }),
    aside: f.default.fromNativeModel({
      category: 'sectioning',
      tagName: 'aside'
    }),
    body: f.default.fromNativeModel({
      category: 'sectioning',
      tagName: 'body'
    }),
    footer: f.default.fromNativeModel({
      category: 'sectioning',
      tagName: 'footer'
    }),
    h1: f.default.fromNativeModel({
      category: 'sectioning',
      tagName: 'h1',
      mixedUAStyles: U('2em', '.67em'),
      reactNativeProps: A
    }),
    h2: f.default.fromNativeModel({
      category: 'sectioning',
      tagName: 'h2',
      mixedUAStyles: U('1.5em', '.83em'),
      reactNativeProps: A
    }),
    h3: f.default.fromNativeModel({
      category: 'sectioning',
      tagName: 'h3',
      mixedUAStyles: U('1.17em', '1em'),
      reactNativeProps: A
    }),
    h4: f.default.fromNativeModel({
      category: 'sectioning',
      tagName: 'h4',
      mixedUAStyles: U('1em', '1.33em'),
      reactNativeProps: A
    }),
    h5: f.default.fromNativeModel({
      category: 'sectioning',
      tagName: 'h5',
      mixedUAStyles: U('.83em', '1.67em'),
      reactNativeProps: A
    }),
    h6: f.default.fromNativeModel({
      category: 'sectioning',
      tagName: 'h6',
      mixedUAStyles: U('.67em', '2.33em'),
      reactNativeProps: A
    }),
    header: f.default.fromNativeModel({
      category: 'sectioning',
      tagName: 'header'
    }),
    hgroup: f.default.fromNativeModel({
      category: 'sectioning',
      tagName: 'hgroup'
    }),
    nav: f.default.fromNativeModel({
      category: 'sectioning',
      tagName: 'nav'
    }),
    section: f.default.fromNativeModel({
      category: 'sectioning',
      tagName: 'section'
    })
  },
  k = {
    area: f.default.fromNativeModel({
      tagName: 'area',
      category: 'untranslatable',
      isVoid: !0
    }),
    map: f.default.fromNativeModel({
      tagName: 'map',
      category: 'untranslatable'
    })
  },
  V = {
    accesskey: f.default.fromNativeModel({
      tagName: 'accesskey',
      category: 'untranslatable'
    }),
    caption: f.default.fromNativeModel({
      tagName: 'caption',
      category: 'untranslatable'
    }),
    col: f.default.fromNativeModel({
      tagName: 'col',
      category: 'untranslatable',
      isVoid: !0
    }),
    colgroup: f.default.fromNativeModel({
      tagName: 'colgroup',
      category: 'untranslatable'
    }),
    datalist: f.default.fromNativeModel({
      tagName: 'datalist',
      category: 'untranslatable'
    }),
    source: f.default.fromNativeModel({
      tagName: 'source',
      category: 'untranslatable',
      isVoid: !0
    }),
    track: f.default.fromNativeModel({
      tagName: 'track',
      category: 'untranslatable',
      isVoid: !0
    }),
    optgroup: f.default.fromNativeModel({
      tagName: 'optgroup',
      category: 'untranslatable'
    }),
    option: f.default.fromNativeModel({
      tagName: 'option',
      category: 'untranslatable'
    }),
    param: f.default.fromNativeModel({
      tagName: 'param',
      category: 'untranslatable',
      isVoid: !0
    })
  },
  L = {
    button: f.default.fromNativeModel({
      tagName: 'button',
      category: 'interactive'
    }),
    fieldset: f.default.fromNativeModel({
      tagName: 'fieldset',
      category: 'interactive'
    }),
    form: f.default.fromNativeModel({
      tagName: 'form',
      category: 'interactive'
    }),
    input: f.default.fromNativeModel({
      tagName: 'input',
      category: 'interactive',
      isVoid: !0
    }),
    label: f.default.fromNativeModel({
      tagName: 'label',
      category: 'interactive'
    }),
    legend: f.default.fromNativeModel({
      tagName: 'legend',
      category: 'interactive'
    }),
    meter: f.default.fromNativeModel({
      tagName: 'meter',
      category: 'interactive'
    }),
    progress: f.default.fromNativeModel({
      tagName: 'progress',
      category: 'interactive'
    }),
    select: f.default.fromNativeModel({
      tagName: 'select',
      category: 'interactive'
    }),
    details: f.default.fromNativeModel({
      tagName: 'details',
      category: 'interactive'
    }),
    dialog: f.default.fromNativeModel({
      tagName: 'dialog',
      category: 'interactive'
    }),
    output: f.default.fromNativeModel({
      tagName: 'output',
      category: 'interactive'
    }),
    summary: f.default.fromNativeModel({
      tagName: 'summary',
      category: 'interactive'
    }),
    textarea: f.default.fromNativeModel({
      tagName: 'textarea',
      category: 'interactive'
    })
  },
  C = {
    base: f.default.fromNativeModel({
      tagName: 'base',
      category: 'untranslatable',
      isVoid: !0
    }),
    head: f.default.fromNativeModel({
      tagName: 'head',
      category: 'untranslatable',
      isOpaque: !0
    }),
    link: f.default.fromNativeModel({
      tagName: 'link',
      category: 'untranslatable',
      isVoid: !0
    }),
    meta: f.default.fromNativeModel({
      tagName: 'meta',
      category: 'untranslatable',
      isVoid: !0
    }),
    title: f.default.fromNativeModel({
      tagName: 'title',
      category: 'untranslatable'
    })
  },
  D = (0, o.default)({}, V, L, k, C),
  P = {
    blockquote: f.default.fromNativeModel({
      tagName: 'blockquote',
      category: 'grouping',
      getUADynamicMixedStyles: function (t) {
        if ('cite' === t.attributes.type) return M;
      },
      mixedUAStyles: y
    }),
    dd: f.default.fromNativeModel({
      tagName: 'dd',
      category: 'grouping',
      mixedUAStyles: {
        marginLeft: 30
      }
    }),
    div: f.default.fromNativeModel({
      tagName: 'div',
      category: 'grouping'
    }),
    dl: f.default.fromNativeModel({
      tagName: 'dl',
      category: 'grouping',
      mixedUAStyles: u
    }),
    dt: f.default.fromNativeModel({
      tagName: 'dt',
      category: 'grouping',
      mixedUAStyles: s
    }),
    figcaption: f.default.fromNativeModel({
      tagName: 'figcaption',
      category: 'grouping',
      mixedUAStyles: (0, o.default)({}, c, {
        textAlign: 'center'
      })
    }),
    figure: f.default.fromNativeModel({
      tagName: 'figure',
      category: 'grouping',
      mixedUAStyles: y
    }),
    hr: f.default.fromNativeModel({
      tagName: 'hr',
      category: 'grouping',
      mixedUAStyles: (0, o.default)({
        marginLeft: 'auto',
        marginRight: 'auto',
        height: 1,
        width: '100%',
        backgroundColor: "#CCC"
      }, {
        marginTop: '.5em',
        marginBottom: '.5em'
      })
    }),
    li: f.default.fromNativeModel({
      tagName: 'li',
      category: 'grouping'
    }),
    main: f.default.fromNativeModel({
      tagName: 'main',
      category: 'grouping'
    }),
    menu: f.default.fromNativeModel({
      tagName: 'menu',
      category: 'grouping'
    }),
    ol: f.default.fromNativeModel({
      tagName: 'ol',
      category: 'grouping',
      mixedUAStyles: p,
      setMarkersForTNode: function (t, o) {
        t.olNestLevel = o.olNestLevel + 1;
      }
    }),
    p: f.default.fromNativeModel({
      tagName: 'p',
      category: 'grouping',
      mixedUAStyles: u
    }),
    pre: f.default.fromNativeModel({
      tagName: 'pre',
      category: 'grouping',
      mixedUAStyles: S
    }),
    xmp: f.default.fromNativeModel({
      tagName: 'xmp',
      category: 'grouping',
      mixedUAStyles: S
    }),
    listing: f.default.fromNativeModel({
      tagName: 'listing',
      category: 'grouping',
      mixedUAStyles: S
    }),
    plaintext: f.default.fromNativeModel({
      tagName: 'plaintext',
      category: 'grouping',
      mixedUAStyles: S
    }),
    ul: f.default.fromNativeModel({
      tagName: 'ul',
      category: 'grouping',
      mixedUAStyles: p,
      setMarkersForTNode: function (t, o) {
        t.ulNestLevel = o.ulNestLevel + 1;
      }
    }),
    dir: f.default.fromNativeModel({
      tagName: 'dir',
      category: 'grouping',
      mixedUAStyles: p
    })
  },
  q = {
    table: f.default.fromNativeModel({
      tagName: 'table',
      category: 'tabular'
    }),
    tbody: f.default.fromNativeModel({
      tagName: 'tbody',
      category: 'tabular'
    }),
    td: f.default.fromNativeModel({
      tagName: 'td',
      category: 'tabular',
      mixedUAStyles: {
        padding: 2,
        flex: 1
      }
    }),
    tfoot: f.default.fromNativeModel({
      tagName: 'tfoot',
      category: 'tabular'
    }),
    th: f.default.fromNativeModel({
      tagName: 'th',
      category: 'tabular',
      mixedUAStyles: {
        padding: 2,
        flex: 1,
        fontWeight: 'bold'
      }
    }),
    thead: f.default.fromNativeModel({
      tagName: 'thead',
      category: 'tabular'
    }),
    tr: f.default.fromNativeModel({
      tagName: 'tr',
      category: 'tabular',
      mixedUAStyles: {
        flexDirection: 'row',
        flexWrap: 'nowrap'
      }
    })
  },
  T = {
    img: f.default.fromNativeModel({
      tagName: 'img',
      category: 'embedded',
      isVoid: !0,
      reactNativeProps: {
        all: {
          accessibilityRole: 'image'
        }
      }
    }).extend({
      contentModel: l.default.block
    }),
    picture: f.default.fromNativeModel({
      tagName: 'picture',
      category: 'embedded',
      isOpaque: !1,
      isVoid: !1
    }).extend({
      contentModel: l.default.block
    })
  },
  w = {
    audio: f.default.fromNativeModel({
      tagName: 'audio',
      category: 'embedded',
      isVoid: !1
    }),
    canvas: f.default.fromNativeModel({
      tagName: 'canvas',
      category: 'embedded',
      isVoid: !1
    }),
    embed: f.default.fromNativeModel({
      tagName: 'embed',
      category: 'embedded',
      isVoid: !0
    }),
    iframe: f.default.fromNativeModel({
      tagName: 'iframe',
      category: 'embedded',
      isVoid: !0
    }),
    math: f.default.fromNativeModel({
      tagName: 'math',
      category: 'embedded',
      isVoid: !1,
      isOpaque: !0
    }),
    object: f.default.fromNativeModel({
      tagName: 'object',
      category: 'embedded',
      isVoid: !1
    }),
    svg: f.default.fromNativeModel({
      tagName: 'svg',
      category: 'embedded',
      isVoid: !1,
      isOpaque: !0
    }),
    video: f.default.fromNativeModel({
      tagName: 'video',
      category: 'embedded',
      isVoid: !1
    })
  },
  F = {
    ins: f.default.fromNativeModel({
      tagName: 'ins',
      category: 'edits',
      mixedUAStyles: b,
      setMarkersForTNode: function (t) {
        t.edits = 'ins';
      }
    }),
    del: f.default.fromNativeModel({
      tagName: 'del',
      category: 'edits',
      mixedUAStyles: N,
      setMarkersForTNode: function (t) {
        t.edits = 'del';
      }
    })
  },
  z = {
    em: f.default.fromNativeModel({
      tagName: 'em',
      category: 'textual',
      mixedUAStyles: c
    }),
    strong: f.default.fromNativeModel({
      tagName: 'strong',
      category: 'textual',
      mixedUAStyles: s
    }),
    small: f.default.fromNativeModel({
      tagName: 'small',
      category: 'textual',
      mixedUAStyles: {
        fontSize: 'smaller'
      }
    }),
    big: f.default.fromNativeModel({
      tagName: 'big',
      category: 'textual',
      mixedUAStyles: {
        fontSize: 'larger'
      }
    }),
    s: f.default.fromNativeModel({
      tagName: 's',
      category: 'textual',
      mixedUAStyles: N
    }),
    strike: f.default.fromNativeModel({
      tagName: 'strike',
      category: 'textual',
      mixedUAStyles: N
    }),
    cite: f.default.fromNativeModel({
      tagName: 'cite',
      category: 'textual',
      mixedUAStyles: c
    }),
    q: f.default.fromNativeModel({
      tagName: 'q',
      category: 'textual'
    }),
    dfn: f.default.fromNativeModel({
      tagName: 'dfn',
      category: 'textual',
      mixedUAStyles: c
    }),
    abbr: f.default.fromNativeModel({
      tagName: 'abbr',
      category: 'textual',
      mixedUAStyles: x
    }),
    acronym: f.default.fromNativeModel({
      tagName: 'acronym',
      category: 'textual',
      mixedUAStyles: x
    }),
    ruby: f.default.fromNativeModel({
      tagName: 'ruby',
      category: 'textual'
    }),
    rt: f.default.fromNativeModel({
      tagName: 'rt',
      category: 'textual'
    }),
    rp: f.default.fromNativeModel({
      tagName: 'rp',
      category: 'textual'
    }),
    data: f.default.fromNativeModel({
      tagName: 'data',
      category: 'textual'
    }),
    time: f.default.fromNativeModel({
      tagName: 'time',
      category: 'textual'
    }),
    code: f.default.fromNativeModel({
      tagName: 'code',
      category: 'textual',
      mixedUAStyles: n
    }),
    tt: f.default.fromNativeModel({
      tagName: 'tt',
      category: 'textual',
      mixedUAStyles: n
    }),
    var: f.default.fromNativeModel({
      tagName: 'var',
      category: 'textual',
      mixedUAStyles: c
    }),
    samp: f.default.fromNativeModel({
      tagName: 'samp',
      category: 'textual',
      mixedUAStyles: n
    }),
    kbd: f.default.fromNativeModel({
      tagName: 'kbd',
      category: 'textual',
      mixedUAStyles: n
    }),
    sub: f.default.fromNativeModel({
      tagName: 'sub',
      category: 'textual',
      mixedUAStyles: {
        textAlignVertical: 'bottom',
        fontSize: 'smaller'
      }
    }),
    sup: f.default.fromNativeModel({
      tagName: 'sup',
      category: 'textual',
      mixedUAStyles: {
        textAlignVertical: 'top',
        fontSize: 'smaller'
      }
    }),
    i: f.default.fromNativeModel({
      tagName: 'i',
      category: 'textual',
      mixedUAStyles: c
    }),
    b: f.default.fromNativeModel({
      tagName: 'b',
      category: 'textual'
    }),
    u: f.default.fromNativeModel({
      tagName: 'u',
      category: 'textual',
      mixedUAStyles: b
    }),
    mark: f.default.fromNativeModel({
      tagName: 'mark',
      category: 'textual',
      mixedUAStyles: {
        backgroundColor: 'yellow',
        color: 'black'
      }
    }),
    bdi: f.default.fromNativeModel({
      tagName: 'bdi',
      category: 'textual'
    }),
    bdo: f.default.fromNativeModel({
      tagName: 'bdo',
      category: 'textual'
    }),
    span: f.default.fromNativeModel({
      tagName: 'span',
      category: 'textual'
    }),
    br: f.default.fromNativeModel({
      tagName: 'br',
      category: 'textual',
      isVoid: !0
    }),
    wbr: f.default.fromNativeModel({
      tagName: 'wbr',
      category: 'textual',
      isVoid: !0
    })
  },
  O = (0, o.default)({
    a: f.default.fromNativeModel({
      tagName: 'a',
      category: 'anchor',
      getUADynamicMixedStyles: function (t) {
        if ('string' == typeof t.attributes.href) return v;
      },
      setMarkersForTNode: function (t) {
        t.anchor = !0;
      },
      reactNativeProps: {
        all: {
          accessible: !0,
          accessibilityRole: 'link'
        }
      }
    })
  }, z, F, T, w, q, P, h, L, D);
e.default = O;
}
