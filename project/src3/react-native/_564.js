/*!
 * module 564
 * deps: [1,544]
 */
export default function __module_564__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.ViewSearchResults = e.ViewPromotion = e.ViewItemList = e.ViewItem = e.ViewCart = e.UnlockAchievement = e.SpendVirtualCurrency = e.SignUp = e.Share = e.SetCheckoutOption = e.SelectPromotion = e.SelectItem = e.SelectContent = e.Search = e.RemoveFromCart = e.Purchase = e.Refund = e.PostScore = e.Login = e.LevelUp = e.LevelStart = e.LevelEnd = e.JoinGroup = e.GenerateLead = e.EarnVirtualCurrency = e.CampaignDetails = e.BeginCheckout = e.AddToWishlist = e.AddToCart = e.AddShippingInfo = e.AddPaymentInfo = e.ScreenView = void 0;
var n = t(r(d[1])),
  s = (0, n.default)({
    item_brand: 'string?',
    item_id: 'string?',
    item_name: 'string?',
    item_category: 'string?',
    item_category2: 'string?',
    item_category3: 'string?',
    item_category4: 'string?',
    item_category5: 'string?',
    item_list_id: 'string?',
    item_list_name: 'string?',
    item_location_id: 'string?',
    item_variant: 'string?'
  }),
  o = (0, n.default)({
    screen_class: 'string?',
    screen_name: 'string?'
  });
e.ScreenView = o;
var u = (0, n.default)({
  items: n.default.optional([s]),
  value: 'number?',
  currency: 'string?',
  coupon: 'string?',
  payment_type: 'string?'
});
e.AddPaymentInfo = u;
var l = (0, n.default)({
  items: n.default.optional([s]),
  value: 'number?',
  currency: 'string?',
  coupon: 'string?',
  shipping_tier: 'string?'
});
e.AddShippingInfo = l;
var c = (0, n.default)({
  items: n.default.optional([s]),
  value: 'number?',
  currency: 'string?'
});
e.AddToCart = c;
var v = (0, n.default)({
  items: n.default.optional([s]),
  value: 'number?',
  currency: 'string?'
});
e.AddToWishlist = v;
var _ = (0, n.default)({
  items: n.default.optional([s]),
  value: 'number?',
  currency: 'string?',
  coupon: 'string?'
});
e.BeginCheckout = _;
var f = (0, n.default)({
  source: 'string',
  medium: 'string',
  campaign: 'string',
  term: 'string?',
  content: 'string?',
  aclid: 'string?',
  cp1: 'string?'
});
e.CampaignDetails = f;
var p = (0, n.default)({
  virtual_currency_name: 'string',
  value: 'number'
});
e.EarnVirtualCurrency = p;
var h = (0, n.default)({
  currency: 'string?',
  value: 'number?'
});
e.GenerateLead = h;
var b = (0, n.default)({
  group_id: 'string'
});
e.JoinGroup = b;
var y = (0, n.default)({
  level: 'number',
  success: 'string?'
});
e.LevelEnd = y;
var S = (0, n.default)({
  level: 'number'
});
e.LevelStart = S;
var C = (0, n.default)({
  level: 'number',
  character: 'string?'
});
e.LevelUp = C;
var V = (0, n.default)({
  method: 'string'
});
e.Login = V;
var w = (0, n.default)({
  score: 'number',
  level: 'number?',
  character: 'string?'
});
e.PostScore = w;
var L = (0, n.default)({
  affiliation: 'string?',
  coupon: 'string?',
  currency: 'string?',
  items: n.default.optional([s]),
  shipping: 'number?',
  tax: 'number?',
  value: 'number?',
  transaction_id: 'string?'
});
e.Refund = L;
var P = (0, n.default)({
  affiliation: 'string?',
  coupon: 'string?',
  currency: 'string?',
  items: n.default.optional([s]),
  shipping: 'number?',
  tax: 'number?',
  value: 'number?',
  transaction_id: 'string?'
});
e.Purchase = P;
var A = (0, n.default)({
  currency: 'string?',
  items: n.default.optional([s]),
  value: 'number?'
});
e.RemoveFromCart = A;
var I = (0, n.default)({
  search_term: 'string',
  number_of_nights: 'number?',
  number_of_rooms: 'number?',
  number_of_passengers: 'number?',
  origin: 'string?',
  destination: 'string?',
  start_date: 'shortDate?',
  end_date: 'shortDate?',
  travel_class: 'string?'
});
e.Search = I;
var k = (0, n.default)({
  content_type: 'string',
  item_id: 'string'
});
e.SelectContent = k;
var R = (0, n.default)({
  items: n.default.optional([s]),
  item_list_id: 'string?',
  item_list_name: 'string?',
  content_type: 'string?'
});
e.SelectItem = R;
var U = (0, n.default)({
  creative_name: 'string',
  creative_slot: 'string',
  items: n.default.optional([s]),
  location_id: 'string',
  promotion_id: 'string',
  promotion_name: 'string'
});
e.SelectPromotion = U;
var D = (0, n.default)({
  checkout_step: 'number',
  checkout_option: 'string'
});
e.SetCheckoutOption = D;
var E = (0, n.default)({
  content_type: 'string',
  item_id: 'string',
  method: 'string'
});
e.Share = E;
var G = (0, n.default)({
  method: 'string'
});
e.SignUp = G;
var T = (0, n.default)({
  item_name: 'string',
  virtual_currency_name: 'string',
  value: 'number'
});
e.SpendVirtualCurrency = T;
var O = (0, n.default)({
  achievement_id: 'string'
});
e.UnlockAchievement = O;
var x = (0, n.default)({
  currency: 'string?',
  items: n.default.optional([s]),
  value: 'number?'
});
e.ViewCart = x;
var B = (0, n.default)({
  currency: 'string?',
  items: n.default.optional([s]),
  value: 'number?'
});
e.ViewItem = B;
var F = (0, n.default)({
  items: n.default.optional([s]),
  item_list_id: 'string?',
  item_list_name: 'string?'
});
e.ViewItemList = F;
var J = (0, n.default)({
  items: n.default.optional([s]),
  location_id: 'string?',
  creative_name: 'string?',
  creative_slot: 'string?',
  promotion_id: 'string?',
  promotion_name: 'string?'
});
e.ViewPromotion = J;
var W = (0, n.default)({
  search_term: 'string'
});
e.ViewSearchResults = W;
}
