/*!
 * module 2246
 * deps: [1,55,2,729,1870,651,730,810,827,1920,2008,1640,825,2159,2168,2014,2015,1650,2016,2253]
 */
export default function __module_2246__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const colors = r(d[3]).colors;
  const Loading = interopDefault(r(d[4])).default;
  const lang = r(d[5]).lang;
  const FastImage = interopDefault(r(d[6])).default;
  const Icon = interopDefault(r(d[7])).default;
  const navigationActions = r(d[12]);
  const { styles } = r(d[13]);
  const { createFaqList } = r(d[14]);
  const chargeImage = r(d[15]);
  const jarImage = r(d[16]);
  const { renderChargeJarModals } = r(d[19]);

  // 会员 J罐/充能面板渲染：会员信息、充能与 J 罐进度、兑换充能、邀请二维码、FAQ 与兑换确认弹窗。
  const renderChargeJarPanel = (ctx) => {
    const faqList = createFaqList();

    const props = ctx.props;
    const Setting = props.Setting;
    const Member = props.Member;
    const isRefreshing = props.isRefreshing;
    const state = ctx.state;
    const modalVisible = state.modalVisible;
    const currentModal = state.currentModal;
    const isLogin = Member.isLogin;
    const memberInfo = Member.memberInfo;
    const adFree = memberInfo == null ? undefined : memberInfo.ad_free;
    const adFreeBefore =
      memberInfo == null ? undefined : memberInfo.ad_free_before;
    const jar = memberInfo == null ? undefined : memberInfo.jar;
    const charge = memberInfo == null ? undefined : memberInfo.charge;
    const invitationQrcode =
      memberInfo == null ? undefined : memberInfo.invitation_qrcode;
    const invitationUrl =
      memberInfo == null ? undefined : memberInfo.invitation_url;
    const invitedCount =
      memberInfo == null ? undefined : memberInfo.invited_cnt;
    return React.createElement(
      ReactNative.View,
      null,
      React.createElement(
        ReactNative.View,
        {
          style: styles.headerPerson,
        },
        React.createElement(Loading, null),
        isLogin &&
          React.createElement(
            ReactNative.View,
            {
              style: styles.headerPersonRow,
            },
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                onPress: () => {
                  ctx.toggleModal(2);
                },
              },
              React.createElement(ReactNative.Image, {
                source: {
                  uri:
                    Setting.info.img_host + "/media/users/" + memberInfo.photo,
                },
                style: styles.headerPersonRowAvatar,
                resizeMode: "cover",
              }),
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    position: "absolute",
                    right: 0,
                    bottom: 20,
                  },
                },
                React.createElement(Icon, {
                  name: "qrcode",
                  size: 20,
                  color: "white",
                })
              )
            ),
            React.createElement(
              ReactNative.View,
              null,
              React.createElement(
                ReactNative.View,
                {
                  style: styles.memberInfoContainer,
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.memberInfoText,
                  },
                  "Hi！"
                ),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [styles.memberInfoText, styles.boldText],
                  },
                  memberInfo.username + " · "
                ),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [styles.memberInfoText, styles.secondaryText],
                  },
                  memberInfo.level_name
                )
              ),
              React.createElement(
                ReactNative.View,
                {
                  style: styles.badgesContainer,
                },
                Member.memberInfo.badges &&
                  Member.memberInfo.badges.map((badge, index) =>
                    React.createElement(FastImage, {
                      key: index,
                      source: {
                        uri: Setting.info.img_host + badge.content,
                      },
                      style: styles.badge,
                    })
                  )
              ),
              React.createElement(
                ReactNative.View,
                {
                  style: styles.statusContainer,
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [styles.memberInfoText, styles.boldText],
                  },
                  lang("狀態：")
                ),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.memberInfoText,
                      styles.secondaryText,
                      styles.boldText,
                    ],
                  },
                  adFree ? lang("超級JM人") : lang("普通JM人")
                ),
                React.createElement(
                  ReactNative.View,
                  {
                    style: [
                      styles.statusTimeContainer,
                      !adFree && {
                        backgroundColor: "none",
                      },
                    ],
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.statusTimeText,
                    },
                    adFree ? adFreeBefore : ""
                  )
                )
              )
            )
          )
      ),
      React.createElement(
        ReactNative.View,
        {
          style: styles.headerInfoContainer,
        },
        React.createElement(
          ReactNative.View,
          {
            style: styles.headerInfo,
          },
          React.createElement(
            ReactNative.View,
            {
              style: [
                styles.headerInfoItem,
                {
                  flex: 2,
                },
              ],
            },
            React.createElement(
              ReactNative.Text,
              {
                style: styles.headerInfoItemContent,
              },
              lang("經驗值")
            ),
            React.createElement(
              ReactNative.Text,
              {
                style: styles.headerInfoItemTitle,
              },
              !isLogin || isRefreshing
                ? "----"
                : memberInfo.exp + "/" + memberInfo.nextLevelExp
            )
          ),
          React.createElement(
            ReactNative.View,
            {
              style: [
                styles.headerInfoItem,
                {
                  flex: 1,
                },
              ],
            },
            React.createElement(
              ReactNative.Text,
              {
                style: styles.headerInfoItemContent,
              },
              lang("LV")
            ),
            React.createElement(
              ReactNative.Text,
              {
                style: styles.headerInfoItemTitle,
              },
              !isLogin || isRefreshing ? "----" : memberInfo.level
            )
          ),
          React.createElement(
            ReactNative.View,
            {
              style: [
                styles.headerInfoItem,
                {
                  flex: 1,
                },
              ],
            },
            React.createElement(
              ReactNative.Text,
              {
                style: styles.headerInfoItemContent,
              },
              lang("J Coins")
            ),
            React.createElement(
              ReactNative.Text,
              {
                style: styles.headerInfoItemTitle,
              },
              !isLogin || isRefreshing ? "----" : memberInfo.coin
            )
          ),
          React.createElement(
            ReactNative.View,
            {
              style: [
                styles.headerInfoItem,
                {
                  flex: 2,
                },
              ],
            },
            React.createElement(
              ReactNative.Text,
              {
                style: styles.headerInfoItemContent,
              },
              lang("可收藏數量")
            ),
            React.createElement(
              ReactNative.Text,
              {
                style: styles.headerInfoItemTitle,
              },
              !isLogin || isRefreshing
                ? "----"
                : memberInfo.album_favorites +
                    "/" +
                    memberInfo.album_favorites_max
            )
          )
        ),
        React.createElement(
          ReactNative.View,
          {
            style: styles.headerInfo,
          },
          React.createElement(
            ReactNative.View,
            {
              style: styles.chargeAndJarWrapper,
            },
            (() => {
              let progressPercent = 0;
              if (charge && typeof charge === "string") {
                const parts = charge.split("/").map(Number);
                progressPercent = (parts[0] / parts[1]) * 100;
              }
              const progressWidth = progressPercent.toFixed(2) + "%";
              return React.createElement(
                ReactNative.View,
                {
                  style: styles.chargeProgressContainer,
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.chargeInfoText,
                  },
                  lang("充能")
                ),
                React.createElement(
                  ReactNative.View,
                  {
                    style: styles.chargeProgressInnerContainer,
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.chargeProgressText,
                    },
                    !isLogin || isRefreshing ? lang("????") : charge
                  ),
                  React.createElement(
                    ReactNative.View,
                    {
                      style: styles.chargeProgressIconContainer,
                    },
                    React.createElement(FastImage, {
                      style: styles.chargeProgressIcon,
                      source: jarImage,
                    })
                  ),
                  React.createElement(
                    ReactNative.View,
                    {
                      style: styles.chargeProgressBarWrapper,
                    },
                    React.createElement(
                      ReactNative.View,
                      {
                        style: styles.chargeProgressBarBackground,
                      },
                      React.createElement(
                        ReactNative.View,
                        {
                          style: {
                            width: "100%",
                            backgroundColor: "white",
                            height: 12,
                            borderRadius: 16,
                          },
                        },
                        React.createElement(ReactNative.View, {
                          style: [
                            styles.chargeProgressBar,
                            {
                              width: progressWidth,
                            },
                          ],
                        })
                      )
                    )
                  )
                )
              );
            })(),
            React.createElement(
              ReactNative.View,
              {
                style: styles.jarInfoContainer,
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.chargeInfoText,
                },
                lang("J罐")
              ),
              React.createElement(
                ReactNative.View,
                {
                  style: styles.jarIconContainer,
                },
                React.createElement(FastImage, {
                  style: styles.jarIcon,
                  source: chargeImage,
                }),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.jarInfoCount,
                  },
                  !isLogin || isRefreshing ? lang("??/??") : jar
                )
              )
            )
          )
        ),
        React.createElement(
          ReactNative.View,
          {
            style: styles.headerInfo,
          },
          React.createElement(
            ReactNative.View,
            {
              style: styles.actionButtonWrapper,
            },
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                disabled: !isLogin || isRefreshing,
                onPress: () => ctx.toggleModal(0),
                style: styles.actionButton,
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.actionButtonText,
                },
                lang("兌換充能")
              )
            ),
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                disabled: !isLogin || isRefreshing,
                onPress: () => navigationActions.navigate("RedeemJCharge"),
                style: styles.actionButton,
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.actionButtonText,
                },
                lang("開啟無敵")
              )
            )
          ),
          React.createElement(
            ReactNative.View,
            {
              style: styles.helpButtonWrapper,
            },
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                style: styles.helpButton,
                onPress: () => ctx.toggleModal(1),
              },
              React.createElement(Icon, {
                name: "question-circle",
                size: 16,
                color: colors.secondary,
              }),
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.helpButtonText,
                },
                lang("充能和J罐?")
              )
            )
          )
        )
      ),
      renderChargeJarModals({
        ctx,
        modalVisible,
        currentModal,
        memberInfo,
        invitationQrcode,
        invitationUrl,
        invitedCount,
        faqList,
      })
    );
  };

  e.renderChargeJarPanel = renderChargeJarPanel;
}
