/**
 * 版本雷达数据：Pi（earendil-works/pi）官方 release notes 的中文精选解读。
 * 来源：https://github.com/earendil-works/pi/releases
 * 每条变更标注对应的指南章节（chapters），或归为 TUI / 扩展 / Provider / 工程 四类。
 * 由每周定时任务检查新版本并增补（见 CHANGELOG_UPDATED）。
 */

export interface ChangelogItem {
  /** 中文一句话解读 */
  text: string;
  /** 对应的指南章节号（1-10），可多个 */
  chapters?: number[];
  /** 非章节归类标签 */
  tag?: "TUI" | "扩展" | "Provider" | "工程" | "安全";
  /** 不兼容变更标记 */
  breaking?: boolean;
}

export interface ChangelogVersion {
  version: string;
  date: string;
  /** 这个版本的一句话主线 */
  headline: string;
  items: ChangelogItem[];
}

export const CHANGELOG_UPDATED = "2026-12-14";
export const CHANGELOG_SOURCE = "https://github.com/earendil-works/pi/releases";

export const changelogVersions: ChangelogVersion[] = [
  {
    version: "v1.10",
    date: "2026-12-11",
    headline: "GPT-6.3 Astra 上线，codemode 工具支持「挂等区域」异步就绪（reachesTools 变空，breaking），长会话渲染提速 7 倍",
    items: [
      {
        text: "GPT-6.3 Astra 上线 openai / openai-codex 两家，照例拒绝 thinking off（不接受 none/minimal effort）",
        chapters: [4],
        tag: "Provider",
      },
      {
        text: "codemode 的 reachesTools 不再返回任何工具：晚注册工具的扩展（在 tool_call handler 里注册）不再被脚本探知，必须改用 pi.registerPendingNamespace() 声明「区域还没到」——配套 pi.getPendingNamespaces() 可查询",
        chapters: [5],
        tag: "扩展",
        breaking: true,
      },
      {
        text: "「挂等区域」机制落地：codemode 脚本可以在工具注册前就调用它（任意大小写拼写），调用显示为运行中并最多等一分钟，失败时说明是区域挂了、还在连接还是根本没这个工具；正在连接的 MCP 服务器也算挂等区域——启动慢的 MCP 只卡住真正用它脚本的，不再拖累全体",
        chapters: [5],
      },
      {
        text: "长会话渲染大提速：屏幕上方未变化的行直接复用上一帧，5 万行转录一帧从 57ms 降到 8ms、内存少占约 40MB；西里尔、希腊等文字的折行跳过 Intl.Segmenter 快约 8 倍",
        tag: "TUI",
      },
      {
        text: "llama.cpp 思考级别跟着聊天模板走：模板自报 effort 级别的模型（如 Qwen3.8 的 low/medium/xhigh）在 /thinking 里给的就是这几档，选中档位还会顺手把服务端 reasoning = off 的思维打开",
        chapters: [4],
      },
    ],
  },
  {
    version: "v1.9",
    date: "2026-12-09",
    headline: "Google AI Ultra 订阅登录上线，codemode 新增 api() 自查工具、描述瘦身三分之二；v1.9.1 系统提示词自报模型名",
    items: [
      {
        text: "Google AI Ultra 套餐直接登录：/login google-ai-ultra 即可用套餐月度额度跑 Gemini 4 Hydrogen / Neon / Carbon 和 Gemini 3.5 Flash-Lite",
        chapters: [4],
        tag: "Provider",
      },
      {
        text: "codemode 学会自查 API：脚本用 api() 按任意拼写查区域与工具签名（github、mcp__github__get_me、github.get_me 都行），也能 { query } 搜索；工具清单挪进系统提示词的 codemode 一节（MCP 服务器一并列出），工具描述缩短到原来三分之一，codemode.inlineBudget 默认从 3000 改为 0",
        chapters: [5],
      },
      {
        text: "模型列表有了身份标签：/model 给 llama.cpp 模型标注 preset / models-dir / hf cache / draft for <preset>，已加载的排最前；扩展 provider 可设 label 和 rank，模糊匹配 --model 优先选 rank 低的——不会再误中某个 preset 的草稿模型",
        chapters: [4],
        tag: "TUI",
      },
      {
        text: "系统提示词新增 model 一节，写明当前请求发给谁并跟随换模型——没有它时 Qwen4 35B A3B 约一半的 agent 回合跳过推理（v1.9.1）",
        chapters: [8],
      },
      {
        text: "Radius 会员制上线（首个权益是 Inference）；Radius 默认模型换成 deepseek-v4.1-flash，balanced 虚拟模型退役（v1.9.1）",
        tag: "Provider",
      },
      {
        text: "导出会话的用量统计对齐 /session：/export、/share、--export 的头部现在把工具结果、缓存保温、压缩和分支摘要的 token 与成本都算上，不再只算助手回复（v1.9.1）",
        chapters: [10],
      },
    ],
  },
  {
    version: "v1.8",
    date: "2026-12-03",
    headline: "MCP 支持 2026-07-28 无状态修订，Windows shell 调用方式变更（breaking），扩展可补记子代理用量",
    items: [
      {
        text: "MCP 会讲 2026-07-28 无状态修订了：拒绝 initialize 的服务器自动改用新协议（工具列表变化靠 subscriptions/listen 跟随），mcp.json 里写 \"protocol\": \"2026-07-28\" 可对双协议服务器强制启用；mcp.json 还有了官方 $schema，编辑器可校验补全",
        chapters: [5],
      },
      {
        text: "Windows 上 getShellConfig() 对 Git Bash 等 bash.exe 返回 commandTransport: \"env\"：命令改从 SHELL_COMMAND_ENV_VAR 指定的环境变量传入，不再拼在 args 后面——按旧方式 spawn shell 的扩展必须改；顺带修好了 Git Bash 下超过约 8KB 的 bash 命令只执行一部分却返回 0 的老bug",
        tag: "扩展",
        breaking: true,
      },
      {
        text: "SessionManager.open(path) 不传 sessionDir 时，/new、/fork、/clone 的新会话改存到会话 cwd 的默认目录，而不是被打开文件所在的文件夹；要保留旧行为需显式传 sessionDir，配套新增 getCustomSessionDir()（v1.8 同时修了一批「换目录继续」被误判为自定义 sessionDir 的连锁问题）",
        chapters: [10],
        tag: "扩展",
        breaking: true,
      },
      {
        text: "OpenRouter 图像 API 改名：chat-completions 图像接口从 openrouter-images 改叫 openrouter-chat-images，openrouter-images 现在专指 POST /images 端点（codemode 生图因此支持只在 /images 上服务的模型）；models.json 里手写过 \"api\": \"openrouter-images\" 的要改名，1.7.0 存的模型自动迁移",
        tag: "Provider",
        breaking: true,
      },
      {
        text: "扩展可补记用量：pi.appendUsage() 让扩展把会话消息之外的模型消耗（比如子代理跑的）记进 footer 成本与会话统计",
        tag: "扩展",
      },
      {
        text: "安全更新两连：cross-spawn 升 7.1.2 修 Windows cmd.exe 批处理命令注入（GHSA-ghv9-86vm-4v8m，注意 Windows 上 mcp.json 里 \"command\": \"npx -y foo\" 这类内嵌参数的写法现在会报错，参数要挪进 args）；minimatch 升 11.0.9 修通配符慢编译与缓存膨胀，展开超 10 万的 glob 直接报错而不是挂死",
        tag: "安全",
      },
    ],
  },
  {
    version: "v1.7",
    date: "2026-11-27",
    headline: "终端重启后会话原样复活（OSC 7577），codemode 学会生图，安装遥测整体拆除（breaking）",
    items: [
      {
        text: "终端会话复活：支持 Program Resume Protocol（OSC 7577）的终端（如 Rex）重启后能把当前 pi 会话原样拉回来——恢复命令按原样带上启动时的 --tools、--no-extensions、-e、--skill、--system-prompt 等限制标志，终端无法借机恢复出一个权限更大的会话；配套新增 --agent-dir <dir>（PI_CODING_AGENT_DIR 的命令行形态），按项目分 pi 配置的玩家恢复时不再丢目录",
        chapters: [10],
        tag: "安全",
      },
      {
        text: "codemode 能生成图片了：models.generateImages() 接入 Radius 图像模型，第三参数可传 { aspectRatio, size } 控制 OpenRouter 图像模型的画幅与尺寸；Radius 的图像与分类器模型同时进入内置目录",
        chapters: [5],
      },
      {
        text: "安装遥测整体拆除：新装与更新不再上报 /api/report-install，enableInstallTelemetry 设置（SettingsManager.getEnableInstallTelemetry()/setEnableInstallTelemetry()）和 PI_TELEMETRY 环境变量一并移除——代码里引用这些 API 的扩展要清理",
        tag: "工程",
        breaking: true,
      },
      {
        text: "GitHub Copilot 的 prompt 缓存更耐造：支持的 Claude 5.x / GPT-6 模型上改 thinking 级别不再破缓存，Claude 5.x 换工具也保缓存，Copilot Claude 模型新增 cache warming；GPT-5.3 Codex 与 MAI-Code 现在能收到会话中途的系统消息",
        chapters: [8],
        tag: "Provider",
      },
      {
        text: "默认模型洗牌：Cloudflare 弃用 Kimi K2.6/K2.7 Code，cloudflare-workers-ai 与 cloudflare-ai-gateway 默认换成 @cf/zai-org/glm-5.3；ant-ling 默认从退役的 Ring-2.6-1T 换成 Ling-3.1-flash（thinkingFormat: \"ant-ling\" 保留为 \"deepseek\" 的废弃别名）；Qwen Token Plan Individual 用 qwen4-max 接替 qwen4-max-preview",
        tag: "Provider",
      },
      {
        text: "!! 命令不再虚占上下文：模型本来就看不到 !! 输出，之前却计入上下文估算，大输出会提前触发压缩、挤掉近期历史——现在不计了",
        chapters: [8],
      },
    ],
  },
  {
    version: "v1.6",
    date: "2026-11-20",
    headline: "GPT-6.2 双模型上线并成为默认，扩展 render 输出改只读（breaking），find 路径模式对齐 grep；v1.6.1 通知设置一分四（breaking）、决策模型进 classify",
    items: [
      {
        text: "GPT-6.2 Astra / Sol 上线 openai / azure / openai-codex 三家，Sol 成为三家共同默认（价格不变）；两模型都拒绝 thinking off（不接受 none/minimal effort），Azure 给到 1.05M 上下文",
        chapters: [4],
        tag: "Provider",
      },
      {
        text: "扩展组件 render() 现在返回 readonly string[]：Container 在子组件不变时复用缓存数组，原地修改渲染输出（包括 Container 子类里 super.render()）的扩展必须先复制——这是全屏长会话滚动不再吃满一个 CPU 核的同一次重构",
        tag: "扩展",
        breaking: true,
      },
      {
        text: "find 工具的路径模式与 grep 对齐：相对搜索目录匹配，src/*.ts 不再误中 pkg/src/a.ts，任意深度要写 **/src/*.ts；不带 / 的模式仍按文件名全深度匹配",
        chapters: [5],
      },
      {
        text: "Qwen Token Plan 迁移到新网关（qwencloudapi / qianwenaiapi，旧 aliyuncs 域名仍可用），qwen-token-plan 改名 Team；新增 qwen4-max-preview、deepseek-v4.1-flash，key 变量可按 Team/Individual 分设",
        tag: "Provider",
      },
      {
        text: "缓存可见性补全：OpenAI 丢弃 reasoning items 时转录给出提示（如压缩后的 prefix_mismatch，showCacheMissNotices 开启时显示）；Codex 上改 thinking 级别不再让 prompt 缓存失效、GPT-6.2 系统提示缓存命中修复",
        chapters: [8],
      },
      {
        text: "RPC / SDK 会话替换修复一批：new_session / switch_session / fork 不再重复跑扩展的 session_start 与 resources_discover；扩展 pi.events handler 抛错改为规范上报（聊天 / extension_error / Extension error），不再 console.error 糊在 TUI 上",
        chapters: [7],
        tag: "扩展",
      },
      {
        text: "转录通知设置一分四：showCacheMissNotices 拆成 notices.cacheMisses / cacheWarming / compactionCosts / reasoningDrops（/settings 的 Notices 下分别开关），旧值自动迁移到四项；SettingsManager.getShowCacheMissNotices()/setShowCacheMissNotices() 删除，改用 getNotices()/setNotice()（v1.6.1）",
        tag: "扩展",
        breaking: true,
      },
      {
        text: "决策模型进 classify()：GitHub Copilot 的 gpt-6-luna-decisions 与 Radius 决策模型可从 codemode models.classify() 调用（支持文本+图片），结果带 provider 的 responseId——OpenRouter System One 用它回填真实计费成本，取代目录估价（v1.6.1）",
        chapters: [4],
      },
      {
        text: "after_provider_response 现在对 HTTP 错误（4xx/5xx）和每次重试都触发（OpenAI / Azure / Anthropic / Google 补齐，与 Codex / Mistral / Radius / Bedrock 对齐），扩展能读到限流响应的状态码和 retry-after（v1.6.1）",
        tag: "扩展",
      },
      {
        text: "扩展对话框能表明身份：ctx.ui.select()/confirm()/input() 新增 blockedKind，支持程序状态的终端可把对话框显示为权限请求、提问或登录（OSC 7501）；进场前的项目信任提示和首次设置也补报了 blocked 状态（v1.6.1）",
        tag: "扩展",
      },
      {
        text: "超长会话加载修复：上次压缩后积累约 12 万条以上 entries 的会话，构建上下文时不再 RangeError: Maximum call stack size exceeded（v1.6.1）",
        chapters: [9],
      },
    ],
  },
  {
    version: "v1.5",
    date: "2026-11-02",
    headline: "工具参数校验换引擎（breaking），流式渲染大提速，tool_search 终于懂中文；v1.5.1 带来 Anthropic 消息线程与空闲缓存保温",
    items: [
      {
        text: "工具参数校验从 TypeBox 换到 pi-schema：Type.Refine()、Type.BigInt()、codecs 等超出 JSON Schema 的特性对工具参数不再生效；普通 JSON Schema 工具（含 MCP）反而获得同样的类型强转，模型看到的校验失败信息格式也变了——写扩展的要注意",
        chapters: [5],
        tag: "扩展",
        breaking: true,
      },
      {
        text: "GPT-6.1 Terra 上线：OpenAI / Azure / Codex 三家同步，支持工具搜索、会话中途改 thinking 级别和 thinking off，Codex 给到 500K 上下文；OpenAI 默认模型也从 gpt-5.5 换成 gpt-6.1-sol",
        chapters: [4],
        tag: "Provider",
      },
      {
        text: "流式渲染大提速：大工具调用改为增量解析（不再每个 delta 重解析全部参数），代码高亮和 Markdown 渲染结果跨帧复用——长输出的 CPU 和内存占用大幅下降",
        tag: "TUI",
      },
      {
        text: "扩展包更新后有 changelog 可看：从 package.json 的 pi.changelogPath 或包根 CHANGELOG.md 读取，下次启动集中展示「Extension Updates」，collapseChangelog 可压缩成一行",
        tag: "扩展",
      },
      {
        text: "tool_search 终于懂中文：非 ASCII 查询不再空手而归，「搜索记录」这类无空格文本会正确分词；排序也修正了——名字命中查询词的工具不再被只在描述里提到名字的工具压在底下",
        chapters: [5],
      },
      {
        text: "安全修复一串：MCP OAuth 拒绝非 http/https 授权端点（恶意服务器塞 file: URL 不再被打开）、登录对话框不再打开非 web URL、终端标题控制字符注入封堵、glob 放大攻击防 DoS",
        tag: "安全",
      },
      {
        text: "grep 工具的 context 行改由 ripgrep 直接提供：大文件不再读爆内存，UTF-16 和孤立 CR 也顺带修好；自定义 GrepOperations.readFile 不再为 context 行调用（字段保留但废弃），远程文件系统要改为 override grep 的 execute()（v1.5.1）",
        chapters: [5],
        tag: "扩展",
        breaking: true,
      },
      {
        text: "OpenAI 兼容端点在工具全禁用时不再发送空 \"tools\": []（修掉 vLLM 0.20+ 的 400）；代理若要求历史有工具调用就必须带 tools，在 models.json 设 compat.requiresToolsWithToolHistory: true（v1.5.1）",
        chapters: [4],
        tag: "Provider",
        breaking: true,
      },
      {
        text: "Anthropic 消息线程：每次请求只发新消息、服务器接续对话，上下文变了（压缩、工具列表变化）自动回退全量请求；compat.supportsMessageThreads 可为转发网关开关——缓存经济学的又一杠杆（v1.5.1）",
        chapters: [4, 8],
      },
      {
        text: "缓存保温扩展到空闲时段：cacheWarming 默认从 \"streaming\" 改为 \"idle\"，run 间隙最多保温 30 分钟、只在划算时刷新；连续保温合并成一行累计成本（v1.5.1）",
        chapters: [8],
      },
      {
        text: "新模型一批：Claude Fable 5.2 上线（1M 上下文，拒答请求由 Opus 5 服务端兜底），anthropic 默认模型升到 Opus 5.5，Moonshot 系默认从 Kimi K2.6 换到 K2.7 Code；Qwen Token Plan 新增中国端点 provider；GitHub Copilot 的 Microsoft-Decision-1 可当分类器（v1.5.1）",
        chapters: [4],
        tag: "Provider",
      },
      {
        text: "会话原目录被删或改名后可以 Fork 到当前目录：启动、/resume、/import 都会给 Continue / Fork / Cancel 三选，Fork 成新会话之后 resume 不再每次追问（v1.5.2）",
        chapters: [10],
      },
    ],
  },
  {
    version: "v1.4",
    date: "2026-10-21",
    headline: "压缩摘要不再被输出上限憋死，codemode 学会排队，分类器能看图",
    items: [
      {
        text: "压缩与分支摘要改用模型自身的输出上限，不再被固定输出上限憋死（长 reasoning 曾把摘要撑爆）；generateSummary() 的 reserveTokens 参数失效，compaction.reserveTokens 只管何时触发压缩",
        chapters: [9],
      },
      {
        text: "codemode 学会等空闲 worker：并行脚本和进程内子代理排队（最多 60s）而不是直接失败，PI_CODEMODE_MAX_WORKERS 可调高 2 个 worker 的默认上限",
        chapters: [5],
      },
      {
        text: "分类器吃图片：models.classify() 接受 images（TypeSafe Jev、Cloudflare Clef，经 typesafe / cloudflare-workers-ai / OpenRouter），Provider 级 compat 也覆盖分类器",
        chapters: [4],
      },
      {
        text: "before_provider_headers 不再看到 OpenRouter / NVIDIA NIM / OpenCode 的归属头：归属头改由 pi-ai 客户端身份统一发出，返回 null 仍可移除",
        tag: "扩展",
      },
      {
        text: "Models Configuration 参考文档上线：models.json 全部 provider / 模型 / 覆盖 / compat 字段由 schema 生成",
        tag: "工程",
      },
      {
        text: "修复两枚会话地雷：输出上限截断恢复后留下「孤儿工具结果」导致后续请求全被 Provider 拒绝；恢复会话/分支导航后扩展工具不激活（现在除非 defaultActive: false 否则激活）",
        chapters: [10],
        tag: "扩展",
      },
    ],
  },
  {
    version: "v1.3",
    date: "2026-10-15",
    headline: "缓存友好三连：改 thinking、加工具、换模型，都不再轻易打破 prompt 缓存",
    items: [
      {
        text: "GPT-6 会话中途改 thinking 级别现在保留 prompt 缓存（API key 路径）；kimi-coding 切换到 Chat Completions 协议，会话中途加工具也不再让缓存失效——自定义 base URL 覆盖需改成带 /v1",
        chapters: [8, 4],
        tag: "Provider",
      },
      {
        text: "切换模型时旧模型的 thinking 块直接丢弃，不再当普通文本发给新模型——新模型不会再把别人的推理当成自己的回答往下写",
        chapters: [6],
      },
      {
        text: "/share 可以选上传目的地了：sessionShareDestination 设 auto / gist / radius，会话分享不再只有默认通道",
        chapters: [10],
      },
      {
        text: "恢复会话保留会话期间激活的工具：resume 读回当时的工具集，--tools +name/-name 在其上叠加，而不是被默认值整个替换",
        chapters: [5, 10],
      },
      {
        text: "工具参数是畸形 JSON 时不再「截断后能解析多少用多少」地静默执行，而是校验失败并把原始参数展示给模型让它重来",
        chapters: [5],
      },
      {
        text: "--model 在多个 Provider 提供同名模型时优先选有凭据的那个，选不出来就如实报告歧义，不再按目录顺序悄悄挑一个",
        chapters: [4],
      },
    ],
  },
  {
    version: "v1.2",
    date: "2026-10-12",
    headline: "配置 Schema 正式发布，before_agent_start 开始覆盖扩展触发的 run（两处 breaking）",
    items: [
      {
        text: "配置文件 Schema 发布：settings.json / models.json / keybindings / themes 都能写 $schema 获得编辑器校验与补全；主题 schema 迁至 pi.dev/schemas 且启动加载也走同样的校验——引用旧地址的主题要迁移",
        tag: "工程",
        breaking: true,
      },
      {
        text: "before_agent_start 对 pi.sendMessage(triggerTurn: true) 触发的 run 也会触发：事件变成按 messageType 区分的 union，run 启动期间会话就算 busy——只关心用户 prompt 的 handler 必须检查 event.messageType === \"user\"",
        chapters: [7],
        tag: "扩展",
        breaking: true,
      },
      {
        text: "OpenRouter 按 key 列模型：只列出这把 key 可用的模型，附该 key 的上下文大小、输出上限与价格，列表落盘离线可用",
        tag: "Provider",
      },
      {
        text: "工具可以声明 reachesTools：codemode、tool_search 这类「能触达其他工具的工具」明说一次调用可能够到谁，MCP 扩展借此只等需要的服务器；codemode 的工具声明还会显示 integer、min/max、default 等输入约束",
        chapters: [5],
      },
      {
        text: "未发布的实验性 server / client / plugin 栈整体移除，pi-client / pi-protocol / pi-server 停止发布，chord 依赖移除——从未进入正式包，正常用户无感",
        tag: "工程",
      },
    ],
  },
  {
    version: "v1.1",
    date: "2026-10-07",
    headline: "OSC 7501 让终端看见 Pi 在忙什么，--tools 学会增量加减",
    items: [
      {
        text: "OSC 7501 程序状态上报：支持的终端和 agent 仪表盘能看到 Pi 是工作中、被对话框/登录卡住、完成还是失败；agent_settled 事件新增 aborted 字段区分「被取消」和「跑完了」",
        chapters: [7],
        tag: "TUI",
      },
      {
        text: "--tools 支持 +name / -name 增量写法：pi -t +codemode,-write 在默认工具集上加减，不再整个替换——第 5 章工具白名单的日常用法顺手了",
        chapters: [5],
      },
      {
        text: "Claude Haiku 5.5 上线（adaptive thinking 到 xhigh/max）；GPT-6 Luna 经 Decisions API 当分类器，models.classify() 能吃图片；llama.cpp 0.6+ 原生决策模型直接当分类器",
        chapters: [4],
        tag: "Provider",
      },
      {
        text: "托管安装的 pi update 只保留新旧两个版本，不再无限堆积；npm 全局安装会收到迁移到 pi.dev 托管安装的建议（依赖全部锁定）",
        tag: "工程",
      },
    ],
  },
  {
    version: "v1.0",
    date: "2026-10-01",
    headline: "Pi 1.0：全屏成为默认、codemode 瘦身四成、脚本里直接生成图片",
    items: [
      {
        text: "全屏 TUI 成为默认模式——从 v0.84 的实验特性到 1.0 的默认形态；想保留终端普通滚动用 tuiMode: \"regular\" 或 --tui-mode regular",
        tag: "TUI",
      },
      {
        text: "codemode 大幅瘦身：默认工具下 GPT-5.6 请求从约 5300 降到约 3300 token——工具声明只写一行调用方式，详细 models API 让模型按需去读；报错会教模型怎么自我恢复",
        chapters: [5, 8],
      },
      {
        text: "codemode 脚本可以生成图片：models.generateImages() 用会话凭据调图片模型，返回 base64 由 image() 附进结果，花费计入会话成本；扩展对应 ctx.modelRegistry.generateImages()",
        chapters: [5],
        tag: "扩展",
      },
      {
        text: "MCP OAuth 加固：oauth.authServerMetadataUrl 应对错误的服务器元数据、RFC 9207 iss 校验防跨服务器混用、凭据按「服务器名+URL」存储、补充授权时保留已授予的 scope",
        tag: "安全",
      },
      {
        text: "Radius 进入 /login：登录后一键配置 Radius MCP 服务器；Anthropic 新增 copy code 登录，浏览器在另一台机器的无头环境也能授权",
        tag: "Provider",
      },
      {
        text: "quietStartup: \"header\" 只保留版本号和按键提示的精简启动头",
        tag: "TUI",
      },
      {
        text: "MCP 精细管控：.pi/mcp.json 可以按项目覆盖用户级服务器的启停与曝光（v1.0.1）；--tools / --exclude-tools 支持 * 通配（如 'mcp__radius__*' 只留一个服务器的工具），--no-mcp 单次运行关掉 MCP（v1.0.4）",
        chapters: [5],
      },
      {
        text: "pi.registerToolRenderer()：给任何工具注册渲染器，包括还没注册的——恢复会话里的 MCP 工具调用也能画得好看（v1.0.1）",
        tag: "扩展",
      },
      {
        text: "Azure Provider 从 azure-openai-responses 改名 azure：auth.json、models.json、settings.json 里的键都要跟着改，旧会话恢复时回退到其他模型（v1.0.3）",
        tag: "Provider",
        breaking: true,
      },
      {
        text: "samplingParamsByThinkingLevel：按 thinking 级别给 OpenAI 兼容 API 单独配 temperature / top_p（v1.0.2）；Anthropic 会话中途改工具定义改为内联，保住 prompt 缓存（v1.0.1）",
        chapters: [4, 8],
      },
    ],
  },
  {
    version: "v0.99",
    date: "2026-09-29",
    headline: "Codemode 与 MCP 登场：模型写 JavaScript 编排工具；虚拟模型、分类器、ChatGPT 登录一起来",
    items: [
      {
        text: "codemode：模型写的 JavaScript 在 QuickJS 沙箱里并行调用 Pi 工具，配 tool_search 按需声明未暴露的工具——工具编排从「一个一个调」变成「写脚本调」",
        chapters: [5],
      },
      {
        text: "MCP 服务器支持：stdio 与 streamable HTTP 传输、OAuth 登录、mcp.json 全局或项目级配置、/mcp 与 pi mcp add 管理；v0.99.2 起默认 codemode 曝光的服务器不再阻塞首条 prompt，改在系统提示词的 mcp_servers 短段落里列名",
        chapters: [5],
        tag: "扩展",
      },
      {
        text: "扩展工具编排 API：exposure（direct / model-only / codemode / deferred / hidden）、namespace、outputSchema 结构化输出、ctx.executeTool() 嵌套调用并记录 nestedCalls——第 5 章的工具系统长出了「元工具」层",
        chapters: [5],
        tag: "扩展",
      },
      {
        text: "实验性虚拟模型 pi.registerVirtualModel()：扩展按请求路由到不同物理模型，页脚显示路由结果、/session 按物理模型分别计成本；Jev 分类器模型内建，llama.cpp 模型也能当分类器",
        chapters: [4],
        tag: "扩展",
      },
      {
        text: "Sign in with ChatGPT：OpenAI Provider 直接用 ChatGPT 订阅登录，旧 OpenAI Codex Provider 改名 legacy；GPT-6.1 Sol 上线并成为 Codex 新默认（v0.99.1）",
        tag: "Provider",
      },
      {
        text: "system 主题成为默认：Pi 的颜色跟随终端自己的调色板，明暗切换自动重建——终端是什么样，Pi 就是什么样",
        tag: "TUI",
      },
    ],
  },
  {
    version: "v0.87",
    date: "2026-09-21",
    headline: "会话上下文可以「改视图不改历史」，Claude Opus 5.5 与 GPT-6 Sol/Luna 新模型上线",
    items: [
      {
        text: "追加式上下文编辑 ContextEditEntry：sessionManager.appendContextEdit() 把某条消息从未来 Provider 上下文里略去，原始历史、用量统计和 UI 展示原封不动——上下文工程多了把「手术刀」",
        chapters: [8, 10],
      },
      {
        text: "context_with_system 扩展事件：在 context 之后对含系统消息的完整转录做每请求变换；同时 context 处理器不再能看到系统消息，过滤导致的 prompt 和工具声明丢失由 Pi 自动恢复",
        chapters: [7],
        tag: "扩展",
      },
      {
        text: "按模型配置图片输入限制：models.json 里 inputLimits.images.resize 做缓存安全的缩放，对附件、read 和工具结果里的图片统一生效",
        chapters: [8],
      },
      {
        text: "新模型：Claude Opus 5.5（adaptive thinking + 1M 上下文）、GPT-6 Sol / GPT-6 Luna 上线，GitHub Copilot 同步支持；xAI 默认模型改为 Grok 4.7（v0.87.1）",
        chapters: [4],
        tag: "Provider",
      },
      {
        text: "shouldStopAfterTurn 选项移除：改用 finishTurn 返回 { action: \"end\" }，且 finishTurn 也会收到出错和中止的响应——「每轮后是否停」的判断换了钩子",
        chapters: [3],
        tag: "扩展",
        breaking: true,
      },
      {
        text: "SessionManager 成为 Provider 上下文的唯一权威：直接赋值 session.agent.state.messages 不再影响后续请求，须用 SessionManager.inMemory() / navigateTree() / refreshContext()；TurnEndEvent 增加必填边界字段、新增 agent_before_settle 事件",
        chapters: [7, 10],
        breaking: true,
      },
    ],
  },
  {
    version: "v0.86",
    date: "2026-09-19",
    headline: "Prompt 缓存学会「保温」、对话中途换提示词与工具不再断档、约束采样默认转正、压缩预算可按模型配；Meta Muse 新 Provider 随 v0.86.1 登场",
    items: [
      {
        text: "成本感知的 Prompt 缓存保温：长工具运行期间（可选空闲时）自动刷新保住缓存前缀，附 /session 诊断、转录提示和 cache_warming_decision 扩展事件——第 8 章缓存经济学有了主动武器",
        chapters: [8],
      },
      {
        text: "对话中途更新系统提示词和工具定义可跨 resume 与分支导航保留，同时尽量保住缓存前缀（before_agent_start）——消息历史从「静态快照」变成「可演进转录」",
        chapters: [6, 10],
        tag: "扩展",
      },
      {
        text: "严格 JSON Schema 约束采样对内置 read / bash / powershell / edit / write 默认开启，不再需要 PI_EXPERIMENTAL——工具调用的 schema 保障正式转正",
        chapters: [5],
      },
      {
        text: "按模型配置压缩预算：compaction.modelOverrides 里为不同模型单独设 reserveTokens / keepRecentTokens，普通压缩设置作为兜底",
        chapters: [9],
      },
      {
        text: "pi-ai 自定义 Provider 流输入从 Context 改为规范化 TranscriptContext：系统提示词和工具声明改用 getCurrentSystemPrompt() / getCurrentTools() 读取；ToolCall.arguments 与 ToolResultMessage.details 限定为 JSON 兼容值——自定义 Provider 需要迁移",
        chapters: [4],
        tag: "Provider",
        breaking: true,
      },
      {
        text: "user_bash 改为失败即关闭：handler 抛错或返回非法结果会直接中止命令，不再放行本地执行——bash 拦截的安全默认值反转",
        chapters: [5],
        tag: "扩展",
        breaking: true,
      },
    ],
  },
  {
    version: "v0.85",
    date: "2026-09-04",
    headline: "GPT-6 Astra 上线、Claude thinking 力度跨轮保持、SDK 能恢复外部存储的内存会话",
    items: [
      {
        text: "GPT-6 Astra 模型上线：OpenAI API key 和 OpenAI Codex 订阅都能直接用（v0.85.1）",
        chapters: [4],
        tag: "Provider",
      },
      {
        text: "持久化 Claude thinking effort：支持的 Anthropic 传输层会保留每轮 effort，并从签名 thinking 不匹配中安全恢复——thinking 设置不再「一轮就丢」",
        chapters: [4],
      },
      {
        text: "SessionManager.inMemory() 支持恢复外部管理的会话条目——SDK 场景下内存会话也能「断点续传」",
        chapters: [10],
      },
      {
        text: "全屏转录新增「跳到最新消息」按钮，工作指示器内嵌进编辑器边框并跟随 thinking 级别配色；Alt+滚轮五倍速滚动（v0.85.1）",
        tag: "TUI",
      },
      {
        text: "修复 0.85.0 误发布内部实验代码导致的 SDK 导入失败：client 与 experimental/plugin 子路径改为仅源码提供，受支持的本地 SDK 与 stdio RPC API 不变（v0.85.1）",
        tag: "工程",
      },
      {
        text: "GPT-5.6+ Responses 模型的长 prompt 缓存改用 prompt_cache_options.ttl: \"30m\"，替代不再适用的 24h 保留字段（v0.85.1）",
        chapters: [8],
      },
    ],
  },
  {
    version: "v0.84",
    date: "2026-08-06",
    headline: "全屏 TUI、远程会话客户端、Markdown 显示变换——Pi 开始把「界面」和「接入方式」都开放出来",
    items: [
      {
        text: "实验性全屏 TUI 模式（--tui-mode fullscreen）：粘性编辑器、状态栏与 widget 停靠、可拖动滚动条，转录区独立滚动",
        tag: "TUI",
      },
      {
        text: "实验性远程会话客户端 API：传输中立的 PiClient、CBOR 协议、Unix-socket 传输，以及带转录 reducer 的 RemoteSession 控制器——可以把 Pi 的会话接到自己的前端上",
        chapters: [7, 10],
      },
      {
        text: "registerMarkdownTransformer() 钩子：对用户和助手的 Markdown 做「仅显示」转换，可链式注册——显示层与消息层分离的典型应用",
        chapters: [6],
        tag: "扩展",
      },
      {
        text: "Mermaid 图表的 Unicode 终端渲染，交互式消息里也能画图（含流式渲染）",
        tag: "TUI",
      },
      {
        text: "pi auth check 认证预检：验证 Provider 凭据是否可用；Qwen Token Plan Individual 成为内置 Provider（v0.84.1）",
        chapters: [4],
        tag: "Provider",
      },
      {
        text: "扩展的 tool_call 事件支持 terminate：拦截工具调用后可以直接终止整批，不再多发一次模型请求（v0.84.1）",
        chapters: [5],
        tag: "扩展",
      },
      {
        text: "defaultTools 设置：全局或按项目配置启动时加载的内置工具集（v0.84.2）；Windows 新增可选原生 PowerShell 工具（v0.84.3）",
        chapters: [5],
      },
      {
        text: "/thinking 选择器上线，模型与 thinking 选择默认只在当前会话生效，Ctrl+S 才显式保存为全局默认——告别「选一次就改了全局配置」（v0.84.3）",
        chapters: [4],
        tag: "TUI",
      },
      {
        text: "session_compact_failed 扩展事件：压缩失败与中止暴露原因、重试状态和错误信息；大工具结果越过阈值时改为同一轮内「先执行工具、再压缩、再继续」（v0.84.3 / v0.84.4）",
        chapters: [9],
        tag: "扩展",
      },
      {
        text: "RPC clear_queue 可取回并清空排队的 steering / follow-up 消息；ui_prompt_start / ui_prompt_end 事件让宿主区分「agent 在干活」和「在等用户输入」（v0.84.4）",
        chapters: [7],
      },
      {
        text: "GoogleThinkingLevel 类型更名为 GoogleApiThinkingLevel，新增 ResolvedGoogleThinkingLevel——写 Google 相关扩展的需要改名（v0.84.3）",
        tag: "扩展",
        breaking: true,
      },
    ],
  },
  {
    version: "v0.83",
    date: "2026-07-29",
    headline: "凭据导出与无头登录，stop reason 开始「说真话」",
    items: [
      {
        text: "pi auth print-api-key / print-bearer-token：把配置好的凭据导出给外部客户端用，OAuth 自动刷新、可设最小有效期",
        chapters: [4],
      },
      {
        text: "无头环境 OpenRouter 登录：SSH 场景下粘贴重定向 URL 或授权码即可完成 /login",
        tag: "Provider",
      },
      {
        text: "原始 stop reason 透传：Google / Anthropic / Bedrock / Mistral / OpenAI 的终止原因不再被抹平，未映射的终止原因会上报为 Provider 错误而不是假装成功——容错设计的重要一课",
        chapters: [6, 7],
      },
      {
        text: "新增 \"pending\" stop reason 表示流式消息只到了一部分，自定义 Provider 可以表达「还没完」",
        chapters: [7],
      },
      {
        text: "TypeBox 升级到 1.3.7，移除多个废弃 API——写扩展时用到旧 API 的需要迁移",
        tag: "扩展",
        breaking: true,
      },
    ],
  },
  {
    version: "v0.82",
    date: "2026-07-24",
    headline: "约束采样让工具调用更可靠，OAuth 登录进入 /login",
    items: [
      {
        text: "约束工具采样（Constrained Sampling）：工具可以要求严格 JSON Schema 输出或用语法约束生成，模型能力元数据自动拦截不支持的请求——「工具用严格 schema」从建议变成机制",
        chapters: [5],
      },
      {
        text: "OpenRouter 和 Kimi Code 订阅支持 /login OAuth 授权，不用再手动配 API key",
        tag: "Provider",
      },
      {
        text: "bash 工具获得会话环境变量（PI_SESSION_ID / PI_PROVIDER / PI_MODEL 等），RPC 的 bash 命令支持流式输出事件",
        chapters: [5, 7],
      },
      {
        text: "DNS 解析失败（ENOTFOUND / EAI_AGAIN）现在会触发自动重试——瞬时网络故障不再直接打断对话",
        chapters: [7],
      },
    ],
  },
  {
    version: "v0.81",
    date: "2026-07-21",
    headline: "压缩学会「弹性」：Provider 抖动时按策略重试，全过程可观测",
    items: [
      {
        text: "弹性压缩与分支摘要：压缩时遇到 Provider 临时故障会按配置的重试策略重试，重试生命周期事件暴露给交互界面、JSON、RPC 和 SDK——第 9 章压缩算法的生产化续集",
        chapters: [9],
      },
      {
        text: "pi-ai 新增 retryAssistantCall()：对瞬时 assistant 故障做有界重试，带生命周期回调和 abort 处理",
        chapters: [7],
      },
      {
        text: "GitHub Releases 附带确定性、带校验和的源码归档，可独立重建二进制",
        tag: "工程",
      },
      {
        text: "修复 Kimi K3 模型：使用 OpenAI thinking 格式并支持 reasoning effort",
        tag: "Provider",
      },
    ],
  },
  {
    version: "v0.80",
    date: "2026-06-23",
    headline: "max thinking 级别、长上下文精确定价，pi-ai 旧 API 迁移到 compat（持续一个月的密集修补）",
    items: [
      {
        text: "新增 max thinking 级别（在 xhigh 之上），GPT-5.6 与 adaptive Claude 模型原生支持",
        chapters: [4],
      },
      {
        text: "基于输入量的定价阶梯：长上下文请求按阶梯精确计费，自定义模型也可配置——成本核算进入「看得见的成本」时代",
        chapters: [8],
      },
      {
        text: "pi-ai 旧全局 API（stream / complete / getModel…）移至 /compat 入口，新代码应使用 createModels() / Provider-factory",
        chapters: [2],
        breaking: true,
      },
      {
        text: "选择性 Provider 入口：pi-ai/base + pi-agent-core/base，打包应用只带用到的 Provider 传输层",
        chapters: [2],
      },
      {
        text: "压缩后 token 估算数随压缩结果和事件返回，客户端可以展示「压掉了多少」",
        chapters: [9],
      },
      {
        text: "导出 InMemorySessionStorage / JsonlSessionStorage，会话存储层正式成为可编程接口；会话条目 ID 改用 uuidv7 随机尾部",
        chapters: [10],
      },
      {
        text: "修复压缩摘要请求串行化（避免单并发 Provider 收到重叠请求）、compact 后输出预算忽略过期用量等一系列第 9 章相关的边界修复",
        chapters: [9],
      },
    ],
  },
  {
    version: "v0.79",
    date: "2026-06-08",
    headline: "项目信任机制上线：加载项目本地配置前先问你一句",
    items: [
      {
        text: "项目信任保护：加载项目本地的设置、资源、指令和包之前会请求确认，支持记住决定和 --approve / --no-approve 非交互控制——prompt 注入防线前移到了启动时刻",
        tag: "安全",
      },
      {
        text: "project_trust 扩展事件：扩展可以接管信任决策（决定 / 记住 / 推迟）",
        tag: "扩展",
      },
      {
        text: "页脚显示最近一次请求的 prompt 缓存命中率（CH）——缓存效果第一次「看得见」",
        chapters: [8],
      },
      {
        text: "压缩摘要的系统提示词改为中立措辞，非编码类 agent 复用压缩器时不再被「编程助手」人设带偏",
        chapters: [9],
      },
    ],
  },
  {
    version: "v0.78",
    date: "2026-05-29",
    headline: "命名会话、可点击文件链接，扩展能感知自己运行在什么模式里",
    items: [
      {
        text: "命名启动会话：--name / -n 在交互、print、JSON、RPC 各模式下都能启动前指定会话显示名",
        chapters: [10],
      },
      {
        text: "内置文件工具的路径渲染为 OSC 8 file:// 超链接，终端里直接点开（含 tmux）",
        chapters: [5],
        tag: "TUI",
      },
      {
        text: "扩展上下文新增 ctx.mode 与 ctx.getSystemPromptOptions()：扩展可以区分自己跑在 TUI / RPC / JSON / print 哪种模式，并检查基础系统提示词输入",
        tag: "扩展",
      },
      {
        text: "新增容器化文档与 Gondolin 示例：把内置工具路由进本地 micro-VM 执行",
        tag: "安全",
      },
    ],
  },
  {
    version: "v0.77",
    date: "2026-05-28",
    headline: "工具可以按名单禁用，输入事件能区分「排队」和「插队」",
    items: [
      {
        text: "--exclude-tools / -xt：按名字禁用指定内置、扩展或自定义工具，其余照常——最小权限原则落到 CLI 参数上",
        chapters: [5],
      },
      {
        text: "扩展输入事件新增 streamingBehavior：区分空闲输入、流式中途的「插队」指令和排队 follow-up——第 7 章事件流的粒度再细一档",
        chapters: [7],
        tag: "扩展",
      },
      {
        text: "SIGTERM/SIGHUP 退出时先触发 session_shutdown 让扩展清理资源（如 socket），终端再关闭——优雅停机不再是可选项",
        chapters: [7],
      },
      {
        text: "Claude Opus 4.8 模型元数据与 adaptive-thinking 覆盖更新",
        tag: "Provider",
      },
    ],
  },
  {
    version: "v0.76",
    date: "2026-05-27",
    headline: "会话 ID 可以显式指定，bash 输出可以不进上下文",
    items: [
      {
        text: "--session-id <id>：脚本可以精确创建或恢复某个项目本地会话——自动化场景的基础能力",
        chapters: [10],
      },
      {
        text: "RPC bash 命令支持 excludeFromContext：命令执行了，但输出不随下一条 prompt 发给模型——上下文精打细算的又一工具",
        chapters: [8],
      },
      {
        text: "Provider 重试与超时全面可控：retry.provider.maxRetries 显式生效，Codex WebSocket/SSE 等待都有界",
        chapters: [7],
      },
      {
        text: "修复图片附件的 token 估算与用户消息、工具结果不一致的问题",
        chapters: [8],
      },
    ],
  },
  {
    version: "v0.75",
    date: "2026-05-17",
    headline: "启动时自动检查更新，扩展宿主预编译提速",
    items: [
      {
        text: "启动时自动检查新版本并提示，不必再手动 pi update",
        tag: "工程",
      },
      {
        text: "扩展宿主构建期预编译，消除 jiti 导入开销，扩展加载更快",
        tag: "扩展",
      },
      {
        text: "修复 /compact 对默认压缩提示的处理",
        chapters: [9],
      },
    ],
  },
  {
    version: "v0.74",
    date: "2026-05-07",
    headline: "包作用域迁移到 @earendil-works，Codex 有了 WebSocket 长连接",
    items: [
      {
        text: "包作用域从 @mariozechner 迁移到 @earendil-works——本指南所有包名均以新作用域为准",
        chapters: [2],
        breaking: true,
      },
      {
        text: "OpenAI Codex WebSocket 传输（websocket-cached）：ChatGPT Plus/Pro 用户保持长连接，后续请求更快",
        chapters: [4, 7],
      },
      {
        text: "Anthropic 模型支持扩展 thinking 级别 high / xhigh",
        chapters: [4],
      },
      {
        text: "ChatGPT Pro 用户新增 o3 / o4-mini",
        tag: "Provider",
      },
    ],
  },
  {
    version: "v0.73",
    date: "2026-05-04",
    headline: "自更新支持包名迁移，models.json 接受注释和尾逗号",
    items: [
      {
        text: "pi update --self 支持跨包名自更新：自动卸载旧的全局包并安装新作用域的包",
        tag: "工程",
      },
      {
        text: "OAuth Provider 可以在 /login 里呈现多个登录选项，交互式认证流程成形",
        tag: "Provider",
      },
      {
        text: "models.json 支持 JSONC 风格解析（注释 + 尾逗号），自定义 Provider 配置更好维护",
        chapters: [4],
      },
    ],
  },
];

/** 章节号 → 短名（与 content/chapters 一致） */
export const CHAPTER_SHORT: Record<number, string> = {
  1: "总览",
  2: "三层架构",
  3: "Agent Loop",
  4: "模型调用",
  5: "工具系统",
  6: "消息系统",
  7: "事件驱动",
  8: "上下文工程",
  9: "上下文压缩",
  10: "会话管理",
};

/** 拍平供全站搜索索引 */
export function flattenChangelog() {
  return changelogVersions.flatMap((v) =>
    v.items.map((item) => ({
      title: item.text.slice(0, 40),
      crumb: `版本雷达 · ${v.version}`,
      text: `${v.version} ${v.headline} ${item.text}`.toLowerCase(),
      to: "/changelog/",
    })),
  );
}
