/*!
 * module 2179
 * deps: [1,648,650,651,2158]
 */
export default function __module_2179__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const apiClient = interopDefault(r(d[1])).default;
  const endpoints = r(d[2]);
  const lang = r(d[3]).lang;
  const uiHelper = r(d[4]);

  // 成就称号/勋章交互：金币经验列表加载、筛选刷新、排序切换、设置称号/勋章与购买。
  const getCoinExpList = (ctx) => {
    let query = {
      type: "coin",
    };
    apiClient.fetchGet(endpoints.API_TASKS_LIST, query, (response) => {
      const list = response.data.list;
      ctx.setState({
        coinList: list,
      });
    });
    query = {
      type: "exp",
    };
    apiClient.fetchGet(endpoints.API_TASKS_LIST, query, (response) => {
      const list = response.data.list;
      ctx.setState({
        expList: list,
      });
    });
  };

  const initData = (ctx) => {
    ctx.props.achievement(
      endpoints.API_TASKS_LIST,
      {
        task_id: ctx.state.activeCard,
        type: ctx.state.selected,
      },
      true
    );
  };

  const onPressButton = (ctx, isSorting, g) => {
    ctx.setState(
      {
        isSorting: !isSorting,
      },
      () => {
        ctx.props.setBadgeSorting(!isSorting);
      }
    );
    if (ctx.state.selected === "badge" && !isSorting) {
      g.toastBottom.show(
        lang("請長按勳章開始排序"),
        uiHelper.createToastOptions("success", 5000)
      );
    }
    if (ctx.state.selected === "badge" && isSorting && ctx.state.sortArray) {
      ctx.sendSetTitleBadge();
    }
    if (
      ctx.state.selected === "title" &&
      isSorting &&
      ctx.props.Member.memberInfo.level_name !== ctx.state.activeCard
    ) {
      ctx.sendSetTitleBadge();
    }
  };

  const onPressCancel = (ctx, isSorting) => {
    ctx.setState(
      {
        isSorting: !isSorting,
      },
      () => {
        ctx.props.setBadgeSorting(!isSorting);
        if (ctx.state.selected === "title") {
          ctx.setState({
            activeCard: ctx.props.Member.memberInfo.level_name,
          });
        }
      }
    );
  };

  const sendSetTitleBadge = (ctx) => {
    if (ctx.state.selected === "title") {
      ctx.props.setTitle(
        endpoints.API_TASKS_LIST,
        {
          type: "title",
          uid: ctx.props.Member.memberInfo.uid,
          task_id: ctx.state.task_id,
        },
        true
      );
    }
    if (ctx.state.selected === "badge") {
      ctx.props.setTitle(
        endpoints.API_TASKS_LIST,
        {
          type: "badge",
          uid: ctx.props.Member.memberInfo.uid,
          new_sort_ids: ctx.state.sortArray.toString(),
        },
        true
      );
    }
  };

  const sendBuyTitleBadge = (ctx) => {
    ctx.props.buyTitle(
      endpoints.API_TASKS_BUY_LIST,
      {
        uid: ctx.props.Member.memberInfo.uid,
        task_id: ctx.state.task_id,
      },
      true
    );
  };

  const refresh = (ctx) => {
    ctx.props.login(endpoints.API_MEMBER_LOGIN, {}, true);
    ctx.props.achievement(
      endpoints.API_TASKS_LIST,
      {
        filter: ctx.state.filter,
        type: ctx.state.selected,
      },
      true
    );
  };

  const setModal = (ctx, visible) => {
    ctx.setState({
      isVisible: visible,
    });
  };

  const onEndReach = (ctx) => {
    setTimeout(() => {
      ctx.props.onEndReached();
    }, 2000);
  };

  e.getCoinExpList = getCoinExpList;
  e.initData = initData;
  e.onPressButton = onPressButton;
  e.onPressCancel = onPressCancel;
  e.sendSetTitleBadge = sendSetTitleBadge;
  e.sendBuyTitleBadge = sendBuyTitleBadge;
  e.refresh = refresh;
  e.setModal = setModal;
  e.onEndReach = onEndReach;
}
