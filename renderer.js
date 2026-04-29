// 引入一个用于修改全局状态的模块
const modifyState = require("./modifyState");

(() => {
  // 从拆分后的模块文件中加载所有应用模块 (这个 i 是由你之前的拆分脚本生成的)
  const modulesCollection = require("./modules-source.js");

  // --- Webpack 运行时代码开始 ---
  // Webpack 模块缓存，避免重复加载
  var webpack_module_cache = {};
  var webpack_require_cache = {};

  /**
   * Webpack 内部的模块加载函数 (通常称为 __webpack_require__)
   * 这是 Webpack 打包后文件的核心运行时，用于按 ID 加载模块
   * @param {number} moduleId - 要加载的模块 ID
   * @returns {*} 模块的 exports 对象
   */
  function webpack_require_internal(moduleId) {
    // 检查模块是否已在缓存中
    var cachedModule = webpack_module_cache[moduleId];
    if (cachedModule !== void 0) {
      return cachedModule.exports;
    }

    // 创建一个新的模块对象
    var newModule = (webpack_module_cache[moduleId] = {
      id: moduleId,
      loaded: false,
      exports: {},
    });

    // 执行模块的工厂函数 (factory function)
    // modulesCollection[moduleId] 是一个函数，代表模块的实际代码
    modulesCollection[moduleId](
      newModule,
      newModule.exports,
      webpack_require_internal,
    );

    // 标记模块已加载
    newModule.loaded = true;

    // 返回模块的 exports
    return newModule.exports;
  }

  // --- Webpack 运行时配置 ---
  // 将所有模块集合赋给 webpack_require_internal.m
  webpack_require_internal.m = modulesCollection;

  // 用于 AMD 模块兼容性的对象
  webpack_require_internal.amdO = {};

  // 用于获取 ES6 模块默认导出的函数
  webpack_require_internal.n = function (module) {
    var getter =
      module && module.__esModule ? () => module.default : () => module;
    webpack_require_internal.d(getter, { a: getter });
    return getter;
  };

  // 为 exports 定义 getter 属性
  webpack_require_internal.d = function (exports, definitions) {
    for (var propertyKey in definitions) {
      if (
        webpack_require_internal.o(definitions, propertyKey) &&
        !webpack_require_internal.o(exports, propertyKey)
      ) {
        Object.defineProperty(exports, propertyKey, {
          enumerable: true,
          get: definitions[propertyKey],
        });
      }
    }
  };

  // 用于异步加载 chunk 的函数集合
  webpack_require_internal.f = {};

  // 异步加载 chunk 的入口函数
  webpack_require_internal.e = function (chunkId) {
    return Promise.all(
      Object.keys(webpack_require_internal.f).reduce(function (promises, key) {
        webpack_require_internal.f[key](chunkId, promises);
        return promises;
      }, []),
    );
  };

  // 生成 chunk 文件 URL 的函数
  webpack_require_internal.u = function (chunkId) {
    return chunkId + ".js";
  };

  // 用于 CSS 文件名生成的函数
  webpack_require_internal.miniCssF = function (chunkId) {
    /* ... */
  };

  // 获取全局作用域对象 (globalThis, window, etc.)
  webpack_require_internal.g = (function () {
    if (typeof globalThis === "object") return globalThis;
    try {
      return this || new Function("return this")();
    } catch (e) {
      if (typeof window === "object") return window;
    }
  })();

  // 用于处理 ES 模块混合导入的 helper
  webpack_require_internal.hmd = function (moduleExports) {
    moduleExports = Object.create(moduleExports);
    if (moduleExports.children) moduleExports.children = [];
    Object.defineProperty(moduleExports, "exports", {
      enumerable: true,
      set: function () {
        throw new Error(
          "ES Modules cannot assign module.exports. Use export syntax instead.",
        );
      },
    });
    return moduleExports;
  };

  // 检查对象是否有自有属性
  webpack_require_internal.o = function (obj, prop) {
    return Object.prototype.hasOwnProperty.call(obj, prop);
  };

  // 用于动态加载脚本的缓存
  var webpack_onScriptLoaded = {};
  var webpack_public_path_prefix = "clash_win:";

  // 动态加载 JS/CSS 文件的函数
  webpack_require_internal.l = function (url, done, chunkId, moreModules) {
    if (webpack_onScriptLoaded[url]) {
      webpack_onScriptLoaded[url].push(done);
      return;
    }

    var scriptElement, needsAppend;
    if (chunkId !== undefined) {
      // 查找已存在的 script 标签
      var existingScripts = document.getElementsByTagName("script");
      for (var i = 0; i < existingScripts.length; i++) {
        var s = existingScripts[i];
        if (
          s.getAttribute("src") === url ||
          s.getAttribute("data-webpack") ===
            webpack_public_path_prefix + chunkId
        ) {
          scriptElement = s;
          break;
        }
      }
    }
    if (!scriptElement) {
      needsAppend = true;
      scriptElement = document.createElement("script");
      scriptElement.charset = "utf-8";
      scriptElement.timeout = 120;
      if (webpack_require_internal.nc)
        scriptElement.setAttribute("nonce", webpack_require_internal.nc);
      scriptElement.setAttribute(
        "data-webpack",
        webpack_public_path_prefix + chunkId,
      );
      scriptElement.src = url;
    }
    webpack_onScriptLoaded[url] = [done];

    var onScriptComplete = function (errorHandler, event) {
      scriptElement.onerror = scriptElement.onload = null;
      clearTimeout(timeoutId);
      var callbacks = webpack_onScriptLoaded[url];
      delete webpack_onScriptLoaded[url];
      if (scriptElement.parentNode)
        scriptElement.parentNode.removeChild(scriptElement);
      if (callbacks)
        callbacks.forEach(function (cb) {
          cb(event);
        });
      if (errorHandler) errorHandler(event);
    };

    var timeoutId = setTimeout(
      onScriptComplete.bind(null, undefined, {
        type: "timeout",
        target: scriptElement,
      }),
      120000,
    );
    scriptElement.onerror = onScriptComplete.bind(null, scriptElement.onerror);
    scriptElement.onload = onScriptComplete.bind(null, scriptElement.onload);
    if (needsAppend) document.head.appendChild(scriptElement);
  };

  // 为 exports 添加 __esModule 标记
  webpack_require_internal.r = function (exports) {
    if (typeof Symbol !== "undefined" && Symbol.toStringTag) {
      Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    }
    Object.defineProperty(exports, "__esModule", { value: true });
  };

  // 自动设置 publicPath
  (function () {
    var publicPath;
    if (webpack_require_internal.g.importScripts) {
      publicPath = webpack_require_internal.g.location + "";
    } else {
      var doc = webpack_require_internal.g.document;
      if (
        !publicPath &&
        doc &&
        (doc.currentScript && (publicPath = doc.currentScript.src), !publicPath)
      ) {
        var scripts = doc.getElementsByTagName("script");
        if (scripts.length)
          for (var i = scripts.length - 1; i >= 0 && !publicPath; i--)
            publicPath = scripts[i].src;
      }
    }
    if (!publicPath)
      throw new Error("Automatic publicPath is not supported in this browser");
    publicPath = publicPath
      .replace(/#.*$/, "")
      .replace(/\?.*$/, "")
      .replace(/\/[^\/]+$/, "/");
    webpack_require_internal.p = publicPath;
  })();

  // --- Chunk 加载逻辑 ---
  webpack_require_internal.b = document.baseURI || self.location.href;
  var webpack_chunk_loading_status = { 401: 0 }; // 0 表示已加载

  webpack_require_internal.f.j = function (chunkId, promises) {
    var installedChunkData = webpack_require_internal.o(
      webpack_chunk_loading_status,
      chunkId,
    )
      ? webpack_chunk_loading_status[chunkId]
      : undefined;
    if (installedChunkData !== 0) {
      // 0 means "already loaded"
      if (installedChunkData) {
        promises.push(installedChunkData[2]); // Push the promise
      } else {
        var promise = new Promise(function (resolve, reject) {
          installedChunkData = webpack_chunk_loading_status[chunkId] = [
            resolve,
            reject,
          ];
        });
        promises.push((installedChunkData[2] = promise));

        var scriptSrc =
          webpack_require_internal.p + webpack_require_internal.u(chunkId);
        var error = new Error();
        webpack_require_internal.l(
          scriptSrc,
          function (event) {
            if (
              webpack_require_internal.o(
                webpack_chunk_loading_status,
                chunkId,
              ) &&
              ((installedChunkData = webpack_chunk_loading_status[chunkId]),
              installedChunkData)
            ) {
              var errorType =
                event && (event.type === "load" ? "missing" : event.type);
              var requestUrl = event && event.target && event.target.src;
              error.message =
                "Loading chunk " +
                chunkId +
                " failed.\n(" +
                errorType +
                ": " +
                requestUrl +
                ")";
              error.name = "ChunkLoadError";
              error.type = errorType;
              error.request = requestUrl;
              installedChunkData[1](error);
            }
          },
          "chunk-" + chunkId,
          chunkId,
        );
      }
    }
  };

  // Webpack JSONP 回调处理函数
  var webpackJsonpCallback = function (parentJsonpFunction, data) {
    var [chunkIds, moreModules, executeModules] = data;
    var moduleId,
      i = 0;
    if (
      chunkIds.some(function (id) {
        return webpack_chunk_loading_status[id] !== 0;
      })
    ) {
      for (moduleId in moreModules) {
        if (webpack_require_internal.o(moreModules, moduleId)) {
          webpack_require_internal.m[moduleId] = moreModules[moduleId];
        }
      }
      if (executeModules) executeModules(webpack_require_internal);
    }
    if (parentJsonpFunction) parentJsonpFunction(data);
    for (; i < chunkIds.length; i++) {
      moduleId = chunkIds[i];
      if (
        webpack_require_internal.o(webpack_chunk_loading_status, moduleId) &&
        webpack_chunk_loading_status[moduleId]
      ) {
        webpack_chunk_loading_status[moduleId][0](); // Resolve promise
      }
      webpack_chunk_loading_status[moduleId] = 0; // Mark as loaded
    }
  };

  // 初始化或扩展全局的 webpack chunk 数组
  var webpackJsonpArray = (window["webpackChunkclash_win"] =
    window["webpackChunkclash_win"] || []);
  webpackJsonpArray.forEach(webpackJsonpCallback.bind(null, 0));
  webpackJsonpArray.push = webpackJsonpCallback.bind(
    null,
    webpackJsonpArray.push.bind(webpackJsonpArray),
  );
  // --- Webpack 运行时代码结束 ---

  // --- 应用入口代码开始 ---
  var applicationEntryPoint = {};
  (function () {
    "use strict";
    webpack_require_internal.r(applicationEntryPoint);

    // --- 定义并注册 Vue 插件 ---

    // 1. Emoji 移除插件
    var emojiRemovalPlugin = {};
    webpack_require_internal.r(emojiRemovalPlugin);
    webpack_require_internal.d(emojiRemovalPlugin, {
      install: function () {
        return installEmojiPlugin;
      },
    });

    // 2. 系统代理插件 (核心功能)
    var systemProxyPlugin = {};
    webpack_require_internal.r(systemProxyPlugin);
    webpack_require_internal.d(systemProxyPlugin, {
      install: function () {
        return installSystemProxyPlugin;
      },
    });

    // 3. 开机自启插件
    var autoLaunchPlugin = {};
    webpack_require_internal.r(autoLaunchPlugin);
    webpack_require_internal.d(autoLaunchPlugin, {
      install: function () {
        return installAutoLaunchPlugin;
      },
    });

    // --- 加载依赖库 ---
    var vue = webpack_require_internal(48926);
    var vue_default = webpack_require_internal.n(vue);
    var regeneratorRuntime = webpack_require_internal(59713);
    var regeneratorRuntime_default =
      webpack_require_internal.n(regeneratorRuntime);
    var marked = webpack_require_internal(87757);
    var marked_default = webpack_require_internal.n(marked);
    var vueCore = webpack_require_internal(70538);
    var pUtils =
      (webpack_require_internal(30547), webpack_require_internal(72298));
    var utils = webpack_require_internal(83566);

    // --- 根 Vue 组件定义 ---
    var rootAppComponentDefinition = {
      name: "Clash",
      watch: {
        theme: {
          immediate: true,
          handler: function (newThemeValue) {
            document.body.className = "theme-".concat(newThemeValue);
          },
        },
      },
    };

    // 加载一些样式或组件
    webpack_require_internal(21241);

    // 使用 Vue 的编译器创建根组件实例
    var AppComponent = (0, webpack_require_internal(51900).Z)(
      rootAppComponentDefinition,
      function () {
        var _c = this._self._c;
        return _c("div", { attrs: { id: "app" } }, [_c("router-view")], 1);
      },
      [],
      false,
      null,
      null,
      null,
    ).exports;

    // --- 配置 Vue Router ---
    var vueRouter = webpack_require_internal.n(require("vue-router"));
    vueCore.ZP.use(vueRouter());
    var routerInstance = new (vueRouter())({
      routes: [
        {
          path: "/home",
          name: "landing-page",
          component: webpack_require_internal(42016).Z,
          children: [
            {
              path: "general",
              component: webpack_require_internal(72797).Z,
              meta: { keepAlive: true },
            },
            {
              path: "proxy",
              component: webpack_require_internal(72094).Z,
              meta: { keepAlive: true },
            },
            {
              path: "provider",
              component: webpack_require_internal(38585).Z,
              meta: { keepAlive: true },
            },
            { path: "log", component: webpack_require_internal(11969).Z },
            {
              path: "server",
              component: webpack_require_internal(74775).Z,
              meta: { keepAlive: true },
            },
            {
              path: "connection",
              component: webpack_require_internal(14196).Z,
              meta: { keepAlive: true },
            },
            {
              path: "router",
              component: webpack_require_internal(28779).Z,
              meta: { keepAlive: true },
            },
            {
              path: "setting",
              component: webpack_require_internal(99876).Z,
              meta: { keepAlive: true },
            },
            {
              path: "about",
              component: webpack_require_internal(58323).Z,
              meta: { keepAlive: true },
            },
          ],
        },
        { path: "*", redirect: "/home/general" },
      ],
      saveScrollPosition: true,
    });

    var profileConfig = webpack_require_internal(59273);
    // --- 定义 Emoji 正则表达式 ---
    var emojiRegexPattern =
      /(?:\ud83d\udc68\ud83c\udffb\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffc-\udfff]|\ud83d\udc68\ud83c\udffc\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb\udffd-\udfff]|\ud83d\udc68\ud83c\udffd\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb\udffc\udffe\udfff]|\ud83d\udc68\ud83c\udffe\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb-\udffd\udfff]|\ud83d\udc68\ud83c\udfff\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb-\udffe]|\ud83d\udc69\ud83c\udffb\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffc-\udfff]|\ud83d\udc69\ud83c\udffb\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffc-\udfff]|\ud83d\udc69\ud83c\udffc\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb\udffd-\udfff]|\ud83d\udc69\ud83c\udffc\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffb\udffd-\udfff]|\ud83d\udc69\ud83c\udffd\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb\udffc\udffe\udfff]|\ud83d\udc69\ud83c\udffd\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffb\udffc\udffe\udfff]|\ud83d\udc69\ud83c\udffe\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb-\udffd\udfff]|\ud83d\udc69\ud83c\udffe\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffb-\udffd\udfff]|\ud83d\udc69\ud83c\udfff\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb-\udffe]|\ud83d\udc69\ud83c\udfff\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffb-\udffe]|\ud83e\uddd1\ud83c\udffb\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\ud83c\udffc\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\ud83c\udffd\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\ud83c\udffe\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\ud83c\udfff\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\u200d\ud83e\udd1d\u200d\ud83e\uddd1|\ud83d\udc6b\ud83c[\udffb-\udfff]|\ud83d\udc6c\ud83c[\udffb-\udfff]|\ud83d\udc6d\ud83c[\udffb-\udfff]|\ud83d[\udc6b-\udc6d])|(?:\ud83d[\udc68\udc69]|\ud83e\uddd1)(?:\ud83c[\udffb-\udfff])?\u200d(?:\u2695\ufe0f|\u2696\ufe0f|\u2708\ufe0f|\ud83c[\udf3e\udf73\udf93\udfa4\udfa8\udfeb\udfed]|\ud83d[\udcbb\udcbc\udd27\udd2c\ude80\ude92]|\ud83e[\uddaf-\uddb3\uddbc\uddbd])|(?:\ud83c[\udfcb\udfcc]|\ud83d[\udd74\udd75]|\u26f9)((?:\ud83c[\udffb-\udfff]|\ufe0f)\u200d[\u2640\u2642]\ufe0f)|(?:\ud83c[\udfc3\udfc4\udfca]|\ud83d[\udc6e\udc71\udc73\udc77\udc81\udc82\udc86\udc87\ude45-\ude47\ude4b\ude4d\ude4e\udea3\udeb4-\udeb6]|\ud83e[\udd26\udd35\udd37-\udd39\udd3d\udd3e\uddb8\uddb9\uddcd-\uddcf\uddd6-\udddd])(?:\ud83c[\udffb-\udfff])?\u200d[\u2640\u2642]\ufe0f|(?:\ud83d\udc68\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d\udc68|\ud83d\udc68\u200d\ud83d\udc68\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc68\u200d\ud83d\udc68\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc69\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d[\udc68\udc69]|\ud83d\udc69\u200d\ud83d\udc69\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc69\u200d\ud83d\udc69\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc68\u200d\u2764\ufe0f\u200d\ud83d\udc68|\ud83d\udc68\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc68\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc68\u200d\ud83d\udc68\u200d\ud83d[\udc66\udc67]|\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d[\udc66\udc67]|\ud83d\udc69\u200d\u2764\ufe0f\u200d\ud83d[\udc68\udc69]|\ud83d\udc69\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc69\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc69\u200d\ud83d\udc69\u200d\ud83d[\udc66\udc67]|\ud83c\udff3\ufe0f\u200d\u26a7\ufe0f|\ud83c\udff3\ufe0f\u200d\ud83c\udf08|\ud83c\udff4\u200d\u2620\ufe0f|\ud83d\udc15\u200d\ud83e\uddba|\ud83d\udc41\u200d\ud83d\udde8|\ud83d\udc68\u200d\ud83d[\udc66\udc67]|\ud83d\udc69\u200d\ud83d[\udc66\udc67]|\ud83d\udc6f\u200d\u2640\ufe0f|\ud83d\udc6f\u200d\u2642\ufe0f|\ud83e\udd3c\u200d\u2640\ufe0f|\ud83e\udd3c\u200d\u2642\ufe0f|\ud83e\uddde\u200d\u2640\ufe0f|\ud83e\uddde\u200d\u2642\ufe0f|\ud83e\udddf\u200d\u2640\ufe0f|\ud83e\udddf\u200d\u2642\ufe0f)|[#*0-9]\ufe0f?\u20e3|(?:[©®\u2122\u265f]\ufe0f)|(?:\ud83c[\udc04\udd70\udd71\udd7e\udd7f\ude02\ude1a\ude2f\ude37\udf21\udf24-\udf2c\udf36\udf7d\udf96\udf97\udf99-\udf9b\udf9e\udf9f\udfcd\udfce\udfd4-\udfdf\udff3\udff5\udff7]|\ud83d[\udc3f\udc41\udcfd\udd49\udd4a\udd6f\udd70\udd73\udd76-\udd79\udd87\udd8a-\udd8d\udda5\udda8\uddb1\uddb2\uddbc\uddc2-\uddc4\uddd1-\uddd3\udddc-\uddde\udde1\udde3\udde8\uddef\uddf3\uddfa\udecb\udecd-\udecf\udee0-\udee5\udee9\udef0\udef3]|[\u203c\u2049\u2139\u2194-\u2199\u21a9\u21aa\u231a\u231b\u2328\u23cf\u23ed-\u23ef\u23f1\u23f2\u23f8-\u23fa\u24c2\u25aa\u25ab\u25b6\u25c0\u25fb-\u25fe\u2600-\u2604\u260e\u2611\u2614\u2615\u2618\u2620\u2622\u2623\u2626\u262a\u262e\u262f\u2638-\u263a\u2640\u2642\u2648-\u2653\u2660\u2663\u2665\u2666\u2668\u267b\u267f\u2692-\u2697\u2699\u269b\u269c\u26a0\u26a1\u26a7\u26aa\u26ab\u26b0\u26b1\u26bd\u26be\u26c4\u26c5\u26c8\u26cf\u26d1\u26d3\u26d4\u26e9\u26ea\u26f0-\u26f5\u26f8\u26fa\u26fd\u2702\u2708\u2709\u270f\u2712\u2714\u2716\u271d\u2721\u2733\u2734\u2744\u2747\u2757\u2763\u2764\u27a1\u2934\u2935\u2b05-\u2b07\u2b1b\u2b1c\u2b50\u2b55\u3030\u303d\u3297\u3299])(?:\ufe0f|(?!\ufe0e))|(?:(?:\ud83c[\udfcb\udfcc]|\ud83d[\udd74\udd75\udd90]|[\u261d\u26f7\u26f9\u270c\u270d])(?:\ufe0f|(?!\ufe0e))|(?:\ud83c[\udf85\udfc2-\udfc4\udfc7\udfca]|\ud83d[\udc42\udc43\udc46-\udc50\udc66-\udc69\udc6e\udc70-\udc78\udc7c\udc81-\udc83\udc85-\udc87\udcaa\udd7a\udd95\udd96\ude45-\ude47\ude4b-\ude4f\udea3\udeb4-\udeb6\udec0\udecc]|\ud83e[\udd0f\udd18-\udd1c\udd1e\udd1f\udd26\udd30-\udd39\udd3d\udd3e\uddb5\uddb6\uddb8\uddb9\uddbb\uddcd-\uddcf\uddd1-\udddd]|[\u270a\u270b]))(?:\ud83c[\udffb-\udfff])?|(?:\ud83c\udff4\udb40\udc67\udb40\udc62\udb40\udc65\udb40\udc6e\udb40\udc67\udb40\udc7f|\ud83c\udff4\udb40\udc67\udb40\udc62\udb40\udc73\udb40\udc63\udb40\udc74\udb40\udc7f|\ud83c\udff4\udb40\udc67\udb40\udc62\udb40\udc77\udb40\udc6c\udb40\udc73\udb40\udc7f|\ud83c\udde6\ud83c[\udde8-\uddec\uddee\uddf1\uddf2\uddf4\uddf6-\uddfa\uddfc\uddfd\uddff]|\ud83c\udde7\ud83c[\udde6\udde7\udde9-\uddef\uddf1-\uddf4\uddf6-\uddf9\uddfb\uddfc\uddfe\uddff]|\ud83c\udde8\ud83c[\udde6\udde8\udde9\uddeb-\uddee\uddf0-\uddf5\uddf7\uddfa-\uddff]|\ud83c\udde9\ud83c[\uddea\uddec\uddef\uddf0\uddf2\uddf4\uddff]|\ud83c\uddea\ud83c[\udde6\udde8\uddea\uddec\udded\uddf7-\uddfa]|\ud83c\uddeb\ud83c[\uddee-\uddf0\uddf2\uddf4\uddf7]|\ud83c\uddec\ud83c[\udde6\udde7\udde9-\uddee\uddf1-\uddf3\uddf5-\uddfa\uddfc\uddfe]|\ud83c\udded\ud83c[\uddf0\uddf2\uddf3\uddf7\uddf9\uddfa]|\ud83c\uddee\ud83c[\udde8-\uddea\uddf1-\uddf4\uddf6-\uddf9]|\ud83c\uddef\ud83c[\uddea\uddf2\uddf4\uddf5]|\ud83c\uddf0\ud83c[\uddea\uddec-\uddee\uddf2\uddf3\uddf5\uddf7\uddfc\uddfe\uddff]|\ud83c\uddf1\ud83c[\udde6-\udde8\uddee\uddf0\uddf7-\uddfb\uddfe]|\ud83c\uddf2\ud83c[\udde6\udde8-\udded\uddf0-\uddff]|\ud83c\uddf3\ud83c[\udde6\udde8\uddea-\uddec\uddee\uddf1\uddf4\uddf5\uddf7\uddfa\uddff]|\ud83c\uddf4\ud83c\uddf2|\ud83c\uddf5\ud83c[\udde6\uddea-\udded\uddf0-\uddf3\uddf7-\uddf9\uddfc\uddfe]|\ud83c\uddf6\ud83c\udde6|\ud83c\uddf7\ud83c[\uddea\uddf4\uddf8\uddfa\uddfc]|\ud83c\uddf8\ud83c[\udde6-\uddea\uddec-\uddf4\uddf7-\uddf9\uddfb\uddfd-\uddff]|\ud83c\uddf9\ud83c[\udde6\udde8\udde9\uddeb-\udded\uddef-\uddf4\uddf7\uddf9\uddfb\uddfc\uddff]|\ud83c\uddfa\ud83c[\udde6\uddec\uddf2\uddf3\uddf8\uddfe\uddff]|\ud83c\uddfb\ud83c[\udde6\udde8\uddea\uddec\uddee\uddf3\uddfa]|\ud83c\uddfc\ud83c[\uddeb\uddf8]|\ud83c\uddfd\ud83c\uddf0|\ud83c\uddfe\ud83c[\uddea\uddf9]|\ud83c\uddff\ud83c[\udde6\uddf2\uddfc]|\ud83c[\udccf\udd8e\udd91-\udd9a\udde6-\uddff\ude01\ude32-\ude36\ude38-\ude3a\ude50\ude51\udf00-\udf20\udf2d-\udf35\udf37-\udf7c\udf7e-\udf84\udf86-\udf93\udfa0-\udfc1\udfc5\udfc6\udfc8\udfc9\udfcf-\udfd3\udfe0-\udff0\udff4\udff8-\udfff]|\ud83d[\udc00-\udc3e\udc40\udc44\udc45\udc51-\udc65\udc6a\udc6f\udc79-\udc7b\udc7d-\udc80\udc84\udc88-\udca9\udcab-\udcfc\udcff-\udd3d\udd4b-\udd4e\udd50-\udd67\udda4\uddfb-\ude44\ude48-\ude4a\ude80-\udea2\udea4-\udeb3\udeb7-\udebf\udec1-\udec5\uded0-\uded2\uded5\udeeb\udeec\udef4-\udefa\udfe0-\udfeb]|\ud83e[\udd0d\udd0e\udd10-\udd17\udd1d\udd20-\udd25\udd27-\udd2f\udd3a\udd3c\udd3f-\udd45\udd47-\udd71\udd73-\udd76\udd7a-\udda2\udda5-\uddaa\uddae-\uddb4\uddb7\uddba\uddbc-\uddca\uddd0\uddde-\uddff\ude70-\ude73\ude78-\ude7a\ude80-\ude82\ude90-\ude95]|[\u23e9-\u23ec\u23f0\u23f3\u267e\u26ce\u2705\u2728\u274c\u274e\u2753-\u2755\u2795-\u2797\u27b0\u27bf\ue50a])|\ufe0f/g;
    /**
     * 安装 Emoji 移除插件
     * 为所有 Vue 组件添加 $removeEmoji 方法
     */
    function installEmojiPlugin(VueConstructor, options) {
      var store = options.store;
      VueConstructor.prototype.$removeEmoji = function (text) {
        return text.replace(emojiRegexPattern, "");
      };
    }

    // --- 加载更多依赖 ---
    var constants = webpack_require_internal(33182);
    var iniParser =
      (webpack_require_internal(54387), webpack_require_internal(11442));
    var iniParser_default = webpack_require_internal.n(iniParser);
    var logger = webpack_require_internal(86173);
    var logger_default = webpack_require_internal.n(logger);
    var defaultBypassList = webpack_require_internal(8359);
    var sysproxyHelper = webpack_require_internal(19102);
    var lodash_cloneDeep =
      (webpack_require_internal(8369), webpack_require_internal(24793));
    var childProcess = webpack_require_internal(32081);
    var Tray = webpack_require_internal(71017);
    var DEFAULT_PROXY_HOST = "127.0.0.1";

    /**
     * 安装系统代理插件
     * 为核心功能：设置/获取系统代理、获取托盘图标
     */
    function installSystemProxyPlugin(VueConstructor, options) {
      var _setSystemProxyAsync;

      // --- 设置系统代理 ---
      VueConstructor.prototype.$setSystemProxy =
        ((_setSystemProxyAsync = vue_default()(
          marked_default().mark(function enableSystemProxy(enableFlag) {
            var settings,
              bypassText,
              staticHost,
              proxyHost,
              bypassArray,
              parsedBypass,
              mixedPort,
              success,
              args,
              result;
            return marked_default().wrap(
              function (context) {
                while (true)
                  switch ((context.prev = context.next)) {
                    case 0:
                      logger_default().info("set system proxy to", enableFlag);
                      settings = options.store.state.app.settings;
                      bypassText = settings.bypassText;
                      staticHost = settings.staticSystemProxyHost;
                      proxyHost =
                        staticHost === undefined
                          ? DEFAULT_PROXY_HOST
                          : staticHost;
                      bypassArray = [];
                      if (bypassText)
                        try {
                          parsedBypass = iniParser.parse(bypassText);
                          bypassArray =
                            (parsedBypass.bypass === undefined
                              ? []
                              : parsedBypass.bypass) || [];
                        } catch (e) {}
                      else bypassArray = defaultBypassList.Z;

                      context.prev = 5;
                      mixedPort = options.store.getters.mixedPort;
                      if (mixedPort !== 0) {
                        context.next = 9;
                        break; // 这里不能用 break，改为 goto
                      }
                      return context.abrupt("return", false);

                    case 9:
                      success = false;
                      if (!(0, utils.V5)()) {
                        // macOS
                        context.next = 24;
                        break; // 这里不能用 break，改为 goto
                      }
                      args = enableFlag
                        ? [
                            "-http",
                            proxyHost + ":" + mixedPort,
                            "-https",
                            proxyHost + ":" + mixedPort,
                            "-socks",
                            proxyHost + ":" + mixedPort,
                          ]
                        : ["-stop"];
                      context.next = 14;
                      return (0, sysproxyHelper.p)(args);

                    case 14:
                      if (!context.sent.success) {
                        context.next = 22;
                        break; // 这里不能用 break，改为 goto
                      }
                      context.next = 19;
                      return (0, sysproxyHelper.p)([
                        "-bypass",
                        bypassArray.join(","),
                      ]);

                    case 19:
                      if (context.sent.success) {
                        success = true;
                        options.store.commit("CHANGE_STATUS", {
                          status: enableFlag
                            ? constants.r.SYSTEM_PROXY
                            : constants.r.DEFAULT,
                        });
                      }
                      context.next = 46;
                      break; // 这里不能用 break，改为 goto

                    case 24:
                      if (!(0, utils.Kr)()) {
                        // Windows
                        context.next = 46;
                        break; // 这里不能用 break，改为 goto
                      }
                      var appSettings = options.store.state.app.settings;
                      var proxyTypeIndex = appSettings.systemProxyTypeIndex;
                      var specifyHttpProtocol =
                        appSettings.specifyHttpProxyProtocol;
                      var sysproxyPath = Tray.join(
                        options.store.getters.filesPath,
                        "win",
                        "common",
                      );
                      var sysproxyArgs = ["set", "1"];

                      if (!enableFlag) {
                        context.next = 44;
                        break; // 这里不能用 break，改为 goto
                      }

                      if (proxyTypeIndex !== 0) {
                        context.next = 36;
                        break; // 这里不能用 break，改为 goto
                      }
                      // 全局模式
                      var proxyAddress = proxyHost + ":" + mixedPort;
                      sysproxyArgs = [
                        "global",
                        specifyHttpProtocol
                          ? "http=http://" +
                            proxyAddress +
                            ";https=http://" +
                            proxyAddress
                          : proxyAddress,
                      ];
                      sysproxyArgs.push(bypassArray.join(";"));
                      context.next = 44;
                      break; // 这里不能用 break，改为 goto

                    case 36:
                      // PAC 模式
                      context.prev = 36;
                      var pacUrl =
                        "http://" +
                        proxyHost +
                        ":" +
                        options.store.state.app.innerServerPort +
                        "/pac?t=" +
                        new Date().getTime();
                      sysproxyArgs = ["pac", pacUrl];
                      context.next = 44;
                      break; // 这里不能用 break，改为 goto

                    case 41:
                      context.prev = 41;
                      context.t0 = context.catch(36);
                      return context.abrupt("return", false);

                    case 44:
                      // 执行 sysproxy.exe
                      if (
                        childProcess.spawnSync("sysproxy.exe", sysproxyArgs, {
                          cwd: sysproxyPath,
                          windowsHide: true,
                        }).status === 0
                      ) {
                        success = true;
                        options.store.commit("CHANGE_STATUS", {
                          status: enableFlag
                            ? constants.r.SYSTEM_PROXY
                            : constants.r.DEFAULT,
                        });
                      }
                    case 46:
                      return context.abrupt("return", success);
                    case 49:
                      context.prev = 49;
                      context.t1 = context.catch(5);
                      console.error(context.t1.stack);
                    case 52:
                      return context.abrupt("return", false);
                    case 53:
                  }
              },
              enableSystemProxy,
              null,
              [
                [5, 49],
                [36, 41],
              ],
            );
          }),
        )),
        function (enableFlag) {
          return _setSystemProxyAsync.apply(this, arguments);
        });

      // --- 获取系统代理状态 ---
      VueConstructor.prototype.$getSystemProxyStatus = function () {
        var isProxyEnabled = false;
        if ((0, utils.V5)()) {
          // macOS
          var clashPath = options.store.state.app.clashPath;
          var result = childProcess.spawnSync("./sysproxy", ["-show"], {
            cwd: clashPath,
            windowsHide: true,
          });
          if (result.error) return false;
          if (result.output) {
            var outputStr = result.output.toString();
            if (/socks=/.test(outputStr)) isProxyEnabled = true;
          }
          options.store.commit("CHANGE_STATUS", {
            status: isProxyEnabled
              ? constants.r.SYSTEM_PROXY
              : constants.r.DEFAULT,
          });
          return isProxyEnabled;
        }
        // Windows
        var sysproxyPath = Tray.join(
          options.store.getters.filesPath,
          "win",
          "common",
        );
        var queryResult = childProcess.spawnSync("sysproxy.exe", ["query"], {
          cwd: sysproxyPath,
          windowsHide: true,
        });
        if (queryResult.error) isProxyEnabled = false;
        if (queryResult.status === 0 && queryResult.stdout) {
          isProxyEnabled =
            queryResult.stdout[0] === 51 || queryResult.stdout[0] === 53; // ASCII '3' or '5'
        }
        options.store.commit("CHANGE_STATUS", {
          status: isProxyEnabled
            ? constants.r.SYSTEM_PROXY
            : constants.r.DEFAULT,
        });
        return isProxyEnabled;
      };

      // --- 获取托盘图标路径 ---
      VueConstructor.prototype.$getTrayIcon = function (isRunning) {
        var currentMode =
          arguments.length > 1 && arguments[1] !== undefined
            ? arguments[1]
            : "rule";
        var appState = options.store.state.app;
        var clashPath =
          appState.clashPath === undefined ? "" : appState.clashPath;
        var settings = appState.settings === undefined ? {} : appState.settings;
        var iconWhenProxyOn = settings.iconSystemProxy;
        var iconWhenProxyOff = settings.iconDefault;
        var useModeSpecificIcons = settings.useModeIcons;

        if (useModeSpecificIcons && useModeSpecificIcons !== 0) {
          return Tray.join(
            __static,
            "tray",
            "win",
            (isRunning || modifyState.isTun || modifyState.isMixin
              ? "on"
              : "off") +
              "_" +
              currentMode +
              ".png",
          );
        } else {
          var iconPath;
          if (isRunning || modifyState.isTun || modifyState.isMixin) {
            if (iconWhenProxyOn) {
              if (Tray.isAbsolute(iconWhenProxyOn)) {
                iconPath = iconWhenProxyOn;
              } else {
                iconPath = Tray.join(clashPath, iconWhenProxyOn);
              }
            } else {
              if (modifyState.isTun && modifyState.isMixin && isRunning)
                iconPath = Tray.join(
                  __static,
                  "tray",
                  "win",
                  "tray_orange.ico",
                );
              else if (modifyState.isTun && isRunning)
                iconPath = Tray.join(__static, "tray", "win", "tray_green.ico");
              else if (modifyState.isMixin && isRunning)
                iconPath = Tray.join(
                  __static,
                  "tray",
                  "win",
                  "tray_light_blue.ico",
                );
              else if (modifyState.isMixin && modifyState.isTun)
                iconPath = Tray.join(__static, "tray", "win", "tray_brown.ico");
              else if (modifyState.isTun)
                iconPath = Tray.join(__static, "tray", "win", "tray_pink.ico");
              else if (modifyState.isMixin)
                iconPath = Tray.join(
                  __static,
                  "tray",
                  "win",
                  "tray_purple.ico",
                );
              else
                iconPath = Tray.join(
                  __static,
                  "tray",
                  "win",
                  "tray_reverse.ico",
                );
            }
          } else {
            if (iconWhenProxyOff) {
              if (Tray.isAbsolute(iconWhenProxyOff)) {
                iconPath = iconWhenProxyOff;
              } else {
                iconPath = Tray.join(clashPath, iconWhenProxyOff);
              }
            } else {
              iconPath = Tray.join(__static, "tray", "win", "tray_normal.ico");
            }
          }
          return iconPath;
        }
      };
    }

    // --- 安装开机自启插件 ---
    var fsExtra = webpack_require_internal(319);
    var fsExtra_default = webpack_require_internal.n(fsExtra);
    var path = webpack_require_internal(63038);
    var path_default = webpack_require_internal.n(path);
    var fs = webpack_require_internal(57147);
    var fs_default = webpack_require_internal.n(fs);

    /**
     * 设置应用开机自启
     * @param {boolean} enableFlag - 是否启用
     */
    function setAutoLaunch(enableFlag) {
      return setupAutoLaunchAsync.apply(this, arguments);
    }

    function setupAutoLaunchAsync() {
      return (setupAutoLaunchAsync = vue_default()(
        marked_default().mark(function configureAutoLaunch(enableFlag) {
          var version,
            exePath,
            homeDir,
            autostartDir,
            desktopFilePath,
            desktopFileContent;
          return marked_default().wrap(function (context) {
            while (true)
              switch ((context.prev = context.next)) {
                case 0:
                  if (!(0, utils.IJ)()) {
                    // Linux
                    context.next = 14;
                    break; // 这里不能用 break，改为 goto
                  }
                  context.next = 3;
                  return Promise.all(
                    [
                      ["getVersion"],
                      ["getPath", "exe"],
                      ["getPath", "home"],
                    ].map(function (ipcArgs) {
                      return pUtils.ipcRenderer.invoke.apply(
                        pUtils.ipcRenderer,
                        ["app"].concat(fsExtra_default()(ipcArgs)),
                      );
                    }),
                  );

                case 3:
                  [version, exePath, homeDir] = path_default()(context.sent, 3);
                  autostartDir = path.join(homeDir, ".config", "autostart");
                  desktopFilePath = path.join(autostartDir, "cfw.desktop");
                  desktopFileContent =
                    "[Desktop Entry]\nType=Application\nVersion=" +
                    version +
                    '\nName=Clash for Windows\nComment=Clash for Windows startup script\nExec="' +
                    exePath +
                    '"\nStartupNotify=false\nTerminal=false';

                  if (enableFlag) {
                    if (!fs.existsSync(autostartDir))
                      fs.mkdirSync(autostartDir);
                    fs.writeFileSync(desktopFilePath, desktopFileContent);
                  } else if (fs.existsSync(desktopFilePath)) {
                    fs.unlinkSync(desktopFilePath);
                  }
                  context.next = 16;
                  break; // 这里不能用 break，改为 goto

                case 14:
                  // Windows/macOS: 调用 Electron API
                  context.next = 16;
                  return pUtils.ipcRenderer.invoke(
                    "app",
                    "setLoginItemSettings",
                    { openAtLogin: enableFlag },
                  );

                case 16:
                case "end":
                  return context.stop();
              }
          }, configureAutoLaunch);
        }),
      )).apply(this, arguments);
    }

    function installAutoLaunchPlugin(VueConstructor) {
      VueConstructor.prototype.$setAutoLaunch = setAutoLaunch;
    }

    // --- 加载通知组件 ---
    webpack_require_internal(58583);

    // --- 对象合并辅助函数 (来自 Babel) ---
    function getOwnEnumerablePropertySymbols(obj, flag) {
      var ownKeys = Object.keys(obj);
      if (Object.getOwnPropertySymbols) {
        var symbolKeys = Object.getOwnPropertySymbols(obj);
        (flag &&
          (symbolKeys = symbolKeys.filter(function (t) {
            return Object.getOwnPropertyDescriptor(obj, t).enumerable;
          })),
          ownKeys.push.apply(ownKeys, symbolKeys));
      }
      return ownKeys;
    }

    function mergeObjectWithDescriptors(target) {
      for (var i = 1; i < arguments.length; i++) {
        var source = arguments[i] != null ? arguments[i] : {};
        if (i % 2) {
          getOwnEnumerablePropertySymbols(Object(source), true).forEach(
            function (key) {
              regeneratorRuntime_default()(
                target,
                key,
                Object.getOwnPropertyDescriptor(source, key),
              );
            },
          );
        } else {
          Object.getOwnPropertyDescriptors
            ? Object.defineProperties(
                target,
                Object.getOwnPropertyDescriptors(source),
              )
            : getOwnEnumerablePropertySymbols(Object(source)).forEach(
                function (key) {
                  Object.defineProperty(
                    target,
                    key,
                    Object.getOwnPropertyDescriptor(source, key),
                  );
                },
              );
        }
      }
      return target;
    }

    // --- 通知/弹窗插件 ---
    var notificationComponentFiles = webpack_require_internal(20667);
    var notificationPlugin = {
      install: function (VueConstructor, pluginOptions) {
        var store = pluginOptions.store;
        notificationComponentFiles.keys().forEach(function (componentFilePath) {
          var componentName = componentFilePath.replace(/(\.\/|\.vue)/g, "");
          var componentInstance = new (VueConstructor.extend(
            mergeObjectWithDescriptors(
              {},
              notificationComponentFiles(componentFilePath).default,
              { store: store },
            ),
          ))();

          var domElement = componentInstance.$mount().$el;
          document.body.appendChild(domElement);
          VueConstructor.prototype["$".concat(componentName)] =
            componentInstance.show;
        });
      },
    };

    // --- Vuex 辅助函数 ---
    var vuexHelpers = webpack_require_internal(23321);

    // --- 初始化 Vue 应用 ---
    vueCore.ZP.use(notificationPlugin, { store: profileConfig.Z });
    if (!process.env.IS_WEB) vueCore.ZP.use(webpack_require_internal(26400)); // 条件性地使用 Electron 插件

    // 安装我们定义的三个插件
    vueCore.ZP.use(emojiRemovalPlugin, { store: profileConfig.Z });
    vueCore.ZP.use(systemProxyPlugin, { store: profileConfig.Z });
    vueCore.ZP.use(autoLaunchPlugin);

    vueCore.ZP.config.productionTip = false;

    // --- 全局混入 (Mixin) ---
    vueCore.ZP.mixin({
      data: function () {
        return { mixinScrollTop: 0 };
      },
      computed: mergeObjectWithDescriptors(
        mergeObjectWithDescriptors(
          mergeObjectWithDescriptors(
            mergeObjectWithDescriptors(
              {},
              (0, vuexHelpers.mapState)({
                clashPath: function (state) {
                  return state.app.clashPath;
                },
              }),
            ),
            {},
            {
              isWindows: function () {
                return (0, utils.Kr)();
              },
              isMacOS: function () {
                return (0, utils.V5)();
              },
              isLinux: function () {
                return (0, utils.IJ)();
              },
            },
            (0, vuexHelpers.mapState)({
              rawSettingsFromStore: function (state) {
                // 重命名为 rawSettingsFromStore 以区分
                return state.app.settings;
              },
            }),
          ),
          (0, vuexHelpers.mapGetters)({ theme: "theme" }),
        ),
        {},
        {
          // 响应式 settings 对象，修改会自动保存
          settings: function () {
            var self = this;
            if (this.rawSettingsFromStore) {
              return new Proxy(lodash_cloneDeep(this.rawSettingsFromStore), {
                get: function (target, prop) {
                  return target[prop];
                },
                set: function (target, prop, value) {
                  target[prop] = value;
                  self.saveSettingsObject({ obj: lodash_cloneDeep(target) }); // 自动触发保存
                  return true;
                },
              });
            }
          },
        },
      ),
      methods: mergeObjectWithDescriptors(
        mergeObjectWithDescriptors(
          {},
          (0, vuexHelpers.mapMutations)({
            saveSettingsObject: "SAVE_SETTINGS_OBJECT",
            setSettingsObject: "SET_SETTINGS_OBJECT",
          }),
        ),
        {},
        {
          /**
           * 重启整个 Electron 应用
           */
          reloadElectron: function () {
            return vue_default()(
              marked_default().mark(function restartApp() {
                return marked_default().wrap(function (context) {
                  while (true)
                    switch ((context.prev = context.next)) {
                      case 0:
                        context.next = 2;
                        return pUtils.ipcRenderer.invoke("app", "relaunch");
                      case 2:
                        context.next = 4;
                        return pUtils.ipcRenderer.invoke("app", "exit", 0);
                      case 4:
                      case "end":
                        return context.stop();
                    }
                }, restartApp);
              }),
            )();
          },
          /**
           * 从 cfw-settings.yaml 文件加载用户设置
           */
          loadSettings: function () {
            var settings = {};
            try {
              var fs = fs_default();
              var path = path_default();
              var yaml = iniParser_default();
              var configPath = path.join(this.clashPath, "cfw-settings.yaml");
              var fileContent = fs.readFileSync(configPath).toString();
              settings = yaml.parse(fileContent);
            } catch (err) {
              /* 忽略读取错误，使用默认值 */
            }

            // 应用默认值
            var mergedSettings = {
              showNewVersionIcon: settings.showNewVersionIcon !== false,
              hideAfterStartup: settings.hideAfterStartup === true,
              randomControllerPort: settings.randomControllerPort !== false,
              runTimeFormat: settings.runTimeFormat || "hh : mm : ss",
              trayOrders: settings.trayOrders || [
                ["icon"],
                ["status", "traffic", "text"],
              ],
              hideTrayIcon: settings.hideTrayIcon === true,
              connShowProcess: settings.connShowProcess !== false,
              showTrayProxyDelayIndicator:
                settings.showTrayProxyDelayIndicator !== false,
              checkForUpdates: settings.checkForUpdates !== false,
              disableLoadingAdsLink: settings.disableLoadingAdsLink !== false,
              ...settings,
            };

            if (settings.language != null) {
              modifyState.languageInProfile = settings.language;
            }

            this.setSettingsObject({ obj: mergedSettings });
          },
        },
      ),
      // 页面路由钩子，用于记忆滚动位置
      beforeRouteEnter: function (to, from, next) {
        next(function (vm) {
          var scrollEl = vm.$refs["mixin-scroll-content"];
          if (scrollEl) {
            var el = "$el" in scrollEl ? scrollEl.$el : scrollEl;
            el.style.scrollBehavior = "auto";
            setTimeout(function () {
              el.style.scrollBehavior = "smooth";
            }, 1);
            vm.$nextTick(function () {
              el.scrollTop = vm.mixinScrollTop;
            });
          }
        });
      },
      beforeRouteLeave: function (to, from, next) {
        var scrollEl = this.$refs["mixin-scroll-content"];
        if (scrollEl) {
          this.mixinScrollTop =
            "$el" in scrollEl ? scrollEl.$el.scrollTop : scrollEl.scrollTop;
        }
        next();
      },
    });

    // --- 创建并挂载根 Vue 实例 ---
    new vueCore.ZP({
      components: { App: AppComponent },
      router: routerInstance,
      store: profileConfig.Z,
      template: "<App/>",
    }).$mount("#app");
  })();
  // --- 应用入口代码结束 ---

  module.exports = applicationEntryPoint;
})();
