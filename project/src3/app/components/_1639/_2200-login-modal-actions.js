/*!
 * module 2200
 * deps: [1,2,650,648,651,2158]
 */
export default function __module_2200__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactNative = r(d[1]);
  const endpoints = r(d[2]);
  const apiClient = interopDefault(r(d[3])).default;
  const lang = r(d[4]).lang;
  const uiHelper = r(d[5]);

  let requestParams = {};

  // 登录/注册/找回密码动作：账号保存、登录提交、找回密码、注册校验与登录结果处理。
  const saveAccount = async (ctx) => {
    await ReactNative.AsyncStorage.setItem(
      "loginInfo",
      JSON.stringify({
        username: ctx.state.username,
        password: ctx.state.password,
      }),
      () => {
        ctx.props.toggleModal();
      }
    );
  };

  const submitLogin = (ctx) => {
    const username = ctx.state.username;
    const password = ctx.state.password;
    requestParams = {
      username,
      password,
    };
    ctx.props.login(endpoints.API_MEMBER_LOGIN, requestParams, true);
  };

  const submitLost = (ctx) => {
    const lostMail = ctx.state.lostMail;
    requestParams = {
      email: lostMail,
    };
    apiClient.fetchPost(
      endpoints.API_MEMBER_FORGOT,
      requestParams,
      (response) => {
        const message = response.data.msg;
        const toastOptions = uiHelper.createToastOptions(
          response.data.status === "ok" ? "success" : "danger"
        );
        ctx.toast.show(message, toastOptions);
        if (response.data.status === "ok") {
          ctx.setState({
            lostMail: "",
          });
        }
      }
    );
  };

  const submitRegister = (ctx) => {
    const registerUsername = ctx.state.registerUsername;
    const registerPassword = ctx.state.registerPassword;
    const passwordConfirm = ctx.state.password_confirm;
    const email = ctx.state.email;
    const gender = ctx.state.gender;
    const age = ctx.state.age;
    const terms = ctx.state.terms;
    requestParams = {
      username: registerUsername,
      password: registerPassword,
      password_confirm: passwordConfirm,
      email,
      gender,
    };
    if (age) {
      if (terms) {
        apiClient.fetchPost(
          endpoints.API_MEMBER_REGISTER,
          requestParams,
          (response) => {
            const message = response.data.msg;
            ctx.toast.show(
              message,
              uiHelper.createToastOptions(
                response.data.status === "ok" ? "success" : "danger"
              )
            );
            if (response.data.status === "ok") {
              ctx.setState({
                registerMode: false,
                registerUsername: "",
                registerPassword: "",
                password_confirm: "",
                email: "",
                gender: "",
                age: false,
                terms: false,
              });
            }
          }
        );
      } else {
        ctx.toast.show(
          lang("請確認同意使用條款和隱私政策"),
          uiHelper.createToastOptions("danger")
        );
      }
    } else {
      ctx.toast.show(
        lang("請確認已滿１８歲"),
        uiHelper.createToastOptions("danger")
      );
    }
  };

  const didUpdate = (ctx, g, prevProps) => {
    const Member = ctx.props.Member;
    const notifications = ctx.props.notifications;
    if (
      ctx.props.isModalVisible &&
      prevProps.Member.isLoading === true &&
      Member.isLoading === false
    ) {
      const message =
        Member.memberInfo.errorMsg != null
          ? Member.memberInfo.errorMsg
          : lang("登入成功!");
      const toastOptions = uiHelper.createToastOptions(
        Member.memberInfo.errorMsg ? "danger" : "success",
        Member.memberInfo.errorMsg ? 5000 : 3000
      );
      if (Member.memberInfo.errorMsg) {
        ctx.toast.show(message, toastOptions);
      } else {
        ctx.toast.show(message, toastOptions);
        g.toastTop.show(message, toastOptions);
        ctx.saveAccount();
        notifications(endpoints.API_API_NOTIFICATIONS_UNREAD, {}, true);
      }
    }
  };

  e.saveAccount = saveAccount;
  e.submitLogin = submitLogin;
  e.submitLost = submitLost;
  e.submitRegister = submitRegister;
  e.didUpdate = didUpdate;
}
