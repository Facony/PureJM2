/*!
 * module 894
 * deps: [895,899,900,903,902,904,905,906,907,908,910,911,914,915,916,917,909,901]
 */
export default function __module_894__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (W) {
  return {
    background: new N.ShortCSSToReactNativeValidator({
      config: W,
      model: x,
      propertyName: 'background'
    }),
    border: new N.ShortCSSToReactNativeValidator({
      config: W,
      model: x,
      propertyName: 'border'
    }),
    borderRadius: new L.ShortCardinalCSSpropertyValidator({
      config: W,
      model: x,
      propertyName: 'borderRadius'
    }, {
      top: 'borderTopLeftRadius',
      right: 'borderTopRightRadius',
      bottom: 'borderBottomRightRadius',
      left: 'borderBottomLeftRadius'
    }),
    borderColor: new L.ShortCardinalCSSpropertyValidator({
      config: W,
      model: x,
      propertyName: 'borderColor'
    }, {
      top: 'borderTopColor',
      right: 'borderRightColor',
      bottom: 'borderBottomColor',
      left: 'borderLeftColor'
    }),
    borderStyle: new f.LongBorderStyleCSSPropertyValidator({
      config: W,
      model: x,
      propertyName: 'borderStyle'
    }, ['solid', 'dotted', 'dashed']),
    borderWidth: new L.ShortCardinalCSSpropertyValidator({
      config: W,
      propertyName: 'borderWidth',
      model: x
    }, {
      top: 'borderTopWidth',
      right: 'borderRightWidth',
      bottom: 'borderBottomWidth',
      left: 'borderLeftWidth'
    }),
    flex: new w.ShortFlexCSSPropertyValidator({
      config: W,
      propertyName: 'flex',
      model: x
    }),
    flexFlow: new N.ShortCSSToReactNativeValidator({
      config: W,
      model: x,
      propertyName: 'flexFlow'
    }),
    font: new h.ShortFontCSSValidator({
      config: W,
      model: z,
      propertyName: 'font'
    }),
    margin: new L.ShortCardinalCSSpropertyValidator({
      config: W,
      model: x,
      propertyName: 'margin'
    }, {
      top: 'marginTop',
      right: 'marginRight',
      bottom: 'marginBottom',
      left: 'marginLeft'
    }),
    objectFit: new c.LongEnumerationCSSPropertyValidator({
      config: W,
      model: v,
      propertyName: 'objectFit'
    }, ['fill', 'contain', 'cover', 'none', 'scale-down']),
    padding: new L.ShortCardinalCSSpropertyValidator({
      config: W,
      model: x,
      propertyName: 'padding'
    }, {
      top: 'paddingTop',
      right: 'paddingRight',
      bottom: 'paddingBottom',
      left: 'paddingLeft'
    }),
    marginHorizontal: new V.ShortDualNativepropertyValidator({
      config: W,
      model: x,
      propertyName: 'marginHorizontal'
    }, ['marginLeft', 'marginRight']),
    marginVertical: new V.ShortDualNativepropertyValidator({
      config: W,
      model: x,
      propertyName: 'marginVertical'
    }, ['marginTop', 'marginBottom']),
    paddingHorizontal: new V.ShortDualNativepropertyValidator({
      config: W,
      model: x,
      propertyName: 'paddingHorizontal'
    }, ['paddingLeft', 'paddingRight']),
    paddingVertical: new V.ShortDualNativepropertyValidator({
      config: W,
      model: x,
      propertyName: 'paddingVertical'
    }, ['paddingTop', 'paddingBottom']),
    textDecoration: new N.ShortCSSToReactNativeValidator({
      config: W,
      model: T,
      propertyName: 'textDecoration'
    }),
    textDecorationColor: new C.LongColorCSSPropertyValidator({
      config: W,
      propertyName: 'textDecorationColor',
      model: T
    }),
    textDecorationLine: new c.LongEnumerationCSSPropertyValidator({
      config: W,
      model: T,
      propertyName: 'textDecorationLine'
    }, ['none', 'underline', 'line-through', 'underline line-through']),
    textDecorationStyle: new c.LongEnumerationCSSPropertyValidator({
      config: W,
      model: T,
      propertyName: 'textDecorationStyle'
    }, ['solid', 'double', 'dotted', 'dashed']),
    color: new C.LongColorCSSPropertyValidator({
      config: W,
      propertyName: 'color',
      model: z
    }),
    fontFamily: new o.LongFontFamilyPropertyValidator({
      config: W,
      propertyName: 'fontFamily',
      model: z
    }),
    fontSize: new l.LongFontSizeCSSValidator({
      config: W,
      propertyName: 'fontSize',
      model: z
    }),
    fontStyle: new c.LongEnumerationCSSPropertyValidator({
      config: W,
      model: z,
      propertyName: 'fontStyle'
    }, ['normal', 'italic']),
    fontVariant: new y.LongEnumerationListCSSPropertyValidator({
      config: W,
      model: z,
      propertyName: 'fontVariant'
    }, ['small-caps', 'oldstyle-nums', 'lining-nums', 'tabular-nums', 'proportional-nums']),
    fontWeight: new c.LongEnumerationCSSPropertyValidator({
      config: W,
      model: z,
      propertyName: 'fontWeight'
    }, ['normal', 'bold', '100', '200', '300', '400', '500', '600', '700', '800', '900']),
    letterSpacing: new p.LongSizeCSSPropertyValidator({
      config: W,
      propertyName: 'letterSpacing',
      model: z
    }),
    lineHeight: new u.LongNonPercentSizeCSSPropertyValidator({
      config: W,
      propertyName: 'lineHeight',
      model: z
    }),
    textAlign: new c.LongEnumerationCSSPropertyValidator({
      config: W,
      model: z,
      propertyName: 'textAlign'
    }, ['auto', 'left', 'right', 'center', 'justify']),
    textTransform: new c.LongEnumerationCSSPropertyValidator({
      config: W,
      model: z,
      propertyName: 'textTransform'
    }, ['none', 'capitalize', 'uppercase', 'lowercase']),
    whiteSpace: new c.LongEnumerationCSSPropertyValidator({
      config: W,
      model: B,
      propertyName: 'whiteSpace'
    }, ['normal', 'pre']),
    listStyleType: new s.LongForgivingCSSPropertyValidator({
      config: W,
      model: B,
      propertyName: 'listStyleType'
    }),
    alignContent: new c.LongEnumerationCSSPropertyValidator({
      config: W,
      model: x,
      propertyName: 'alignContent'
    }, ['flex-start', 'flex-end', 'center', 'stretch', 'space-between', 'space-around']),
    alignItems: new c.LongEnumerationCSSPropertyValidator({
      config: W,
      model: x,
      propertyName: 'alignItems'
    }, ['flex-start', 'flex-end', 'center', 'stretch', 'baseline']),
    alignSelf: new c.LongEnumerationCSSPropertyValidator({
      config: W,
      model: x,
      propertyName: 'alignSelf'
    }, ['auto', 'flex-start', 'flex-end', 'center', 'stretch', 'baseline']),
    aspectRatio: new S.LongAspectRatioPropertyValidator({
      config: W,
      model: x,
      propertyName: 'aspectRatio'
    }),
    bottom: new p.LongSizeCSSPropertyValidator({
      config: W,
      propertyName: 'bottom',
      model: x
    }),
    display: new c.LongEnumerationCSSPropertyValidator({
      config: W,
      model: x,
      propertyName: 'display'
    }, ['flex', 'none']),
    flexBasis: new p.LongSizeCSSPropertyValidator({
      config: W,
      propertyName: 'flexBasis',
      model: x
    }),
    flexDirection: new c.LongEnumerationCSSPropertyValidator({
      config: W,
      model: x,
      propertyName: 'flexDirection'
    }, ['row', 'column', 'row-reverse', 'column-reverse']),
    flexGrow: new t.LongFloatNumberCSSPropertyValidator({
      config: W,
      propertyName: 'flexGrow',
      model: x
    }),
    flexShrink: new t.LongFloatNumberCSSPropertyValidator({
      config: W,
      propertyName: 'flexShrink',
      model: x
    }),
    flexWrap: new c.LongEnumerationCSSPropertyValidator({
      config: W,
      model: x,
      propertyName: 'flexWrap'
    }, ['wrap', 'nowrap', 'wrap-reverse']),
    justifyContent: new c.LongEnumerationCSSPropertyValidator({
      config: W,
      model: x,
      propertyName: 'justifyContent'
    }, ['flex-start', 'flex-end', 'center', 'space-between', 'space-around', 'space-evenly']),
    left: new p.LongSizeCSSPropertyValidator({
      config: W,
      propertyName: 'left',
      model: x
    }),
    position: new c.LongEnumerationCSSPropertyValidator({
      config: W,
      model: R,
      propertyName: 'position'
    }, ['absolute', 'relative']),
    right: new p.LongSizeCSSPropertyValidator({
      config: W,
      propertyName: 'right',
      model: x
    }),
    top: new p.LongSizeCSSPropertyValidator({
      config: W,
      model: x,
      propertyName: 'top'
    }),
    backfaceVisibility: new c.LongEnumerationCSSPropertyValidator({
      config: W,
      model: x,
      propertyName: 'backfaceVisibility'
    }, ['visible', 'hidden']),
    backgroundColor: new C.LongColorCSSPropertyValidator({
      config: W,
      propertyName: 'backgroundColor',
      model: x
    }),
    borderBottomColor: new C.LongColorCSSPropertyValidator({
      config: W,
      propertyName: 'borderBottomColor',
      model: x
    }),
    borderBottomLeftRadius: new u.LongNonPercentSizeCSSPropertyValidator({
      config: W,
      propertyName: 'borderBottomLeftRadius',
      model: x
    }),
    borderBottomRightRadius: new u.LongNonPercentSizeCSSPropertyValidator({
      config: W,
      propertyName: 'borderBottomRightRadius',
      model: x
    }),
    borderBottomWidth: new n.LongBorderWidthCSSPropertyValidator({
      config: W,
      propertyName: 'borderBottomWidth',
      model: x
    }),
    borderLeftColor: new C.LongColorCSSPropertyValidator({
      config: W,
      propertyName: 'borderLeftColor',
      model: x
    }),
    borderLeftWidth: new n.LongBorderWidthCSSPropertyValidator({
      config: W,
      propertyName: 'borderLeftWidth',
      model: x
    }),
    borderRightColor: new C.LongColorCSSPropertyValidator({
      config: W,
      propertyName: 'borderRightColor',
      model: x
    }),
    borderRightWidth: new n.LongBorderWidthCSSPropertyValidator({
      config: W,
      propertyName: 'borderRightWidth',
      model: x
    }),
    borderTopColor: new C.LongColorCSSPropertyValidator({
      config: W,
      propertyName: 'borderTopColor',
      model: x
    }),
    borderTopLeftRadius: new u.LongNonPercentSizeCSSPropertyValidator({
      config: W,
      propertyName: 'borderTopLeftRadius',
      model: x
    }),
    borderTopRightRadius: new u.LongNonPercentSizeCSSPropertyValidator({
      config: W,
      propertyName: 'borderTopRightRadius',
      model: x
    }),
    borderTopWidth: new n.LongBorderWidthCSSPropertyValidator({
      config: W,
      propertyName: 'borderTopWidth',
      model: x
    }),
    height: new p.LongSizeCSSPropertyValidator({
      config: W,
      propertyName: 'height',
      model: x
    }),
    marginBottom: new p.LongSizeCSSPropertyValidator({
      config: W,
      propertyName: 'marginBottom',
      model: x
    }),
    marginLeft: new p.LongSizeCSSPropertyValidator({
      config: W,
      propertyName: 'marginLeft',
      model: x
    }),
    marginRight: new p.LongSizeCSSPropertyValidator({
      config: W,
      propertyName: 'marginRight',
      model: x
    }),
    marginTop: new p.LongSizeCSSPropertyValidator({
      config: W,
      propertyName: 'marginTop',
      model: x
    }),
    maxHeight: new p.LongSizeCSSPropertyValidator({
      config: W,
      propertyName: 'maxHeight',
      model: x
    }),
    maxWidth: new p.LongSizeCSSPropertyValidator({
      config: W,
      propertyName: 'maxWidth',
      model: x
    }),
    minHeight: new p.LongSizeCSSPropertyValidator({
      config: W,
      propertyName: 'minHeight',
      model: x
    }),
    minWidth: new p.LongSizeCSSPropertyValidator({
      config: W,
      propertyName: 'minWidth',
      model: x
    }),
    opacity: new t.LongFloatNumberCSSPropertyValidator({
      config: W,
      propertyName: 'opacity',
      model: x
    }),
    paddingBottom: new p.LongSizeCSSPropertyValidator({
      config: W,
      propertyName: 'paddingBottom',
      model: x
    }),
    paddingLeft: new p.LongSizeCSSPropertyValidator({
      config: W,
      propertyName: 'paddingLeft',
      model: x
    }),
    paddingRight: new p.LongSizeCSSPropertyValidator({
      config: W,
      propertyName: 'paddingRight',
      model: x
    }),
    paddingTop: new p.LongSizeCSSPropertyValidator({
      config: W,
      propertyName: 'paddingTop',
      model: x
    }),
    transform: new b.LongCSSToReactNativeValidator({
      config: W,
      propertyName: 'transform',
      model: x
    }),
    width: new p.LongSizeCSSPropertyValidator({
      config: W,
      propertyName: 'width',
      model: x
    }),
    zIndex: new t.LongFloatNumberCSSPropertyValidator({
      config: W,
      propertyName: 'zIndex',
      model: x
    }),
    direction: new c.LongEnumerationCSSPropertyValidator({
      config: W,
      model: P,
      propertyName: 'direction'
    }, ['auto', 'ltr', 'rtl'])
  };
};
var o = r(d[0]),
  t = r(d[1]),
  n = r(d[2]),
  l = r(d[3]),
  p = r(d[4]),
  S = r(d[5]),
  y = r(d[6]),
  f = r(d[7]),
  c = r(d[8]),
  C = r(d[9]),
  h = r(d[10]),
  N = r(d[11]),
  w = r(d[12]),
  b = r(d[13]),
  L = r(d[14]),
  V = r(d[15]),
  s = r(d[16]),
  u = r(d[17]),
  P = {
    inheritable: !0,
    native: !0,
    translatable: !0,
    display: 'block'
  },
  x = {
    inheritable: !1,
    native: !0,
    translatable: !0,
    display: 'block'
  },
  R = {
    inheritable: !1,
    native: !0,
    translatable: !1,
    display: 'block'
  },
  z = {
    inheritable: !0,
    native: !0,
    translatable: !0,
    display: 'text'
  },
  T = {
    inheritable: !1,
    native: !0,
    translatable: !0,
    display: 'text'
  },
  B = {
    inheritable: !0,
    native: !1,
    translatable: !1,
    display: 'text'
  },
  v = {
    inheritable: !1,
    native: !1,
    translatable: !1,
    display: 'block'
  };

}
