window.BRIEFING_DATA = {
  "updatedAt": "2026-12-03T02:06:03+08:00",
  "issues": [
    {
      "date": "2026-12-03",
      "status": "ready",
      "ai": {
        "intro": "今日聚焦可直接尝试的助手、代理与审查变化；每项免费额度、地区和账户限制均以官方页面为准。",
        "updates": [
          {
            "event": "OpenAI 将 dots 扩展至 ChatGPT Plus 与更多地区和计划",
            "summary": "OpenAI 于 2026-12-02 宣布 dots 正向 Plus 全球开放，并扩展到欧洲经济区、英国和瑞士；官方称 dots 可主动跟踪任务、跨应用执行经用户批准的操作，并更新移动端入口与活动视图。",
            "howTo": "登录 chatgpt.com 或 ChatGPT 应用，在 Plus、Pro、Business 或 Enterprise 工作区查看 dots；从活动视图选择任务，连接邮箱、日历和文件时逐项授权，并在重要操作前确认。",
            "impact": "学生可让 dots 持续整理课程截止日、检查订阅涨价、汇总小组更新或跟进论文资料，但仍应人工核对引用、付款和提交内容。",
            "free": "官方未说明 Plus 是否有具体 dots 配额或地区细节；页面说明 Enterprise 可在 2027-01-13 前无额外费用试用，Plus、Pro 和 Business 包含 dots 的试用用量，具体额度官方未说明。",
            "category": "聊天助手 / 代理",
            "source": {
              "name": "OpenAI",
              "published": "2026-12-02",
              "url": "https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/"
            }
          },
          {
            "event": "GitHub Copilot for JetBrains 新增定时自动化与更多模型选择",
            "summary": "GitHub 于 2026-11-30 将自动化任务以预览版带入 JetBrains：用户可定期运行任务，可在 Copilot agent 中配置 Microsoft Foundry 和 Azure OpenAI 模型，并按需要调整思考强度。",
            "howTo": "更新至最新 GitHub Copilot JetBrains 插件，在 Copilot agent 的任务或自动化入口创建周期任务，配置组织允许的模型；插件最低支持 JetBrains IDEs 2025.3。",
            "impact": "学生可定时运行依赖检查、测试摘要或待办整理，适合课程作业和开源项目；应限制仓库权限并审核自动提交、外部调用和敏感数据。",
            "free": "官方未说明自动化预览版是否包含在 Copilot 免费层、具体运行次数、地区或到期时间；插件需登录受支持的 Copilot 账户，企业控制可能更严格。",
            "category": "开发工具 / IDE 自动化",
            "source": {
              "name": "GitHub Changelog",
              "published": "2026-11-30",
              "url": "https://github.blog/changelog/2026-11-30-automation-and-more-in-github-copilot-for-jetbrains/"
            }
          },
          {
            "event": "GitHub Copilot code review 新增 Lite、Balanced 与 Max 三档",
            "summary": "GitHub 于 2026-11-30 重建 Copilot code review：Lite 使用投票去重，Balanced 用代理聚合更强检查，Max 混合多个模型并由高能力代理汇总，目标是在拉取请求中提高真实缺陷召回并降低噪声。",
            "howTo": "打开 GitHub Pull Request，选择组织已启用的 Copilot code review，按仓库策略选择 Lite、Balanced 或 Max；先人工确认疑似问题，再决定是否修改或合并。",
            "impact": "学生可用课程仓库比较三档漏报、误报和审查速度，练习识别缓存错误、并发竞态和未覆盖分支，而不是直接接受模型结论。",
            "free": "官方定价页说明 Free 不含代码审查；Pro、Pro+ 和 Max 是否按此页面提供代码审查及具体费用官方未统一说明，组织管理员可控制模型规则和账单归属。",
            "category": "开发工具 / 代码审查",
            "source": {
              "name": "GitHub Blog",
              "published": "2026-11-30",
              "url": "https://github.blog/ai-and-ml/github-copilot/more-agents-fewer-blind-spots-inside-github-copilot-code-review/"
            }
          }
        ],
        "deals": [
          {
            "event": "GitHub Copilot Free",
            "summary": "GitHub 官方定价页提供免信用卡的 Copilot Free，每月可使用 2,000 次代码补全，并提供有限聊天、代理、CLI 和 Copilot Fusion Standard。",
            "howTo": "登录 GitHub，打开 github.com/features/copilot/plans，选择 Free，再在 VS Code、JetBrains、Visual Studio 等受支持环境安装 Copilot；同一账号可在网页、编辑器和 CLI 登录。",
            "impact": "适合课程代码补全、调试和小型代理实验；应在合并前审查模型改动、依赖和仓库机密。",
            "free": "$0、无需信用卡、每月 2,000 次补全；聊天与代理的精确额度、地区资格和重置规则官方未说明。",
            "category": "免费编程助手",
            "source": {
              "name": "GitHub Copilot 官方定价",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Google Gemini API 免费层",
            "summary": "Google AI Studio 的免费层允许有限访问部分 Gemini 模型，提供免费的输入与输出令牌用于原型开发；免费内容可能用于改进产品。",
            "howTo": "登录 AI Studio，在 API keys 创建密钥，选择官方定价页标记为 Free 的模型，用官方 SDK 发起请求并在控制台监控用量。",
            "impact": "适合课程中的提示工程、文本与代码原型；上线前需核对付费模型、速率限制、数据政策和地区可用性。",
            "free": "官方说明免费且提供免费令牌；具体 RPM、TPM、每日配额、可用模型、地区和重置规则官方未统一说明。",
            "category": "免费 API / 原型开发",
            "source": {
              "name": "Google AI Studio 官方定价",
              "published": "官方未说明",
              "url": "https://aistudio.google.com/docs/pricing"
            }
          },
          {
            "event": "Notion Education Plan",
            "summary": "Notion 为通过 WHED 认证的高校学生和教育者提供免费 Education Plan，可使用无限页面、文件上传、站点发布和 30 天版本历史。",
            "howTo": "使用学校邮箱注册并登录 Notion；进入 Settings、Upgrade plan、Get free education plan，由学校身份系统自动认证。",
            "impact": "适合论文资料库、课程笔记、社团协作和作品集；可一次性建立跨学期任务与文献索引。",
            "free": "单人工作区免费；需高等教育机构及学校邮箱，页面未说明具体持续期限或地区例外，官方明确不接受个人邮箱或学生证替代。",
            "category": "学生教育 / 知识管理",
            "source": {
              "name": "Notion 官方 Education 页面",
              "published": "官方未说明",
              "url": "https://www.notion.com/product/notion-for-education"
            }
          },
          {
            "event": "Hugging Face Inference Providers 免费可试用入口",
            "summary": "Hugging Face Inference Providers 提供统一入口，通过一个 Hugging Face token 调用文本、图像、视频、语音等开放模型；官方将账单路由给所选上游 provider。",
            "howTo": "打开 Playground 或 Inference Providers 文档，生成带 Inference 权限的 fine-grained token，选择模型运行并用官方 SDK 或兼容 API 接入。",
            "impact": "适合比较开放模型、做论文演示和小型文本、检索或多模态实验；上游 provider 与用量会影响可用性和成本。",
            "free": "官方提供 Playground/文档入口，但服务是按上游 provider 用量计费，PRO、Team 和 Enterprise 每月有 compute/inference credits；免费配额、地区和重置官方未统一说明。",
            "category": "免费模型推理入口",
            "source": {
              "name": "Hugging Face 官方文档",
              "published": "官方未说明",
              "url": "https://huggingface.co/docs/inference-providers/index"
            }
          },
          {
            "event": "DeepSeek-R1 开放权重与多档蒸馏模型",
            "summary": "DeepSeek 在 Hugging Face 发布 DeepSeek-R1、R1-Zero及蒸馏模型；官方模型卡显示 R1 系列权重许可证为 MIT，可下载用于研究、本地推理和微调。",
            "howTo": "打开 DeepSeek-R1 模型卡并核对 LICENSE 与硬件要求；选择 1.5B 到 70B 蒸馏版本，用 Transformers、Ollama 或兼容框架加载。",
            "impact": "适合数学推理、代码和本地部署实验；可比较显存、速度、推理质量和是否需要云端托管。",
            "free": "官方明确模型权重采用 MIT License；硬件、托管推理、下载配额、地区和商业部署限制官方未统一说明。",
            "category": "开放权重 / 本地部署",
            "source": {
              "name": "Hugging Face - deepseek-ai",
              "published": "官方未说明",
              "url": "https://huggingface.co/deepseek-ai/DeepSeek-R1"
            }
          },
          {
            "event": "Qwen3-235B-A22B 开放权重",
            "summary": "Qwen 官方在 Hugging Face 发布 Qwen3-235B-A22B，包括开关思考模式、32K 原生上下文、支持 131K YaRN 及 100 多种语言的能力说明。",
            "howTo": "打开官方模型卡下载权重，用兼容 Transformers、SGLang 或 vLLM 部署；按硬件选择完整权重或量化版本，并切换 /think 与 /no_think。",
            "impact": "适合研究多语言翻译、复杂推理、智能体工具调用和创意写作；可在本地或自建云端比较推理模式。",
            "free": "官方未在模型卡中统一说明免费推理配额、地区、下载限额或托管费用；权重是否可用于特定商业场景需核对 LICENSE 文件，官方未说明。",
            "category": "开放权重 / 多语言",
            "source": {
              "name": "Hugging Face - Qwen",
              "published": "官方未说明",
              "url": "https://huggingface.co/Qwen/Qwen3-235B-A22B"
            }
          },
          {
            "event": "GitHub Student Developer Pack",
            "summary": "GitHub Education 为通过学生身份验证的高校学生提供 Student Developer Pack，官方聚合包括开发工具、云资源、学习与证书优惠等合作资源。",
            "howTo": "使用 GitHub 登录 education.github.com/pack，选择 Sign up，按页面完成学生身份和学校邮箱或在校证明验证；各合作资源需在 Pack 中单独领取。",
            "impact": "适合学生低成本搭建课程项目、部署演示、学习云端开发与认证，并集中查看 GitHub Copilot 等官方教育资源。",
            "free": "官方说明面向学生；单项权益的数量、地区、到期日、续期资格和是否仍可领取官方未统一说明，领取前需逐项核对合作方页面。",
            "category": "学生教育 / 开发者工具",
            "source": {
              "name": "GitHub Education 官方 Student Developer Pack",
              "published": "官方未说明",
              "url": "https://education.github.com/pack"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "SpaceX’s newly approved plan for one million satellites could fundamentally change the heavens and Earth",
            "source": "Scientific American",
            "published": "2026-12-02",
            "url": "https://www.scientificamerican.com/article/astronomers-are-aghast-at-spacexs-one-million-satellite-starmind-plan/",
            "readingTime": 5,
            "topic": "technology and environment",
            "summary": "文章围绕 SpaceX 提交的“Starmind”百万颗轨道数据中心卫星计划与 FCC 批准展开。作者先交代该计划规模约为历史总发射卫星量的 30 倍，再用天文学家的反应说明其对暗夜、射电和红外观测的威胁。文章引入 Kessler syndrome、五年寿命、再入大气、碎片和污染等机制，强调卫星碰撞和规模化发射可能带来链式风险；部分专家则认为技术进步最终可能改善太空可及性和观测能力。结尾指出批准并不等于技术可行，且当前国际条约缺乏有效执行机制。作者整体立场并非否定太空发展，而是质疑监管机构是否在规模远超既有经验、对地球环境与公共利益影响尚未充分验证时过早批准。",
            "reason": [
              "主题属于技术治理、环境风险与公共利益，贴近考研英语 II 对创新边界和监管责任的命题。",
              "文章采用“规模与批准—专家担忧—机制解释—支持方意见—监管问题”的递进结构，适合训练主旨和态度题。",
              "可能考查代词所指、canary in the coal mine、Kessler syndrome 与 regulatory approval 的逻辑关系。",
              "词汇覆盖 megaconstellation、contaminating、executable、disposal 和 due regard 等科技政策表达。",
              "写作可借鉴用具体数字、专家不同立场和两难机制组织“创新—风险—治理”的论证。"
            ],
            "vocabulary": [
              {
                "word": "megaconstellation",
                "phonetic": "/ˌmeɡəkɒnstəˈleɪʃn/",
                "part": "n.",
                "translation": "巨型卫星星座；大规模卫星群"
              },
              {
                "word": "uproar",
                "phonetic": "/ˈʌprɔːr/",
                "part": "n.",
                "translation": "强烈抗议；骚动"
              },
              {
                "word": "canary in the coal mine",
                "phonetic": "/kəˈneəri/",
                "part": "n. phr.",
                "translation": "煤矿金丝雀；早期警示事物"
              },
              {
                "word": "existential threat",
                "phonetic": "/ˌeɡzɪˈstenʃl/",
                "part": "n. phr.",
                "translation": "根本性威胁；生存威胁"
              },
              {
                "word": "dispose",
                "phonetic": "/dɪˈspəʊz/",
                "part": "v.",
                "translation": "处置；清除"
              },
              {
                "word": "contaminating",
                "phonetic": "/kənˈtæmɪneɪtɪŋ/",
                "part": "adj.",
                "translation": "造成污染的；干扰性的"
              },
              {
                "word": "scope",
                "phonetic": "/skəʊp/",
                "part": "n.",
                "translation": "范围；职权范围"
              },
              {
                "word": "nascent",
                "phonetic": "/ˈneɪsnt/",
                "part": "adj.",
                "translation": "初生的；刚开始发展的"
              },
              {
                "word": "due regard",
                "phonetic": "/djuː rɪˈgɑːrd/",
                "part": "n. phr.",
                "translation": "应有考虑；适当重视"
              },
              {
                "word": "viability",
                "phonetic": "/ˌvaɪəˈbɪləti/",
                "part": "n.",
                "translation": "可行性；可持续性"
              }
            ],
            "sentences": [
              {
                "original": "If astronomers were the canaries in the coal mine, says Samantha Lawler, now “the canaries are dead” as the risks of SpaceX’s plans endanger far more than research.",
                "analysis": [
                  "句首 if 引导虚拟或假设结构，以天文学家比作煤矿中的预警者。",
                  "says Samantha Lawler 是插入语，表明此处为直接引述专家观点。",
                  "主句 now “the canaries are dead” 使用比喻强调预警已经失效或忽视。",
                  "as 引导原因从句，解释风险已经扩大到研究之外。",
                  "so that through far more than research 可体现从科学利益到公共环境利益的递进。"
                ],
                "translation": "天文学家萨曼莎·劳勒说，如果天文学家是煤矿中的金丝雀，那么现在“金丝雀已经死了”，因为 SpaceX 计划的风险已危及远不止科研本身。"
              },
              {
                "original": "The FCC made the approval amid more than 1,500 public comments about the application and several petitions to deny SpaceX’s proposal.",
                "analysis": [
                  "主句主体是 The FCC made the approval。",
                  "amid 引出批准时存在的公共意见和反对请愿，形成背景让步关系。",
                  "more than 1,500 public comments 与 several petitions 同时说明公众参与规模。",
                  "petition to deny 表示正式法律或行政请求，而不是普通媒体批评。",
                  "句中未直接评价批准是否正当，为后文多方论证留下空间。"
                ],
                "translation": "FCC 在收到该申请的逾 1,500 条公众意见以及多份要求否决 SpaceX 提案的请愿后作出了批准。"
              },
              {
                "original": "Just because SpaceX now has the regulatory approval doesn’t mean the path to a million data centers will be smooth—or even technically feasible.",
                "analysis": [
                  "Just because ... doesn’t mean 是典型的否定因果关系结构。",
                  "名词 regulatory approval 指行政许可，而不是技术或商业成功。",
                  "the path to a million data centers 是目的宾语，强调规模化实施的过程。",
                  "em dash 后 smooth—or even technically feasible 从常规可行降至技术可行，递进增强否定。",
                  "该句可用于区分“获得许可”和“具备实际能力”。"
                ],
                "translation": "仅仅因为 SpaceX 已获得监管批准，并不意味着通往百万个数据中心的道路会顺利，甚至不意味着它在技术上可行。"
              }
            ]
          },
          {
            "title": "Dengue fever is spiking dangerously—the reason is our warming world",
            "source": "Scientific American",
            "published": "2026-12-01",
            "url": "https://www.scientificamerican.com/article/climate-change-is-driving-an-explosion-in-dengue-fever-cases/",
            "readingTime": 2,
            "topic": "health and environment",
            "summary": "文章以登革热成为唯一发病率和死亡残疾负担自 2000 年持续上升的主要传染病切入，说明气候变暖如何改变蚊媒传播。作者援引研究指出，1990—2023 年感染人数增长约 12 倍，而 2024 年另一项初步估计甚至为 34 倍，但也区分了检测和报告改善带来的统计贡献。文章重点解释高温缩短病毒在蚊体内的传播所需时间，使较短寿命的蚊子更快具有传染性；登革热原本集中于赤道附近，如今正在向巴西南部、美国和欧洲部分地区扩散。结尾作者介绍疫苗、Wolbachia 菌和公平共享工具，并强调若干预手段分配不均，仍可能继续恶化，构成气候、公共卫生与全球公平的交叉问题。",
            "reason": [
              "主题涉及公共卫生、气候变化和全球健康公平，贴近考研英语 II 常见的社会问题主题。",
              "文章采用“现象与数据—病毒机制—地理扩散—干预展望”的递进结构，适合事实细节、因果和结论题。",
              "可能考查 outlier、infections 和 prevalence 等词义，以及 better reporting 是否完全解释发病增长。",
              "词汇覆盖 infectious、mortality、temperate、outbreak 和 equitable 等健康议论文表达。",
              "写作可借鉴先用数据建立问题，再用机制解释因果，最后提出有条件的解决方案。"
            ],
            "vocabulary": [
              {
                "word": "infectious",
                "phonetic": "/ɪnˈfekʃəs/",
                "part": "adj.",
                "translation": "传染性的；感染性的"
              },
              {
                "word": "disability",
                "phonetic": "/ˌdɪsəˈbɪləti/",
                "part": "n.",
                "translation": "残疾；功能障碍"
              },
              {
                "word": "outlier",
                "phonetic": "/ˈaʊtlaɪər/",
                "part": "n.",
                "translation": "异类；异常值"
              },
              {
                "word": "preliminary",
                "phonetic": "/prɪˈlɪmɪneri/",
                "part": "adj.",
                "translation": "初步的；预备性的"
              },
              {
                "word": "peer-reviewed",
                "phonetic": "/ˈpɪə rɪvjuːd/",
                "part": "adj.",
                "translation": "经过同行评议的"
              },
              {
                "word": "temperate",
                "phonetic": "/ˈtempərət/",
                "part": "adj.",
                "translation": "温带的；温和的"
              },
              {
                "word": "subside",
                "phonetic": "/səbˈsaɪd/",
                "part": "v.",
                "translation": "消退；减弱"
              },
              {
                "word": "vulnerable",
                "phonetic": "/ˈvʌlnərəbl/",
                "part": "adj.",
                "translation": "脆弱的；易受伤害的"
              },
              {
                "word": "equitable",
                "phonetic": "/ˈekwɪtəbl/",
                "part": "adj.",
                "translation": "公平的；公正的"
              },
              {
                "word": "stem",
                "phonetic": "/stem/",
                "part": "v.",
                "translation": "遏制；阻止"
              }
            ],
            "sentences": [
              {
                "original": "Dengue is the only major infectious disease that has seen rates of death and disability rise since 2000.",
                "analysis": [
                  "句首 Dengue 是表语之外的主语，后接 that 定语从句限定疾病范围。",
                  "only major infectious disease 是限定比较，强调登革热的异常地位。",
                  "rates of death and disability rise 为同形并列宾语成分。",
                  "since 2000 把变化限定在时间区间内。",
                  "该句为文章的核心论断，可用于概括主旨和 data-led structure。"
                ],
                "translation": "登革热是唯一一种自 2000 年以来死亡和残疾发生率持续上升的主要传染病。"
              },
              {
                "original": "In warm weather, a mosquito carrying the dengue virus becomes infectious to humans within about five days; in cooler weather, it takes closer to 14.",
                "analysis": [
                  "分号连接两个对比分句，强调温度对传播速度的影响。",
                  "前一分句用 becomes infectious 表示蚊子进入有传播能力状态。",
                  "within about five days 是时间状语，说明条件和阈值。",
                  "后一分句省略了 becomes infectious to humans 的后半部分，属于结构省略。",
                  "分号前后形成 warm/cool 对比，体现天气—蚊媒—传播的因果链。"
                ],
                "translation": "在温暖天气中，携带登革病毒的蚊子大约五天内就会具备对人的传染能力；在较凉爽的天气中，这一过程接近 14 天。"
              },
              {
                "original": "The rise in dengue and its spread to new areas are a cause for concern, says Derek Cummings.",
                "analysis": [
                  "主句由 The rise in dengue and its spread to new areas 作复合主语。",
                  "are a cause for concern 是复合主语后的系表结构，表达被关注的程度。",
                  "says Derek Cummings 是倒装式引述插入语。",
                  "rise 和 spread 分别对应发病规模与地理扩散两个方面。",
                  "句中用专家引述强调事实判断，也为后文干预措施留出讨论空间。"
                ],
                "translation": "约翰·霍普金斯大学的德里克·卡明斯说，登革热病例上升及其向新地区扩散令人担忧。"
              }
            ]
          },
          {
            "title": "A bigger Parliament, redrawn districts: What Modi’s plan could mean for India",
            "source": "NPR",
            "published": "2026-12-02",
            "url": "https://www.npr.org/2026/12/02/g-s1-156571/a-bigger-parliament-redrawn-districts-what-modis-plan-could-mean-for-india",
            "readingTime": 7,
            "topic": "society and politics",
            "summary": "NPR 转载的报道介绍印度下院通过扩大议会规模至 850席并为女性保留三分之一席位的立法，同时说明选区将依据人口重新划分。作者首先交代现有 543席、人口与选区冻结的制度背景，再呈现不同党派的争论：支持者强调增加女性代表、降低每名议员面对的选民数量，反对者则担心重新划分选区被执政党利用以强化优势。文章重点解释“定额在州之间大致保持、公有多少席位却随人口变化”的张力：人口增长较快的北方州可能获得相对更多影响力，而人口控制较成功的南方州可能相对弱化。结论并未直接断定选区操纵已经发生，而是指出程序是否公平、人口均等与地区公平如何平衡，将决定扩大会改善还是扭曲代表性。",
            "reason": [
              "主题涉及民主制度、人口结构、性别代表和地区公平，贴近考研英语 II 社会与政治议题。",
              "文章采用背景—立法内容—争议—潜在影响的说明结构，适合事实细节和作者态度题。",
              "可能考查 delimitation、gerrymandering、constituency 和 representation 等制度词汇及其逻辑关系。",
              "词汇覆盖 legislature、bipartisan、disparity、freeze 和 redistrict 等政治表达。",
              "写作可借鉴用支持和反对意见共同分析改革，避免把复杂制度问题二元化。"
            ],
            "vocabulary": [
              {
                "word": "delimitation",
                "phonetic": "/diːˌlɪmɪˈteɪʃn/",
                "part": "n.",
                "translation": "划定选区；划定边界"
              },
              {
                "word": "gerrymandering",
                "phonetic": "/ˈdʒerimændərɪŋ/",
                "part": "n.",
                "translation": "不公正划分选区以谋取政治利益"
              },
              {
                "word": "constituency",
                "phonetic": "/kənˈstɪtʃuənsi/",
                "part": "n.",
                "translation": "选区；选民群体"
              },
              {
                "word": "legislature",
                "phonetic": "/ˈledʒɪsleɪtʃər/",
                "part": "n.",
                "translation": "立法机关；立法机构"
              },
              {
                "word": "bipartisan",
                "phonetic": "/ˌbaɪpɑːrˈtɪzən/",
                "part": "adj.",
                "translation": "两党共同支持的"
              },
              {
                "word": "underrepresentation",
                "phonetic": "/ˌʌndəreprɪzenˈteɪʃn/",
                "part": "n.",
                "translation": "代表不足；代表人数过低"
              },
              {
                "word": "disparity",
                "phonetic": "/dɪˈspærəti/",
                "part": "n.",
                "translation": "差距；不平等"
              },
              {
                "word": "allocate",
                "phonetic": "/ˈæləkeɪt/",
                "part": "v.",
                "translation": "分配；配置"
              },
              {
                "word": "alleviate",
                "phonetic": "/əˈliːvieɪt/",
                "part": "v.",
                "translation": "减轻；缓解"
              },
              {
                "word": "reshape",
                "phonetic": "/ˌriːˈʃeɪp/",
                "part": "v.",
                "translation": "重塑；改变形态"
              }
            ],
            "sentences": [
              {
                "original": "The expansion would be carried out by redrawing parliamentary voting boundaries to accommodate more seats, using population figures from the 2011 census.",
                "analysis": [
                  "主句 use The expansion would be carried out 为被动语态，强调扩充议会的实施方式。",
                  "by redrawing parliamentary voting boundaries 表示程序手段。",
                  "to accommodate more seats 是目的状语，说明划区与席位扩容的关系。",
                  "using population figures from the 2011 census 是独立分词补充数据来源。",
                  "would 表示报道中的计划性或可能性，而非已完成事实。"
                ],
                "translation": "扩容将通过重新划分议会选区来容纳更多席位，并使用 2011 年人口普查数据。"
              },
              {
                "original": "Opposition parties say redrawing voting boundaries strictly according to population will benefit the faster-growing northern states while reducing the relative influence of southern states.",
                "analysis": [
                  "says 后接一个直接宾语从句，表明这是反对党的主张而非确定事实。",
                  "strictly according to population 是方式状语，限定划区依据。",
                  "while 引导并列对比，突显北方受益与南方影响力下降。",
                  "benefit 和 reduce 是平行结构，形成地区利益分配的双向变化。",
                  "句中 should 对应 population allocation 与 region representation 两种原则之间的张力。"
                ],
                "translation": "反对党表示，严格按照人口重新划分选区将使人口增长更快的北方邦受益，同时削弱南方邦的相对影响力。"
              },
              {
                "original": "Increasing the size of Parliament could ease that burden, but would not necessarily address the differences in representation between states.",
                "analysis": [
                  "主句中两个 could 与 would 通过并列结构形成可能性对比。",
                  "but 引导转折，区分“缓解议员负担”和“解决州际代表差异”。",
                  "that burden 指前文提到的每位议员 270万选民的压力。",
                  "not necessarily 表示否定程度有限，保留其他改革可能。",
                  "句式适合讨论政策只解决部分问题而不是全部问题。"
                ],
                "translation": "扩大议会规模可能减轻这一负担，但不一定能解决各邦之间代表性差异的问题。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-12-01",
      "status": "ready",
      "ai": {
        "intro": "今日更新聚焦可实际尝试的官方变化：多代理代码审查、动态编排与 AI 能力边界；免费资源均以官方定价、帮助或模型页为准，并保留未说明的限制。",
        "updates": [
          {
            "event": "GitHub Copilot code review 新增 Lite、Balanced 与 Max 三档代理审查",
            "summary": "GitHub 于 2026-11-30 说明，Copilot code review 可用多个相互独立的 AI 审查者寻找缺陷，再通过投票或代理聚合去重并降低误报；同时重构 Lite、Balanced，并新增面向高风险拉取请求的 Max 档。",
            "howTo": "在 GitHub 上打开 Pull Request，选择 Copilot code review 或组织已启用的审查档位；不同档位可用的模型、速度和 AI Credits 请以仓库、组织及账号的控制台实时设置为准。",
            "impact": "学生可用小型课程仓库比较 Lite 与 Balanced 的漏报、误报和耗时，并在人工审核前用多代理结果检查缓存、并发和边界条件。",
            "free": "该功能是否包含在 Copilot Free 或其他计划中、各档位配额和地区官方未统一说明；官方定价页仅说明 Pro 起提供代码审查，Free 计划不含该功能。",
            "category": "开发工具 / 代码审查",
            "source": {
              "name": "GitHub Blog",
              "published": "2026-11-30",
              "url": "https://github.blog/ai-and-ml/github-copilot/more-agents-fewer-blind-spots-inside-github-copilot-code-review/"
            }
          },
          {
            "event": "Google Antigravity 在真实代码库中引入 Orchestrator 与 /swarm",
            "summary": "Google 于 2026-11-30 描述 Antigravity 新工作流：Orchestrator 可在 Gemini 4 Carbon 与 Hydrogen 间动态切换，/swarm 可并行协调多个隔离代理，并配备验证代理运行测试、挑战差异。",
            "howTo": "访问 antigravity.google 下载桌面应用或安装对应 IDE 扩展；在长任务中由 Orchestrator 自动切换模型，或使用 /swarm 为迁移、重构等并行子任务分派代理。",
            "impact": "软件工程学生可用迁移或多包项目验证长任务编排、测试反馈和代理隔离，同时保留人工审查提交差异、依赖和安全风险。",
            "free": "官方未说明个人免费配额、地区、账号要求或远程代理消耗的具体额度；Google 页面给出了性能对比，但未把免费权益或限制数值化。",
            "category": "开发工具 / 多代理",
            "source": {
              "name": "Google",
              "published": "2026-11-30",
              "url": "https://blog.google/innovation-and-ai/technology/developers-tools/google-antigravity-varun-mohan/"
            }
          },
          {
            "event": "OpenAI 提议为超级智能设定共同能力与安全标准",
            "summary": "OpenAI 于 2026-11-30 发布立场文章，提出两项标准：不断演进的相对人类智能上限，以及跨能力门槛前必须证明足够的可监控性和安全防护；它同时公开把 perplexity 作为模型能力衡量的一种接近指标。",
            "howTo": "阅读官方文章并对照 ChatGPT、模型评测或企业 AI 政策中的阈值、可监控性和安全证明；不应把文章中的原则直接当作任何现有模型已满足的认证标准。",
            "impact": "计算机、公共政策和管理学生可据此分析技术竞赛、共享标准、误用风险与透明度，并讨论企业上线前的第三方审计、告警和停用机制。",
            "free": "这是公开政策立场，不是产品发布或免费功能；官方未说明任何个人使用配额、地区资格、价格或具体上市规则。",
            "category": "AI 治理 / 安全标准",
            "source": {
              "name": "OpenAI",
              "published": "2026-11-30",
              "url": "https://openai.com/index/people-must-remain-in-control-of-the-future/"
            }
          }
        ],
        "deals": [
          {
            "event": "GitHub Copilot Free",
            "summary": "GitHub 官方定价页提供免信用卡的 Copilot Free，包括每月 2,000 次代码补全、有限聊天与代理使用，以及在 GitHub、VS Code 等受支持环境使用。",
            "howTo": "登录 GitHub，打开 github.com/features/copilot/plans，选择 Free；再安装受支持编辑器扩展或在 GitHub 网页登录同一账号。",
            "impact": "适合课程编程、调试和代码解释；应在提交前审查生成内容、许可证风险和仓库机密。",
            "free": "官方明确 $0、无需信用卡、每月 2,000 次补全；有限聊天/代理额度、地区资格及重置规则官方未统一说明。",
            "category": "免费编程助手",
            "source": {
              "name": "GitHub Copilot 官方定价",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Gemini Developer API 免费层",
            "summary": "Google AI Studio 为部分 Gemini 模型提供免费层，开发者可获得有限访问、免费输入和输出令牌，用于小型文本、代码或多模态原型。",
            "howTo": "登录 Google AI Studio，在 api-keys 创建密钥；按官方定价页选择免费层可用模型，使用官方 SDK 发起小规模请求并监控控制台用量。",
            "impact": "适合课程 API 原型和应用开发，也可用于比较提示、工具调用和多模态输入；上线前要核对模型权限、数据政策和付费升级。",
            "free": "官方明确提供免费层；具体 RPM、TPM、每日配额、地区资格及模型限制官方未统一说明。",
            "category": "免费 API / 原型开发",
            "source": {
              "name": "Google Gemini API 官方定价",
              "published": "官方未说明",
              "url": "https://aistudio.google.com/docs/pricing"
            }
          },
          {
            "event": "Notion Education Plan",
            "summary": "Notion 面向符合条件的高校学生和教育者提供 Education Plan，可使用笔记、任务、资料库、项目协作和发布等长期免费工作区权益。",
            "howTo": "使用认可的学校邮箱登录 Notion，进入 Settings > Upgrade plan，选择 education 入口并完成学生或教育者认证。",
            "impact": "适合论文资料库、课程笔记、社团协作和作品集管理；需定期关注学校邮箱验证状态。",
            "free": "官方说明教育工作区长期免费；精确续期日期、地区及机构资格、平台附加配额官方未统一说明。",
            "category": "学生教育 / 知识管理",
            "source": {
              "name": "Notion 官方 Education 页面",
              "published": "官方未说明",
              "url": "https://www.notion.com/product/notion-for-education"
            }
          },
          {
            "event": "Microsoft Copilot 免费网页与应用入口",
            "summary": "Microsoft 官方页面提供可登录使用的 Copilot 免费入口，覆盖网页、Windows、移动端等场景，用于聊天、问答、文档相关功能和受支持的生成任务。",
            "howTo": "访问 copilot.microsoft.com，或在受支持的 Windows、macOS 和移动应用中登录 Microsoft 账户；先核对当前界面是否标注免费或高级权益。",
            "impact": "适合资料整理、英文润色、日程和学习问答；涉及隐私、来源核实或付费高级模型时应查看个人与企业账户策略。",
            "free": "官方未统一说明免费配额、地区、每模型限额、广告或登录要求；部分高级功能可能需要 Microsoft 365 或付费订阅。",
            "category": "免费聊天与办公助手",
            "source": {
              "name": "Microsoft Copilot",
              "published": "官方未说明",
              "url": "https://copilot.microsoft.com/"
            }
          },
          {
            "event": "Hugging Face 免费服务器无卡推理入口",
            "summary": "Hugging Face 官方 Inference Providers 文档说明如何通过统一入口选择第三方推理服务商运行开放模型，支持网页操作与 API 调用。",
            "howTo": "打开 huggingface.co/docs/inference-providers/index，选择文档中的 Inference API 或 Playground 示例；开发者按页面生成或使用 Hugging Face token，并核对所选服务商与模型。",
            "impact": "适合比较开放模型、做简短文本或多模态实验，并为课程演示准备可复现的模型调用。",
            "free": "官方未统一说明当前免费配额、地区、每日额度、冷启动、信用卡条件或具体模型可用性；用量和生产部署可能转入按量计费。",
            "category": "免费模型推理",
            "source": {
              "name": "Hugging Face 官方 Inference Providers",
              "published": "官方未说明",
              "url": "https://huggingface.co/docs/inference-providers/index"
            }
          },
          {
            "event": "DeepSeek-R1 开放权重",
            "summary": "DeepSeek 在 Hugging Face 发布 R1 系列权重与蒸馏模型，官方模型卡标注 MIT License，可下载用于本地推理、微调和研究。",
            "howTo": "打开 DeepSeek-R1 模型卡，核对许可证、显存要求和下载入口；选择与硬件匹配的蒸馏模型，用官方 Transformers 或兼容框架加载。",
            "impact": "适合数学推理、代码和小型本地部署实验，可比较模型规模、显存、速度与答案质量。",
            "free": "官方模型卡标注 MIT License；硬件、托管推理、下载配额、地区和部署条件官方未统一说明。",
            "category": "开放权重 / 本地部署",
            "source": {
              "name": "Hugging Face - deepseek-ai",
              "published": "官方未说明",
              "url": "https://huggingface.co/deepseek-ai/DeepSeek-R1"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "AI is coming for Santa’s job. How much is a human ho-ho-ho really worth?",
            "source": "NPR",
            "published": "2026-12-01",
            "url": "https://www.npr.org/sections/planet-money/2026/12/01/g-s1-155890/ai-is-coming-for-santas-job-how-much-is-a-human-ho-ho-ho-really-worth",
            "readingTime": 12,
            "topic": "economics",
            "summary": "这篇 Planet Money 报道通过节日电话服务创业者 Anne Gaskell 的处境，讨论 AI 自动化如何压缩数字化人力服务的定价与就业结构。作者先交代 Gaskell 的真人 Santa 电话业务依靠个性化、情绪和即时互动建立差异，再指出低价 AI Santa 正通过搜索和市场占位抢走客户；真人服务随节日前夕涨价，AI 替代品则便宜得多。报道进而比较电话语音中的“关系价值”：真人演员具备沉默处理、情绪识别和临场对话能力，而聊天机器人可能失误或让孩子质疑体验。结论不是简单预测人类工作消失，而是提出当标准化技能被自动化后，“关系性劳动”是否会成为可持续的溢价领域；其中既包含消费者愿付多少，也涉及企业的定价、工作者技能和社会人际交往可能被外包的后果。",
            "reason": [
              "主题属于经济、就业与技术替代，贴近考研英语 II 关于技术变革、劳动价值和消费选择的命题。",
              "文章采用创业者困境、价格对比、用户价值和经济学解释的递进结构，适合训练主旨、态度和例证题。",
              "可考查代词所指、price vs. value、human connection 与 automation 的对立、以及作者是否支持自动化的推断。",
              "词汇集中于 outsource、premium、authentic、relational sector 和 hallucinate 等科技经济表达。",
              "写作可借鉴用具体价格、个体经历和专家概念形成“实例—机制—判断”的论证链。"
            ],
            "vocabulary": [
              {
                "word": "outsourcing",
                "phonetic": "/ˈaʊtsɔːrsɪŋ/",
                "part": "n.",
                "translation": "外包；将工作交给外部完成"
              },
              {
                "word": "authentic",
                "phonetic": "/ɔːˈθentɪk/",
                "part": "adj.",
                "translation": "真实的；可信的"
              },
              {
                "word": "premium",
                "phonetic": "/ˈpriːmiəm/",
                "part": "n./adj.",
                "translation": "溢价；额外费用"
              },
              {
                "word": "relational",
                "phonetic": "/rɪˈleɪʃənl/",
                "part": "adj.",
                "translation": "关系性的；人际联系的"
              },
              {
                "word": "dynamic pricing",
                "phonetic": "/daɪˈnæmɪk ˈpraɪsɪŋ/",
                "part": "n. phr.",
                "translation": "动态定价"
              },
              {
                "word": "automate",
                "phonetic": "/ˈɔːtəmeɪt/",
                "part": "v.",
                "translation": "使自动化"
              },
              {
                "word": "disembodied",
                "phonetic": "/ˌdɪsɪmˈbɑːdid/",
                "part": "adj.",
                "translation": "脱离实体的；无形的"
              },
              {
                "word": "nuanced",
                "phonetic": "/ˈnuːɑːnst/",
                "part": "adj.",
                "translation": "细致入微的；有微妙差别的"
              },
              {
                "word": "glitch",
                "phonetic": "/glɪtʃ/",
                "part": "n./v.",
                "translation": "小故障；系统故障"
              },
              {
                "word": "hallucinate",
                "phonetic": "/həˈluːsɪneɪt/",
                "part": "v.",
                "translation": "产生虚构回答；模型幻觉"
              }
            ],
            "sentences": [
              {
                "original": "If AI Santa can call a kid for a fraction of the price, how much more will parents pay for a human to play Santa?",
                "analysis": [
                  "主句用 how much more 会考查读者对价格溢价的估量。",
                  "if 引导条件从句，形成“低成本替代品—支付意愿”的因果比较。",
                  "fraction of the price 用分数表达大幅降低的成本。",
                  "human to play Santa 将真实演员定义为可被比较的服务，而不是角色本身。",
                  "句子含反问色彩，推动读者思考人类互动的经济价值。"
                ],
                "translation": "如果 AI 圣诞老人能以低得多的价格给孩子打电话，家长愿意为真人扮演者多付多少？"
              },
              {
                "original": "It gives kids a whole new, much weirder reason to ask an age-old question: Is Santa real?",
                "analysis": [
                  "主句是 it gives kids a reason，宾语包含修饰语 whole new 和 much weirder。",
                  "age-old question 是插入式修饰，强调经典问题获得新语境。",
                  "冒号引出直接疑问句，形成话题聚焦和修辞转折。",
                  "whole new 与 age-old 构成时间上的反差。",
                  "该句可用于讨论技术对童年想象和社会信任的影响。"
                ],
                "translation": "这给孩子们一个全新且奇怪得多的理由去问一个古老的问题：圣诞老人是真的吗？"
              },
              {
                "original": "As AI proves capable of doing more and more work, a bigger share of human jobs could be in the relational sector.",
                "analysis": [
                  "as 引导时间和发展关系从句，表示 AI 能力扩展。",
                  "主句用 could 表示作者转述经济学家的可能性，而非确定结论。",
                  "a bigger share of human jobs 在结构上是可能增长的对象。",
                  "relational sector 用抽象名词概括依赖人际关系的服务领域。",
                  "句式适合表达技术替代后的就业结构转移。"
                ],
                "translation": "随着 AI 被证明能完成越来越多的工作，更多人类工作可能集中于关系性领域。"
              }
            ]
          },
          {
            "title": "Mad about mara: the DIY dance movement helping young Nigerians escape the daily grind",
            "source": "The Guardian",
            "published": "2026-11-27",
            "url": "https://www.theguardian.com/world/2026/nov/27/mad-about-mara-the-diy-dance-movement-helping-young-nigerians-escape-the-daily-grind",
            "readingTime": 11,
            "topic": "culture",
            "summary": "文章通过尼日利亚 Lagos 青年自创舞曲 mara，描写草根文化如何在有限资源、低迷就业和制度支持缺失中形成共同体。作者先由 DJ Khalipha 的音乐视频被剪掉引出 DIY 创作，再说明 mara 如何把高速“cruise beats”、TikTok 传播、街舞编排和线下聚会结合成跨平台文化。文章随后呈现讽刺的反差：主流音乐家借用 mara 热度，而原创制作人与舞者常缺少署名、机构支持和稳定收入；版权警告还迫使他们从零制作伴奏。结尾用法国大使馆、地方艺术学院和同伴互助等有限支持说明，草根文化既依赖个体韧性，也需要外部资源；作者的结论是，不应把低收入青年只看作统计问题，而应承认其创造力与文化身份。",
            "reason": [
              "主题属于文化创新、青年身份和社会流动，贴近考研英语 II 关于青年、经济和城市文化的命题。",
              "文章采用个人经历、文化起源、传播机制、结构困难与希望展望的递进结构。",
              "可考查因果关系、allusion、主语指代、institutional backing 与 underground scene 的比较。",
              "词汇覆盖 DIY、underground、stereotype、institutional、creative control 和 trajectory 等文化议论文表达。",
              "写作可借鉴用个案和具体场景说明草根创新，同时避免把贫困浪漫化。"
            ],
            "vocabulary": [
              {
                "word": "DIY",
                "phonetic": "/ˌdiː aɪ ˈwaɪ/",
                "part": "abbr.",
                "translation": "自己动手制作的；DIY"
              },
              {
                "word": "underground",
                "phonetic": "/ˈʌndərgraʊnd/",
                "part": "adj./n.",
                "translation": "地下的；非主流的文化圈"
              },
              {
                "word": "stereotype",
                "phonetic": "/ˈsteriətaɪp/",
                "part": "n.",
                "translation": "刻板印象"
              },
              {
                "word": "trajectory",
                "phonetic": "/trəˈdʒektəri/",
                "part": "n.",
                "translation": "发展轨迹；行动路径"
              },
              {
                "word": "galvanise",
                "phonetic": "/ˈgælvənaɪz/",
                "part": "v.",
                "translation": "激励；促使行动"
              },
              {
                "word": "institutional backing",
                "phonetic": "/ˌɪnstɪˈtjuːʃənl ˈbækɪŋ/",
                "part": "n. phr.",
                "translation": "机构支持"
              },
              {
                "word": "exploit",
                "phonetic": "/ɪkˈsplɔɪt/",
                "part": "v./n.",
                "translation": "剥削；利用"
              },
              {
                "word": "honing",
                "phonetic": "/ˈhoʊnɪŋ/",
                "part": "n./v.",
                "translation": "磨练；提高技巧"
              },
              {
                "word": "disadvantaged",
                "phonetic": "/ˌdɪsədˈvæntɪdʒd/",
                "part": "adj.",
                "translation": "处于不利地位的"
              },
              {
                "word": "traction",
                "phonetic": "/ˈtrækʃn/",
                "part": "n.",
                "translation": "关注度；发展动力"
              }
            ],
            "sentences": [
              {
                "original": "It became a trend that every producer and DJ was hopping on.",
                "analysis": [
                  "主句是 it became a trend，表示该音乐风格扩张为一种潮流。",
                  "that 引导表语从句，说明谁加入这一趋势。",
                  "every producer and DJ 以夸张并列强调传播范围。",
                  "was hopping on 是进行时，表现快速模仿和持续扩散。",
                  "句式可用于讨论文化流行何时脱离原创者控制。"
                ],
                "translation": "它变成一种每个制作人和 DJ 都在追随的潮流。"
              },
              {
                "original": "Their work is often restricted to the thriving underground “TrenchTok” scene.",
                "analysis": [
                  "主语 work 指原创者的作品，谓语 is restricted 表示受限状态。",
                  "thriving 与 restricted 构成活跃但边缘化的反差。",
                  "underground scene 表明作品处于主流之外。",
                  "引号中的 TrenchTok 是网络文化专名。",
                  "该句适合分析流行文化中的可见性与收益分配。"
                ],
                "translation": "他们的作品常局限于蓬勃发展的地下“TrenchTok”圈。"
              },
              {
                "original": "We were taught to fight through tough times.",
                "analysis": [
                  "主语从句省略了 they? 句意是自传式群体经历。",
                  "were taught to 说明克服困难是一种后天习得能力。",
                  "through tough times 是方向和过程状语，强调持续性。",
                  "fight 是隐喻化动词，把困难描写为长期对抗。",
                  "该句适合写作中的韧性与社区支持论证。"
                ],
                "translation": "我认为我们被教会了如何在艰难时期坚持斗争。"
              }
            ]
          },
          {
            "title": "New GCSEs and reduced exam time - key takeaways from England’s curriculum changes",
            "source": "BBC News",
            "published": "2026-11-30",
            "url": "https://www.bbc.co.uk/news/articles/cqz0kxx24zrro",
            "readingTime": 9,
            "topic": "education",
            "summary": "文章报道英格兰政府公布的 GCSE 与中小学课程改革，主张用技术、语言、人文和职业方向提供更宽的选择，同时削减考试时长并增强实践能力评估。作者首先说明改革由英格兰教育部负责，并列出工程、农业、游戏设计等拟新增课程；随后用约三小时考试缩减、Year 8 阅读测试和 Year 6 持续口语评估展示评价方式变化。文章还报道新政策将取消三分之一的科目自动选择压力、改变英语数学重考制，却引发关于弱势学生可能被引向职业路线、优势学校继续精英取向的争议。结论是改革意在兼顾课程丰富、实用技能和学业标准，但公共预算、教师准备、学校问责和公平分流仍决定它能否实现承诺。",
            "reason": [
              "主题属于教育公平、考试制度与课程改革，贴近考研英语 II 的教育议题。",
              "文章采用政策措施、具体数字、实施细节、批评意见和政策争议的多层结构。",
              "可考查 reform、stream、assessment、accountability 和 vocational pathway 等概念及主谓从句。",
              "词汇集中于 curriculum、practical、attainment、disadvantaged 和 funnel 等教育表达。",
              "写作可借鉴用措施—证据—反方意见—结论的结构讨论教育政策。"
            ],
            "vocabulary": [
              {
                "word": "curriculum",
                "phonetic": "/kəˈrɪkjələm/",
                "part": "n.",
                "translation": "课程；课程体系"
              },
              {
                "word": "assessment",
                "phonetic": "/əˈsesmənt/",
                "part": "n.",
                "translation": "评估；考核"
              },
              {
                "word": "attainment",
                "phonetic": "/əˈteɪnmənt/",
                "part": "n.",
                "translation": "学业成就；达到水平"
              },
              {
                "word": "disadvantaged",
                "phonetic": "/ˌdɪsədˈvæntɪdʒd/",
                "part": "adj.",
                "translation": "处于不利地位的"
              },
              {
                "word": "vocational",
                "phonetic": "/voʊˈkeɪʃənl/",
                "part": "adj.",
                "translation": "职业的；职业教育的"
              },
              {
                "word": "accountability",
                "phonetic": "/əˌkaʊntəˈbɪləti/",
                "part": "n.",
                "translation": "问责制；责任制度"
              },
              {
                "word": "devolved",
                "phonetic": "/dɪˈvɑːlvd/",
                "part": "adj.",
                "translation": "已下放权力的"
              },
              {
                "word": "funnel",
                "phonetic": "/ˈfʌnl/",
                "part": "v.",
                "translation": "集中引导；使流向"
              },
              {
                "word": "practical",
                "phonetic": "/ˈpræktɪkl/",
                "part": "adj.",
                "translation": "实践的；实用的"
              },
              {
                "word": "resit",
                "phonetic": "/ˈriːsɪt/",
                "part": "n./v.",
                "translation": "补考；重考"
              }
            ],
            "sentences": [
              {
                "original": "The government is now proposing to address that, by cutting the amount of hours pupils spend sitting GCSE exams by about 10%.",
                "analysis": [
                  "主句是 the government is proposing to address that，说明政策目标。",
                  "by cutting 引导实现目标的具体方式。",
                  "amount of hours 说明总体考试时长而非科目数量。",
                  "about 10% 是不确定但有限度的量化表达。",
                  "句式适合概括教育改革措施及其幅度。"
                ],
                "translation": "政府现在正提议通过将学生参加 GCSE 考试的总时长减少约 10% 来解决这一问题。"
              },
              {
                "original": "Schools in advantaged areas will continue with academic GCSEs, children in disadvantaged areas will be driven down vocational routes.",
                "analysis": [
                  "句子使用两个并列分句，比较优势地区与弱势地区的结果。",
                  "will continue 与 will be driven 形成主动保持和被动引导的对比。",
                  "advantaged areas 与 disadvantaged areas 是地理与阶层分组。",
                  "vocational routes 表示职业教育通道，暗含分流担忧。",
                  "该句适合讨论教育政策的公平性和阶层再生产。"
                ],
                "translation": "优势地区的学校将继续开设学术性 GCSE，弱势地区的孩子则会被引向职业教育路线。"
              },
              {
                "original": "It means they could just go for creative and technical options - avoiding subjects like history or languages altogether.",
                "analysis": [
                  "it means 引出政策解释，破折号后补充实际后果。",
                  "could 表示这是一种可能的学生选择，不是必然。",
                  "creative and technical options 与 history or languages 构成选科对比。",
                  "avoiding ... altogether 强调完全避开传统学科的可能性。",
                  "句式可用于分析改革机会与学科窄化的张力。"
                ],
                "translation": "这意味着他们可能只选择创意和技术类课程，从而完全避开历史或语言等科目。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-11-30",
      "status": "ready",
      "ai": {
        "intro": "今日更新只保留可核验的官方变化：三项近期 AI 动态强调研究能力、平台接入与企业计费规则，资源栏均标注了公开免费入口和未说明限制。",
        "updates": [
          {
            "event": "OpenAI 发布 GPT-6 蛋白质设计研究成果",
            "summary": "OpenAI 于 2026-11-24 公布 GPT-6 内在蛋白质设计能力：模型可只凭推理和代码设计蛋白质结构与氨基酸序列，不必调用专门蛋白质生成模型；与 Onava 合作的实验中，基于 GPT-6.2 的序列在五个靶点中均观察到结合证据。",
            "howTo": "阅读官方研究页和公开预印本 PDF，重点复现文中的提示约束、结构评估与候选筛选流程；当前说明的是研究模型和实验，不等于已开放普通用户可用的蛋白质设计功能。",
            "impact": "生物信息、化学和计算机学生可比较通用模型与专用模型的分工，并讨论实验靶点、筛选标准和结合证据能否直接推断药物候选价值。",
            "free": "官方公开了研究摘要和论文，但未说明 GPT-6.2 是否面向普通用户开放、价格、地区、配额或研究 API 资格。",
            "category": "研究 / 蛋白质设计",
            "source": {
              "name": "OpenAI",
              "published": "2026-11-24",
              "url": "https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities"
            }
          },
          {
            "event": "GitHub Copilot 代码审查计费规则将默认归组织",
            "summary": "GitHub 于 2026-11-25 公告：从 2026-12-30 起，尚未保存计费选择的 Copilot 付费许可证成员，其代码审查将默认由组织或企业承担；管理员可在此前选择 Member 保持成员额度计费。",
            "howTo": "企业或组织管理员打开 Copilot policy settings，找到代码审查计费选项，在 2026-12-30 前选择 Member 或 Organization，并确认 AI Credits 与计费锁设置。",
            "impact": "课程项目和学生团队若加入组织，应提前理解代码审查消费由谁承担，并建立额度告警和成员权限审查，避免公共仓库产生意外组织成本。",
            "free": "该规则适用于 Copilot Business 或 Copilot Enterprise 的组织与企业；官方未说明个人用户的地区、折扣或付费选项变化。",
            "category": "开发工具 / 企业计费",
            "source": {
              "name": "GitHub Changelog",
              "published": "2026-11-25",
              "url": "https://github.blog/changelog/2026-11-25-copilot-code-review-billing-will-default-to-the-organization"
            }
          },
          {
            "event": "Google 将 Gemini 扩展为金州勇士、Valkyries 和 Chase Center 的官方 AI 助手",
            "summary": "Google 于 2026-11-24 宣布 Gemini 成为金州勇士、WNBA Valkyries 和 Chase Center 的官方生成式 AI 与企业大模型合作伙伴，覆盖球场屏幕、数字渠道和球队内部定制代理。",
            "howTo": "普通用户可先在 Gemini App 或 Google workspace 中试用聊天、Canvas 和自定义代理；球迷和场馆的具体互动入口要以金州和 Chase Center 的官方发布与现场公告为准。",
            "impact": "管理、体育传媒和计算机学生可把它看作企业与粉丝场景中的 AI 集成案例，分析用户体验、品牌合作、数据权限和代理质量之间的取舍。",
            "free": "官方未说明消费者是否能免费使用这些新增体验、定制代理的地区、模型配额或与场馆门票绑定条件。",
            "category": "产品合作 / 企业应用",
            "source": {
              "name": "Google",
              "published": "2026-11-24",
              "url": "https://blog.google/products-and-platforms/products/gemini/gemini-golden-state/"
            }
          }
        ],
        "deals": [
          {
            "event": "GitHub Copilot Free",
            "summary": "GitHub 官方定价页提供 Copilot Free：无需信用卡，可在 GitHub、VS Code、Visual Studio、Xcode、JetBrains、Neovim、Eclipse、Raycast、Zed 等受支持环境使用代码补全、聊天和代理能力。",
            "howTo": "登录 GitHub Copilot 定价页选择 Free，再在 GitHub 网页或受支持编辑器安装并登录同一账号；已验证学生可另行查验学生计划。",
            "impact": "适合课程编程、调试和小型自动化；应核对代码安全、许可证和仓库机密，并保留人工测试。",
            "free": "官方明确 $0、无需信用卡，每月 2,000 次补全；聊天、代理和其他额度是否单独统计以官方页面实时规则为准，地区限制官方未统一说明。",
            "category": "免费编程助手",
            "source": {
              "name": "GitHub Copilot 官方定价",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Gemini Developer API 免费层",
            "summary": "Google AI Studio 为部分 Gemini API 模型提供免费层；开发者可先用免费模型和密钥做小型文本、代码或多模态原型，不需要为免费层的起步使用付费。",
            "howTo": "登录 Google AI Studio 创建 API key，在官方定价页选择支持 Free tier 的模型，使用官方 SDK 发起小规模请求并在控制台监控用量。",
            "impact": "适合课程原型、API 调用实验和应用开发；上线前应核对模型选择、数据政策、限流和付费升级成本。",
            "free": "官方列出有限制访问、免费输入输出令牌和 Google AI Studio；具体 RPM、TPM、每日配额、地区资格和重置规则官方未统一说明。",
            "category": "免费 API / 原型开发",
            "source": {
              "name": "Google Gemini API 官方定价",
              "published": "官方未说明",
              "url": "https://aistudio.google.com/docs/pricing"
            }
          },
          {
            "event": "Notion Education Plan",
            "summary": "Notion 面向符合条件的高校学生和教育者提供长期免费 Education Plan，可用于笔记、任务、资料库、项目协作和网站发布。",
            "howTo": "使用被认可的高校教育邮箱登录 Notion，进入 Settings > Upgrade plan，选择 Get free education plan；学校未被系统识别时官方不接受学生证替代认证。",
            "impact": "适合论文资料库、课程笔记、社团协作和个人作品集；年审时需仍能通过学校邮箱验证。",
            "free": "官方说明个人学生工作区免费且无固定结束日期，但需每年用学校邮箱重新验证；套餐提供无限页面、文件上传、30 天版本历史，具体地区和机构资格以官方页面为准。",
            "category": "学生教育 / 知识管理",
            "source": {
              "name": "Notion 官方 Education 页面",
              "published": "官方未说明",
              "url": "https://www.notion.com/product/notion-for-education"
            }
          },
          {
            "event": "GitHub Student Developer Pack",
            "summary": "GitHub Education 面向合格学生提供 Developer Pack，其中包含 GitHub 工具、云资源、课程和合作方优惠等可逐项领取的权益。",
            "howTo": "登录 GitHub Education 进行学生身份认证，通过后进入 Student Developer Pack 浏览并逐项领取；领取前必须阅读合作方的资格、期限和账号要求。",
            "impact": "适合课程项目、开源贡献、云部署和个人作品集；学生可集中比较 GitHub Codespaces、代码工具和合作方学习资源。",
            "free": "官方提供 Pack 入口和资格认证，但未统一说明所有合作方的价格、配额、地区、截止日或续期规则。",
            "category": "学生教育 / 开发工具",
            "source": {
              "name": "GitHub Education",
              "published": "官方未说明",
              "url": "https://education.github.com/pack"
            }
          },
          {
            "event": "DeepSeek-R1 开放权重与蒸馏模型",
            "summary": "DeepSeek 官方在 Hugging Face 发布 DeepSeek-R1、R1-Zero 和 1.5B 至 70B 的蒸馏权重，适合本地推理、微调和课程实验，官方模型卡标注 MIT License。",
            "howTo": "在 Hugging Face 模型卡查看 license、配置和下载入口；先选择与显存匹配的蒸馏模型，用官方 Transformers 或兼容推理框架加载并阅读许可证条款。",
            "impact": "适合数学推理、代码和小型本地部署实验，可比较模型规模、显存、速度和回答质量，而无需购买托管 API。",
            "free": "权重可下载且官方模型卡标注 MIT License；硬件成本、托管推理、地区限制、下载配额和商业部署条件以各服务条款为准，官方未统一说明。",
            "category": "开放权重 / 本地部署",
            "source": {
              "name": "Hugging Face - deepseek-ai",
              "published": "官方未说明",
              "url": "https://huggingface.co/deepseek-ai/DeepSeek-R1"
            }
          },
          {
            "event": "Google Colab 免费 Notebook",
            "summary": "Google Colab 提供无需本地配置的免费托管 Jupyter Notebook，可保存到 Google Drive 或加载 GitHub 仓库，并按资源可用性提供 CPU、GPU 或 TPU。",
            "howTo": "访问 Colab，新建 Notebook，选择 Runtime 菜单中的运行时；将代码与数据保存到 Drive 或 GitHub，运行结束后下载或导出 notebook。",
            "impact": "适合数据分析、机器学习作业、可复现实验和快速演示；应避免高负载后台任务，并为运行时回收和配额波动留出容错。",
            "free": "官方明确免费，资源不保证且配额会波动；GPU/TPU 资格、运行时上限、地区和付费资源官方未给统一数值。",
            "category": "免费云端编程",
            "source": {
              "name": "Google Colaboratory 官方 FAQ",
              "published": "官方未说明",
              "url": "https://research.google.com/colaboratory/faq.html"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "Margaret Atwood joins fight against construction of “bird sushi tower” on Canadian island",
            "source": "The Guardian",
            "published": "2026-11-29",
            "url": "https://www.theguardian.com/environment/2026/nov/29/margaret-atwood-communications-tower-canada-pelee-island-migratory-birds",
            "readingTime": 9,
            "topic": "environment",
            "summary": "文章围绕加拿大佩利岛拟建 183 米通讯塔展开，揭示金融交易时延收益与迁徙鸟类栖息地保护的冲突。作者先交代塔可让交易数据快几毫秒、前镇长称项目能带来收入，再引用当地居民、鸟类观测站、原住民和鸟类学家的反对理由，包括夜间灯光、钢索和迁徙路径可能造成碰撞与迷失。随后文章用 1970 年以来北美近 30% 迁徙鸟数量下降等数据，把局部工程置于生态危机背景，并指出环境研究未在迁徙高峰期进行。结尾以加拿大若通过项目可能面临“为了少数人富裕而毁掉大量鸟类”的形象问题收束，主张将短期商业利益、公共咨询、原住民族协商和跨国生态责任纳入决策。",
            "reason": [
              "主题属于环境保护、地方治理和商业利益冲突，贴近考研英语 II 关于公共资源、生态和政策取舍的命题。",
              "文章采用事件—利益—证据—反对—决策前景的递进结构，适合训练主旨、态度和例证题。",
              "可能考查数据与观点的关系、代词指代、让步转折以及“local interest vs. national interest”的比较。",
              "词汇集中于 migratory、disorient、habitat、conservation strategy 和 environmental assessment 等环境议论文表达。",
              "写作可借鉴用具体数字、反问和利益双方的对比，论证局部经济收益不能凌驾于长期生态价值之上。"
            ],
            "vocabulary": [
              {
                "word": "migratory",
                "phonetic": "/ˈmaɪgrətəri/",
                "part": "adj.",
                "translation": "迁徙的"
              },
              {
                "word": "stopover",
                "phonetic": "/ˈstɒpˌoʊvər/",
                "part": "n.",
                "translation": "中途停留地"
              },
              {
                "word": "disorient",
                "phonetic": "/dɪsˈɔːrient/",
                "part": "v.",
                "translation": "使失去方向感"
              },
              {
                "word": "habitat",
                "phonetic": "/ˈhæbɪtæt/",
                "part": "n.",
                "translation": "栖息地"
              },
              {
                "word": "conservation",
                "phonetic": "/ˌkɒnsəˈveɪʃn/",
                "part": "n.",
                "translation": "保护；保存"
              },
              {
                "word": "substantial",
                "phonetic": "/səbˈstænʃl/",
                "part": "adj.",
                "translation": "大量的；实质的"
              },
              {
                "word": "mitigation",
                "phonetic": "/ˌmɪtɪˈgeɪʃn/",
                "part": "n.",
                "translation": "减轻；缓解"
              },
              {
                "word": "consultation",
                "phonetic": "/ˌkɒnsəlˈteɪʃn/",
                "part": "n.",
                "translation": "咨询；协商"
              },
              {
                "word": "assessment",
                "phonetic": "/əˈsesmənt/",
                "part": "n.",
                "translation": "评估；鉴定"
              },
              {
                "word": "outcry",
                "phonetic": "/ˈaʊtkraɪ/",
                "part": "n.",
                "translation": "强烈抗议"
              }
            ],
            "sentences": [
              {
                "original": "The tower would transmit stock market data fractions of a second faster, potentially generating millions of dollars in extra profits.",
                "analysis": [
                  "主干是 the tower would transmit stock market data faster。",
                  "fractions of a second 是表示微小时间差的程度状语。",
                  "potentially 是句末修饰，现在分词 generating 引出潜在结果。",
                  "句式将毫秒级技术优势与“数百万美元收益”因果相连，是典型的利益证据。"
                ],
                "translation": "这座塔将使股市数据传输快零点几秒，可能额外创造数百万美元利润。"
              },
              {
                "original": "Pelee Island sits at the intersection of the Atlantic and Mississippi migration routes.",
                "analysis": [
                  "主干是 Pelee Island sits at the intersection。",
                  "介词短语 of the Atlantic and Mississippi migration routes 说明地理交汇点。",
                  "sits at 可引申为兼具地理位置和生态功能。",
                  "句子为后文的生态风险与保护必要性提供空间依据。"
                ],
                "translation": "佩利岛位于大西洋和密西西比迁徙路线的交汇处。"
              },
              {
                "original": "If somebody wants to make the argument that it is beneficial for us, they should tell us what those benefits are.",
                "analysis": [
                  "If 引导条件从句，主句是 they should tell us。",
                  "make the argument that 引出需要论证的立场。",
                  "what 引导宾语从句，核心要求是说明具体利益。",
                  "句式采用反问式逻辑，可用于质疑政策者只说利益而不列证据。"
                ],
                "translation": "如果有人想论证该项目对我们有利，就应该告诉我们具体利益是什么。"
              }
            ]
          },
          {
            "title": "Graduates from poor backgrounds earn thousands less over their careers, think tank says",
            "source": "BBC News",
            "published": "2026-11-30",
            "url": "https://www.bbc.co.uk/news/articles/crgqx4dl0xqvo",
            "readingTime": 8,
            "topic": "economics",
            "summary": "BBC 根据 Resolution Foundation 的研究报道英国毕业生的阶层薪酬差距：来自最贫困五分之一家庭的毕业生毕业十年后，收入比最富裕五分之一家庭毕业生低约 13%，即年均约 6,000 英镑，即使两人拥有相同学位。文章首先用性别薪酬差异作参照，说明差距并非短期求职中的微小偏差，而是职业阶段持续扩大；接着排除行业、地区和高校差异后仍发现 6%的同企业同地区差距，并将原因指向社会文化资本、非正式规则、网络、人际关系和口音偏见。结论并非否定大学的回报，而是强调学历虽能提供入门机会，却未消除结构性障碍；文章因此呼吁雇主披露员工社会经济背景并在招聘、晋升中建立透明机制。",
            "reason": [
              "主题属于教育回报、社会流动和劳动力市场，贴近考研英语对不平等与公共政策的常考命题。",
              "文章先陈述数据，再排除变量、分析机制，最后提出政策建议，适合训练事实—解释—建议结构。",
              "可能考查主旨、数字推断、原因题、态度题以及代词与比较结构。",
              "词汇集中于 socio-economic、privilege、disadvantaged、discrimination 和 transparency 等议论文词汇。",
              "可用于写作中论证教育机会与职业结果并不完全对应，制度透明和社会资本支持同样重要。"
            ],
            "vocabulary": [
              {
                "word": "advantaged",
                "phonetic": "/ədˈvæntɪdʒd/",
                "part": "adj.",
                "translation": "处境优越的"
              },
              {
                "word": "privilege",
                "phonetic": "/ˈprɪvəlɪdʒ/",
                "part": "n.",
                "translation": "特权；优势"
              },
              {
                "word": "disadvantaged",
                "phonetic": "/ˌdɪsədˈvæntɪdʒd/",
                "part": "adj.",
                "translation": "处境不利的"
              },
              {
                "word": "socio-economic",
                "phonetic": "/ˌsoʊsioʊˌiːkəˈnɒmɪk/",
                "part": "adj.",
                "translation": "社会经济的"
              },
              {
                "word": "discrimination",
                "phonetic": "/dɪˌskrɪmɪˈneɪʃn/",
                "part": "n.",
                "translation": "歧视；区别对待"
              },
              {
                "word": "transparency",
                "phonetic": "/trænsˈpærənsi/",
                "part": "n.",
                "translation": "透明度"
              },
              {
                "word": "prestigious",
                "phonetic": "/preˈstɪdʒəs/",
                "part": "adj.",
                "translation": "有声望的；声誉好的"
              },
              {
                "word": "obstacles",
                "phonetic": "/ˈɒbstəklz/",
                "part": "n.",
                "translation": "障碍；阻碍"
              },
              {
                "word": "mobility",
                "phonetic": "/məʊˈbɪləti/",
                "part": "n.",
                "translation": "流动性；社会移动"
              },
              {
                "word": "foot in the door",
                "phonetic": "/fʊt ɪn ðə dɔː(r)/",
                "part": "phrase",
                "translation": "获得入门机会"
              }
            ],
            "sentences": [
              {
                "original": "Even with identical degrees, the gap only widens as their careers progress.",
                "analysis": [
                  "主干是 the gap widens as careers progress。",
                  "Even with identical degrees 是让步状语，承认初始学历相同。",
                  "as 引导时间从句，强调差距随职业阶段变化而扩大。",
                  "only 加强对差距持续性的语义，是论证结构性不平等的核心句。"
                ],
                "translation": "即使拥有完全相同的学历，随着职业发展，这一差距也会扩大。"
              },
              {
                "original": "Graduates from less privileged socio-economic backgrounds could be drifting into lower-paying industries, regions or firms.",
                "analysis": [
                  "主干是 graduates could be drifting into industries, regions or firms。",
                  "less privileged socio-economic backgrounds 是长定语，修饰毕业生来源。",
                  "could 表示研究者提出的可能解释而非确定结论。",
                  "lower-paying 与后文行业和地区选择形成因果解释。"
                ],
                "translation": "社会经济背景较不优越的毕业生可能正在流向薪酬较低的行业、地区或公司。"
              },
              {
                "original": "University cannot remove every barrier people face.",
                "analysis": [
                  "句子主干是 university cannot remove every barrier。",
                  "people face 是省略关系词的定语从句，修饰 barrier。",
                  "cannot 与 every 形成强调式否定，暗示大学能力有限。",
                  "该句承接前文，体现从个人教育到制度和家庭支持的论证层次。"
                ],
                "translation": "大学无法消除人们面临的每一道障碍。"
              }
            ]
          },
          {
            "title": "Gov. Gavin Newsom took on homelessness. As he exits, California’s crisis remains",
            "source": "NPR",
            "published": "2026-11-29",
            "url": "https://www.npr.org/2026/11/29/nx-s1-6053126/gov-gavin-newsom-homelessness-californias-crisis",
            "readingTime": 10,
            "topic": "society",
            "summary": "NPR 与 KFF Health News 回顾加州州长 Gavin Newsom 任内的无家可归政策，核心矛盾是投入大幅增加但危机仍未解决。文章指出自 2019 年以来加州投入约 400 亿美元，新增住宅、庇护床位和支持服务，也使部分人戒除药物、恢复健康或找到工作；但联邦数据显示无家可归人数仍比 2019 年上升约 20%，且约 64% 人口露宿街头。报道比较 housing-first 与 treatment-first 两种政策、审计发现的资金追踪缺口、联邦欺诈调查和地方服务机构的可持续资金问题，并呈现州长、患者、医疗从业者和县级官员的不同评价。结论不是简单否定其成绩，而是强调住房供给、稳定资金、成效追踪和长周期支持必须同时推进。",
            "reason": [
              "主题属于公共政策、住房危机和社会福利，贴近考研英语对政府责任与政策成效的常考议题。",
              "文章采用政策承诺—投入—成效—争议—后续挑战的完整结构，适合主旨、态度和因果题。",
              "可能考查数据对比、政策术语、间接引语和让步转折关系。",
              "词汇集中于 homelessness、housing deficit、underserved、sustained funding 和 public health crisis 等社会议论文表达。",
              "写作可借鉴用投入、短期改善和长期指标构成三段式论证，避免把预算数字直接等同于政策成功。"
            ],
            "vocabulary": [
              {
                "word": "intensifying",
                "phonetic": "/ɪnˈtensɪfaɪɪŋ/",
                "part": "adj.",
                "translation": "正在加剧的"
              },
              {
                "word": "affordable",
                "phonetic": "/əˈfɔːrdəbl/",
                "part": "adj.",
                "translation": "负担得起的"
              },
              {
                "word": "transitional",
                "phonetic": "/trænˈzɪʃənl/",
                "part": "adj.",
                "translation": "过渡性的"
              },
              {
                "word": "unsheltered",
                "phonetic": "/ˌʌnˈʃeltəd/",
                "part": "adj.",
                "translation": "无庇护的"
              },
              {
                "word": "deficit",
                "phonetic": "/ˈdefɪsɪt/",
                "part": "n.",
                "translation": "短缺；赤字"
              },
              {
                "word": "vulnerability",
                "phonetic": "/ˌvʌlnərəˈbɪləti/",
                "part": "n.",
                "translation": "脆弱性；易损性"
              },
              {
                "word": "oversight",
                "phonetic": "/ˈoʊvərsaɪt/",
                "part": "n.",
                "translation": "监督；疏忽"
              },
              {
                "word": "sustain",
                "phonetic": "/səˈsteɪn/",
                "part": "v.",
                "translation": "维持；支撑"
              },
              {
                "word": "underpin",
                "phonetic": "/ˌʌndərˈpɪn/",
                "part": "v.",
                "translation": "为……提供基础"
              },
              {
                "word": "mission accomplished",
                "phonetic": "/ˈmɪʃn əˈkɑːmplɪʃt/",
                "part": "phrase",
                "translation": "任务完成"
              }
            ],
            "sentences": [
              {
                "original": "People were struggling to find stable, affordable housing.",
                "analysis": [
                  "主干是 people were struggling to find housing。",
                  "stable 和 affordable 共同修饰 housing，区分可获得与可负担。",
                  "was/were struggling 的进行式呈现危机持续而未解决。",
                  "句子用于引出政策行动的直接背景和核心问题。"
                ],
                "translation": "人们难以找到稳定且负担得起的住房。"
              },
              {
                "original": "Yet California’s homelessness crisis has gotten worse.",
                "analysis": [
                  "Yet 表示转折，主语是 California 的 homelessness crisis。",
                  "has gotten worse 使用完成体，强调投入后问题仍恶化。",
                  "前后形成投入与成效之间的对比，是全文核心张力。",
                  "句式可用于概括“资源增加但问题仍未解决”的议论文立场。"
                ],
                "translation": "然而，加州的无家可归危机仍在恶化。"
              },
              {
                "original": "Housing is healthcare.",
                "analysis": [
                  "句子只有主语、系动词和表语，结构简洁而具有政策口号性质。",
                  "Housing 被直接等同于 healthcare，强调住所对健康的基础作用。",
                  "句中省略复杂论证，反而适合作为新闻与政策论述中的重申。",
                  "可用于写作中把住房、公共卫生和社会支持建立为一体化命题。"
                ],
                "translation": "住房就是医疗健康。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-11-29",
      "status": "ready",
      "ai": {
        "intro": "今日更新聚焦可在 Linux、项目协作和开源权重中实际尝试的官方功能，并保留真实发布时间、开放范围和限制。",
        "updates": [
          {
            "event": "OpenAI 与 Cisco 发布开源运行时 Shirudo",
            "summary": "OpenAI 与 Cisco 于 2026-11-23 发布 Shirudo，这是面向运行中 Linux 系统的开源运行时。它用可审批、可签名和可验证的 eBPF 盾板，在永久补丁尚未部署时限制易受攻击的系统行为，而不强制重启服务。",
            "howTo": "在 Linux/ELF 测试环境阅读 Shirudo 技术说明，在隔离主机部署和验证测试盾板，再确认内核、TPM 与签名要求；该项目面向安全研究者、基础设施和运维人员。",
            "impact": "计算机、网络安全和运维学生可学习补丁窗口中的运行时防护、eBPF、签名验证和最小化阻断等工程权衡。",
            "free": "官方称项目开源并邀请行业开发者参与，但未说明是否已有可直接下载的完整发行包、支持的发行版、生产环境授权或持续维护承诺。",
            "category": "安全 / Linux 运维",
            "source": {
              "name": "OpenAI",
              "published": "2026-11-23",
              "url": "https://openai.com/index/introducing-shirudo"
            }
          },
          {
            "event": "GitHub Issues 增加细分状态和仓库看板",
            "summary": "GitHub 于 2026-11-23 将 Issue statuses 与 repository boards 推入公开预览：Issue 可标记 Backlog、Todo、In progress、In review、Done、Not planned 或 Duplicate，并通过看板分组和拖拽管理。",
            "howTo": "在任意仓库 Issue 头部或创建页选择状态，打开保存视图并切换为 Board 布局；可按状态筛选、分组并用拖拽更新进度。",
            "impact": "课程项目组可用状态和看板区分待办、评审与完成，并让 Copilot agent、GraphQL、REST 或 MCP 自动读取和更新状态。",
            "free": "官方未说明公开预览是否覆盖所有计划、地区或用量配额，也未说明公测结束后的收费规则。",
            "category": "项目协作 / GitHub",
            "source": {
              "name": "GitHub Changelog",
              "published": "2026-11-23",
              "url": "https://github.blog/changelog/2026-11-23-issue-statuses-and-repository-boards-are-in-public-preview"
            }
          },
          {
            "event": "GitHub Enterprise Server 3.23 发布候选版",
            "summary": "GitHub 于 2026-11-20 发布 GHES 3.23 release candidate，新增更强大的项目筛选、无需 GPU 或外连的网络内密钥检测、恶意包识别、Dependabot 冷却期与 OAuth 短期令牌等能力。",
            "howTo": "企业管理员可通过官方下载页获取 3.23.0 RC，在测试实例评估升级、隔离环境密钥检测和 OAuth 令牌策略；生产升级前先阅读 3.23 发布说明。",
            "impact": "信息安全、DevOps 和企业系统学生可在测试环境比较公开预览功能、密钥检测模型、依赖风险和令牌生命周期。",
            "free": "RC 可用于测试和反馈；官方未统一说明 GHES 许可资格、支持时限、地区、生产配额或是否需付费企业许可。",
            "category": "企业开发 / 发布更新",
            "source": {
              "name": "GitHub Changelog",
              "published": "2026-11-20",
              "url": "https://github.blog/changelog/2026-11-20-github-enterprise-server-3-23-release-candidate"
            }
          }
        ],
        "deals": [
          {
            "event": "GitHub Copilot Free",
            "summary": "GitHub 官方提供无需信用卡的 Copilot Free，可在 GitHub 网页和受支持编辑器使用代码补全与聊天等功能。",
            "howTo": "登录 GitHub，打开 Copilot 定价页选择 Free，再在 VS Code、GitHub 网页或受支持编辑器启用。",
            "impact": "适合课堂编程、调试解释和小型代理任务；仍需运行测试并审查安全、依赖与许可证。",
            "free": "官方明确为 $0、无需信用卡，每月提供 2,000 次代码补全；地区、其他对话配额与使用限制官方未统一说明。",
            "category": "免费编程助手",
            "source": {
              "name": "GitHub Copilot 官方定价页",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Gemini API 免费层",
            "summary": "Google AI Studio 官方定价页列出部分 Gemini 模型的免费层，并说明部分高级模型不支持 Free tier。",
            "howTo": "登录 AI Studio 创建 API Key，先核对目标模型是否列为 Free tier，再用小规模脚本测试并监控额度。",
            "impact": "可用于课程原型、文本处理和小型应用；上线前应核对数据政策、配额与付费升级规则。",
            "free": "RPM、TPM、RPD、地区资格和重置规则因模型而异，官方未给出统一配额。",
            "category": "免费 API / 原型开发",
            "source": {
              "name": "Google AI Studio 官方定价页",
              "published": "官方未说明",
              "url": "https://aistudio.google.com/docs/pricing"
            }
          },
          {
            "event": "Notion Education Plan",
            "summary": "Notion 面向合格高校学生和教师提供免费的 Education Plan，可用于笔记、项目看板和资料库。",
            "howTo": "使用学校邮箱注册，在工作区升级或教育页申请，并按提示完成身份认证。",
            "impact": "适合论文资料库、课程笔记和小组协作；认证失败或不合格用户不能默认获得权益。",
            "free": "官方说明面向合格教育用户且需认证；具体地区、存储、版本历史和资格限制官方未统一说明。",
            "category": "学生教育 / 知识管理",
            "source": {
              "name": "Notion 官方 Education 页面",
              "published": "官方未说明",
              "url": "https://www.notion.com/product/notion-for-education"
            }
          },
          {
            "event": "Google Colab 免费 Notebook",
            "summary": "Google Colaboratory 提供免费的浏览器 Jupyter Notebook，可连接 Google Drive 与 GitHub，并按可用性提供受限 CPU、GPU 或 TPU。",
            "howTo": "访问 Colab，新建 Notebook，在 Runtime 菜单选择运行时并保存到 Drive 或 GitHub。",
            "impact": "适合数据分析、机器学习作业和可复现实验；应为运行时回收、硬件波动和配额变化预留容错。",
            "free": "官方明确免费；硬件配额、运行时上限、地区和可用性官方未保证或统一说明。",
            "category": "免费云端编程",
            "source": {
              "name": "Google Colaboratory 官方 FAQ",
              "published": "官方未说明",
              "url": "https://research.google.com/colaboratory/faq.html"
            }
          },
          {
            "event": "Hugging Face 免费模型推理入口",
            "summary": "Hugging Face 官方提供由 Inference Providers 路由的模型推理文档，可通过官方 API 连接多个开放模型服务商。",
            "howTo": "登录 Hugging Face，在官方文档选择模型和 provider，用可用令牌进行小规模测试。",
            "impact": "适合课程原型、模型对比和低成本实验；上线前应核对 provider 切换、数据和计费规则。",
            "free": "官方未统一说明免费额度、地区资格、配额、信用卡要求或长期有效期。",
            "category": "免费推理 / 模型实验",
            "source": {
              "name": "Hugging Face 官方文档",
              "published": "官方未说明",
              "url": "https://huggingface.co/docs/inference-providers/index"
            }
          },
          {
            "event": "GitHub Student Developer Pack",
            "summary": "GitHub Education 官方面向合格学生提供 Developer Pack，可从合作方领取工具、云资源或教育权益。",
            "howTo": "用 GitHub 账号访问 Education 页面，按年龄、学校身份与在读证明完成认证，再逐项领取并核对合作方条件。",
            "impact": "适合课程项目、个人作品集和云端开发；每项权益的有效期、配额和地区可能不同。",
            "free": "官方未说明统一免费时长或配额；价格、资格、地区和截止日以合作方页面逐项说明为准。",
            "category": "学生教育 / 开发工具",
            "source": {
              "name": "GitHub Education",
              "published": "官方未说明",
              "url": "https://education.github.com/pack"
            }
          },
          {
            "event": "Qwen2.5-72B-Instruct 可下载权重",
            "summary": "Qwen 官方在 Hugging Face 发布 Qwen2.5-72B-Instruct 权重、配置和推理代码，并附带其使用许可。模型支持多语言、结构化输出和最长 128K 上下文。",
            "howTo": "使用 model_name 为 Qwen/Qwen2.5-72B-Instruct 的 Transformers 代码加载权重，并先阅读仓库中的 LICENSE；按显存和许可要求选择部署方式。",
            "impact": "可用于本地/服务器上的文本生成、编程和结构化数据课程实验，也适合比较大模型部署的算力与工程成本。",
            "free": "权重下载本身无需官方付费购买，但是否可商用受 Qwen License 条款约束；硬件、地区、下载配额和托管推理费用官方未统一说明。",
            "category": "开放权重 / 本地部署",
            "source": {
              "name": "Hugging Face - Qwen 官方组织",
              "published": "官方未说明",
              "url": "https://huggingface.co/Qwen/Qwen2.5-72B-Instruct"
            }
          },
          {
            "event": "Hugging Face Spaces 免费应用入口",
            "summary": "Hugging Face 官方提供可直接运行、复制和部署的 AI 演示应用 Spaces，适合无需先搭建后端即可体验论文、翻译、图像或音频工具。",
            "howTo": "打开 Spaces，按主题筛选已公开应用；先阅读应用说明和作者要求，再在浏览器中运行或将项目复制到自己的免费 Workspace。",
            "impact": "适合快速完成翻译、文献摘要、图像和音频等课程演示，但对高负载任务应核对应用限制。",
            "free": "官方未统一说明免费 CPU/GPU 时长、休眠规则、地区、运行配额、信用卡要求或长期有效期。",
            "category": "免费单用工具 / AI 演示",
            "source": {
              "name": "Hugging Face 官方 Spaces",
              "published": "官方未说明",
              "url": "https://huggingface.co/spaces"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "Federal regulators close United Fidelity in biggest U.S. bank closure since 2024",
            "source": "NPR",
            "published": "2026-11-28",
            "url": "https://www.npr.org/2026/11/28/nx-s1-6056410/united-fidelity-bank-failure-first-citizens",
            "readingTime": "约 6 分钟（估算）",
            "topic": "economics",
            "summary": "文章报道美国联邦监管机构关闭印第安纳州 United Fidelity Bank，并由 First Citizens Bank 接手其主要资产与存款。核心证据包括联邦存款保险公司的接管声明、银行约 59 亿美元资产、54 亿美元存款，以及估计 18.3 亿美元的存款保险基金损失。文章先交代监管原因，再说明客户账户和分支机构如何过渡，随后把这次倒闭置于当年和历史背景中：它是本年度第七家倒闭银行，也是2024年以来最大的一次。结论并非对系统性危机的预判，而是通过具体资产规模、保险基金成本和监管处置，展示银行倒闭的程序化处理和企业合并路径。",
            "reason": [
              "主题属于经济、金融监管与消费者风险，贴近考研英语经济类命题。",
              "文章采用倒闭事实、监管引用、资产数据、历史对比和企业回应的递进结构。",
              "可能考查主旨、机构职能、数据推断、因果关系和代词指代。",
              "词汇集中于 seize、insolvency、receiver、acquire、obligations 等金融场景。",
              "写作可借鉴先用数字呈现规模，再用跨年对比解释事件重要性。"
            ],
            "vocabulary": [
              {
                "word": "seize",
                "phonetic": "/siːz/",
                "part": "v.",
                "translation": "接管；查封"
              },
              {
                "word": "sustain",
                "phonetic": "/səˈsteɪn/",
                "part": "v.",
                "translation": "维持；支撑"
              },
              {
                "word": "substantially",
                "phonetic": "/səbˈstænʃəli/",
                "part": "adv.",
                "translation": "大体上；基本上"
              },
              {
                "word": "receiver",
                "phonetic": "/rɪˈsiːvə(r)/",
                "part": "n.",
                "translation": "接管人；接收机构"
              },
              {
                "word": "obligations",
                "phonetic": "/ˌɒblɪˈgeɪʃənz/",
                "part": "n.",
                "translation": "义务；债务"
              },
              {
                "word": "deposit",
                "phonetic": "/dɪˈpɒzɪt/",
                "part": "n.",
                "translation": "存款"
              },
              {
                "word": "collapse",
                "phonetic": "/kəˈlæps/",
                "part": "n./v.",
                "translation": "倒闭；崩溃"
              },
              {
                "word": "insured",
                "phonetic": "/ɪnˈʃʊəd/",
                "part": "adj.",
                "translation": "投保的；有保险保障的"
              },
              {
                "word": "compelling",
                "phonetic": "/kəmˈpelɪŋ/",
                "part": "adj.",
                "translation": "有说服力的；具有吸引力的"
              },
              {
                "word": "acquire",
                "phonetic": "/əˈkwaɪə(r)/",
                "part": "v.",
                "translation": "收购；取得"
              }
            ],
            "sentences": [
              {
                "original": "Federal regulators have seized and closed United Fidelity Bank, after finding the Evansville, Ind.-based institution can no longer sustain operations.",
                "analysis": [
                  "句子主干是 Federal regulators have seized and closed United Fidelity Bank。",
                  "after 引导时间和原因状语，说明监管行动发生于认定银行不能维持运营之后。",
                  "Evansville, Ind.-based 是复合后置修饰 institution，交代地点属性。",
                  "句中 seize and close 两个并列动词表示接管并关闭，是重要因果链条。"
                ],
                "translation": "联邦监管机构已查封并关闭联合富达银行，因为他们认定这家总部位于印第安纳州埃文斯维尔的机构已无法维持运营。"
              },
              {
                "original": "The Office of the Comptroller of the Currency appointed the FDIC as the receiver after it found that the bank was likely to be unable to pay its obligations or meet its depositors’ demands.",
                "analysis": [
                  "主干是 The Office ... appointed the FDIC as the receiver。",
                  "after 引导过去时间状语，说明任命接收机构的前置依据。",
                  "that 从句解释 found 的具体发现，内容为支付义务和满足储户需求的可能性。",
                  "or 连接两种经营失败表现，体现监管判断的并列标准。"
                ],
                "translation": "货币监理署在认定该行可能无力支付债务或满足储户要求后，指定联邦存款保险公司作为接管机构。"
              },
              {
                "original": "The bank’s collapse is the seventh U.S. bank failure this year, according to the FDIC.",
                "analysis": [
                  "主干是 The bank’s collapse is the seventh U.S. bank failure this year。",
                  "according to the FDIC 是信息来源短语，表明数据来自官方机构。",
                  "this year 限定时间范围，体现统计型新闻的精确性。",
                  "句子将个别银行倒闭放入年度数据框架，是典型的宏观化写法。"
                ],
                "translation": "联邦存款保险公司表示，这家银行的倒闭是今年美国发生的第七起银行倒闭。"
              }
            ]
          },
          {
            "title": "Coming off the pill: Why it's no longer the automatic choice when it comes to contraception",
            "source": "BBC",
            "published": "2026-11-29",
            "url": "https://www.bbc.co.uk/news/articles/cm98x7ky84g7o",
            "readingTime": "约 8 分钟（估算）",
            "topic": "health",
            "summary": "文章围绕避孕药不再被年轻女性视为首选展开，并以十年追踪研究为证据：服用避孕药的年轻女性比例从48%降至32%，全部育龄女性中从29%降至近21%。作者并未简单归因，而是呈现个人经历、医务专家意见、信息获取和替代避孕方式共同作用的复杂图景。文章区分避孕药的长期生育风险、精神和生理副作用，以及它对痤疮、经痛和内分泌疾病的治疗作用。结论是避孕选择高度个体化，个人、家庭、社会、临床信息和非激素替代方案共同影响决定，媒体和算法中的片面信息则可能误导健康判断。",
            "reason": [
              "主题涉及公共卫生、女性健康、数据解读和个人决策，适合考研英语应用文和议论文素材。",
              "文章以大规模统计、个体叙事、专家解释、替代方案和综合结论层层展开。",
              "可能考查观点态度、比例变化、转折关系、例证和因果推断。",
              "词汇包括 contraceptive、fertility、hormonal、side effects 和 informed choices 等学术语境词。",
              "写作可借鉴“数据—个案—专家—反面信息—最终均衡结论”的结构。"
            ],
            "vocabulary": [
              {
                "word": "contraceptive",
                "phonetic": "/ˌkɒntrəˈseptɪv/",
                "part": "n./adj.",
                "translation": "避孕药；避孕的"
              },
              {
                "word": "liberation",
                "phonetic": "/ˌlɪbəˈreɪʃn/",
                "part": "n.",
                "translation": "解放；自由"
              },
              {
                "word": "fertility",
                "phonetic": "/fəˈtɪləti/",
                "part": "n.",
                "translation": "生育能力"
              },
              {
                "word": "effective",
                "phonetic": "/ɪˈfektɪv/",
                "part": "adj.",
                "translation": "有效的"
              },
              {
                "word": "hormonal",
                "phonetic": "/hɔːˈmɔːnəl/",
                "part": "adj.",
                "translation": "激素的"
              },
              {
                "word": "side effects",
                "phonetic": "/saɪd ɪˈfekts/",
                "part": "n.",
                "translation": "副作用"
              },
              {
                "word": "misinformation",
                "phonetic": "/ˌmɪsɪnfəˈmeɪʃn/",
                "part": "n.",
                "translation": "错误信息"
              },
              {
                "word": "ambivalent",
                "phonetic": "/æmˈbɪvələnt/",
                "part": "adj.",
                "translation": "矛盾的；摇摆的"
              },
              {
                "word": "perception",
                "phonetic": "/pəˈsepʃn/",
                "part": "n.",
                "translation": "看法；认知"
              },
              {
                "word": "individual preference",
                "phonetic": "/ˌɪndɪˈvɪdʒuəl ˈprefərəns/",
                "part": "n.",
                "translation": "个人偏好"
              }
            ],
            "sentences": [
              {
                "original": "The pill was first launched in the 1960s and, although it is seen as a symbol of women’s liberation, attitudes have changed over the past decade or so.",
                "analysis": [
                  "主句虽然描述避孕药的历史象征，但态度变化构成真正的时间对比。",
                  "虽然从句承认避孕药曾代表女性自主，主句却说明这种象征意义正在减弱。",
                  "过去式 launched 与完成进行意义的 have changed形成历史与近因对比。",
                  "句首时间状语和时间跨度使主题具有纵深感，适合开篇立论。"
                ],
                "translation": "避孕药于20世纪60年代问世，尽管它曾被视为女性解放的象征，但近十年来人们的态度已经发生变化。"
              },
              {
                "original": "Studies show the pill has no long-term effect on fertility, but the NHS says it can cause side effects such as mood changes.",
                "analysis": [
                  "Studies show 引出研究结论，but 转折引入官方机构强调的副作用。",
                  "no long-term effect 是否定性结论，限制了公众对长期不孕的担忧。",
                  "such as mood changes 举例说明副作用范围。",
                  "句子体现健康报道中平衡事实与个人风险的结构。"
                ],
                "translation": "研究表明避孕药不会对生育能力产生长期影响，但英国国家医疗服务体系表示它可能引起情绪变化等副作用。"
              },
              {
                "original": "It’s so individual how you make a choice around contraception that I think there will always be something different that suits every person.",
                "analysis": [
                  "主句核心是 choice around contraception is so individual。",
                  "how you make a choice 作形式主语的补足成分，强调选择过程高度个人化。",
                  "that 引导主观程度从句，表达专家的判断。",
                  "there will always be ... suits ... 是对多元选择长期存在的概括，具有总结意味。"
                ],
                "translation": "避孕选择的制定如此个体化，以至于我认为总会有适合每个人的不同方案。"
              }
            ]
          },
          {
            "title": "No present quite like a book, says Queen Camilla in open letter to nation",
            "source": "BBC",
            "published": "2026-11-28",
            "url": "https://www.bbc.co.uk/news/articles/cqm25dee40zxo",
            "readingTime": "约 7 分钟（估算）",
            "topic": "culture",
            "summary": "文章报道英国王后卡米拉致全国公开信，呼吁成人共同帮助儿童建立阅读乐趣并获得图书资源。她援引国家识字信托的数据指出，约九分之一的英国 5 至18 岁儿童没有自己的书，低收入家庭比例升至七分之一。文章描述“王后的圣诞礼物”计划：为该学年满11岁的全英儿童各赠一本 Katherine Rundell 的《Impossible Creatures》，并在书中附寄语和皇家印章。报道通过个人童年回忆、慈善机构调查和社会行动建议三层证据，论证阅读既具有个人教育价值，也面临家庭资源和机会公平问题。结论是阅读文化需要制度、捐赠和日常陪伴共同形成，而个人微小行动仍可产生公共影响。",
            "reason": [
              "主题涉及文化传播、儿童教育、社会公益和机会公平，适合考研英语文化类议题。",
              "文章以公开信引入，继而使用调查数据、计划细节、个人回忆和行动号召组织段落。",
              "可能考查作者态度、数据含义、人物关系、主题句和例证作用。",
              "词汇包括 lifelong、literacy、initiative、accessible、community 和 commemorate 等。",
              "写作可借鉴用个人经历引出社会问题，再以数字和具体行动形成说服力。"
            ],
            "vocabulary": [
              {
                "word": "denied",
                "phonetic": "/dɪˈnaɪd/",
                "part": "v.",
                "translation": "剥夺；拒绝给予"
              },
              {
                "word": "lifelong",
                "phonetic": "/ˈlaɪflɔːŋ/",
                "part": "adj.",
                "translation": "终身的；持续一生的"
              },
              {
                "word": "initiative",
                "phonetic": "/ɪˈnɪʃətɪv/",
                "part": "n.",
                "translation": "倡议；新计划"
              },
              {
                "word": "survey",
                "phonetic": "/ˈsɜːveɪ/",
                "part": "n.",
                "translation": "调查；问卷调查"
              },
              {
                "word": "finale",
                "phonetic": "/fɪˈnɑːli/",
                "part": "n.",
                "translation": "终曲；收官活动"
              },
              {
                "word": "volunteering",
                "phonetic": "/ˌvɒlənˈtɪərɪŋ/",
                "part": "n.",
                "translation": "志愿服务"
              },
              {
                "word": "donating",
                "phonetic": "/dəʊˈneɪtɪŋ/",
                "part": "v.",
                "translation": "捐赠"
              },
              {
                "word": "promote",
                "phonetic": "/prəˈməʊt/",
                "part": "v.",
                "translation": "促进；推广"
              },
              {
                "word": "accessible",
                "phonetic": "/əkˈsesəbl/",
                "part": "adj.",
                "translation": "可获得的；易接近的"
              },
              {
                "word": "community",
                "phonetic": "/kəˈmjuːnəti/",
                "part": "n.",
                "translation": "社区；共同体"
              }
            ],
            "sentences": [
              {
                "original": "Ever since I was a child, I have believed that there is no present quite like a book.",
                "analysis": [
                  "主句是 I have believed，Ever since 从句说明这一信念的时间起点。",
                  "there is no present quite like a book 使用否定比较强调书籍是独一无二的礼物。",
                  "have believed 的完成时体现童年信念延续至今。",
                  "句子以强烈主观判断开启公开信，为后文政策倡议奠定情感基调。"
                ],
                "translation": "从我还是个孩子起，我就一直相信，没有哪件礼物能像一本书那样珍贵。"
              },
              {
                "original": "Almost one in 11 children and young people do not own a book of their own, with numbers rising to one in seven for those receiving free school meals.",
                "analysis": [
                  "主干是 Almost one in 11 children do not own a book。",
                  "with numbers rising to one in seven 是伴随状语，补充低收入群体中的更高比例。",
                  "those receiving free school meals 用分词结构界定受益于免费校餐的儿童。",
                  "数字对比揭示资源差异，为后文赠书计划提供数据依据。"
                ],
                "translation": "近十一分之一的儿童和青少年没有一本属于自己的书，而领取免费校餐的儿童中这一比例升至七分之一。"
              },
              {
                "original": "This is story in which we can all play a part, as parents, grandparents, teachers and caregivers, or just as members of our local communities.",
                "analysis": [
                  "This is story in which we can all play a part 是关系结构的主干。",
                  "in which 引导定语从句，说明每个人都能参与其中。",
                  "as 后的并列名词概括家庭、教育者和社区角色。",
                  "or just as members of our local communities 将行动范围从正式身份扩展到普通公民。"
                ],
                "translation": "这是一段我们都能参与其中的故事，无论是作为家长、祖父母、教师和照护者，还是作为本地社区的一员。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-11-28",
      "status": "ready",
      "ai": {
        "intro": "今日更新聚焦可实际尝试的官方 AI 功能与免费资源，并保留真实发布时间和明确限制。",
        "updates": [
          {
            "event": "GPT-6 在蛋白质结构和序列设计中展示能力",
            "summary": "OpenAI 于 2026-11-24 发布 GPT-6 蛋白质生物学说明，称模型可结合推理与代码进行蛋白质结构和序列设计，并在实验室测试中于五个靶点发现结合证据。",
            "howTo": "打开 OpenAI 官方文章，阅读所附蛋白质生物学论文和方法，再在合规研究环境中复现公开方法，不要直接把模型结果当作药物结论。",
            "impact": "生物、化学和计算机学生可用公开论文理解蛋白质设计流程、模型局限和实验验证；有助于区分模型建议与湿实验证据。",
            "free": "官方未说明 GPT-6 蛋白质功能是否可公开试用、需要何种账户、地区、配额或费用。",
            "category": "科研 / 蛋白质设计",
            "source": {
              "name": "OpenAI",
              "published": "2026-11-24",
              "url": "https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities"
            }
          },
          {
            "event": "Codex 与 Astra 用公开数据筛选系外行星候选",
            "summary": "OpenAI 于 2026-11-24 报道两位业余天文学者使用 Codex 和 Astra 分析 NASA Kepler 与 TESS 公开数据，筛选并报告潜在系外行星候选。",
            "howTo": "阅读官方案例中的公开数据来源和筛选流程，再以小规模公开数据集复现清洗、特征筛选与人工复核；候选结果仍需独立验证。",
            "impact": "天文、数据科学和编程学生可练习数据清洗、异常检测与可复现研究；也能讨论 AI 候选与专家确认的证据差距。",
            "free": "官方未说明 Astra 或 Codex 是否免费、需要何种账户、可用地区、配额或是否持续开放。",
            "category": "科研 / 天文数据",
            "source": {
              "name": "OpenAI",
              "published": "2026-11-24",
              "url": "https://openai.com/index/searching-for-distant-planets-with-astra"
            }
          },
          {
            "event": "GitHub Copilot 代码审查账单默认归属将变更",
            "summary": "GitHub 于 2026-11-25 宣布：2026-12-30 起，未保存账单选择的 Copilot 代码审查将默认由持有仓库的组织支付，已有 Member 或 Organization 选择不变。",
            "howTo": "组织或企业管理员在 Copilot 策略设置中检查代码审查账单；如需继续使用成员额度，在企业或组织中选择 Member。企业管理设置时由企业所有者决定。",
            "impact": "课程团队和学生社团应核对仓库归属、成员许可证与组织 AI Credits，避免合并请求审查造成意外支出。",
            "free": "变更适用于启用 Copilot Business 或 Copilot Enterprise 且未保存选择的组织和企业；账单锁定、无付费 AI Credits 或无可计费客户时仍设为 Member。个人配额和地区限制官方未说明。",
            "category": "代码协作 / 计费",
            "source": {
              "name": "GitHub Changelog",
              "published": "2026-11-25",
              "url": "https://github.blog/changelog/2026-11-25-copilot-code-review-billing-will-default-to-the-organization"
            }
          }
        ],
        "deals": [
          {
            "event": "GitHub Copilot Free",
            "summary": "GitHub 官方提供无需信用卡的 Copilot Free 计划，可在受支持编辑器或 GitHub 网页使用代码补全、聊天等功能。",
            "howTo": "登录 GitHub，打开 Copilot 计划页选择 Free，再在 VS Code、GitHub 网页或受支持编辑器启用。",
            "impact": "适合课堂编程、调试解释和小型代理任务；仍需运行测试并审查安全、依赖与许可证。",
            "free": "官方列明 $0、无需信用卡、每月 2,000 次代码补全；聊天、Agent 配额、地区和其他限制官方未说明。",
            "category": "免费编程助手",
            "source": {
              "name": "GitHub Copilot 官方计划页",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Gemini API 免费层",
            "summary": "Google AI Studio 官方定价页列出部分 Gemini 模型的免费层，并说明部分高级模型不支持 Free tier。",
            "howTo": "登录 AI Studio 创建 API Key，先在定价页核对所选模型的 Free tier，再用小规模脚本测试并监控额度。",
            "impact": "可用于课程原型、文本处理和小型应用；上线前应核对模型配额、数据政策与付费升级规则。",
            "free": "具体 RPM、TPM、RPD、地区资格和重置规则因模型而异，官方未给出统一配额。",
            "category": "免费 API / 原型开发",
            "source": {
              "name": "Google AI Studio 官方定价页",
              "published": "官方未说明",
              "url": "https://aistudio.google.com/docs/pricing"
            }
          },
          {
            "event": "Notion Education Plan",
            "summary": "Notion 面向合格高校学生和教师提供免费的 Education Plan，可用于笔记、项目看板和资料库。",
            "howTo": "使用学校邮箱注册，并在工作区升级页面申请 education plan；认证成功后按官方流程管理工作区。",
            "impact": "适合论文资料库、课程笔记和小组协作；认证失败或不合格用户不能默认获得权益。",
            "free": "官方说明面向合格教育用户且需认证；具体地区、存储、版本历史和资格限制官方未统一说明。",
            "category": "学生教育 / 知识管理",
            "source": {
              "name": "Notion 官方 Education 页面",
              "published": "官方未说明",
              "url": "https://www.notion.com/product/notion-for-education"
            }
          },
          {
            "event": "Google Colab 免费 Notebook",
            "summary": "Google Colaboratory 提供免费的浏览器 Jupyter Notebook，可连接 Google Drive 与 GitHub，并按可用性提供受限 CPU、GPU 或 TPU。",
            "howTo": "访问 Colab，新建 Notebook，在 Runtime 菜单选择运行时并保存到 Drive 或 GitHub。",
            "impact": "适合数据分析、机器学习作业和可复现实验；应为运行时回收、硬件波动和配额变化预留容错。",
            "free": "官方明确免费；硬件配额、运行时上限、地区和可用性官方未保证或统一说明。",
            "category": "免费云端编程",
            "source": {
              "name": "Google Colaboratory 官方 FAQ",
              "published": "官方未说明",
              "url": "https://research.google.com/colaboratory/faq.html"
            }
          },
          {
            "event": "Hugging Face 免费模型推理入口",
            "summary": "Hugging Face 官方提供由 Inference Providers 路由的模型推理文档，可通过官方 API 在多个服务上调用开源模型。",
            "howTo": "登录 Hugging Face，在官方文档选择模型和 provider，用可用令牌进行小规模测试。",
            "impact": "适合课程原型、模型对比和低成本实验；上线前应核对 provider 切换、数据和计费规则。",
            "free": "官方未统一说明免费额度、地区资格、配额、信用卡要求或长期有效期。",
            "category": "免费推理 / 模型实验",
            "source": {
              "name": "Hugging Face 官方文档",
              "published": "官方未说明",
              "url": "https://huggingface.co/docs/inference-providers/index"
            }
          },
          {
            "event": "GitHub Student Developer Pack",
            "summary": "GitHub Education 官方面向合格学生提供 Developer Pack，可从合作方领取工具、云资源或教育权益。",
            "howTo": "用 GitHub 账号访问 Education 页面，按年龄、学校身份与在读证明完成认证，再逐项领取并核对合作方条件。",
            "impact": "适合课程项目、个人作品集和云端开发；每项权益的有效期、配额和地区可能不同。",
            "free": "官方未说明统一免费时长或配额；价格、资格、地区和截止日以合作方页面逐项说明为准。",
            "category": "学生教育 / 开发工具",
            "source": {
              "name": "GitHub Education",
              "published": "官方未说明",
              "url": "https://education.github.com/pack"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "Schools in England must set aside time for pupils to read for pleasure",
            "source": "The Guardian",
            "published": "2026-11-27",
            "url": "https://www.theguardian.com/education/2026/nov/27/schools-in-england-must-set-aside-time-for-pupils-to-read-for-pleasure",
            "readingTime": "约 7 分钟（估算）",
            "topic": "education",
            "summary": "文章报道英国拟修订国家课程，要求小学每天、中学每周数次专门安排阅读时间，并加入年 8 阅读测试，以应对儿童阅读兴趣下降和屏幕使用增加。教育大臣把阅读界定为终身学习的入口，并承诺让阅读成为享受；反对党欢迎改革，同时要求同步减少课堂屏幕使用。文章引用阅读委员会和全国调查作为证据：儿童阅读兴趣已降至二十年来最低，尤其是 11 至 16 岁男孩。结论是课程加时不足以解决问题，政策还需配套屏幕管理、学校资源和家庭支持。",
            "reason": [
              "主题涉及教育公平、儿童素养和政策干预。",
              "文章以政策措施、官员论据、反对意见、调查和统计证据递进。",
              "重点词汇包括 allocate、statutory、literacy、lifelong learning 和 chore。",
              "句子包含目的、原因和政策对比，可训练复杂句关系。",
              "写作可借鉴先提出教育问题，再用统计和配套措施形成解决方案。"
            ],
            "vocabulary": [
              {
                "word": "allocate",
                "phonetic": "/ˈæləkeɪt/",
                "part": "v.",
                "translation": "分配；拨出"
              },
              {
                "word": "statutory",
                "phonetic": "/ˈstætjətəri/",
                "part": "adj.",
                "translation": "法定的"
              },
              {
                "word": "tackle",
                "phonetic": "/ˈtækəl/",
                "part": "v.",
                "translation": "着手处理"
              },
              {
                "word": "literacy",
                "phonetic": "/ˈlɪtərəsi/",
                "part": "n.",
                "translation": "读写能力"
              },
              {
                "word": "lifelong",
                "phonetic": "/ˈlaɪflɔːŋ/",
                "part": "adj.",
                "translation": "终身的"
              },
              {
                "word": "chore",
                "phonetic": "/tʃɔːr/",
                "part": "n.",
                "translation": "乏味的日常工作"
              },
              {
                "word": "declining",
                "phonetic": "/dɪˈklaɪnɪŋ/",
                "part": "adj.",
                "translation": "下降的"
              },
              {
                "word": "guarantee",
                "phonetic": "/ˌɡærənˈtiː/",
                "part": "n./v.",
                "translation": "保证"
              },
              {
                "word": "stable",
                "phonetic": "/ˈsteɪbəl/",
                "part": "adj.",
                "translation": "稳定的"
              },
              {
                "word": "sharply",
                "phonetic": "/ˈʃɑːrpli/",
                "part": "adv.",
                "translation": "急剧地"
              }
            ],
            "sentences": [
              {
                "original": "Schools in England will have to allocate time for children to read for pleasure as part of Labour’s proposed reforms of the national curriculum.",
                "analysis": [
                  "主干是 Schools will have to allocate time。",
                  "have to 表示政策义务。",
                  "allocate time for children to read for pleasure 说明用途。",
                  "as part of 交代在课程改革中的位置。",
                  "该句适合概括政策动作和范围。"
                ],
                "translation": "作为英国工党拟议的国家课程改革的一部分，英格兰的学校将必须为儿童阅读乐趣分配时间。"
              },
              {
                "original": "Across the world, we are seeing a ticking timebomb for our future generations as reading and literacy levels are falling, with too many children seeing reading as a chore or missing out altogether.",
                "analysis": [
                  "Across the world 限定国际范围。",
                  "主干是 we are seeing a ticking timebomb。",
                  "as 引出阅读能力下降的原因。",
                  "with 短语补充两个并列结果。",
                  "隐喻强调问题对未来一代的紧迫性。"
                ],
                "translation": "在全世界，我们正看到对未来几代人的定时炸弹，因为阅读和读写水平正在下降，太多儿童把阅读视为苦差事，或干脆错过阅读。"
              },
              {
                "original": "While boys’ reading enjoyment fell across most age groups – particularly among those aged 11 to 16 – for girls it remained relatively stable or slightly improved.",
                "analysis": [
                  "While 引导男孩与女孩的对比。",
                  "破折号限定男孩下降最明显的年龄段。",
                  "主句使用 remained stable 或 improved。",
                  "relatively 与 slightly 体现变化程度克制。",
                  "该句适合分析性别与年龄交叉的统计对比。"
                ],
                "translation": "虽然男孩的阅读兴趣在多数年龄组中都有下降——尤其是在 11 至 16 岁这一人群中——女孩的阅读兴趣则保持相对稳定或略有改善。"
              }
            ]
          },
          {
            "title": "Can luxury save Macy's?",
            "source": "NPR",
            "published": "2026-11-27",
            "url": "https://www.npr.org/2026/11/27/nx-s1-6026486/macys-tries-to-reinvent-with-luxury",
            "readingTime": "约 8 分钟（估算）",
            "topic": "business",
            "summary": "文章围绕百货商 Macy’s 在长期经营压力和中产萎缩中尝试上移至奢侈零售的战略展开。作者说明 Macy’s 夹在折扣店与高端百货之间，缺乏折扣优势，也未建立稳定高端形象；疫情后业绩和股价下滑。接着文章用顾客反馈、咨询专家和通胀下的 K 型经济解释选择：低收入顾客转向沃尔玛或 Target，高收入顾客则去更高端店铺，Macy’s 中间客户受到挤压。结论是向上转型可能是规模化零售商少数可行选择，但并未保证品牌、店面、商品和客群能匹配。",
            "reason": [
              "主题涉及零售、消费分化和企业转型。",
              "文章采用现状、困境、顾客行为、专家判断和前景的论证结构。",
              "重点词汇包括 reinvention、gambit、upscale、middle tier 和 inflation。",
              "句子包含因果、比喻和专家引语，可训练证据关系。",
              "写作可借鉴先界定企业困境，再用结构性证据解释不确定战略。"
            ],
            "vocabulary": [
              {
                "word": "reinvent",
                "phonetic": "/ˌriːɪnˈvent/",
                "part": "v.",
                "translation": "重塑"
              },
              {
                "word": "gambit",
                "phonetic": "/ˈɡæmbɪt/",
                "part": "n.",
                "translation": "策略"
              },
              {
                "word": "upscale",
                "phonetic": "/ˈʌpskeɪl/",
                "part": "adj.",
                "translation": "高档的"
              },
              {
                "word": "languish",
                "phonetic": "/ˈlæŋgwɪʃ/",
                "part": "v.",
                "translation": "停滞衰退"
              },
              {
                "word": "inflation",
                "phonetic": "/ɪnˈfleɪʃən/",
                "part": "n.",
                "translation": "通货膨胀"
              },
              {
                "word": "middle tier",
                "phonetic": "/ˈmɪdəl tɪr/",
                "part": "phr.",
                "translation": "中端市场"
              },
              {
                "word": "forecast",
                "phonetic": "/ˈfɔːrkæst/",
                "part": "v./n.",
                "translation": "预测"
              },
              {
                "word": "discounter",
                "phonetic": "/dɪsˈkaʊntər/",
                "part": "n.",
                "translation": "折扣零售商"
              },
              {
                "word": "prospects",
                "phonetic": "/ˈprɑːspekts/",
                "part": "n.",
                "translation": "前景"
              },
              {
                "word": "shrinking",
                "phonetic": "/ˈʃrɪŋkɪŋ/",
                "part": "adj.",
                "translation": "萎缩的"
              }
            ],
            "sentences": [
              {
                "original": "As Macy's this week celebrates the 100th edition of its Thanksgiving Day Parade, the department store finds itself at a turning point.",
                "analysis": [
                  "主句是 the department store finds itself at a turning point。",
                  "As 引导百年游行庆典的时间背景。",
                  "celebrates 与 finds itself形成当下情境。",
                  "turning point 暗示关键战略选择。",
                  "句子用传统活动与商业困境形成对照。"
                ],
                "translation": "当 Macy’s 本周庆祝感恩节游行第 100 次举办时，这家百货商正处于一个转折点。"
              },
              {
                "original": "The retailer's gambit is to keep its old shoppers while also attracting new customers, who will perhaps pay more for real leather and upscale brands.",
                "analysis": [
                  "主干是 the retailer’s gambit is to keep ... while attracting ...。",
                  "两个不定式并列保留旧客与吸引新客。",
                  "who 引导定语从句说明支付意愿。",
                  "real leather 和 upscale brands是高端市场策略。",
                  "perhaps 表示判断仍不确定。"
                ],
                "translation": "这家零售商的策略是保留老顾客，同时吸引可能愿意为真皮和高档品牌支付更多的新顾客。"
              },
              {
                "original": "If you're Macy's you say, \"We're still getting squeezed in the middle, our customer base in the U.S. is getting squeezed. Where can we go?\" And really the only answer is to go up.",
                "analysis": [
                  "If 引导企业决策的虚拟情境。",
                  "引号内是内部提问和市场压力。",
                  "getting squeezed 重复强化夹击状态。",
                  "Where can we go 与 the only answer形成提问回答结构。",
                  "go up 表达向上转型的判断。"
                ],
                "translation": "如果你是 Macy’s，你会问：“我们仍在中端市场遭受挤压，美国客户群也正在遭受挤压。我们还能去哪里？”真正的唯一答案就是向上走。"
              }
            ]
          },
          {
            "title": "Millions of wives in South Asia unprotected from marital rape - study",
            "source": "BBC News",
            "published": "2026-11-27",
            "url": "https://www.bbc.co.uk/news/articles/cw074p95ye5do",
            "readingTime": "约 9 分钟（估算）",
            "topic": "society",
            "summary": "BBC 报道南亚婚内强奸法律保护不足，并引用女性权益联盟研究称八个南亚国家亲密伴侣暴力比全球平均水平高 35%。文章指出印度、阿富汗、斯里兰卡和孟加拉国仍不完全将婚内强奸入罪；尼泊尔和不丹虽已入罪，但处罚仍轻于一般强奸。作者追溯殖民时期法律例外，并援引专家说明婚姻中的性行为并不意味着永久同意。结论是法律修订和司法执行不足，受害者仍可能因豁免、较轻处罚或执法不力失去保护。",
            "reason": [
              "主题涉及性别平等、法律保护和社会制度。",
              "文章以统计、国家差异、历史来源和受访者论证展开。",
              "重点词汇包括 marital、criminalise、exemption、consent 和 intimate partner violence。",
              "句子含数字、否定、让步和从句，可训练法律类长句切分。",
              "写作可借鉴用立法差异和历史来源支持社会问题论证。"
            ],
            "vocabulary": [
              {
                "word": "marital",
                "phonetic": "/ˈmærətəl/",
                "part": "adj.",
                "translation": "婚姻的"
              },
              {
                "word": "criminalise",
                "phonetic": "/ˈkrɪmə nəlaɪz/",
                "part": "v.",
                "translation": "使成为犯罪"
              },
              {
                "word": "outlaw",
                "phonetic": "/ˈaʊtlɔː/",
                "part": "v.",
                "translation": "宣布非法"
              },
              {
                "word": "exemption",
                "phonetic": "/ɪɡˈzempʃən/",
                "part": "n.",
                "translation": "豁免"
              },
              {
                "word": "consent",
                "phonetic": "/kənˈsent/",
                "part": "n./v.",
                "translation": "同意"
              },
              {
                "word": "perpetrator",
                "phonetic": "/ˈpɜːrpətreɪtər/",
                "part": "n.",
                "translation": "作案者"
              },
              {
                "word": "penal",
                "phonetic": "/ˈpiːnəl/",
                "part": "adj.",
                "translation": "刑事的"
              },
              {
                "word": "threshold",
                "phonetic": "/ˈθreʃhoʊld/",
                "part": "n.",
                "translation": "界限"
              },
              {
                "word": "intimate partner",
                "phonetic": "/ˈɪntəmət ˈpɑːrtner/",
                "part": "phr.",
                "translation": "亲密伴侣"
              },
              {
                "word": "protection",
                "phonetic": "/prəˈtekʃən/",
                "part": "n.",
                "translation": "保护"
              }
            ],
            "sentences": [
              {
                "original": "Failure to fully criminalise marital rape leaves millions of women and girls unprotected in eight South Asian countries, where intimate partner violence is 35% higher than the global average, says a new study.",
                "analysis": [
                  "Failure to fully criminalise marital rape 是主语。",
                  "leaves ... unprotected是主干。",
                  "定语从句说明暴力率差异。",
                  "倒装引述把来源置于句尾。",
                  "数字和因果增强说服力。"
                ],
                "translation": "完全将婚内强奸定罪的失败使南亚八国数百万女性得不到保护，那里的亲密伴侣暴力比全球平均水平高 35%。"
              },
              {
                "original": "Campaigners say the law is outdated and forced sex is rape, regardless of the perpetrator.",
                "analysis": [
                  "主句是 Campaigners say。",
                  "and连接两个宾语判断。",
                  "regardless of排除施害者身份例外。",
                  "outdated指法律依据过时。",
                  "句子适合分析绝对价值判断。"
                ],
                "translation": "活动人士说法律已经过时，强迫发生性关系就是强奸，无论施害者是谁。"
              },
              {
                "original": "The idea comes from the belief that consent for sex is implied in marriage, that marriage is a threshold where consent ends.",
                "analysis": [
                  "主干是 The idea comes from the belief。",
                  "第一个 that 是 belief的同位语从句。",
                  "第二个 that进一步解释同意界限。",
                  "where consent ends 是关系从句。",
                  "句子揭示法律例外背后的社会信念。"
                ],
                "translation": "这种观念源于婚姻意味着性同意、婚姻是同意终止界限的信念。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-11-27",
      "status": "ready",
      "ai": {
        "intro": "今日更新聚焦可实际尝试的官方 AI 功能与免费资源，并保留真实发布时间和明确限制。",
        "updates": [
          {
            "event": "OpenAI 发布 Shirudo Linux 安全运行时",
            "summary": "OpenAI 与 Cisco 于 2026-11-23 公布开源运行时 Shirudo，目标是在 Linux 系统运行补丁期间保护正在运行的系统，不要求关闭或重启整个环境。",
            "howTo": "从 OpenAI 官方 Shirudo 页面进入项目与仓库，阅读安装、策略和示例后，在隔离测试机部署并验证补丁与运行时保护逻辑。",
            "impact": "系统管理、网络安全和软件工程学生可用它研究运行时加固、补丁回滚与生产环境变更；不应把开源发布直接等同于企业级可用性。",
            "free": "官方未说明生产部署是否免费、支持的 Linux 发行版、地区限制、支持期限或配额。",
            "category": "安全 / 开源工具",
            "source": {
              "name": "OpenAI",
              "published": "2026-11-23",
              "url": "https://openai.com/index/introducing-shirudo"
            }
          },
          {
            "event": "OpenAI 展示 Astra 辅助寻找系外行星",
            "summary": "OpenAI 于 2026-11-24 发布案例：两位业余天文学者使用 Codex 和 Astra 分析 NASA Kepler 与 TESS 公开数据，并报告筛选出候选系外行星的工作流程。",
            "howTo": "阅读官方案例中的提示、数据处理和候选筛选步骤；可先在公开天文数据集上复现小规模筛选，不要把候选结果当作已确认行星。",
            "impact": "天文、数据科学和计算机学生可练习公开数据清洗、异常筛选和人工复核，并讨论模型候选与专家确认之间的差距。",
            "free": "官方未说明 Astra 或 Codex 是否免费、可用地区、调用配额或是否随时开放。",
            "category": "科研 / 数据分析",
            "source": {
              "name": "OpenAI",
              "published": "2026-11-24",
              "url": "https://openai.com/index/searching-for-distant-planets-with-astra"
            }
          },
          {
            "event": "GitHub 调整 Copilot 代码审查账单归属",
            "summary": "GitHub 于 2026-11-25 宣布：2026-12-30 起，若组织或企业尚未保存 Copilot 代码审查的账单选择，持有仓库的组织将成为默认付款方；已有 Member 或 Organization 设置不变。",
            "howTo": "在企业或组织的 Copilot 策略设置中检查代码审查账单，若希望继续使用成员额度，12 月 30 日前选择 Member。",
            "impact": "课程团队和学生社团应核对仓库所属组织、成员许可证与 AI Credits，避免合并请求审查产生意外组织支出。",
            "free": "只涉及已启用 Copilot Business 或 Enterprise 的组织和企业；账户如未启用付费 AI Credits、受计费锁定或没有可计费客户仍使用 Member。个人配额、地区限制和免费额度官方未说明。",
            "category": "代码协作 / 计费",
            "source": {
              "name": "GitHub Changelog",
              "published": "2026-11-25",
              "url": "https://github.blog/changelog/2026-11-25-copilot-code-review-billing-will-default-to-the-organization"
            }
          }
        ],
        "deals": [
          {
            "event": "GitHub Copilot Free",
            "summary": "GitHub 官方提供无需信用卡的 Copilot Free，个人用户可在受支持编辑器或 GitHub 网页使用代码补全、聊天等功能。",
            "howTo": "登录 GitHub，打开 Copilot 计划页选择 Free，再在 VS Code、GitHub 网页或受支持编辑器启用。",
            "impact": "适合课堂编程、调试解释和小型代理任务；仍应运行测试并审查安全、依赖与许可证。",
            "free": "官方列明 $0、无需信用卡、每月 2,000 次代码补全；聊天和 Agent 配额、地区限制官方未说明。",
            "category": "免费编程助手",
            "source": {
              "name": "GitHub Copilot 官方计划页",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Gemini API 免费层",
            "summary": "Google AI Studio 官方定价页列出部分 Gemini 模型的免费层，并明确部分高级模型不支持 Free tier。",
            "howTo": "在 AI Studio 登录并创建 API Key，先在定价页核对所选模型的 Free Tier，再以小规模脚本监控额度。",
            "impact": "可用于课程原型、文本处理和小型应用；上线前应核对模型配额和数据政策。",
            "free": "具体 RPM、TPM、RPD、地区资格和重置规则因模型而异，官方未给出统一配额。",
            "category": "免费 API / 原型开发",
            "source": {
              "name": "Google AI Studio 官方定价页",
              "published": "官方未说明",
              "url": "https://aistudio.google.com/docs/pricing"
            }
          },
          {
            "event": "Notion Education Plan",
            "summary": "Notion 面向合格高校学生和教师提供免费的 Education Plan，可用于笔记、项目看板和资料库。",
            "howTo": "使用学校邮箱注册，在工作区的升级页面申请 education plan；成功认证后按官方流程管理工作区。",
            "impact": "适合论文资料库、课程笔记和小组协作；认证失败或不合格用户不能默认获得权益。",
            "free": "官方列明面向合格教育用户并需认证；具体地区、存储和版本历史限制官方未统一说明。",
            "category": "学生教育 / 知识管理",
            "source": {
              "name": "Notion 官方 Education 页面",
              "published": "官方未说明",
              "url": "https://www.notion.com/product/notion-for-education"
            }
          },
          {
            "event": "Google Colab 免费 Notebook",
            "summary": "Google Colaboratory 提供免费的浏览器 Jupyter Notebook，可连接 Google Drive 与 GitHub，并按可用性提供受限 CPU、GPU 或 TPU。",
            "howTo": "访问 Colab，新建 Notebook，在 Runtime 菜单选择运行时并保存到 Drive 或 GitHub。",
            "impact": "适合数据分析、机器学习作业和可复现实验；应为资源波动和运行时回收预留容错。",
            "free": "官方明确免费；硬件配额、运行时上限、地区和可用性官方未保证或统一说明。",
            "category": "免费云端编程",
            "source": {
              "name": "Google Colaboratory 官方 FAQ",
              "published": "官方未说明",
              "url": "https://research.google.com/colaboratory/faq.html"
            }
          },
          {
            "event": "Hugging Face Serverless Inference 文档",
            "summary": "Hugging Face 官方提供由 Inference Providers 路由的模型推理文档，可通过官方 API 在多个第三方及自有服务上调用开源模型。",
            "howTo": "登录 Hugging Face，在官方 Inference Providers 文档选择模型和 provider，用可用令牌进行小规模测试。",
            "impact": "适合课程原型、模型对比和低成本实验；上线前应核对 provider 切换、数据和计费规则。",
            "free": "官方未统一说明免费额度、地区资格、配额、是否需要信用卡或长期有效期。",
            "category": "免费推理 / 模型实验",
            "source": {
              "name": "Hugging Face 官方文档",
              "published": "官方未说明",
              "url": "https://huggingface.co/docs/inference-providers/index"
            }
          },
          {
            "event": "GitHub Student Developer Pack",
            "summary": "GitHub Education 官方面向合格学生提供 Developer Pack，可从合作方获得工具、云资源或教育权益，具体由合作伙伴逐项提供。",
            "howTo": "用 GitHub 账号访问 Education 页面，按年龄、学校身份与在读证明完成认证，再逐项领取并核对合作方条件。",
            "impact": "适合课程项目、个人作品集和云端开发；每项权益的有效期、配额和地区可能不同。",
            "free": "官方未说明统一免费时长或配额；每项权益的价格、资格、地区和截止日以合作方页面为准。",
            "category": "学生教育 / 开发工具",
            "source": {
              "name": "GitHub Education",
              "published": "官方未说明",
              "url": "https://education.github.com/pack"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "‘I’m no longer a UAE official’: UN hopeful Lana Nusseibeh tries to shake off Sudan record",
            "source": "The Guardian",
            "published": "2026-11-26",
            "url": "https://www.theguardian.com/world/2026/nov/26/lana-nusseibeh-uae-sudan-un-secretary-general",
            "readingTime": 10,
            "topic": "society",
            "summary": "文章报道联合国秘书长参选人 Lana Nusseibeh 为摆脱在阿联酋任职期间被关联的苏丹问题而展开游说。作者首先说明她以独立候选人的身份会见英国官员、议员和学者，但过去否认阿联酋向苏丹民兵提供武器及参与战争罪的立场仍是最大政治负担。文章随后追溯苏丹内战中的外交争议、英国等国的反对，以及候选人试图把自身描述为经验丰富、能够修复 UN 关系的调停者。证据包括她过去的公开表态、外交记录、各国立场和仍在进行的选举过程，而非任何已确认的胜算。结论是：候选人的个人形象改变了，但她能否与前任角色和前任立场切割，取决于选举国是否接受其解释。",
            "reason": [
              "主题涉及外交、战争责任和国际组织领导权，符合考研英语常见的国际政治与社会议题。",
              "文章采用人物现状、争议背景、各方反应和选举前景的层次结构，可考主旨、态度和例证关系。",
              "重点词汇包括 candidate、denial、allegation、charm offensive 和 resistance，适合理解外交语境中的弱化与推责。",
              "句子常以转折、让步和过去事实与现在身份并置，可训练主从结构和逻辑关系分析。",
              "写作可借鉴先陈述人物当下行动，再用证据追溯争议，最后用未决结果避免过度定论。"
            ],
            "vocabulary": [
              {
                "word": "charm offensive",
                "phonetic": "/tʃɑːrm əˈfensɪv/",
                "part": "n.",
                "translation": "亲善攻势；魅力攻势"
              },
              {
                "word": "shake off",
                "phonetic": "/ʃeɪk ɒf/",
                "part": "phr. v.",
                "translation": "摆脱；甩掉"
              },
              {
                "word": "denied",
                "phonetic": "/dɪˈnaɪd/",
                "part": "v.",
                "translation": "否认"
              },
              {
                "word": "alleged",
                "phonetic": "/əˈledʒd/",
                "part": "adj.",
                "translation": "据称的；被指控的"
              },
              {
                "word": "high-risk",
                "phonetic": "/haɪ rɪsk/",
                "part": "adj.",
                "translation": "高风险的"
              },
              {
                "word": "militia",
                "phonetic": "/məˈlɪʃə/",
                "part": "n.",
                "translation": "民兵组织"
              },
              {
                "word": "diplomatic",
                "phonetic": "/ˌdɪpləˈmætɪk/",
                "part": "adj.",
                "translation": "外交的；圆通的"
              },
              {
                "word": "resistance",
                "phonetic": "/rɪˈzɪstəns/",
                "part": "n.",
                "translation": "反对；抵制"
              },
              {
                "word": "credential",
                "phonetic": "/krəˈdenʃəl/",
                "part": "n.",
                "translation": "资历；资格"
              },
              {
                "word": "contender",
                "phonetic": "/kənˈtendər/",
                "part": "n.",
                "translation": "竞争者；参选者"
              }
            ],
            "sentences": [
              {
                "original": "I’m no longer a UAE official; I’m Lana Nusseibeh, former special envoy and candidate for secretary general.",
                "analysis": [
                  "句子主干是 I'm no longer a UAE official, 对身份进行明确切割。",
                  "分号连接两个完整分句，后句说明新的身份。",
                  "former special envoy 是补充限定，强调候选人过去的外交资历。",
                  "candidate for secretary general 指明当前角色和目标职位。",
                  "这一句适合分析候选人如何用身份重塑消除旧角色标签。"
                ],
                "translation": "我不再是阿联酋的官员；我是 Lana Nusseibeh，曾任特使，也是秘书长候选人。"
              },
              {
                "original": "Nusseibeh is in Britain this week, attempting to present herself as a potential future UN secretary general.",
                "analysis": [
                  "主干是 Nusseibeh is in Britain, 说明人物所处位置。",
                  "attempting to present herself as... 是现在分词短语补充当下目的。",
                  "potential future UN secretary general 是名词短语，表达尚未实现的身份。",
                  "时间状语 this week 与正在进行的游说行动形成直接呼应。",
                  "该句可用于将人物行动和目标身份并置。"
                ],
                "translation": "Nusseibeh 本周在英国，试图把自己塑造为未来可能的联合国秘书长。"
              },
              {
                "original": "It is a high-risk strategy that involves meeting ministers, MPs, academics and holding a public event.",
                "analysis": [
                  "主干采用 It is a high-risk strategy，以形式主语引出评价。",
                  "that 引导定语从句，说明该策略包含哪些具体行动。",
                  "meeting... 与 holding... 是并列动名词短语，构成行动清单。",
                  "minister、MP 和 academic 三类对象体现面向不同政治圈层的游说。",
                  "该句适合总结行动策略及其风险。"
                ],
                "translation": "这是一项高风险策略，包括会见部长、议员、学者并举办公开活动。"
              }
            ]
          },
          {
            "title": "UK to pay ‘participation’ fee to deliver EU deals",
            "source": "BBC News",
            "published": "2026-11-26",
            "url": "https://www.bbc.co.uk/news/articles/ck2057x387ego",
            "readingTime": 9,
            "topic": "economics",
            "summary": "BBC 报道英国政府将为获得参与若干欧盟计划的资格支付所谓 participation fee，具体金额依据新公布的法律文件和各项协议而定。文章先说明该费用并非直接购买欧盟商品，而是用于支持相关机构运行或程序参与，随后区分科学、学生、食品或其他合作领域可能面临的成本结构。报道也说明反对者担心费用削弱脱欧承诺，而支持者认为可换取长期市场、科研或人才合作机会。整体结构通过政策目标、预算细节、政治争议和后续落实并置，强调这是一项需由具体协议与收益共同判断的务实安排。",
            "reason": [
              "主题涉及脱欧后英国—欧盟关系、公共财政和跨国合作，贴近考研英语经济与政治议题。",
              "文章以费用事实为起点，再平衡支持者、反对者和实施细节，适合态度题与结构题。",
              "vocabulary 包括 participation、contribution、sovereignty、programme access 和 implementation。",
              "复合句常用 due to、while 和 whether 引出条件与让步，可训练逻辑关系判断。",
              "写作可借鉴先界定一个容易误解的政策，再区分直接成本与潜在收益。"
            ],
            "vocabulary": [
              {
                "word": "participation fee",
                "phonetic": "/pɑːˌtɪsɪˈpeɪʃn fiː/",
                "part": "n.",
                "translation": "参与费"
              },
              {
                "word": "contribution",
                "phonetic": "/ˌkɑntrɪˈbjuːʃn/",
                "part": "n.",
                "translation": "资金分摊；贡献"
              },
              {
                "word": "deliver",
                "phonetic": "/dɪˈlɪvər/",
                "part": "v.",
                "translation": "实现；交付"
              },
              {
                "word": "sovereignty",
                "phonetic": "/ˈsɑːvrənti/",
                "part": "n.",
                "translation": "主权"
              },
              {
                "word": "access",
                "phonetic": "/ˈækses/",
                "part": "n./v.",
                "translation": "进入权；使用权"
              },
              {
                "word": "scheme",
                "phonetic": "/skiːm/",
                "part": "n.",
                "translation": "计划；方案"
              },
              {
                "word": "obligation",
                "phonetic": "/ˌɑːblɪˈgeɪʃn/",
                "part": "n.",
                "translation": "义务；责任"
              },
              {
                "word": "implement",
                "phonetic": "/ˈɪmplɪment/",
                "part": "v.",
                "translation": "实施；执行"
              },
              {
                "word": "scrutiny",
                "phonetic": "/ˈskruːtəni/",
                "part": "n.",
                "translation": "审查；细察"
              },
              {
                "word": "trade-off",
                "phonetic": "/ˈtreɪd ɒf/",
                "part": "n.",
                "translation": "权衡；取舍"
              }
            ],
            "sentences": [
              {
                "original": "The details of the contribution towards EU running costs have been revealed in new legal documents.",
                "analysis": [
                  "主干是 The details have been revealed，采用被动语态突出信息披露。",
                  "of the contribution towards EU running costs 是名词短语，限定细节的内容。",
                  "towards EU running costs 说明费用用途是机构运行成本。",
                  "in new legal documents 是地点状语，说明文件来源。",
                  "该句适合改写政策支出的公开披露方式。"
                ],
                "translation": "欧盟运行成本分摊费用的细节已经在新的法律文件中披露。"
              },
              {
                "original": "Payment would give the UK access to specific EU programmes rather than a general role in EU institutions.",
                "analysis": [
                  "主干是 Payment would give the UK access。",
                  "give someone access to 是核心搭配，表示获得具体参与权。",
                  "specific EU programmes 是限制范围的宾语。",
                  "rather than 引出对比，排除更广泛的制度参与。",
                  "该句适合分析政策权衡与范围限制。"
                ],
                "translation": "支付费用将让英国获得参与特定欧盟项目的资格，而不是在欧盟机构中获得普遍角色。"
              },
              {
                "original": "Critics argue that the fee weakens post-Brexit autonomy, while supporters emphasize practical benefits.",
                "analysis": [
                  "主句由 Critics argue 引导，宾语是 that 从句。",
                  "while 引导让步或对比从句，呈现支持者与批评者的立场。",
                  "post-Brexit autonomy 是批评方使用的政治抽象概念。",
                  "supporters emphasize practical benefits 则强调可量化收益。",
                  "该句适合写作中平衡两面观点。"
                ],
                "translation": "批评者认为该费用削弱了脱欧后的自主权，而支持者则强调实际收益。"
              }
            ]
          },
          {
            "title": "‘Medicare for all’ is back on the drawing board. Does it stand a better chance this time?",
            "source": "NPR",
            "published": "2026-11-23",
            "url": "https://www.npr.org/2026/11/23/nx-s1-6047706/health-medicare-for-all-chances",
            "readingTime": 10,
            "topic": "health",
            "summary": "NPR 讨论美国新当选参议员重新推动 Medicare for All 的政治可能性。文章首先说明这项全民保险议程在竞选中再次出现，并以候选人支持、成本辩论和既有保险利益为切入点。作者比较以往提案为何难以通过：不仅涉及预算规模，也牵动雇主保险、私人市场、州政府和医疗从业者的利益。报道引用政策框架和支持者、反对者的立场，说明选举胜利未必等同于立法多数，也未解决税收、补偿和过渡安排。结论保持审慎：提案获得更多关注，但能否成为现实取决于国会结构、州际差异和是否形成可接受的折中方案。",
            "reason": [
              "主题是医保制度、公共财政与政治可行性，贴近考研英语健康与社会政策议题。",
              "文章采用回顾、人物立场、政策成本、机构阻力和前景判断的递进结构。",
              "可考查 universal coverage、drawing board、single-payer、premium 和 implementation 等核心词。",
              "疑问句标题和让步、因果句式可训练态度判断与段落主旨概括。",
              "写作可借鉴先重述争议，再分析支持、阻力和必要条件，避免把价值判断等同政策可行性。"
            ],
            "vocabulary": [
              {
                "word": "drawing board",
                "phonetic": "/ˈdrɔːɪŋ bɔːrd/",
                "part": "n.",
                "translation": "设计阶段；重新审议阶段"
              },
              {
                "word": "universal coverage",
                "phonetic": "/ˌjuːnɪˈvɜːsəl ˈkʌvərɪdʒ/",
                "part": "n.",
                "translation": "全民覆盖"
              },
              {
                "word": "single-payer",
                "phonetic": "/ˈsɪŋɡl peɪər/",
                "part": "adj./n.",
                "translation": "单一付款人制度"
              },
              {
                "word": "premium",
                "phonetic": "/ˈpriːmiəm/",
                "part": "n.",
                "translation": "保险费；溢价"
              },
              {
                "word": "cost-sharing",
                "phonetic": "/kɑːst ˈʃerɪŋ/",
                "part": "n.",
                "translation": "费用分担"
              },
              {
                "word": "reimbursement",
                "phonetic": "/ˌriːɪmˈbɜːrsmənt/",
                "part": "n.",
                "translation": "报销；补偿"
              },
              {
                "word": "implementation",
                "phonetic": "/ˌɪmplɪmenˈteɪʃn/",
                "part": "n.",
                "translation": "实施；落实"
              },
              {
                "word": "traction",
                "phonetic": "/ˈtrækʃn/",
                "part": "n.",
                "translation": "政治支持度；影响力"
              },
              {
                "word": "constituency",
                "phonetic": "/kənˈstɪtjuənsi/",
                "part": "n.",
                "translation": "选区；支持群体"
              },
              {
                "word": "compromise",
                "phonetic": "/ˈkɑːmprəmaɪz/",
                "part": "n./v.",
                "translation": "妥协；折中方案"
              }
            ],
            "sentences": [
              {
                "original": "Several newly elected Democratic U.S. senators campaigned on Medicare for All.",
                "analysis": [
                  "主干是 several senators campaigned on Medicare for All。",
                  "newly elected 是过去分词短语修饰 senators。",
                  "Democratic U.S. 是限定名词，说明支持群体背景。",
                  "campaigned on 表示竞选纲领中以该议题为核心。",
                  "该句可作为政策话题回归的起点。"
                ],
                "translation": "几位新当选的美国民主党参议员曾以全民医保为竞选纲领。"
              },
              {
                "original": "Could this be the time it actually gets traction?",
                "analysis": [
                  "句子采用倒装疑问句，主语是 this。",
                  "it 指代 Medicare for All 这一议案。",
                  "actually 表示强调现实可能性，而不是保证已经实现。",
                  "gets traction 是隐喻，表示获得政治支持或推进动力。",
                  "标题式疑问句适合分析作者的审慎态度。"
                ],
                "translation": "这次它会不会真的获得推动力？"
              },
              {
                "original": "It stands to change how patients, employers and providers share the cost of care.",
                "analysis": [
                  "主干是 It stands to change。",
                  "stands to 表示可能或预计产生结果。",
                  "patients、employers 和 providers 是三类受影响主体。",
                  "share the cost of care 是政策核心中的成本分配短语。",
                  "该句适合概括制度改革对各方利益的影响。"
                ],
                "translation": "该制度可能改变患者、雇主和医疗提供者分担医疗费用的方式。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-11-26",
      "status": "ready",
      "ai": {
        "intro": "今日更新聚焦可实际尝试的 AI 工具变化、官方免费额度与学生可用资源，并以官方来源标注真实发布日期。",
        "updates": [
          {
            "event": "GitHub Copilot 代码审查计费规则调整",
            "summary": "GitHub 于 2026-11-25 宣布：若组织或企业未选择 Copilot 代码审查账单归属，2026-12-30 起默认由持有仓库的组织承担 AI Credits；已选择 Member 或 Organization 的设置不变。",
            "howTo": "仓库所属组织或企业管理员可在 Copilot 策略设置中选择 Member 或 Organization；12 月 30 日前检查未设值项，避免组织产生意外付费。",
            "impact": "课程团队和学生社团若使用组织账号，应确认代码审查由成员额度还是组织额度承担，并在合并请求流程中估算审查成本。",
            "free": "仅适用于带 Copilot 许可证成员的 Copilot Business 或 Enterprise 组织和企业；未启用付费 AI Credits、账单锁定或无可结算客户的账号仍设为 Member。个人计划配额、地区限制及统一免费额度官方未说明。",
            "category": "代码协作 / 计费",
            "source": {
              "name": "GitHub Changelog",
              "published": "2026-11-25",
              "url": "https://github.blog/changelog/2026-11-25-copilot-code-review-billing-will-default-to-the-organization"
            }
          },
          {
            "event": "OpenAI GPT-6 具备蛋白质设计能力",
            "summary": "OpenAI 于 2026-11-24 发布研究，称 GPT-6 系列可用推理与代码直接设计蛋白质结构和氨基酸序列；实验中部分模型设计与重设计蛋白对五个目标显示结合证据。",
            "howTo": "阅读 OpenAI 官方文章和公开论文，查看三维结构、序列设计、候选筛选与实验流程；普通用户可先用公开案例学习提示与验证方法，不应假设该能力已开放为产品功能。",
            "impact": "生物、化学与计算机学生可分析通用模型如何替代或配合专用蛋白模型，比较计算命中率和实验验证，并讨论局限、安全与可复现性。",
            "free": "官方未说明普通用户能否直接使用、是否免费、支持哪些地区，以及有无调用配额或产品开放计划。",
            "category": "科研 / 跨学科",
            "source": {
              "name": "OpenAI",
              "published": "2026-11-24",
              "url": "https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/"
            }
          },
          {
            "event": "Gemini 扩展至 Golden State 体育与运营场景",
            "summary": "Google 于 2026-11-24 宣布将 Gemini 定位为 Golden State Warriors、WNBA Valkyries 和 Chase Center 的 AI 与企业大模型合作伙伴，覆盖球迷互动、场馆屏幕和后台定制代理。",
            "howTo": "关注官方合作案例中的交互展示；学生可对照 Gemini 的自定义代理、企业知识和数字渠道能力，设计一个班级活动或校园场馆的可行原型。",
            "impact": "适合体育运营、市场营销、用户体验和智能代理课程：可分析多渠道互动与后台流程的分工，但不要把商业合作案例直接等同于公开平台能力。",
            "free": "官方未说明用户是否可获得对应功能、是否免费、哪些地区可用，以及配额、账号和使用期限。",
            "category": "企业应用 / 代理",
            "source": {
              "name": "Google 官方博客",
              "published": "2026-11-24",
              "url": "https://blog.google/products-and-platforms/products/gemini/gemini-golden-state/"
            }
          }
        ],
        "deals": [
          {
            "event": "GitHub Copilot Free",
            "summary": "GitHub 官方提供 $0 的 Copilot Free，个人用户无需信用卡，可每月获得 2,000 次代码补全和有限聊天、Agent 使用。",
            "howTo": "打开 GitHub Copilot 计划页选择 Free 并登录，在 VS Code、GitHub 网页、CLI 或受支持编辑器中启用；先在小型课程项目中查看补全和 Agent 用量。",
            "impact": "适合代码补全、调试解释和简单代理式修改；生成代码仍需运行测试并审查依赖、安全和许可证。",
            "free": "官方列明 $0、无需信用卡、每月 2,000 次补全；聊天和 Agent 配额、地区限制与重置规则官方未说明。",
            "category": "免费编程助手",
            "source": {
              "name": "GitHub Copilot 官方计划页",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Gemini API 免费层",
            "summary": "Google AI Studio 官方定价页提供部分 Gemini 模型的免费层，部分高级模型明确不支持 Free tier。",
            "howTo": "登录 AI Studio 取得 API Key，在定价页确认所选模型的 Free Tier 与限制，再用小规模脚本测试文本、搜索或工具调用并监控配额。",
            "impact": "适合课程原型、数据处理和小型应用；应检查数据使用政策、地区、RPM/TPM/RPD 和模型是否随时调整。",
            "free": "官方说明部分模型免费且部分高级模型不在免费层；具体模型配额、地区资格和重置规则以定价页逐项说明为准，官方未统一给出固定配额。",
            "category": "免费 API / 开发原型",
            "source": {
              "name": "Google AI Studio 官方定价页",
              "published": "官方未说明",
              "url": "https://aistudio.google.com/docs/pricing"
            }
          },
          {
            "event": "Notion Education Plan",
            "summary": "Notion 面向符合认证的高校学生和教师提供免费 Education Plan，包含无限页面和块、文件上传、更多站点功能与更长版本历史。",
            "howTo": "用学校邮箱注册并在 Notion 的 Settings > Upgrade plan 中选择 Get free education plan；首次认证后每年重新验证一次。",
            "impact": "可用于课程笔记、论文资料库、项目看板和个人网站；免费权益应仅用于合格工作区，学生组织规则另行查看。",
            "free": "官方列明无固定结束日、一次性为一个工作区领取，每年用学校邮箱验证一次；不接受个人邮箱或部分未获认证机构，具体地区及存储细节官方未统一说明。",
            "category": "学生教育 / 知识管理",
            "source": {
              "name": "Notion 官方 Education 页面",
              "published": "官方未说明",
              "url": "https://www.notion.com/product/notion-for-education"
            }
          },
          {
            "event": "Google Colab 免费托管 Notebook",
            "summary": "Google 官方提供无需本地配置的免费 Colab Jupyter Notebook，可连接 Google Drive 与 GitHub，并可申请受限 GPU 或 TPU。",
            "howTo": "访问 colab.research.google.com，新建或上传 Notebook，在 Runtime 菜单选择可用运行时并保存到 Drive 或 GitHub。",
            "impact": "适合数据分析、机器学习和可复现作业；可先用 CPU 完成，小规模 GPU/TPU 任务应避免占用和绕过限制。",
            "free": "官方明确免费；资源不保证、不无限制，运行时配额和硬件可用性会波动；地区、最大运行时和配额官方未说明。",
            "category": "免费云端编程",
            "source": {
              "name": "Google Colaboratory 官方 FAQ",
              "published": "官方未说明",
              "url": "https://research.google.com/colaboratory/faq.html"
            }
          },
          {
            "event": "Kaggle Learn 无成本课程",
            "summary": "Kaggle 官方提供无需付费的交互课程，涵盖 Python、数据可视化、Pandas、机器学习等主题。",
            "howTo": "登录 Kaggle，进入 Learn 页面选择课程，在浏览器 Notebook 完成教程与练习，并保存作品。",
            "impact": "适合补足数据清洗、可视化、机器学习和 Python 基础，并形成可复现课程项目。",
            "free": "官方明确课程为 no-cost；证书、配额、地区和截止日官方未统一说明。",
            "category": "免费课程 / 练习",
            "source": {
              "name": "Kaggle 官方 Learn 页面",
              "published": "官方未说明",
              "url": "https://www.kaggle.com/learn"
            }
          },
          {
            "event": "DeepSeek-R1 蒸馏模型权重",
            "summary": "DeepSeek 官方在 Hugging Face 发布 1.5B 等蒸馏推理模型权重，官方模型卡列明 MIT License。",
            "howTo": "在 Hugging Face DeepSeek 官方模型页查看许可证和运行要求，用 Transformers 下载权重；先在小规模环境测试推理和资源占用。",
            "impact": "适合本地或服务器实验推理模型、微调流程和可复现作业；部署前应核对衍生权重及底座模型的许可证义务。",
            "free": "官方模型卡公开下载并标注 MIT License；地区限制、运行配额、硬件成本和各衍生权重的额外约束官方未统一说明。",
            "category": "开源模型权重",
            "source": {
              "name": "Hugging Face — DeepSeek 官方组织",
              "published": "官方未说明",
              "url": "https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Qwen-1.5B"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "Poundland collapses putting 11,000 jobs at risk",
            "source": "BBC News",
            "published": "2026-11-25",
            "url": "https://www.bbc.co.uk/news/articles/cm3vgdn037z4o",
            "readingTime": 9,
            "topic": "economics",
            "summary": "文章报道英国折扣零售连锁 Poundland 进入破产管理，约 11,000 个岗位面临风险。作者先说明美国所有者未能找到保全业务的买家，门店和配送中心仍在临时运营，并可能分拆出售；随后引用管理方、员工和政府的反应，呈现消费者、供应商与职工的不同利益。中段集中分析最大阻碍：所有者 Gordon Brothers 拒绝了不同买家对公司和股东贷款的支付方案，限制日常运营资金并影响节前补货。文章同时介绍批评者指控所有者通过清算资产获利，以及所有者的否认和过往援助事实。结论没有把危机简单归因于高管贪婪，而是将所有者融资、股东贷款、通胀、销售额下滑和节日旺季的资金压力并置。",
            "reason": [
              "主题涉及零售萧条、破产管理、就业和所有者责任，贴近考研英语的经济与社会议题。",
              "文章采用核心事实、个体证言、各方立场、交易细节和政策反应的递进结构，适合主旨、态度和例证题。",
              "可考查 administration、solvent、going concern、turnaround 和 shareholder loan 等在企业危机中的含义与逻辑关系。",
              "sincere sadness、stumbling block、ripping out、vulnerable 等词句体现新闻报道中的正式措辞与情绪对比。",
              "写作可借鉴先呈现量化影响，再平衡公司、员工、政府和所有者观点，避免以单一动机解释复杂失败。"
            ],
            "vocabulary": [
              {
                "word": "collapse",
                "phonetic": "/kəˈlæps/",
                "part": "v./n.",
                "translation": "倒闭；崩塌"
              },
              {
                "word": "administration",
                "phonetic": "/ədˌmɪnɪˈstreɪʃn/",
                "part": "n.",
                "translation": "破产管理；接管管理"
              },
              {
                "word": "solvent",
                "phonetic": "/ˈsɑːlvənt/",
                "part": "adj.",
                "translation": "有偿债能力的"
              },
              {
                "word": "going concern",
                "phonetic": "/ˌɡoʊɪŋ kənˈsɜːrn/",
                "part": "n.",
                "translation": "持续经营企业"
              },
              {
                "word": "turnaround",
                "phonetic": "/ˈtɜːrnəraʊnd/",
                "part": "n.",
                "translation": "扭亏；经营好转"
              },
              {
                "word": "shareholder loan",
                "phonetic": "/ˈʃerhoʊldər loʊn/",
                "part": "n.",
                "translation": "股东贷款"
              },
              {
                "word": "stumbling block",
                "phonetic": "/ˈstʌmblɪŋ blɑːk/",
                "part": "n.",
                "translation": "障碍；绊脚石"
              },
              {
                "word": "replenish",
                "phonetic": "/rɪˈplenɪʃ/",
                "part": "v.",
                "translation": "补充；重新备货"
              },
              {
                "word": "turnover",
                "phonetic": "/ˈtɜːrnˌoʊvər/",
                "part": "n.",
                "translation": "营业额；人员流动"
              },
              {
                "word": "liquidate",
                "phonetic": "/ˈlɪkwɪdeɪt/",
                "part": "v.",
                "translation": "清算；变卖"
              }
            ],
            "sentences": [
              {
                "original": "Poundland has collapsed into administration, putting 11,000 jobs at risk, after its owners failed to find a buyer to keep it in business.",
                "analysis": [
                  "句子主干是 Poundland has collapsed into administration，采用现在完成时表示已发生的经营状态变化。",
                  "putting 11,000 jobs at risk 是现在分词短语作结果状语，说明倒闭对就业的直接影响。",
                  "after 引出时间和因果从句，指出所有者未能找到买家是事件发生的前提。",
                  "to keep it in business 是目的性不定式，强调买家本应继续维持运营。",
                  "该句适合改写为开篇摘要，把公司状态、就业规模和失败原因压缩在一个完整句中。"
                ],
                "translation": "Poundland 已进入破产管理，约 11,000 个岗位面临风险，原因是所有者未能找到可以继续经营公司的买家。"
              },
              {
                "original": "Under these circumstances, it is impossible for the board of directors to see how Poundland can continue to operate as a going concern.",
                "analysis": [
                  "主干是 it is impossible for the board...，it 是形式主语，真正主语是不定式结构。",
                  "Under these circumstances 是条件状语，限定董事会判断成立的前提。",
                  "how Poundland can continue to operate 是疑问词名词性从句，表达董事会无法判断未来经营方式。",
                  "to operate as a going concern 是持续经营概念，关系到企业能否正常履行债务和业务。",
                  "该句适合说明管理方如何以正式措辞向公众交代破产依据。"
                ],
                "translation": "在这些情况下，董事会无法判断 Poundland 如何才能继续作为持续经营企业运营。"
              },
              {
                "original": "The crisis at Poundland really came to a head over the past few weeks after Gordon Brothers restricted access to funds for day-to-day operations.",
                "analysis": [
                  "主干是 the crisis came to a head，采用形象表达表示危机集中爆发。",
                  "over the past few weeks 是时间状语，强调这是近期急剧恶化的结果。",
                  "after 引导限制资金这一先行事件，形成资金不足与危机爆发的因果关系。",
                  "for day-to-day operations限定资金用途，突出日常采购和支付能力受损。",
                  "该句可用于分析企业危机如何由现金流而非单一经营指标触发。"
                ],
                "translation": "过去几周，Gordon Brothers 限制了用于日常运营的资金，Poundland 的危机因此真正爆发。"
              }
            ]
          },
          {
            "title": "At this Little Free Bakery in Austin, neighbors come for the pastries and stay for community connection",
            "source": "NPR",
            "published": "2026-11-25",
            "url": "https://www.npr.org/2026/11/25/nx-s1-6005522/little-free-bakery-austin-community-connection",
            "readingTime": 8,
            "topic": "culture",
            "summary": "文章介绍奥斯汀和西雅图的“小免费面包店”运动：烘焙者定期免费分发自制糕点，邻居不仅领取甜点，也逐渐留下聊天、分享新闻与建立长期联系。作者先以奥斯汀 Sarah Mason 的公园活动为例，说明第一批 150 件糕点因社交媒体迅速吸引排队人群，但面包店意外演变成社区聚会。随后追溯西雅图创始人 Lanne Stauffer：她在疫情期间受门口鲜花启发，用烘焙代替鲜花表达关怀，并用 Little Free Library 的分享模式建立街区据点。文章以两个城市的实践、受访者的参与感和全国扩展为证据，论证免费物品若提供稳定、低门槛的公共空间，就能缓解社会分化并增加邻里归属感；结论并未夸大其替代公共服务，而是强调微型社区行动的补充价值。",
            "reason": [
              "主题属于社区、文化变迁与社会凝聚力，贴近考研英语关于城市生活、非营利行动和公共交往的议题。",
              "文章采用个案引入、人物经历、志愿者动机、活动扩展和归纳结论的叙事结构，适合主旨题和细节题。",
              "可考查 polarizing、gratitude、gathering spot、community connection 等词语在社会关系语境中的准确使用。",
              "grab-and-go、anchor、snowball 和 share & building community 等表达兼具生活化比喻和抽象概括价值。",
              "写作可借鉴先由具体空间场景引入，再用普通人的经历证明抽象价值，最后保持适度而非夸大结论。"
            ],
            "vocabulary": [
              {
                "word": "pastry",
                "phonetic": "/ˈpeɪstri/",
                "part": "n.",
                "translation": "糕点；油酥点心"
              },
              {
                "word": "inadvertently",
                "phonetic": "/ˌɪnədˈvɜːrtəntli/",
                "part": "adv.",
                "translation": "不经意地；无意地"
              },
              {
                "word": "polarizing",
                "phonetic": "/ˈpoʊləraɪzɪŋ/",
                "part": "adj.",
                "translation": "造成分化的"
              },
              {
                "word": "gathering spot",
                "phonetic": "/ˈɡæðərɪŋ spɑːt/",
                "part": "n.",
                "translation": "聚集地点"
              },
              {
                "word": "hearken back",
                "phonetic": "/ˈhɑːrkən bæk/",
                "part": "phr.",
                "translation": "让人回想起；追溯到"
              },
              {
                "word": "anchor",
                "phonetic": "/ˈæŋkər/",
                "part": "n.",
                "translation": "中心支点；稳定的核心"
              },
              {
                "word": "snowball",
                "phonetic": "/ˈsnoʊbɔːl/",
                "part": "v.",
                "translation": "迅速扩大；滚雪球式发展"
              },
              {
                "word": "small act of kindness",
                "phonetic": "/smɔːl ækt əv ˈkaɪndnəs/",
                "part": "phr.",
                "translation": "一件小小的善意行为"
              },
              {
                "word": "comforted",
                "phonetic": "/ˈkʌmfərtɪd/",
                "part": "v.",
                "translation": "安慰；使感到宽慰"
              },
              {
                "word": "community connection",
                "phonetic": "/kəˈmjuːnəti kəˈnekʃn/",
                "part": "n.",
                "translation": "社区联系；邻里关系"
              }
            ],
            "sentences": [
              {
                "original": "Unlike other bakeries in town where a pastry can run upwards of $7, everything here is free.",
                "analysis": [
                  "主干是 everything here is free，核心对比是免费面包店与商营面包店。",
                  "Unlike 引导介词短语修饰整个比较，限定对象是城中其他面包店。",
                  "where a pastry can run upwards of $7 是关系状语从句，量化普通糕点价格。",
                  "run upwards of 表示价格上升到某数额以上，具有口语化新闻表达特点。",
                  "该句适合用数据和对比建立社区行动的低门槛特征。"
                ],
                "translation": "与城里一块糕点可能卖到七美元以上的其他面包店不同，这里的所有东西都是免费的。"
              },
              {
                "original": "People love a free treat, but Mason said she is pleasantly surprised at how many people stick around and hang out.",
                "analysis": [
                  "主句是 people love a free treat，副句由 but 引出更出人意料的观察。",
                  "she is pleasantly surprised 是嵌套主句，表达主办者的意外感受。",
                  "how many people stick around and hang out 是名词性从句，突出长期停留而非只取用。",
                  "stick around and hang out 的口语化并列强调社交互动。",
                  "该句适合分析活动目标之外产生的社区效应。"
                ],
                "translation": "人们喜欢免费点心，但 Mason 惊喜地发现有这么多人会留下来闲聊。"
              },
              {
                "original": "We stand around and hug each other or laugh or cry, share our fears, and it has just added another gathering spot in our neighborhood.",
                "analysis": [
                  "句子由 and 连接多个并列谓语，描绘邻居之间的情感交流。",
                  "hug, laugh, cry, share fears 形成一组递进动作，体现从轻松到私密的社交层次。",
                  "it has just added 采用现在完成时，说明长期活动累积的社区结果。",
                  "another gathering spot 是中性名词短语，避免夸大面包店的社会功能。",
                  "该句适合引用式改写邻里关系和公共生活的价值。"
                ],
                "translation": "我们围在一起拥抱、欢笑或落泪，分享彼此的恐惧，这让社区多了一个聚集地点。"
              }
            ]
          }
        ]
      }
    }
  ]
};
