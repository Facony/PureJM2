/*!
 * module 650
 * deps: []
 */
export default function __module_650__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });

  // 接口地址常量：作为远程配置不可用时的默认/兜底地址。
  // 运行时会由 app-config 用远程配置下发的新域名覆盖 api_host。
  e.BASE_API = "https://www.cdnxxx-proxy.xyz/";
  e.token = "185Hcomic3PAPP7R";

  // 应用配置
  e.API_APP_SETTING = "https://www.cdnxxx-proxy.xyz/setting";

  // 漫画：搜索、标签、推荐、详情、章节
  e.API_COMBIC_SEARCH = "https://www.cdnxxx-proxy.xyz/search";
  e.API_COMBIC_HOT_TAGS = "https://www.cdnxxx-proxy.xyz/hot_tags";
  e.API_COMBIC_RANDOM_RECOMMEND =
    "https://www.cdnxxx-proxy.xyz/random_recommend";
  e.API_COMBIC_PROMOTE = "https://www.cdnxxx-proxy.xyz/promote";
  e.API_COMBIC_LATEST = "https://www.cdnxxx-proxy.xyz/latest";
  e.API_COMBIC_PROMOTE_LIST = "https://www.cdnxxx-proxy.xyz/promote_list";
  e.API_COMBIC_CHAPTER = "https://www.cdnxxx-proxy.xyz/chapter";
  e.API_COMBIC_DETAIL = "https://www.cdnxxx-proxy.xyz/album";

  // 账号：登录、登出、注册、找回密码
  e.API_MEMBER_LOGIN = "https://www.cdnxxx-proxy.xyz/login";
  e.API_MEMBER_LOOUT = "https://www.cdnxxx-proxy.xyz/logout";
  e.API_MEMBER_REGISTER = "https://www.cdnxxx-proxy.xyz/register";
  e.API_MEMBER_FORGOT = "https://www.cdnxxx-proxy.xyz/forgot";
  e.API_USEREDIT = "https://www.cdnxxx-proxy.xyz/useredit";

  // 分类与筛选
  e.API_CATEGORIES_LIST = "https://www.cdnxxx-proxy.xyz/categories";
  e.API_CATEGORIES_FILTER_LIST =
    "https://www.cdnxxx-proxy.xyz/categories/filter";

  // 论坛与评论
  e.API_FORUM_LIST = "https://www.cdnxxx-proxy.xyz/forum";
  e.API_COMMENT_SEND = "https://www.cdnxxx-proxy.xyz/comment";
  e.API_COMMENT_VOTE = "https://www.cdnxxx-proxy.xyz/comment_vote";
  e.API_BLOGS_LIST = "https://www.cdnxxx-proxy.xyz/blogs";
  e.API_BLOG_INFO = "https://www.cdnxxx-proxy.xyz/blog";

  // 收藏、点赞、历史记录
  e.API_FAVORITE_LIST = "https://www.cdnxxx-proxy.xyz/favorite";
  e.API_FAVORITE_FOLDER = "https://www.cdnxxx-proxy.xyz/favorite_folder";
  e.API_LIKE_DATA = "https://www.cdnxxx-proxy.xyz/like";
  e.API_HISTORY_LIST = "https://www.cdnxxx-proxy.xyz/watch_list";
  e.API_TAGS_FAVORITE = "https://www.cdnxxx-proxy.xyz/tags_favorite";
  e.API_TAGS_FAVORITE_UPDATE =
    "https://www.cdnxxx-proxy.xyz/tags_favorite_update";

  // 游戏、视频
  e.API_GAMES_LIST = "https://www.cdnxxx-proxy.xyz/games";
  e.API_ALL_GAMES_LIST = "https://www.cdnxxx-proxy.xyz/allgames";
  e.API_GAME_INFO = "https://www.cdnxxx-proxy.xyz/game";
  e.API_VIDEOS_LIST = "https://www.cdnxxx-proxy.xyz/videos";
  e.API_VIDEO_INFO = "https://www.cdnxxx-proxy.xyz/video";

  // 任务、金币、会员
  e.API_TASKS_LIST = "https://www.cdnxxx-proxy.xyz/tasks";
  e.API_TASKS_BUY_LIST = "https://www.cdnxxx-proxy.xyz/coin";
  e.API_COIN_BUY_COMICS = "https://www.cdnxxx-proxy.xyz/coin_buy_comics";
  e.API_COIN_BUY_CHARGE = "https://www.cdnxxx-proxy.xyz/coin_buy_charge";
  e.API_AD_FREE = "https://www.cdnxxx-proxy.xyz/ad_free";

  // 每日、每周榜单
  e.API_DAILY = "https://www.cdnxxx-proxy.xyz/daily";
  e.API_DAILY_CHECK = "https://www.cdnxxx-proxy.xyz/daily_chk";
  e.API_DAILY_LIST = "https://www.cdnxxx-proxy.xyz/daily_list";
  e.API_DAILY_LIST_FILTER = "https://www.cdnxxx-proxy.xyz/daily_list/filter";
  e.API_WEEK = "https://www.cdnxxx-proxy.xyz/week";
  e.API_WEEK__FILTER_LIST = "https://www.cdnxxx-proxy.xyz/week/filter";

  // 创作者、连载、广告、通知等其它入口
  e.API_ALBUM_DOWNLOAD = "https://www.cdnxxx-proxy.xyz/album_download_2";
  e.API_ADVERTISE = "https://www.cdnxxx-proxy.xyz/advertise";
  e.API_CREATOR_AUTHOR = "https://www.cdnxxx-proxy.xyz/creator_author";
  e.API_CREATOR_WORK = "https://www.cdnxxx-proxy.xyz/creator_work";
  e.API_CREATOR_WORK_DETAIL =
    "https://www.cdnxxx-proxy.xyz/creator_author_work";
  e.API_CREATOR_WORK_INFO = "https://www.cdnxxx-proxy.xyz/creator_work_info";
  e.API_LATEST_H_ANIME = "https://www.cdnxxx-proxy.xyz/latest_hanime";
  e.API_NOTIFICATIONS = "https://www.cdnxxx-proxy.xyz/notifications";
  e.API_API_NOTIFICATIONS_UNREAD =
    "https://www.cdnxxx-proxy.xyz/notifications/unreadCount";
  e.API_ALBUM_SET_TRACKING = "https://www.cdnxxx-proxy.xyz/album_sertracking";
  e.API_ALBUM_TRACKING = "https://www.cdnxxx-proxy.xyz/album_tracking";
  e.API_SERIALIZATION = "https://www.cdnxxx-proxy.xyz/serialization";
  e.API_ERROR_LOG = "https://www.cdnxxx-proxy.xyz/error_log";
}
