/*!
 * module 648
 * deps: [1,440,649,2,650,651,655,679,683]
 */
export default function __module_648__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  e.default = void 0;
  const appMeta = r(d[2]);
  const ReactNative = r(d[3]);
  const apiEndpoints = r(d[4]);
  const lang = r(d[5]);
  const theme = r(d[6]);
  const md5 = r(d[7]);
  const crypto = r(d[8]);

  // 签名参数：Tokenparam 为「时间戳,版本号」，Token 为时间戳与内置 token 的 MD5。
  let getRetryCount = 0;
  let postRetryCount = 0;
  const now = new Date();
  const utcNow = new Date(now.toUTCString());
  const timestamp = Math.floor(utcNow.getTime() / 1000);
  const tokenParam = timestamp + "," + appMeta.version;
  const token = md5(String(timestamp) + apiEndpoints.token);

  // 从 URL 中取出接口路径（去掉 query），作为接口标识 key。
  const getEndpointKey = (url) => {
    const parts = url.split("/");
    return parts[3].includes("?")
      ? parts[3].substr(0, parts[3].indexOf("?"))
      : parts[3];
  };

  // 按当前 api_host/setting_host 重写请求域名；setting 接口固定走 setting_host。
  const resolveRequestUrl = (url) => {
    const parts = url.split("/");
    const host = parts[2];
    const path = parts[3].includes("?")
      ? parts[3].substr(0, parts[3].indexOf("?"))
      : parts[3];
    return path === "setting"
      ? url.replace(host, g.setting_host)
      : g.api_host
      ? url.replace(host, g.api_host)
      : url;
  };

  // 请求失败弹窗：普通错误提供「重試」（自动切换下一条线路），达到最大重试后不再提供。
  // 用户选择「不再顯示」后持久化，后续接口错误不再弹窗，但 onError 回调仍照常执行。
  let suppressErrorAlert = false;
  ReactNative.AsyncStorage.getItem("suppress_api_error_alert").then((value) => {
    suppressErrorAlert = value === "1";
  });

  const showErrorAlert = (errorKey, message, retryCallback) => {
    if (suppressErrorAlert) {
      return;
    }
    const strayUrl = "https://" + theme.getCnWebHost() + "/stray";
    const homeUrl =
      "https://" + theme.getCnWebHost() + "/?utm_source=app&utm_medium=app";
    const buttons = [];
    if (errorKey !== "maxRetries") {
      buttons.push({
        text: lang.lang("重試"),
        onPress: () => {
          const nextIndex =
            (g.api_data.Server.indexOf(g.api_host) + 1) %
            g.api_data.Server.length;
          g.api_host = g.api_data.Server[nextIndex];
          g.api_line_index = nextIndex + 1;
          retryCallback();
        },
      });
    }
    buttons.push(
      {
        text: lang.lang("網頁"),
        onPress: () => ReactNative.Linking.openURL(homeUrl),
      },
      {
        text: lang.lang("APP更新"),
        onPress: () => ReactNative.Linking.openURL(strayUrl),
      },
      {
        text: lang.lang("不再顯示"),
        onPress: () => {
          suppressErrorAlert = true;
          ReactNative.AsyncStorage.setItem("suppress_api_error_alert", "1");
        },
      },
      {
        text: lang.lang("取消"),
        onPress: () => {},
      }
    );
    ReactNative.Alert.alert(lang.lang("錯誤"), message, buttons, {
      cancelable: false,
    });
  };

  // 并发探测所有备用线路：返回形如 "(当前线路序号_各线路状态)" 的字符串，仅 setting 接口需要。
  const probeServers = async (url) => {
    if (!url.includes("setting")) return "";
    const results = await Promise.all(
      g.api_data.Server.map(async (server, index) => {
        try {
          const probeUrl = url.replace(/\/\/([^\/]+)/, "//" + server);
          const response = await fetch(probeUrl, {
            credentials: "include",
            headers: {
              Tokenparam: tokenParam,
              Token: token,
              "User-Agent": g.ua,
            },
          });
          return {
            serverIndex: index + 1,
            status: response.ok ? "T" : "F",
          };
        } catch (e) {
          return {
            serverIndex: index + 1,
            status: "F",
          };
        }
      })
    );
    const currentIndex = g.api_data.Server.indexOf(g.api_host);
    const statusString = results.map((item) => "" + item.status).join("");
    return "(" + (currentIndex + 1) + "_" + statusString + ")";
  };

  // 解密响应体：依次尝试两套 AES 密钥（MD5(时间戳 + 固定盐)），JSON 解析成功后替换 response.data。
  const decryptResponse = async (response, callback) => {
    const body = await response.json();
    let decryptedOk = false;
    const keyCodes = [
      [49, 56, 53, 72, 99, 111, 109, 105, 99, 51, 80, 65, 80, 80, 55, 82],
      [
        49, 56, 99, 111, 109, 105, 99, 65, 80, 80, 67, 111, 110, 116, 101, 110,
        116,
      ],
    ];
    for (let index = 0; index < keyCodes.length; index++) {
      const salt = String.fromCharCode.apply(null, keyCodes[index]);
      const aesKey = crypto.enc.Utf8.parse(md5(timestamp + salt));
      try {
        const decrypted = crypto.AES.decrypt(body.data, aesKey, {
          mode: crypto.mode.ECB,
        });
        const plainText = decrypted.toString(crypto.enc.Utf8);
        try {
          body.data = JSON.parse(plainText);
          decryptedOk = true;
          break;
        } catch (e) {}
      } catch (e) {}
    }
    if (!decryptedOk) body.data = "";
    callback(body);
  };

  const api = {
    // GET 请求：支持 params 拼 query；失败自动重试（最多 3 次）并弹窗提示换线路。
    async fetchGet(url, params, onSuccess, onError) {
      params = params === undefined ? {} : params;
      onSuccess = onSuccess === undefined ? () => {} : onSuccess;
      onError = onError === undefined ? () => {} : onError;
      const endpointKey = getEndpointKey(url);
      url = resolveRequestUrl(url);
      const requestTime = new Date();
      const sourceInfo =
        g.api_source && g.api_line_index
          ? "" + g.api_source + g.api_line_index
          : "未知";
      const errorInfo = lang.lang(
        "Get 發生錯誤，請回報管理員 \n\n現在時間：" +
          requestTime +
          " ,\nsource：" +
          sourceInfo +
          "\nkey：" +
          endpointKey +
          "\n\n＊目前版本為 " +
          appMeta.version +
          "版，最新版本為 " +
          g.setting_version +
          "版\n\n若仍有問題請截圖到官方Discord群\nhttps://discord.gg/V74p7HM\n#網站與app問題回報\n\n"
      );
      if (params) {
        const queryString = Object.keys(params)
          .reduce((acc, key) => {
            return acc.push(key + "=" + encodeURIComponent(params[key])), acc;
          }, [])
          .join("&");
        if (queryString) url += "?" + queryString;
      }
      g.current_url = url;
      try {
        const response = await fetch(url, {
          credentials: "include",
          headers: {
            Tokenparam: tokenParam,
            Token: token,
            "User-Agent": g.ua,
          },
        });
        if (response.ok || response.status === 401) {
          await decryptResponse(response, onSuccess);
        } else {
          const probeResult = await probeServers(url);
          if (getRetryCount < 3) {
            getRetryCount++;
            showErrorAlert(
              url.split("/")[3],
              "" + response.status + probeResult + "\n" + errorInfo,
              () => api.fetchGet(url, params, onSuccess, onError)
            );
            return;
          }
          showErrorAlert(
            "maxRetries",
            "達到最大重試次數\n" + errorInfo,
            () => {}
          );
          onError(lang.lang("達到最大重試次數"));
        }
      } catch (error) {
        const errorProbe = await probeServers(url);
        showErrorAlert(
          url.split("/")[3],
          "" + error + errorProbe + "\n" + errorInfo,
          () => api.fetchGet(url, params, onSuccess, onError)
        );
        onError(error);
      }
    },

    // POST 请求：表单方式提交（application/x-www-form-urlencoded），失败处理同 fetchGet，重试计数独立。
    async fetchPost(url, params, onSuccess, onError) {
      params = params === undefined ? {} : params;
      onSuccess = onSuccess === undefined ? () => {} : onSuccess;
      onError = onError === undefined ? () => {} : onError;
      const endpointKey = getEndpointKey(url);
      url = resolveRequestUrl(url);
      const requestTime = new Date();
      const sourceInfo =
        g.api_source && g.api_line_index
          ? "" + g.api_source + g.api_line_index
          : "未知";
      const errorInfo = lang.lang(
        "Post 發生錯誤，請回報管理員 \n\n現在時間：" +
          requestTime +
          " ,\nsource：" +
          sourceInfo +
          "\nkey：" +
          endpointKey +
          "\n\n＊目前版本為 " +
          appMeta.version +
          "版，最新版本為 " +
          g.setting_version +
          "版\n\n若仍有問題請截圖到官方Discord群\nhttps://discord.gg/V74p7HM\n#網站與app問題回報\n\n"
      );
      const body = Object.keys(params)
        .reduce((acc, key) => {
          return acc.push(key + "=" + encodeURIComponent(params[key])), acc;
        }, [])
        .join("&");
      try {
        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Tokenparam: tokenParam,
            Token: token,
            "User-Agent": g.ua,
          },
          credentials: "include",
          body: body + "&",
        });
        if (response.ok || response.status === 401) {
          await decryptResponse(response, onSuccess);
        } else {
          const probeResult = await probeServers(url);
          if (postRetryCount < 3) {
            postRetryCount++;
            showErrorAlert(
              url.split("/")[3],
              "" + response.status + probeResult + "\n" + errorInfo,
              () => api.fetchPost(url, params, onSuccess, onError)
            );
            return;
          }
          showErrorAlert(
            "maxRetries",
            "達到最大重試次數\n" + errorInfo,
            () => {}
          );
          onError(lang.lang("達到最大重試次數"));
        }
      } catch (error) {
        const errorProbe = await probeServers(url);
        showErrorAlert(
          url.split("/")[3],
          "" + error + errorProbe + "\n" + errorInfo,
          () => api.fetchPost(url, params, onSuccess, onError)
        );
        onError(error);
      }
    },

    // 绕过接口加密的通用请求：自动串 skipec=1 查询参数，失败弹窗并抛出 HTTP 错误（由 onError 接收）。
    async fetchSkipEc(url, params, onSuccess, onError) {
      params = params === undefined ? {} : params;
      onSuccess = onSuccess === undefined ? () => {} : onSuccess;
      onError = onError === undefined ? () => {} : onError;
      url = resolveRequestUrl(url);
      try {
        const requestOptions = {
          credentials: "include",
          method: params.method || "GET",
          headers: {
            Tokenparam: tokenParam,
            Token: token,
            "User-Agent": g.ua,
          },
        };
        if (params) {
          const queryString = Object.keys(params)
            .reduce((acc, key) => {
              return acc.push(key + "=" + encodeURIComponent(params[key])), acc;
            }, [])
            .join("&");
          url += queryString ? "?skipec=1&" + queryString : "?skipec=1";
        }
        const response = await fetch(url, requestOptions);
        if (!response.ok) {
          const errorBody = await response.json();
          const endpointKey = getEndpointKey(url);
          url = resolveRequestUrl(url);
          const requestTime = new Date();
          const sourceInfo =
            g.api_source && g.api_line_index
              ? "" + g.api_source + g.api_line_index
              : "未知";
          const errorInfo = lang.lang(
            "Post 發生錯誤，請回報管理員 \n\n現在時間：" +
              requestTime +
              " ,\nsource：" +
              sourceInfo +
              "\nkey：" +
              endpointKey +
              "\n\n＊目前版本為 " +
              appMeta.version +
              "版，最新版本為 " +
              g.setting_version +
              "版\n\n若仍有問題請截圖到官方Discord群\nhttps://discord.gg/V74p7HM\n#網站與app問題回報\n\n"
          );
          const probeResult = await probeServers(url);
          showErrorAlert(
            url.split("/")[3],
            "" + response.status + probeResult + "\n" + errorInfo,
            () => api.fetchSkipEc(url, params, onSuccess, onError)
          );
          throw new Error(
            "HTTP error! Status:" +
              response.status +
              ", Message:" +
              errorBody.message
          );
        }
        const jsonBody = await response.json();
        onSuccess(jsonBody);
      } catch (error) {
        onError(error);
      }
    },
  };
  e.default = api;
}
