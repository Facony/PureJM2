/*!
 * module 1455
 * deps: [1456,2,1458]
 */
export default function __module_1455__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var t,
  o = r(d[0]),
  n = (t = o) && t.__esModule ? t : {
    default: t
  },
  f = r(d[1]),
  l = r(d[2]);
var b = f.Dimensions.get('window').height,
  s = f.Dimensions.get('window').width,
  S = f.Platform.OS,
  u = S === l.PLATFORM.IOS && (812 === b || 812 === s || 896 === b || 896 === s);
e.default = {
  platformStyle: void 0,
  platform: S,
  accordionBorderColor: '#d3d3d3',
  accordionContentPadding: 10,
  accordionIconFontSize: 18,
  contentStyle: '#f5f4f5',
  expandedIconStyle: '#000',
  headerStyle: '#edebed',
  iconStyle: '#000',
  elevation: 4,
  containerTouchableBackgroundColor: 'rgba(0,0,0,0.4)',
  innerTouchableBackgroundColor: '#fff',
  listItemHeight: 50,
  listItemBorderColor: 'transparent',
  marginHorizontal: -15,
  marginLeft: 14,
  marginTop: 15,
  minHeight: 56,
  padding: 15,
  touchableTextColor: '#757575',
  androidRipple: !0,
  androidRippleColor: 'rgba(256, 256, 256, 0.3)',
  androidRippleColorDark: 'rgba(0, 0, 0, 0.15)',
  buttonUppercaseAndroidText: !0,
  badgeBg: '#ED1727',
  badgeColor: '#fff',
  badgePadding: S === l.PLATFORM.IOS ? 3 : 0,
  buttonFontFamily: S === l.PLATFORM.IOS ? 'System' : 'Roboto_medium',
  buttonDisabledBg: '#b5b5b5',
  buttonPadding: 6,
  buttonDefaultActiveOpacity: .5,
  buttonDefaultFlex: 1,
  buttonDefaultBorderRadius: 2,
  buttonDefaultBorderWidth: 1,
  get buttonPrimaryBg() {
    return this.brandPrimary;
  },
  get buttonPrimaryColor() {
    return this.inverseTextColor;
  },
  get buttonInfoBg() {
    return this.brandInfo;
  },
  get buttonInfoColor() {
    return this.inverseTextColor;
  },
  get buttonSuccessBg() {
    return this.brandSuccess;
  },
  get buttonSuccessColor() {
    return this.inverseTextColor;
  },
  get buttonDangerBg() {
    return this.brandDanger;
  },
  get buttonDangerColor() {
    return this.inverseTextColor;
  },
  get buttonWarningBg() {
    return this.brandWarning;
  },
  get buttonWarningColor() {
    return this.inverseTextColor;
  },
  get buttonTextSize() {
    return S === l.PLATFORM.IOS ? 1.1 * this.fontSizeBase : this.fontSizeBase - 1;
  },
  get buttonTextSizeLarge() {
    return 1.5 * this.fontSizeBase;
  },
  get buttonTextSizeSmall() {
    return .8 * this.fontSizeBase;
  },
  get borderRadiusLarge() {
    return 3.8 * this.fontSizeBase;
  },
  get iconSizeLarge() {
    return 1.5 * this.iconFontSize;
  },
  get iconSizeSmall() {
    return .6 * this.iconFontSize;
  },
  cardDefaultBg: '#fff',
  cardBorderColor: '#ccc',
  cardBorderRadius: 2,
  cardItemPadding: S === l.PLATFORM.IOS ? 10 : 12,
  CheckboxRadius: S === l.PLATFORM.IOS ? 13 : 0,
  CheckboxBorderWidth: S === l.PLATFORM.IOS ? 1 : 2,
  CheckboxPaddingLeft: S === l.PLATFORM.IOS ? 4 : 2,
  CheckboxPaddingBottom: S === l.PLATFORM.IOS ? 0 : 5,
  CheckboxIconSize: S === l.PLATFORM.IOS ? 21 : 16,
  CheckboxIconMarginTop: S === l.PLATFORM.IOS ? void 0 : 1,
  CheckboxFontSize: S === l.PLATFORM.IOS ? 25.555555555555554 : 17,
  checkboxBgColor: '#039BE5',
  checkboxSize: 20,
  checkboxTickColor: '#fff',
  checkboxDefaultColor: 'transparent',
  checkboxTextShadowRadius: 0,
  brandPrimary: S === l.PLATFORM.IOS ? '#007aff' : '#3F51B5',
  brandInfo: '#62B1F6',
  brandSuccess: '#5cb85c',
  brandDanger: '#d9534f',
  brandWarning: '#f0ad4e',
  brandDark: '#000',
  brandLight: '#a9a9a9',
  containerBgColor: '#fff',
  datePickerFlex: 1,
  datePickerPadding: 10,
  datePickerTextColor: '#000',
  datePickerBg: 'transparent',
  fabBackgroundColor: 'blue',
  fabBorderRadius: 28,
  fabBottom: 0,
  fabButtonBorderRadius: 20,
  fabButtonHeight: 40,
  fabButtonLeft: 7,
  fabButtonMarginBottom: 10,
  fabContainerBottom: 20,
  fabDefaultPosition: 20,
  fabElevation: 4,
  fabIconColor: '#fff',
  fabIconSize: 24,
  fabShadowColor: '#000',
  fabShadowOffsetHeight: 2,
  fabShadowOffsetWidth: 0,
  fabShadowOpacity: .4,
  fabShadowRadius: 2,
  fabWidth: 56,
  DefaultFontSize: 16,
  fontFamily: S === l.PLATFORM.IOS ? 'System' : 'Roboto',
  fontSizeBase: 15,
  get fontSizeH1() {
    return 1.8 * this.fontSizeBase;
  },
  get fontSizeH2() {
    return 1.6 * this.fontSizeBase;
  },
  get fontSizeH3() {
    return 1.4 * this.fontSizeBase;
  },
  footerHeight: 55,
  footerDefaultBg: S === l.PLATFORM.IOS ? '#F8F8F8' : '#3F51B5',
  footerPaddingBottom: 0,
  tabBarTextColor: S === l.PLATFORM.IOS ? '#6b6b6b' : '#b3c7f9',
  tabBarTextSize: S === l.PLATFORM.IOS ? 14 : 11,
  activeTab: S === l.PLATFORM.IOS ? '#007aff' : '#fff',
  sTabBarActiveTextColor: '#007aff',
  tabBarActiveTextColor: S === l.PLATFORM.IOS ? '#007aff' : '#fff',
  tabActiveBgColor: S === l.PLATFORM.IOS ? '#cde1f9' : '#3F51B5',
  toolbarBtnColor: S === l.PLATFORM.IOS ? '#007aff' : '#fff',
  toolbarDefaultBg: S === l.PLATFORM.IOS ? '#F8F8F8' : '#3F51B5',
  toolbarHeight: S === l.PLATFORM.IOS ? 64 : 56,
  toolbarSearchIconSize: S === l.PLATFORM.IOS ? 20 : 23,
  toolbarInputColor: S === l.PLATFORM.IOS ? '#CECDD2' : '#fff',
  searchBarHeight: S === l.PLATFORM.IOS ? 30 : 40,
  searchBarInputHeight: S === l.PLATFORM.IOS ? 30 : 50,
  toolbarBtnTextColor: S === l.PLATFORM.IOS ? '#007aff' : '#fff',
  toolbarDefaultBorder: S === l.PLATFORM.IOS ? '#a7a6ab' : '#3F51B5',
  iosStatusbar: S === l.PLATFORM.IOS ? 'dark-content' : 'light-content',
  get statusBarColor() {
    return (0, n.default)(this.toolbarDefaultBg).darken(.2).hex();
  },
  get darkenHeader() {
    return (0, n.default)(this.tabBgColor).darken(.03).hex();
  },
  iconFamily: 'Ionicons',
  iconFontSize: S === l.PLATFORM.IOS ? 30 : 28,
  iconHeaderSize: S === l.PLATFORM.IOS ? 33 : 24,
  inputFontSize: 17,
  inputBorderColor: '#D9D5DC',
  inputSuccessBorderColor: '#2b8339',
  inputErrorBorderColor: '#ed2f2f',
  inputHeightBase: 50,
  get inputColor() {
    return this.textColor;
  },
  get inputColorPlaceholder() {
    return '#575757';
  },
  buttonLineHeight: 19,
  lineHeightH1: 32,
  lineHeightH2: 27,
  lineHeightH3: 25,
  lineHeight: S === l.PLATFORM.IOS ? 20 : 24,
  listItemSelected: S === l.PLATFORM.IOS ? '#007aff' : '#3F51B5',
  listBg: 'transparent',
  listBorderColor: '#c9c9c9',
  listDividerBg: '#f4f4f4',
  listBtnUnderlayColor: '#DDD',
  listItemPadding: S === l.PLATFORM.IOS ? 10 : 12,
  listNoteColor: '#808080',
  listNoteSize: 13,
  defaultProgressColor: '#E4202D',
  inverseProgressColor: '#1A191B',
  radioBtnSize: S === l.PLATFORM.IOS ? 25 : 23,
  radioSelectedColorAndroid: '#3F51B5',
  radioBtnLineHeight: S === l.PLATFORM.IOS ? 29 : 24,
  get radioColor() {
    return this.brandPrimary;
  },
  segmentBackgroundColor: S === l.PLATFORM.IOS ? '#F8F8F8' : '#3F51B5',
  segmentActiveBackgroundColor: S === l.PLATFORM.IOS ? '#007aff' : '#fff',
  segmentTextColor: S === l.PLATFORM.IOS ? '#007aff' : '#fff',
  segmentActiveTextColor: S === l.PLATFORM.IOS ? '#fff' : '#3F51B5',
  segmentBorderColor: S === l.PLATFORM.IOS ? '#007aff' : '#fff',
  segmentBorderColorMain: S === l.PLATFORM.IOS ? '#a7a6ab' : '#3F51B5',
  defaultSpinnerColor: '#45D56E',
  inverseSpinnerColor: '#1A191B',
  tabBarDisabledTextColor: '#BDBDBD',
  tabDefaultBg: S === l.PLATFORM.IOS ? '#F8F8F8' : '#3F51B5',
  topTabBarTextColor: S === l.PLATFORM.IOS ? '#6b6b6b' : '#b3c7f9',
  topTabBarActiveTextColor: S === l.PLATFORM.IOS ? '#007aff' : '#fff',
  topTabBarBorderColor: S === l.PLATFORM.IOS ? '#a7a6ab' : '#fff',
  topTabBarActiveBorderColor: S === l.PLATFORM.IOS ? '#007aff' : '#fff',
  tabBgColor: '#F8F8F8',
  tabFontSize: 15,
  textColor: '#000',
  inverseTextColor: '#fff',
  noteFontSize: 14,
  get defaultTextColor() {
    return this.textColor;
  },
  titleFontfamily: S === l.PLATFORM.IOS ? 'System' : 'Roboto_medium',
  titleFontSize: S === l.PLATFORM.IOS ? 17 : 19,
  subTitleFontSize: S === l.PLATFORM.IOS ? 11 : 14,
  subtitleColor: S === l.PLATFORM.IOS ? '#8e8e93' : '#FFF',
  titleFontColor: S === l.PLATFORM.IOS ? '#000' : '#FFF',
  borderRadiusBase: S === l.PLATFORM.IOS ? 5 : 2,
  borderWidth: 1 / f.PixelRatio.getPixelSizeForLayoutSize(1),
  contentPadding: 10,
  dropdownLinkColor: '#414142',
  inputLineHeight: 24,
  deviceWidth: s,
  deviceHeight: b,
  isIphoneX: u,
  inputGroupRoundedBorderRadius: 30,
  Inset: {
    portrait: {
      topInset: 24,
      leftInset: 0,
      rightInset: 0,
      bottomInset: 34
    },
    landscape: {
      topInset: 0,
      leftInset: 44,
      rightInset: 44,
      bottomInset: 21
    }
  }
};
}
