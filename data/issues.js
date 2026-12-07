window.BRIEFING_DATA = {
  "updatedAt": "2026-12-07T12:10:00+08:00",
  "issues": [
    {
      "date": "2026-12-07",
      "status": "ready",
      "ai": {
        "intro": "今日筛选过去七天内可直接尝试或必须留意的 AI 与开发变动，并复核仍可使用的官方免费资源；未写明的配额、地区和期限统一标为官方未说明。",
        "updates": [
          {
            "event": "OpenAI 与 Anthropic 报告密码学弱点并推动迁移后量子密码",
            "summary": "OpenAI 与 Anthropic 于 12 月 5 日联合说明：在测试未发布模型时，两家实验室发现部分在线密码学保护中的底层数学弱点，但称这些发现不影响 NIST 后量子标准且不构成即时公共威胁；两家公司正加快迁移关键系统，并限制模型获取新攻击能力。",
            "howTo": "安全和开发团队应以各机构发布的迁移清单为准，盘点 TLS、证书、密钥和长期签名数据，并优先迁移关键系统；个人无需下载任何补丁或工具，官方并未发布可公开复现的漏洞利用方法。",
            "impact": "学生可据此理解 AI 研究、密码安全和标准迁移之间的关系；在网络安全、密码学或政策作业中，应区分“未发布模型测试发现弱点”“现有标准受影响”和“即时威胁”这三个不同层次。",
            "free": "官方未说明普通用户是否需要额外付费或采取新措施；迁移工具、配额、地区资格及具体截止日官方未统一说明。",
            "category": "AI 安全 / 密码迁移",
            "source": {
              "name": "OpenAI 官方博客",
              "published": "2026-12-05",
              "url": "https://openai.com/index/joint-statement-recent-advances-cryptography"
            }
          },
          {
            "event": "GitHub Apps 与 OAuth 新应用将强制使用短期用户令牌",
            "summary": "GitHub 于 12 月 4 日宣布，从 2027 年 1 月 5 日起，新注册的 GitHub App 和 OAuth App 将不再允许关闭用户令牌过期；新用户令牌有效期为八小时，应用需通过刷新令牌续期。此前已发放的令牌不受影响。",
            "howTo": "新建或维护应用时，在 GitHub 文档中实现 Refreshing user access tokens 流程；先用官方授权与刷新令牌文档测试自动续期，再在 2027 年 1 月 5日前完成新应用注册和 SDK 调整。",
            "impact": "课程项目、开源工具和校园协作应用若依赖长期有效的用户令牌，应在本地测试过期、刷新失败和撤权场景，避免用户登录后突然失效。",
            "free": "这是平台安全变更而非付费功能；适用区域、GitHub 账户类型和具体配额官方未在该公告中说明。",
            "category": "开发平台 / 身份安全",
            "source": {
              "name": "GitHub Changelog",
              "published": "2026-12-04",
              "url": "https://blog.github.com/changelog/2026-12-04-require-expiring-user-tokens-for-new-github-apps-and-oauth-apps-ga-ga/"
            }
          },
          {
            "event": "Google 汇总 Gemini 4 Neon、Carbon 与 Hydrogen 可用入口",
            "summary": "Google 于 12 月 3 日汇总 11 月更新：Gemini 4 Neon 面向编码和深度研究，Carbon 面向复杂长周期项目，Hydrogen 面向快速编码和代理工作流；Omni 1.2 Flash 还新增更长视频生成与会话式编辑。",
            "howTo": "在 Google AI Studio 选择对应 Gemini 4 模型创建原型；在 Gemini app 使用可用模型或 Workspace；Google Vids 中可尝试 Omni 1.2 Flash，具体入口需以账户页面显示为准。",
            "impact": "学生可按任务选择速度型、推理型或长周期代理模型，并比较长上下文、代码调试和多轮编辑的实际表现；应同时核对模型资费、内容政策和生成内容来源。",
            "free": "官方说明 Neon 等可通过部分订阅者入口使用、Omni 1.2 Flash 在 Google Vids 另有免费月度额度；其他模型的免费配额、地区和具体重置规则官方未统一说明。",
            "category": "模型更新 / 多模态",
            "source": {
              "name": "Google 官方博客",
              "published": "2026-12-03",
              "url": "https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-november-2026/"
            }
          }
        ],
        "deals": [
          {
            "event": "GitHub Copilot Free",
            "summary": "GitHub 官方定价页列出无需信用卡的 Copilot Free：每月包含 2,000 次补全，并可使用指定模型和有限聊天、代理功能。",
            "howTo": "登录 GitHub 后打开 github.com/features/copilot/plans，选择 Free，再在 VS Code、Visual Studio、JetBrains 或 Xcode 安装相应 Copilot 扩展。",
            "impact": "适合课程编程、调试和小型代理实验；合并代码前应人工检查依赖、许可证、机密和生成结果。",
            "free": "价格为 $0；官方未要求信用卡并列出每月 2,000 次补全；地区、聊天和代理配额、重置细节官方未说明。",
            "category": "免费编程助手",
            "source": {
              "name": "GitHub Copilot 官方定价",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Google Vids 免费生成 Omni 1.2 Flash 视频",
            "summary": "Google Vids 提供 Omni 1.2 Flash：持 Google 账户或 Google Workspace 订阅即可每月免费生成最多三段 15 秒视频。",
            "howTo": "访问 vids.new，登录 Google 账户，在素材或文本提示基础上生成 15 秒视频；超出每月三段或需要更高级用量时以页面提示为准。",
            "impact": "适合课程演示、产品概念短片、静态海报动效和多模态作业；应核对人物、音乐和素材的二次使用权限。",
            "free": "每月最多三段、每段 15 秒，面向 Google 账户或 Workspace 订阅者；地区例外、计量重置和到期日官方未说明。",
            "category": "免费视频生成",
            "source": {
              "name": "Google 官方博客",
              "published": "2026-11-05",
              "url": "https://blog.google/products-and-platforms/products/workspace/omni-1-2-flash-google-vids/"
            }
          },
          {
            "event": "Google AI Studio Gemini API 免费层",
            "summary": "Gemini Developer API 提供免费层，对部分支持模型提供免费输入与输出 Token，并可在 Google AI Studio 创建原型和 API Key。",
            "howTo": "登录 Google AI Studio，打开 API Keys 创建密钥，在提示词界面选择免费层支持的 Gemini 模型并调用官方 SDK 或 HTTP 接口。",
            "impact": "适合提示工程、文本或多模态课程原型、代码脚本和模型对比；上线前需核对所选模型的速率、配额与数据条款。",
            "free": "官方称免费层提供有限模型与免费输入输出 Token；RPM、TPM、每日配额、地区和重置规则官方未统一说明。",
            "category": "免费 API / 原型开发",
            "source": {
              "name": "Google AI Studio 官方定价",
              "published": "官方未说明",
              "url": "https://aistudio.google.com/docs/pricing"
            }
          },
          {
            "event": "Microsoft Copilot 网页与应用入口",
            "summary": "Microsoft Copilot 官方提供网页、桌面和移动入口，可进行聊天、搜索、内容创建和 Microsoft 365 工作流。",
            "howTo": "访问 copilot.com，登录 Microsoft 账户后使用 Chat、Search 和 Create；桌面或移动端可从官方页面下载对应应用。",
            "impact": "适合文献检索起步、文本改写、会议整理和学习资料草稿；涉及作业结论时应保留来源并核对事实。",
            "free": "官方提供可登录使用的入口；精确免费配额、地区、模型、账户资格和到期日官方未统一说明。",
            "category": "免费网页 / 长期应用",
            "source": {
              "name": "Microsoft Copilot 官方页面",
              "published": "官方未说明",
              "url": "https://copilot.com/"
            }
          },
          {
            "event": "Hugging Face Inference Playground 与 Inference Providers",
            "summary": "Hugging Face 提供统一的推理入口和 Playground，可调用开放文本、图像、视频、音频与嵌入模型，并通过一个 Token 路由到多家提供商。",
            "howTo": "打开 huggingface.co/playground 在线测试模型；需要 API 时创建 Hugging Face Token，通过官方 SDK 或 OpenAI-compatible HTTP 接口调用。",
            "impact": "适合比较开放模型、制作课程演示和多模态实验；可先在 Playground 验证，再评估托管推理或本地部署成本。",
            "free": "官方提供 Playground 和服务入口；免费配额、地区、重置规则及各提供商费用官方未统一说明，服务按提供商计费。",
            "category": "免费模型推理入口",
            "source": {
              "name": "Hugging Face 官方文档",
              "published": "官方未说明",
              "url": "https://huggingface.co/docs/inference-providers/index"
            }
          },
          {
            "event": "DeepSeek-R1 开放权重",
            "summary": "DeepSeek 官方在 Hugging Face 发布 R1 与蒸馏模型权重，模型卡标注 MIT License，可下载用于研究、微调和本地推理。",
            "howTo": "打开 DeepSeek-R1 模型卡核对 LICENSE 与资源要求，使用 Transformers、Ollama 或兼容框架加载合适尺寸的权重。",
            "impact": "适合数学推理、代码和自建代理实验；可比较显存、速度和推理质量，并将敏感材料保留在本地。",
            "free": "权重与模型卡公开，License 为 MIT；下载配额、托管推理费用、地区和硬件成本官方未统一说明。",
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
            "title": "It's called '23/5' — and it marks a big change for stocks in the US",
            "source": "NPR",
            "published": "2026-12-06",
            "url": "https://www.npr.org/2026/12/06/nx-s1-6064919/why-23-5-could-redefine-stock-trading-as-we-know-it",
            "readingTime": 9,
            "topic": "economics and business",
            "summary": "文章介绍美国证券交易“23/5”的制度变化：投资者可从周日晚间到周五晚间连续交易23小时，只保留一小时休市。作者先对比传统交易时段与加密和预测市场的全天候竞争，再说明交易所为吸引亚洲和其他地区投资者而延长窗口。文章同时呈现反方证据：超过四分之三受访交易员反对夜间交易，机构投资者担心运营成本和凌晨突发风险，许多人仍预计交易量集中在常规时段。结论并非简单接受或否定改革，而是强调制度变革可能改变参与者和信息披露风险，即便普通401(k)或共同基金持有人的直接影响有限。",
            "reason": [
              "主题涉及金融市场、数字化竞争和全球时区差异，贴近考研英语经济与商业议题。",
              "文章采用制度变化—动机—交易模式—反对意见—普通人的影响的递进结构，适合主旨、例证和态度题。",
              "可能考查 23/5、sea change、after-hours、institutional investors 和 liquidity 等词的语境含义。",
              "短句、转折和引述交替出现，适合训练同义替换、代词指代及观点与证据区分。",
              "写作可借鉴先以新制度建立问题，再用调查和专家引述平衡利弊，避免把可能性写成确定结论。"
            ],
            "vocabulary": [
              {
                "word": "extended hours",
                "phonetic": "/ɪkˈstendɪd ˈaʊərz/",
                "part": "n.",
                "translation": "延长交易时段"
              },
              {
                "word": "sea change",
                "phonetic": "/ˈsiː tʃeɪndʒ/",
                "part": "n.",
                "translation": "巨大变化；根本性改变"
              },
              {
                "word": "off-hours",
                "phonetic": "/ˈɔːf aʊərz/",
                "part": "n.",
                "translation": "交易所正常时段之外的时段"
              },
              {
                "word": "institutional investor",
                "phonetic": "/ˌɪnstɪˈtjuːʃənl ɪnˈvestər/",
                "part": "n.",
                "translation": "机构投资者"
              },
              {
                "word": "liquidity",
                "phonetic": "/lɪˈkwɪdəti/",
                "part": "n.",
                "translation": "流动性"
              },
              {
                "word": "brokerage",
                "phonetic": "/ˈbrəʊkərɪdʒ/",
                "part": "n.",
                "translation": "经纪业务；经纪公司"
              },
              {
                "word": "overseas",
                "phonetic": "/ˌoʊvəˈsiːz/",
                "part": "adj./adv.",
                "translation": "海外的；在海外"
              },
              {
                "word": "portfolio",
                "phonetic": "/pɔːrtˈfoʊlioʊ/",
                "part": "n.",
                "translation": "投资组合"
              },
              {
                "word": "mutual fund",
                "phonetic": "/ˈmjuːtʃuəl fʌnd/",
                "part": "n.",
                "translation": "共同基金"
              },
              {
                "word": "implication",
                "phonetic": "/ˌɪmplɪˈkeɪʃn/",
                "part": "n.",
                "translation": "影响；含义"
              }
            ],
            "sentences": [
              {
                "original": "It is a marked contrast with the current set-up with regular stock trading taking place from 9:30 a.m. to 4 p.m. ET.",
                "analysis": [
                  "主干是 It is a marked contrast，核心是新制度与现行安排形成鲜明对比。",
                  "with引出的介词结构补充对比对象和具体交易时段。",
                  "current set-up是名词短语，指已经存在的交易安排。",
                  "from...to...限定常规交易时间范围。",
                  "句中 marked 具有强调作用，提示制度变化是结构性而非边际调整。"
                ],
                "translation": "这与目前股票交易安排形成鲜明对比：常规交易时间为美国东部时间上午9点30分至下午4点。"
              },
              {
                "original": "Traders do not want to have things going off in the middle of the night and having a portfolio manager calling at 2 a.m.",
                "analysis": [
                  "主干是 Traders do not want to have things，表达交易员的直接反对。",
                  "to have...和having...构成并列不定式与动名词结构，描述夜间突发风险。",
                  "going off在文中指投资组合突然出现剧烈变动。",
                  "in the middle of the night通过时间状语强化时区和工作负担问题。",
                  "引号中的具体场景把抽象风险转为可感知的人际压力。"
                ],
                "translation": "交易员不希望在半夜遇到行情剧变，并被投资组合经理在凌晨2点打电话催问。"
              },
              {
                "original": "Most likely not, because many people are exposed through 401(k)s or mutual funds.",
                "analysis": [
                  "句首Most likely not直接回答是否影响普通人的判断。",
                  "because引导原因从句，说明间接持股是影响有限的依据。",
                  "many people are exposed为被动意义结构，强调持有人并非直接管理交易。",
                  "401(k)s和mutual funds并列列举主要投资渠道。",
                  "句子体现作者对“制度影响巨大”与“普通人直接受影响有限”的区分。"
                ],
                "translation": "很可能没有，因为许多人是通过401(k)或共同基金间接持有股票。"
              }
            ]
          },
          {
            "title": "Australia lags behind Asian trading partners in electrification, report finds",
            "source": "The Guardian",
            "published": "2026-12-06",
            "url": "https://www.theguardian.com/environment/2026/dec/07/australia-lags-behind-asian-trading-partners-electrification",
            "readingTime": 10,
            "topic": "environment and economics",
            "summary": "WWF-Australia 报告指出，九个主要亚洲客户国自2010年以来电气化程度上升2.5%至13.9%，澳大利亚仅增长0.7%；澳洲对煤炭、天然气和进口液体燃料的依赖可能使经济和家庭暴露于出口萎缩、油价与气候成本。文章界定电气化为用电力替代直接燃烧化石燃料，并引用能源部长和专家说明其对减排与产业转型的作用。文章也承认改革涉及基础设施、产业结构和消费者成本：澳大利亚仍有大量终端能源来自煤、气和石油，若不提前发展清洁出口产业和新产业，化石燃料需求下降可能形成滞留资产。结论是澳大利亚并非缺乏技术选择，而是缺乏足够快的政策和市场转型。",
            "reason": [
              "主题涉及气候政策、贸易结构和能源转型，贴近考研英语环境、经济议题。",
              "文章采用问题发现—概念界定—数据证据—专家分析—政策后果的清晰结构。",
              "可能考查 electrification、stranded assets、volatile、liquefied natural gas 和 fossil fuel exposure 等词的语境含义。",
              "数字、因果和主语转换较多，适合主旨归纳、数据匹配和长句切分训练。",
              "写作可借鉴用数据对比建立差距，再用专家和政策目标限定解决方案。"
            ],
            "vocabulary": [
              {
                "word": "electrification",
                "phonetic": "/ɪˌlektrɪfɪˈkeɪʃn/",
                "part": "n.",
                "translation": "电气化；以电力替代直接燃料"
              },
              {
                "word": "fossil fuel",
                "phonetic": "/ˈfɒsl ˈfjuːəl/",
                "part": "n.",
                "translation": "化石燃料"
              },
              {
                "word": "stranded asset",
                "phonetic": "/ˈstrændɪd ˈæset/",
                "part": "n.",
                "translation": "搁浅资产；价值可能长期下降的资产"
              },
              {
                "word": "liquefied natural gas",
                "phonetic": "/ˈlɪkwɪfaɪd ˈnætʃərəl gæs/",
                "part": "n.",
                "translation": "液化天然气"
              },
              {
                "word": "export exposure",
                "phonetic": "/ˈekspɔːrt ɪkˈspoʊʒər/",
                "part": "n.",
                "translation": "出口敞口；对出口萎缩的承受风险"
              },
              {
                "word": "volatile",
                "phonetic": "/ˈvɒlətaɪl/",
                "part": "adj.",
                "translation": "多变的；不稳定的"
              },
              {
                "word": "structural shift",
                "phonetic": "/ˈstrʌktʃərəl ʃɪft/",
                "part": "n.",
                "translation": "结构性转变"
              },
              {
                "word": "renewable energy",
                "phonetic": "/rɪˈnjuːəbl ˈenədʒi/",
                "part": "n.",
                "translation": "可再生能源"
              },
              {
                "word": "trade partner",
                "phonetic": "/treɪd ˈpɑːtnər/",
                "part": "n.",
                "translation": "贸易伙伴"
              },
              {
                "word": "domestic source",
                "phonetic": "/dəˈmestɪk sɔːrs/",
                "part": "n.",
                "translation": "国内能源来源"
              }
            ],
            "sentences": [
              {
                "original": "Electrification means converting homes, devices, vehicles and industries to run on electricity instead of directly burning fossil fuels.",
                "analysis": [
                  "主干是 Electrification means converting，句子对核心概念进行定义。",
                  "homes、devices、vehicles和industries构成范围并列，说明电气化覆盖面。",
                  "to run on electricity是不定式目的或方式，解释转换后的使用方式。",
                  "instead of直接燃烧...形成替代关系，突出低碳方向。",
                  "句子用instead of建立概念上的反差，适合解释性写作。"
                ],
                "translation": "电气化指把家庭、设备、交通工具和工业改为使用电力，而不是直接燃烧化石燃料。"
              },
              {
                "original": "It could leave Australia’s economy exposed if the country had not developed clean export industries and demand for fossil fuels fell more rapidly than expected.",
                "analysis": [
                  "主句It could leave...exposed使用could表达情态和不确定性。",
                  "if引导反事实或假设条件，说明经济暴露的前提。",
                  "had not developed clean export industries是过去完成时，强调应对产业滞后。",
                  "and连接第二个条件：化石燃料需求下降快于预期。",
                  "句子以条件因果逻辑说明政策滞后可能带来的经济风险。"
                ],
                "translation": "如果澳大利亚未能发展清洁出口产业，而化石燃料需求下降速度快于预期，该国经济可能因此暴露于风险之中。"
              },
              {
                "original": "Slowing the transition to a clean economy isn’t the cautious choice. It will leave Australia more exposed to volatile fossil fuel prices, stranded assets and the accelerating costs of climate change.",
                "analysis": [
                  "第一句否定 slowing the transition 是谨慎选择，形成观点反驳。",
                  "the cautious choice中cautious一词被直接否定，针对反对放慢转型的立场。",
                  "第二句由It指代放慢转型这一行为。",
                  "volatile prices、stranded assets和climate costs是并列风险。",
                  "两个句子形成“否定表面谨慎—揭示真实风险”的论证结构。"
                ],
                "translation": "放慢向清洁经济转型并不是审慎的选择；这会让澳大利亚更易受到化石燃料价格波动、搁浅资产和不断上升的气候成本影响。"
              }
            ]
          },
          {
            "title": "Why reading to kids can boost their life chances",
            "source": "BBC News",
            "published": "2026-12-07",
            "url": "https://www.bbc.co.uk/news/articles/cq9vwj3ex9d0o",
            "readingTime": 8,
            "topic": "education and health",
            "summary": "BBC 报道指出，亲子阅读不仅能促进幼儿语言和社交发展，还可能改善学校准备、心理健康和家庭关系，并最终影响儿童长期健康和机会。文章以利物浦低收入地区的“Tell Me A Story”项目为例，说明图书馆、NHS、地方政府和慈善机构如何为家长提供阅读支持。报告中的健康不平等数据表明贫富地区男女性预期寿命差距均在扩大，专家因此把阅读放入更大的“健康社会决定因素”框架，而不是把它视为孤立技巧。文章承认时间和育儿压力是真实障碍，但也提供低门槛做法：即使没有文字、只描述图片或讲述故事，也能建立常规。结论是早期阅读应作为公共卫生和教育公平的长期投资，而非个人家庭能力的单一考试。",
            "reason": [
              "主题涉及教育公平、儿童健康和公共政策，贴近考研英语教育与社会议题。",
              "文章采用个案—机制—数据—公共政策—可行建议的完整论证结构。",
              "可能考查 life chances、social determinants of health、school readiness 和 inequality 等词的语境含义。",
              "观点、例证、数字和专家引述并存，适合细节定位及态度推断训练。",
              "写作可借鉴用个人故事建立具体性，再把个案提升为公共政策论据。"
            ],
            "vocabulary": [
              {
                "word": "life chances",
                "phonetic": "/laɪf ˈtʃænsɪz/",
                "part": "n.",
                "translation": "人生机会；一生的成功或发展机会"
              },
              {
                "word": "school readiness",
                "phonetic": "/skuːl ˈredɪnəs/",
                "part": "n.",
                "translation": "入学准备状态"
              },
              {
                "word": "social development",
                "phonetic": "/ˈsoʊʃl dɪˈvelopmənt/",
                "part": "n.",
                "translation": "社会性发展"
              },
              {
                "word": "health inequality",
                "phonetic": "/helθ ˌɪnɪˈkwɒləti/",
                "part": "n.",
                "translation": "健康不平等"
              },
              {
                "word": "social determinant",
                "phonetic": "/ˈsoʊʃl dɪˈtɜːmɪnənt/",
                "part": "n.",
                "translation": "社会决定因素"
              },
              {
                "word": "life expectancy",
                "phonetic": "/laɪf ɪkˈspektənsi/",
                "part": "n.",
                "translation": "预期寿命"
              },
              {
                "word": "well-established",
                "phonetic": "/ˌwel ɪˈstæblɪʃt/",
                "part": "adj.",
                "translation": "已得到充分证实的"
              },
              {
                "word": "juggle",
                "phonetic": "/ˈdʒʌgl/",
                "part": "v.",
                "translation": "同时应付；兼顾"
              },
              {
                "word": "intervention",
                "phonetic": "/ˌɪntərˈvenʃn/",
                "part": "n.",
                "translation": "干预；介入措施"
              },
              {
                "word": "bond",
                "phonetic": "/bɒnd/",
                "part": "n.",
                "translation": "亲密关系；纽带"
              }
            ],
            "sentences": [
              {
                "original": "And it is not just their language and reading skills that improve, their social development, school readiness, mental health and family relationships all benefit.",
                "analysis": [
                  "主干由 not just...that improve引出一系列否定强调结构。",
                  "冒号?文中逗号前先列语言与阅读，再列其他收益。",
                  "their指向幼儿；all benefit是并列主语后的共同谓语。",
                  "句式体现作者从狭窄技能向全面发展转移论证。",
                  "整体具有递进功能，是文章的核心益处陈述。"
                ],
                "translation": "不仅语言和阅读能力会提高，社交发展、入学准备、心理健康和家庭关系也都会受益。"
              },
              {
                "original": "These are what health experts call the social determinants of health and they all play a crucial role in how healthy we are as a nation.",
                "analysis": [
                  "主干是 These are what...，采用what引导名词性从句解释概念。",
                  "social determinants of health是文章的公共卫生理论框架。",
                  "and they all play引出社会因素对国家健康的集合性作用。",
                  "crucial role和as a nation分别强调程度和群体范围。",
                  "句子把个体育儿实践提升为宏观健康政策问题。"
                ],
                "translation": "健康专家称这些因素为健康的社会决定因素，它们都在塑造一个国家的整体健康状况中发挥关键作用。"
              },
              {
                "original": "It does not matter how much you do. Even if it is a tiny, small book with no words, it is still helping them develop more knowledge of everything in the world.",
                "analysis": [
                  "第一句用it does not matter否定阅读量的绝对门槛。",
                  "how much you do是名词从句作matter的宾语。",
                  "Even if引导让步，说明极小的阅读形式仍有价值。",
                  "it指代阅读行为或亲子读物。",
                  "句末still helping体现即使门槛很低仍能持续产生作用。"
                ],
                "translation": "你做多少并不重要。即使只是一本没有文字的小书，也仍在帮助孩子认识整个世界。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-12-06",
      "status": "ready",
      "ai": {
        "intro": "今日聚焦三项可执行的 AI 与开发更新，以及经官方页面复核仍可领取或使用的免费资源；未写明的价格、地区和配额保持标注为官方未说明。",
        "updates": [
          {
            "event": "OpenAI 将 Dots 的可用范围扩大到 Plus 和新地区",
            "summary": "OpenAI 宣布 Dots 在 Plus、Pro、Business 与 Enterprise 等计划间扩展：Plus 用户可在全球使用，欧洲经济区、英国和瑞士用户获得更多计划支持；同时新增任务活动视图、移动端入口与经审批的支付、登录操作。",
            "howTo": "登录 chatgpt.com/dots/start 试用或创建 Dot；在 ChatGPT 的工作区或移动端入口启用；连接邮箱、日历等应用前逐项审批权限，重要操作仍需用户确认。",
            "impact": "学生可让 Dot 代办课程日程、文件整理、求职跟进和重复表格工作，但在交易、付款或发送邮件前应保留人工确认步骤。",
            "free": "Dots 对 Plus、Pro、Business 和 Enterprise 的具体资格已列出；是否面向免费版、各计划配额、地区例外及使用期限官方未统一说明。",
            "category": "产品更新 / 代理助手",
            "source": {
              "name": "OpenAI 官方博客",
              "published": "2026-12-02",
              "url": "https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/"
            }
          },
          {
            "event": "Google 发布 Gemini 4 Live 与 Live Translate",
            "summary": "Google 发布 Gemini 4 Live 和 Gemini 4 Live Translate：前者更快、支持复杂工具调用、自定义声音与实时视觉，后者面向 70 多种语言的实时语音翻译并改善回声抑制。",
            "howTo": "在 Google AI Studio 的 Live 页面或 Gemini Live API 选择 Gemini 4 Live；开发者可调用语音、翻译、视觉和声音配置；Gemini 4 Live 已进入 Gemini app 和部分实验入口，Live Translate 正在 Google Translate 与 Google Meet 中推出。",
            "impact": "适合口语练习、跨语言远程会议、实时字幕和有声资料整理；学生可先用短对话测试延迟、翻译准确度和声音设置，再决定是否接入课程项目。",
            "free": "官方未说明具体免费配额、地区、API 计费、Google Workspace 资格或模型何时全量上线；使用页面会随所选版本和账户展示可用性。",
            "category": "模型发布 / 实时语音",
            "source": {
              "name": "Google AI 官方博客",
              "published": "2026-12-02",
              "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/"
            }
          },
          {
            "event": "GitHub Copilot Code Review 新增依赖风险扫描",
            "summary": "GitHub 在 Copilot Code Review 公测中增加依赖漏洞和许可证合规扫描：拉取请求新增或更新包时，可标出已审核的漏洞、严重度、首个修复版本以及不在常用许可名单内的许可证。",
            "howTo": "打开仓库或组织 Settings，进入 Copilot 的 Code review，分别开启 Dependency vulnerabilities 和 License compliance；提交拉取请求后查看 Copilot 的行内评论并核对首个修复版本。",
            "impact": "学生和开源贡献者可在合并前发现高风险依赖及许可证冲突，减少盲目接受自动生成依赖的概率；仍需人工核对建议与项目约束。",
            "free": "该功能面向 Pro、Pro+、Max、Business 和 Enterprise，使用会增加 AI credits；公测地区、配额、何时正式发布和具体价格官方未说明。",
            "category": "开发工具 / 代码审查",
            "source": {
              "name": "GitHub Changelog",
              "published": "2026-12-03",
              "url": "https://blog.github.com/changelog/2026-12-03-copilot-code-review-dependency-scans/"
            }
          }
        ],
        "deals": [
          {
            "event": "GitHub Copilot Free",
            "summary": "GitHub 官方定价页提供无需信用卡的 Copilot Free，可在 GitHub、VS Code、Visual Studio、JetBrains 等环境使用基础代码补全和代理功能。",
            "howTo": "登录 GitHub，打开 github.com/features/copilot/plans，选择 Free 并按提示安装 VS Code、JetBrains 或其他支持的扩展。",
            "impact": "适合课程编程、调试和小型代理实验；合并代码前应人工检查依赖、许可证和仓库机密。",
            "free": "$0、无需信用卡；官方列出每月 2,000 次补全、有限聊天和代理使用，以及相应模型；地区、重置细节及更多配额官方未统一说明。",
            "category": "免费编程助手",
            "source": {
              "name": "GitHub Copilot 官方定价",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Microsoft Copilot Web/App 免费入口",
            "summary": "Microsoft Copilot 提供网页、桌面和移动入口，可进行聊天、搜索和内容创建；官方页面将基础体验与 Microsoft 365 付费能力区分。",
            "howTo": "访问 copilot.microsoft.com 或下载官方 Windows、macOS、iOS、Android 应用；登录 Microsoft 账户后使用 Chat、Search 和 Create。",
            "impact": "适合课程资料检索、文本改写、日程和文档草稿；涉及作业与考试时应保留原始来源并核对事实。",
            "free": "官方提供可用的登录体验，但免费版精确配额、地区、模型和计费限制官方未统一说明；Microsoft 365 计划另行收费。",
            "category": "免费网页 / 长期应用",
            "source": {
              "name": "Microsoft Copilot 官方页面",
              "published": "官方未说明",
              "url": "https://copilot.microsoft.com/"
            }
          },
          {
            "event": "Google AI Studio Gemini API 免费层",
            "summary": "Google AI Studio 为部分 Gemini 模型提供免费原型访问，含免费输入和输出 Token，并可直接在控制台创建 API Key。",
            "howTo": "登录 AI Studio，打开 Gemini Developer API 定价页选择 Free tier 支持的模型，创建 API Key 后在提示词、代码或多模态应用中测试。",
            "impact": "适合提示工程、课题文本生成、代码原型和模型对比；上线前应核对所选模型的速率、配额与数据政策。",
            "free": "免费模型的输入和输出不收费；具体 RPM、TPM、每日配额、地区和重置规则官方未统一说明，部分高级模型不在免费层。",
            "category": "免费 API / 原型开发",
            "source": {
              "name": "Google AI Studio 官方定价",
              "published": "官方未说明",
              "url": "https://aistudio.google.com/docs/pricing"
            }
          },
          {
            "event": "Notion Education",
            "summary": "Notion 为学生提供免费的学习与协作空间，可用模板管理课表、作业、俱乐部和作品集。",
            "howTo": "访问 notion.com/product/notion-for-education，选择 Get Notion free，并按学校认证或学生资格提示注册。",
            "impact": "适合论文资料库、课程笔记、社团协作和个人作品集；可把文献、任务和截止日期集中在一个工作区。",
            "free": "官方提供学生与教育工作区入口；精确资格、地区例外、配额和到期日官方未统一说明。",
            "category": "学生教育 / 知识管理",
            "source": {
              "name": "Notion 官方 Education 页面",
              "published": "官方未说明",
              "url": "https://www.notion.com/product/notion-for-education"
            }
          },
          {
            "event": "Hugging Face 推理提供商与 Playground",
            "summary": "Hugging Face 官方提供 Inference Providers 和 Playground，可用一个账户试用数千个文本、图像、视频与语音模型，并按需接入开放 API。",
            "howTo": "在 huggingface.co/playground 测试模型；需要 API 时创建 fine-grained token，在官方 SDK 或 OpenAI-compatible HTTP 调用中选择 provider。",
            "impact": "适合比较开放模型、制作课程演示和多模态实验；可先在 Playground 验证，再评估本地部署或托管成本。",
            "free": "官方提供 Playground；具体免费额度、provider 费用、地区、重置规则和每模型配额官方未统一说明，计算与推理可能按 provider 单独计费。",
            "category": "免费模型推理入口",
            "source": {
              "name": "Hugging Face 官方文档",
              "published": "官方未说明",
              "url": "https://huggingface.co/docs/inference-providers/index"
            }
          },
          {
            "event": "DeepSeek-R1 开放权重",
            "summary": "DeepSeek-R1 与多个蒸馏模型在 Hugging Face 提供可下载权重，官方模型卡标注 MIT License，可用于研究、微调或本地推理。",
            "howTo": "打开 DeepSeek-R1 模型卡核对 LICENSE、硬件要求和使用建议；用 Transformers、Ollama 或兼容推理框架加载合适版本。",
            "impact": "适合数学推理、代码和自建代理实验；可比较显存、速度和推理质量，同时保留本地数据。",
            "free": "权重和模型卡为公开资源，许可证为 MIT；下载配额、托管推理费用、地区和硬件成本官方未统一说明。",
            "category": "开放权重 / 本地部署",
            "source": {
              "name": "Hugging Face - deepseek-ai",
              "published": "官方未说明",
              "url": "https://huggingface.co/deepseek-ai/DeepSeek-R1"
            }
          },
          {
            "event": "GitHub Student Developer Pack",
            "summary": "GitHub Education 将 Copilot、云、开发工具、课程资源和认证等合作权益聚合成 Student Developer Pack，并要求完成学生资格认证。",
            "howTo": "登录 education.github.com/pack，选择 Sign up for Student Developer Pack，完成学校或学生身份验证后逐项领取合作优惠。",
            "impact": "适合低成本搭建课程项目、部署演示、学习云开发和准备认证；可集中查看可用合作权益及领取入口。",
            "free": "面向认证学生；每项权益的额度、地区、到期日、续期资格和领取条件官方未统一说明。",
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
            "title": "The battle to boost children's speaking skills in the age of screens",
            "source": "BBC News",
            "published": "2026-12-06",
            "url": "https://www.bbc.co.uk/news/articles/ck987pe8y623o",
            "readingTime": 9,
            "topic": "education",
            "summary": "文章围绕英国新课程改革中的“口头表达能力（oracy）”展开，讨论屏幕、社交媒体、疫情停课和学校评估如何共同影响儿童的说听能力。政府计划把或acy目标纳入各学科，并在六年级评估口语水平；支持者认为结构化谈话、演讲比赛和家庭讨论能重建课堂中的表达与倾听习惯。文章也呈现分歧：社交视频既能训练呈现意识，又可能让儿童追求完美、规避失败；学校会议既能培养参与感，也可能变成高压问责。专家提醒，不同形式的屏幕互动并非全然有害，关键在于是否具有双向、动态和反思性。结论不是简单否定技术，而是主张把或acy置于课程和具体课堂活动中，同时避免把它转化为一种过早、粗暴的考试压力。",
            "reason": [
              "主题属于教育公平、课程改革和数字时代学习，贴近考研英语教育、社会与技术议题。",
              "文章采用政策主张—支持案例—专家反对—政府回应的多方结构，适合主旨、观点和态度题。",
              "可能考查 oracy、resilience、high-stakes、interactive 和 polarised 等词的语境含义，以及代词和转折逻辑。",
              "具体词汇与句式兼顾抽象教育概念和日常场景，有助于摘要、同义替换和段落衔接训练。",
              "写作可借鉴“承认技术积极作用，再指出实施风险，最后以证据限定结论”的平衡论证。"
            ],
            "vocabulary": [
              {
                "word": "oracy",
                "phonetic": "/ˈɔːrəsi/",
                "part": "n.",
                "translation": "口头表达与倾听能力"
              },
              {
                "word": "reform",
                "phonetic": "/rɪˈfɔːm/",
                "part": "n.",
                "translation": "改革；改良"
              },
              {
                "word": "controversially",
                "phonetic": "/ˌkɒntrəˈvɜːʃəli/",
                "part": "adv.",
                "translation": "有争议地"
              },
              {
                "word": "rehearse",
                "phonetic": "/rɪˈhɜːs/",
                "part": "v.",
                "translation": "排练；反复练习"
              },
              {
                "word": "resilience",
                "phonetic": "/rɪˈzɪliəns/",
                "part": "n.",
                "translation": "恢复力；抗压能力"
              },
              {
                "word": "polarised",
                "phonetic": "/ˈpəʊləraɪzd/",
                "part": "adj.",
                "translation": "两极化的；分化的"
              },
              {
                "word": "interactive",
                "phonetic": "/ˌɪntərˈæktɪv/",
                "part": "adj.",
                "translation": "互动的；交互式的"
              },
              {
                "word": "emphasis",
                "phonetic": "/ˈemfəəsɪs/",
                "part": "n.",
                "translation": "强调；重点"
              },
              {
                "word": "accountability",
                "phonetic": "/əˌkaʊntəˈbɪləti/",
                "part": "n.",
                "translation": "问责制；责任制"
              },
              {
                "word": "disruption",
                "phonetic": "/dɪsˈrʌpʃn/",
                "part": "n.",
                "translation": "中断；扰乱"
              }
            ],
            "sentences": [
              {
                "original": "The ability to communicate through speaking and listening - known as oracy - is a key feature in plans to reform what's taught in England's schools.",
                "analysis": [
                  "主干是 The ability is a key feature，核心是口语能力被列为改革重点。",
                  "through speaking and listening限定 ability 的实现方式。",
                  "known as oracy 是补充性过去分词短语，解释专业术语。",
                  "in plans to reform what's taught 为名词 plans 的目的和范围后置修饰。",
                  "整体句通过破折号插入定义，体现正式解释与政策表述。"
                ],
                "translation": "通过说与听进行交流的能力——即口头表达与倾听能力——是改革英格兰学校教学内容计划中的一个关键特征。"
              },
              {
                "original": "Taking part in a school play is better for their communication skills than making TikTok videos, she says, because there is a greater chance to fail.",
                "analysis": [
                  "主句比较 school play 与 making TikTok videos 对沟通能力的效果。",
                  "Taking part in a school play 是动名词主语，后接be better。",
                  "she says插入句中，表明这是引述而非作者直接判断。",
                  "because 引导原因从句，解释失败机会带来的学习价值。",
                  "greater chance to fail 将风险暴露和技能成长相联系。"
                ],
                "translation": "她说，参加学校话剧演出比制作抖音视频更有利于沟通技巧，因为话剧中有更大的失败机会。"
              },
              {
                "original": "The ability to come together and hash things out is something that isn't happening naturally.",
                "analysis": [
                  "主干是 The ability is something，强调共同讨论能力的缺失。",
                  "come together and hash things out 是并列动词短语，前者重聚合后者重深入讨论。",
                  "that isn't happening naturally 是关系从句，修饰先行项 something。",
                  "否定结构将现象描述为并非自然发生，而需刻意培养。",
                  "句子承接前文算法与社会分化，形成因果式批评。"
                ],
                "translation": "聚在一起、把事情讨论清楚的能力似乎并没有自然形成。"
              }
            ]
          },
          {
            "title": "Do you need a back-up bank account? Why millions of people already have one",
            "source": "BBC News",
            "published": "2026-12-06",
            "url": "https://www.bbc.co.uk/news/articles/c6174zezjlvzo",
            "readingTime": 7,
            "topic": "economics and personal finance",
            "summary": "文章以越来越多人持有多个银行账户为切入点，既解释预算管理和家庭财务分离的收益，也讨论备用账户在网络攻击或系统故障中的作用。调查数据表明近一半25至64岁的英国成年人拥有不止一个活期账户，而受访者分别通过固定支出账户、弹性支出账户和储蓄账户实现精细预算。专家强调，第二账户只有在余额充足并能通过借记卡等方式正常使用时才是真正的后备方案，单纯开户并不能消除系统性风险。文章没有把多账户化约为唯一优解：有的受访者认为账户越少越易控，传统银行和线上银行的组合也能兼顾人工服务与数字工具。整体结论是，账户数量应服从个人预算复杂度、应急需求和操作纪律，而不是盲目跟随趋势。",
            "reason": [
              "主题涉及个人理财、银行风险和数字基础设施，贴近考研英语经济与社会议题。",
              "文章采用数据引入—个案—专家建议—反对意见的结构，适合细节题、例证题和态度题。",
              "可能考查 account、outage、budget、resilience、fixed costs 和 variable spending 的语境含义。",
              "词汇兼有金融术语、日常理财表达和抽象风险词，有利于长难句和同义替换训练。",
              "写作可借鉴用数据与个案建立真实性，再用专家限定句避免绝对结论。"
            ],
            "vocabulary": [
              {
                "word": "current account",
                "phonetic": "/ˈkʌrənt əˈkaʊnt/",
                "part": "n.",
                "translation": "活期账户"
              },
              {
                "word": "fixed costs",
                "phonetic": "/fɪkst kɒsts/",
                "part": "n.",
                "translation": "固定支出"
              },
              {
                "word": "variable spending",
                "phonetic": "/ˈveəriəbl ˈspendɪŋ/",
                "part": "n.",
                "translation": "弹性支出"
              },
              {
                "word": "back-up",
                "phonetic": "/ˈbæk ʌp/",
                "part": "n.",
                "translation": "备用方案；后备账户"
              },
              {
                "word": "outage",
                "phonetic": "/ˈaʊtɪdʒ/",
                "part": "n.",
                "translation": "停机；中断"
              },
              {
                "word": "discipline",
                "phonetic": "/ˈdɪsəplɪn/",
                "part": "n.",
                "translation": "自律；遵守规则"
              },
              {
                "word": "guilt-free",
                "phonetic": "/ˈgɪlt friː/",
                "part": "adj.",
                "translation": "不用内疚地支配的"
              },
              {
                "word": "overdraft",
                "phonetic": "/ˈoʊvədrɑːft/",
                "part": "n.",
                "translation": "透支额度"
              },
              {
                "word": "easy-access",
                "phonetic": "/ˌiːzi ˈækses/",
                "part": "adj.",
                "translation": "随时可取用的"
              },
              {
                "word": "cyber-attack",
                "phonetic": "/ˈsaɪbə rəˌtæk/",
                "part": "n.",
                "translation": "网络攻击"
              }
            ],
            "sentences": [
              {
                "original": "Almost half (49%) of UK adults aged 25 to 64 have more than one current account, according to research from Kroo Bank.",
                "analysis": [
                  "主干是 Almost half have more than one current account，数据是论证核心。",
                  "括号内49%具体化 almost half，增强信息精度。",
                  "of UK adults aged 25 to 64限定统计人群的年龄范围。",
                  "according to research from Kroo Bank指出数据来源。",
                  "句子的功能是用调查数据建立“多账户已相当普遍”的事实。"
                ],
                "translation": "根据Kroo银行的研究，近一半（49%）25至64岁的英国成年人拥有一个以上的活期账户。"
              },
              {
                "original": "A second current account with a different bank can provide another way to access money if your main provider experiences an outage, but simply opening one isn't enough.",
                "analysis": [
                  "主句说明不同银行的第二账户可能提供备用资金渠道。",
                  "with a different bank限定账户的关键特征。",
                  "if引导条件从句，说明只有在主账户发生故障时备用账户才发挥作用。",
                  "but引出转折，否定单纯开户即可解决风险的看法。",
                  "句子体现由资源手段到实际可用条件的逻辑收紧。"
                ],
                "translation": "如果主要银行账户服务中断，在另一家银行开设第二个活期账户可能提供另一种取款途径，但仅仅开户是不够的。"
              },
              {
                "original": "The important thing is to think about what would work for you if you couldn't access your usual account, whether that's a second account, some emergency cash or another back-up.",
                "analysis": [
                  "主干是 The important thing is to think about，核心是个性化应急准备。",
                  "what would work for you 是固定think about后的宾语从句。",
                  "if引导假设条件，强调账户不可用时的情境。",
                  "whether引出的并列选项说明解决方案不只有第二账户。",
                  "句子通过多选项将结论从产品选择转向用户需求。"
                ],
                "translation": "重要的是设想如果无法使用平时的账户，什么方案对你有效，无论是第二个账户、一些应急现金还是其他备用方式。"
              }
            ]
          },
          {
            "title": "China’s electric vehicle price war is coming to Britain, Geely boss says",
            "source": "The Guardian",
            "published": "2026-12-05",
            "url": "https://www.theguardian.com/business/2026/dec/05/china-electric-vehicle-price-war-coming-to-uk-geely-boss-says",
            "readingTime": 8,
            "topic": "business and economics",
            "summary": "文章分析中国新能源汽车制造商为何可能把国内激烈的价格竞争带入英国市场。吉利汽车英国负责人认为，新品牌为了争夺份额会采用更激进的定价，而英国没有欧盟和美国那样的高额关税，且是一个富裕且正在成长的市场。中国品牌在英国已占到三分之一季度销量左右，过剩产能和国内的内卷式竞争为出口提供了动力；不过嘉年华、残值和融资条件可能限制大规模降价。文章以高折扣的比亚迪和持相反看法的奇瑞、Xpeng为例，说明市场结果取决于定价是否能维持产品残值和经销商收益。结论是英国消费者可能获得更低价格和更多选择，但这种乐观仍受品牌定位、二手车价值及长期市场策略制约。",
            "reason": [
              "主题属于中英贸易、汽车市场和消费经济，贴近考研英语商业与经济议题。",
              "文章采用行业观点—市场数据—反方证据—后果预测的递进结构，适合主旨、态度和例证题。",
              "可能考查 overcapacity、undercut、residual value、trepidation 和 outlet 等词的语境含义。",
              "中英对比、数字和因果连接可用于推断市场趋势及人物观点。",
              "写作可借鉴先陈述预测，再用互相冲突的数据和公司观点限制结论。"
            ],
            "vocabulary": [
              {
                "word": "overcapacity",
                "phonetic": "/ˌoʊvə kəˈpæsəti/",
                "part": "n.",
                "translation": "产能过剩"
              },
              {
                "word": "trepidation",
                "phonetic": "/ˌtrepɪˈdeɪʃn/",
                "part": "n.",
                "translation": "惶恐；不安"
              },
              {
                "word": "undercut",
                "phonetic": "/ˌʌndərˈkʌt/",
                "part": "v.",
                "translation": "削价竞争；低于对手定价"
              },
              {
                "word": "residual value",
                "phonetic": "/rɪˈzɪdjuəl ˈvæljuː/",
                "part": "n.",
                "translation": "残值；二手保值价值"
              },
              {
                "word": "outlet",
                "phonetic": "/ˈaʊtlɛt/",
                "part": "n.",
                "translation": "销售出口；出路"
              },
              {
                "word": "intense competition",
                "phonetic": "/ɪnˈtens ˌkɒmpəˈtɪʃn/",
                "part": "n.",
                "translation": "激烈竞争"
              },
              {
                "word": "market share",
                "phonetic": "/ˈmɑːrkɪt ʃer/",
                "part": "n.",
                "translation": "市场份额"
              },
              {
                "word": "aggressive",
                "phonetic": "/əˈgresɪv/",
                "part": "adj.",
                "translation": "激进的；具有进攻性的"
              },
              {
                "word": "infrastructure",
                "phonetic": "/ˈɪnfrəstrʌktʃər/",
                "part": "n.",
                "translation": "基础设施"
              },
              {
                "word": "accelerate",
                "phonetic": "/əkˈseləreɪt/",
                "part": "v.",
                "translation": "加速"
              }
            ],
            "sentences": [
              {
                "original": "New Chinese entrants to the British car market could prompt manufacturers to drop prices, as they export their home country’s brutal electric vehicle price war.",
                "analysis": [
                  "主干是 entrants could prompt manufacturers to drop prices，表达可能性而非确定结果。",
                  "New Chinese entrants限定主体为新进入英国市场的汽车品牌。",
                  "prompt...to drop prices是因果型结构，说明竞争压力可能带来的降价行为。",
                  "as引导原因，指出降价压力源于国内激烈竞争向海外的输出。",
                  "brutal electric vehicle price war是作者对国内竞争强度的定性。"
                ],
                "translation": "新的中国品牌进入英国汽车市场，可能促使制造商降价，因为它们正将本国激烈的电动汽车价格战带到海外。"
              },
              {
                "original": "The UK is attractive for Chinese exporters because it is one of the wealthiest car markets in the world and has not imposed steep tariffs.",
                "analysis": [
                  "主句用 is attractive for 判断英国对出口商的吸引力。",
                  "because引出两个并列原因：市场富裕和关税较低。",
                  "one of the wealthiest car markets是范围比较结构。",
                  "steep tariffs表示高额或大幅关税，与欧盟和美国形成隐含对比。",
                  "句子解释市场进入动机，而非直接预测降价幅度。"
                ],
                "translation": "英国对中国出口商具有吸引力，因为这里是世界上最富有的汽车市场之一，而且没有征收高额关税。"
              },
              {
                "original": "Residual values are very important, especially here, Lan said, adding that lowering prices would be very damaging for them.",
                "analysis": [
                  "主句采用说话人Lan引导结构，表达他对残值的判断。",
                  "Residual values在句首突出汽车保值能力这一论证核心。",
                  "very important和especially here通过强调程度加强地域针对性。",
                  "adding that引出补充原因，说明降价可能损害品牌利益。",
                  "direct speech形式呈现反对价格战的观点。"
                ],
                "translation": "兰表示，残值非常重要，尤其是在这里，并补充说降价对他们而言会造成很大伤害。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-12-05",
      "status": "ready",
      "ai": {
        "intro": "今日聚焦可直接尝试的 Gemini API 与 GitHub Copilot 更新，以及仍可领取或使用的免费 AI 学习资源；额度、地区和账户限制均以官方页面为准。",
        "updates": [
          {
            "event": "Gemini API 可在对话中途更换系统指令或工具",
            "summary": "Google 将 Gemini API 的 mid-conversation system instructions 和工具更新开放预览：开发者可在长会话中改变规则、权限或可用工具，而无需废弃此前缓存；工具更新会保留到下一次显式覆盖。官方称该能力由 Interactions API 提供。",
            "howTo": "在 Interactions API 中使用 previous_interaction_id 保持同一多轮会话，在后续请求传入新的 system_instruction 或完整 tools 声明；可先在 Google AI Studio 创建原型，再调用官方 Gemini API。",
            "impact": "学生可制作会随任务阶段切换角色、权限和工具的课程研究代理；例如先检索资料，再切换为仅引用原文并禁止联网的写作复核模式。",
            "free": "官方未设单独费用，系统指令的相关 Token 按所选模型标准输入费率计费，符合条件的早期交互仍可享缓存费率；预览地区、配额、账户资格和到期日官方未说明。",
            "category": "开发工具 / API",
            "source": {
              "name": "Google Developer Blog",
              "published": "2026-12-03",
              "url": "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates/"
            }
          },
          {
            "event": "VS Code 中的 GitHub Copilot 代理能力扩展",
            "summary": "GitHub 总结了 VS Code 2026 年 11 月的 Copilot 更新：集成浏览器可预览远程工作区并让代理操作已有登录会话；Agents 窗口支持收件箱、并行会话、独立聊天窗口和远程环境管理。",
            "howTo": "在最新版 VS Code 安装或更新 GitHub Copilot Chat，开启 Browser Use、Agents window 或 chat window 的预览设置；远程开发可在 SSH、WSL 或 Dev Containers 环境中继续代理任务。",
            "impact": "学生可让代理同时跟踪文档、浏览器操作和远程课程项目，在本机或实验容器中复现测试；涉及密码、文件和外部网站时仍需逐项审批。",
            "free": "官方未说明这些预览功能是否计入 Copilot 免费额度、地区、配额或何时转为正式版；账户计划和管理员策略官方未统一说明。",
            "category": "开发工具 / 代理",
            "source": {
              "name": "GitHub Changelog",
              "published": "2026-12-04",
              "url": "https://blog.github.com/changelog/2026-12-04-github-copilot-in-visual-studio-code-november-2026-releases/"
            }
          },
          {
            "event": "Copilot 用量 API 增加逐用户 Pull Request 活动",
            "summary": "GitHub Copilot usage metrics API 的企业、组织用户级 1 天和 28 天报告新增拉取请求活动指标；过去这类数据只能从汇总企业、组织或仓库报告中取得。",
            "howTo": "企业或组织管理员在 Copilot usage metrics API 文档中选择 user 级 1-day 或 28-day 报告，按用户行读取 Pull Request 活动，并与现有仓库或团队汇总交叉核对。",
            "impact": "课程项目或实验室可用逐用户数据分析代理辅助的代码贡献、审查工作和数据口径，但应先设置隐私、角色权限和最小化数据保留。",
            "free": "官方未说明 API 调用是否计入额外配额或费用；逐用户数据面向企业和组织报告，个人可用范围官方未说明。",
            "category": "开发工具 / 数据分析",
            "source": {
              "name": "GitHub Changelog",
              "published": "2026-12-04",
              "url": "https://blog.github.com/changelog/2026-12-04-copilot-usage-metrics-api-adds-pull-request-activity-to-user-reports/"
            }
          }
        ],
        "deals": [
          {
            "event": "GitHub Copilot Free",
            "summary": "GitHub 官方定价页提供无需信用卡的 Copilot Free，适合代码补全和基础开发助手场景。",
            "howTo": "登录 GitHub，选择 Copilot Free；在 VS Code、JetBrains 或 Visual Studio 安装 Copilot，并确认登录同一账户。",
            "impact": "可用于课程代码补全、调试和小型代理实验；合并前仍需人工审查依赖、改动和仓库机密。",
            "free": "$0、无需信用卡；官方说明每月 2,000 次代码补全，聊天、代理配额、地区和其他限制官方未统一说明。",
            "category": "免费编程助手",
            "source": {
              "name": "GitHub Copilot 官方定价",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Google AI Studio Gemini API 免费层",
            "summary": "Google AI Studio 为部分 Gemini 模型提供免费层原型访问，可在付费前测试文本、代码和多模态 API。",
            "howTo": "登录 Google AI Studio，创建 API key，选择定价页标记为 Free Tier 的模型，并在控制台监控配额。",
            "impact": "适合提示工程、课程文本生成、代码原型和模型对比；上线前应核对速率、数据和地区规则。",
            "free": "官方提供免费层及免费输入、输出 Token；具体 RPM、TPM、每日配额、地区和重置规则官方未统一说明。",
            "category": "免费 API / 原型开发",
            "source": {
              "name": "Google AI Studio 官方定价",
              "published": "官方未说明",
              "url": "https://aistudio.google.com/docs/pricing"
            }
          },
          {
            "event": "Notion Education Plan",
            "summary": "经认证的高校学生和教育者可领取每年复核的 Notion Education Plan，用于个人学习、协作和站点发布。",
            "howTo": "使用学校邮箱登录 Notion，打开 Education 页面完成资格认证，并按提示领取个人工作区权益。",
            "impact": "适合论文资料库、课程笔记、社团协作和作品集；可集中管理文献、任务与跨学期计划。",
            "free": "面向认证学生或教育者，需学校邮箱或系统可识别机构；精确地区例外、到期日和续期规则官方未统一说明。",
            "category": "学生教育 / 知识管理",
            "source": {
              "name": "Notion 官方 Education 页面",
              "published": "官方未说明",
              "url": "https://www.notion.com/product/notion-for-education"
            }
          },
          {
            "event": "Hugging Face Inference Providers 免费入口",
            "summary": "Hugging Face 提供统一推理入口，用一个账户或 token 调用多个公开文本、图像、视频和语音模型。",
            "howTo": "打开 Inference Providers 文档或 Playground，生成 Fine-grained token，再用官方 SDK、HTTP 或兼容 API 运行公开模型。",
            "impact": "适合比较开放模型、制作论文演示和小型多模态实验；可先在 Playground 测试，再研究本地部署。",
            "free": "官方提供可试用的 Playground；上游 provider 和账单规则可能分别计算，免费配额、地区、额度和重置官方未统一说明。",
            "category": "免费模型推理入口",
            "source": {
              "name": "Hugging Face 官方文档",
              "published": "官方未说明",
              "url": "https://huggingface.co/docs/inference-providers/index"
            }
          },
          {
            "event": "DeepSeek-R1 开放权重",
            "summary": "DeepSeek-R1、R1-Zero 和蒸馏模型在 Hugging Face 提供可下载权重，官方模型卡采用 MIT License。",
            "howTo": "打开 DeepSeek-R1 模型卡核对 LICENSE 和硬件要求，再用 Transformers、Ollama 或兼容框架加载合适版本。",
            "impact": "适合数学推理、代码和本地部署实验；可比较显存、速度、推理质量与云端托管成本。",
            "free": "权重可免费下载，许可证为 MIT；硬件、托管推理、下载配额和地区官方未统一说明。",
            "category": "开放权重 / 本地部署",
            "source": {
              "name": "Hugging Face - deepseek-ai",
              "published": "官方未说明",
              "url": "https://huggingface.co/deepseek-ai/DeepSeek-R1"
            }
          },
          {
            "event": "Qwen3-235B-A22B 开放权重",
            "summary": "Qwen 官方发布 Qwen3-235B-A22B 开放权重，支持思考模式切换、多语言和扩展上下文能力。",
            "howTo": "打开官方模型卡下载权重，用 Transformers、SGLang、vLLM 或兼容推理工具部署，并比较 /think 与 /no_think 模式。",
            "impact": "适合多语言翻译、复杂推理、工具调用和创意写作实验；可在本地或自建云端研究性能与显存。",
            "free": "权重可下载；下载配额、托管费用、地区和具体商业许可限制官方未统一说明。",
            "category": "开放权重 / 多语言",
            "source": {
              "name": "Hugging Face - Qwen",
              "published": "官方未说明",
              "url": "https://huggingface.co/Qwen/Qwen3-235B-A22B"
            }
          },
          {
            "event": "GitHub Student Developer Pack",
            "summary": "GitHub Education 为通过学生身份验证的高校学生提供聚合开发工具、云资源、学习和证书权益。",
            "howTo": "登录 education.github.com/pack，完成学生身份验证，再逐项领取合作资源并核对每项条款。",
            "impact": "适合低成本搭建课程项目、部署演示、学习云开发和认证；可集中查看教育资源。",
            "free": "面向认证学生；单项额度、地区、到期日、续期资格和领取条件官方未统一说明。",
            "category": "学生教育 / 开发者工具",
            "source": {
              "name": "GitHub Education 官方 Student Developer Pack",
              "published": "官方未说明",
              "url": "https://education.github.com/pack"
            }
          },
          {
            "event": "Google Colab 免费计算入口",
            "summary": "Google Colab 提供浏览器内 Python Notebook，可直接连接托管运行时并挂载 Google Drive。",
            "howTo": "登录 Google 账号，打开 colab.research.google.com，新建 Notebook，选择运行时，再上传或挂载课程数据。",
            "impact": "适合数据分析、机器学习、可视化和论文复现；可在不自行配置服务器时共享 Notebook。",
            "free": "官方提供免费和付费 Colab 入口；免费运行时类型、配额、重置、地区和中断规则官方未统一说明。",
            "category": "免费云开发 / Notebook",
            "source": {
              "name": "Google Colab 官方页面",
              "published": "官方未说明",
              "url": "https://colab.research.google.com/"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "Warren Buffett made billions - here's what you can learn from his approach to money",
            "source": "BBC News",
            "published": "2026-12-05",
            "url": "https://www.bbc.co.uk/news/articles/ck879lwz3xl9o",
            "readingTime": 9,
            "topic": "economics and personal finance",
            "summary": "BBC 通过巴菲特的投资经历总结普通人可借鉴的六条经验：只投资能够理解的公司、长期持有、利用复利、必要时用低成本指数基金、不要随市场情绪盲目操作，以及量入为出。文章先说明巴菲特擅长把复杂金融术语转化为生活原则，再以专家观点区分理想原则与职业投资人的现实方法：巴菲特也会卖出股票，并承认任何人都无法掌握全部信息。复利部分用 $100 一年增长 10% 再滚入下一年的计算说明时间和持续投入如何形成指数式资产增长。结尾强调简单生活、节省和长期投资同等重要。整体结构从公司选择、持有周期、指数基金、市场情绪、复利到生活习惯，既肯定巴菲特原则又避免把成功经验简单等同于必然结果。",
            "reason": [
              "主题涉及个人理财、长期投资和市场行为，贴近考研英语经济与生活类议题。",
              "文章采用原则清单加专家解释的递进结构，适合主旨概括、例证题和态度题。",
              "可能考查 risk、compounding、index fund、euphoria、panic 等词的语境含义及句内逻辑。",
              "词汇覆盖 stewardship、conglomerate、fundamental、valuation 和 resilience 等抽象经济词。",
              "写作可借鉴先提出反直觉原则，再用数字、专家证词和生活类比限制绝对结论。"
            ],
            "vocabulary": [
              {
                "word": "stewardship",
                "phonetic": "/ˈstuːərdʃɪp/",
                "part": "n.",
                "translation": "管理；管事职责"
              },
              {
                "word": "conglomerate",
                "phonetic": "/kənˈglɑːməreɪt/",
                "part": "n.",
                "translation": "企业集团；综合集团"
              },
              {
                "word": "jargon",
                "phonetic": "/ˈdʒɑːrɡən/",
                "part": "n.",
                "translation": "行话；术语"
              },
              {
                "word": "holding period",
                "phonetic": "/ˈhoʊldɪŋ ˈpɪriəd/",
                "part": "n.",
                "translation": "持有期；持有期限"
              },
              {
                "word": "compound interest",
                "phonetic": "/ˈkɑːmpaʊnd ˈɪntrəst/",
                "part": "n.",
                "translation": "复利"
              },
              {
                "word": "index fund",
                "phonetic": "/ˈɪndeks fʌnd/",
                "part": "n.",
                "translation": "指数基金"
              },
              {
                "word": "valuation",
                "phonetic": "/ˌvæljuˈeɪʃn/",
                "part": "n.",
                "translation": "估值；定价"
              },
              {
                "word": "euphoria",
                "phonetic": "/juːˈfɔːriə/",
                "part": "n.",
                "translation": "欣快；狂热乐观"
              },
              {
                "word": "indiscriminate",
                "phonetic": "/ˌɪndɪˈskrɪmənət/",
                "part": "adj.",
                "translation": "不加区分的；盲目的"
              },
              {
                "word": "fundamentals",
                "phonetic": "/ˌfʌndəˈmentlz/",
                "part": "n.",
                "translation": "基本面；根本因素"
              }
            ],
            "sentences": [
              {
                "original": "Risk comes from not knowing what you are doing.",
                "analysis": [
                  "主干是 Risk comes from，指出风险的来源。",
                  "动名词短语 not knowing what you are doing 作介词宾语。",
                  "what you are doing 是宾语从句，强调对投资对象缺乏理解。",
                  "该句适合概括能力、知识和风险的因果关系。",
                  "可改写为 Understanding the asset is a prerequisite for reducing risk。"
                ],
                "translation": "风险来自于不了解你正在做的事情。"
              },
              {
                "original": "His favourite holding period is forever.",
                "analysis": [
                  "主干是 His favourite holding period is forever，结构简洁。",
                  "holding period 是金融术语，表示持有资产的时间。",
                  "forever 是补足语，把长期持有强调到极端。",
                  "quotation 语气带有反常规投资的修辞效果。",
                  "该句可用于说明长期主义对交易频率的否定。"
                ],
                "translation": "他最喜欢的持有期限是永远。"
              },
              {
                "original": "Time is one of an investor’s greatest assets.",
                "analysis": [
                  "主干是 Time is one of an investor’s greatest assets。",
                  "one of 结构用于列举多种资产中的一种。",
                  "greatest assets 指长期复利与耐心共同依赖的资源。",
                  "该句把时间从客观变量转化为投资优势。",
                  "可用于反驳追求短期最大收益的观点。"
                ],
                "translation": "时间是投资者最大的资产之一。"
              }
            ]
          },
          {
            "title": "Arrest of wildlife reserve head sparks debate over conservation in Kenya",
            "source": "The Guardian",
            "published": "2026-12-04",
            "url": "https://www.theguardian.com/environment/2026/dec/04/justin-heath-ol-pejeta-conservancy-kenya-arrested-rhino-deaths-aoe",
            "readingTime": 8,
            "topic": "environment and public policy",
            "summary": "文章围绕肯尼亚 Ol Pejeta 野生动物保护区负责人 Justin Heath 被捕及保护区 17头黑犀死亡展开：调查人员声称在搜查中发现未登记枪支、弹药、象牙和狮皮，保护区董事会因此暂停其职务并配合审计。文章进而说明犀牛死亡发生在栖息地和食物压力加剧的背景下，肯尼亚野生动物部门提出恢复力、食物、繁殖和监测问责等系统性审查。报道同时呈现公共辩论：批评者担心私营保护模式延续殖民时期土地不平等并集中自然资源控制权，支持者则主张不应由个人刑事调查推翻数十年的保护成果。结论没有预判被告罪责，而是强调应以证据、透明管理和机构韧性分别判断个人与保护机构。",
            "reason": [
              "主题涉及野生保护、私营管理、土地不平等和公共问责，贴近考研英语社会与环境议题。",
              "文章采用事件事实、生态背景、调查措施、争议观点和审慎结论的多层结构。",
              "可能考查 carrying capacity、accountability、private conservation、institution 和 evidence 的语境关系。",
              "词汇覆盖 conservancy、habitat、trophy、territorial conflict 和 carrying capacity 等环境及公共管理词。",
              "写作可借鉴区分个人行为与制度功能，避免以少数争议推翻整体评价。"
            ],
            "vocabulary": [
              {
                "word": "conservancy",
                "phonetic": "/kənˈsɜːvənsɪ/",
                "part": "n.",
                "translation": "自然保护区；保护组织"
              },
              {
                "word": "habitat",
                "phonetic": "/ˈhæbɪtæt/",
                "part": "n.",
                "translation": "栖息地；生境"
              },
              {
                "word": "trophy",
                "phonetic": "/ˈtroʊfi/",
                "part": "n.",
                "translation": "猎获纪念品；战利品"
              },
              {
                "word": "endangered species",
                "phonetic": "/ɪnˈdeɪndʒəd ˈspiːʃiːz/",
                "part": "n.",
                "translation": "濒危物种"
              },
              {
                "word": "territorial conflict",
                "phonetic": "/ˌterɪˈtɔːriəl ˈkɑːnflɪkt/",
                "part": "n.",
                "translation": "领地冲突"
              },
              {
                "word": "carrying capacity",
                "phonetic": "/ˈkærɪɪŋ kəˈpæsəti/",
                "part": "n.",
                "translation": "承载能力；环境容量"
              },
              {
                "word": "accountability",
                "phonetic": "/əˌkaʊntəˈbɪləti/",
                "part": "n.",
                "translation": "问责制；责任性"
              },
              {
                "word": "institution",
                "phonetic": "/ˌɪnstɪˈtuːʃn/",
                "part": "n.",
                "translation": "机构；制度"
              },
              {
                "word": "colonial",
                "phonetic": "/kəˈloʊniəl/",
                "part": "adj.",
                "translation": "殖民的；殖民时代的"
              },
              {
                "word": "concentration",
                "phonetic": "/ˌkɑːnsənˈtreɪʃn/",
                "part": "n.",
                "translation": "集中；集聚"
              }
            ],
            "sentences": [
              {
                "original": "When too many rhinos share limited land, competition for food and water intensifies.",
                "analysis": [
                  "主句是 competition intensifies，说明资源压力的直接结果。",
                  "When 引导时间条件从句，设定动物数量超过环境承受条件。",
                  "too many 与 limited land 构成数量和资源之间的张力。",
                  "share limited land 是条件，说明多个个体共享有限生态位。",
                  "该句适合解释环境承载力与种群冲突的因果关系。"
                ],
                "translation": "当过多犀牛共享有限土地时，对食物和水的竞争会加剧。"
              },
              {
                "original": "Ol Pejeta is not Justin Heath, and Justin Heath is not Ol Pejeta.",
                "analysis": [
                  "这是两个并列否定关系的同义句式。",
                  "Ol Pejeta 代表机构，Justin Heath 代表个人。",
                  "重复结构强调个人行为不能等同机构整体。",
                  "该句在法律尚未定案时保持程序中立。",
                  "可用于区分个体责任和组织成果。"
                ],
                "translation": "Ol Pejeta 不等于 Justin Heath，Justin Heath 也不等于 Ol Pejeta。"
              },
              {
                "original": "If Mr Heath has broken the law, let the evidence show it.",
                "analysis": [
                  "If 引导对事实的条件假设。",
                  "主句 let the evidence show it 强调证据优先于舆论。",
                  "Mr Heath 指代个人，被动和法律问题保持中立。",
                  "该句体现程序正义和个人问责逻辑。",
                  "适合写作中提出证据、调查和审判的必要性。"
                ],
                "translation": "如果 Heath先生确实违法，就让证据来证明。"
              }
            ]
          },
          {
            "title": "How confidence hurts you (in sports betting)",
            "source": "NPR",
            "published": "2026-12-04",
            "url": "https://www.npr.org/sections/planet-money/2026/12/04/nx-s1-6064047/how-confidence-hurts-you-in-sports-betting",
            "readingTime": 7,
            "topic": "economics and behavior",
            "summary": "NPR Planet Money 讨论体育投注者为何容易高估自身收益，并把“自信”与复杂投注结构、平台设计联系起来。报道先说明许多投注者认为自己至少没有亏损，但实际只有少数人获得正收益；随后引用研究者 Matthew Brown 的解释，指出传统技能与电子平台造成的复杂 parlay 难以直接比较。文章认为 sports betting 并非完全等同老虎机或彩票，因为有些统计分析确实可能形成优势，但平台通过赔率、组合和产品界面让消费者低估失败概率、难以准确计算预期收益。结尾提醒用户体育博彩公司面对的是拥有数据和统计专业知识的机构，而不是古典意义上的街头庄家。主旨不是否认任何技巧，而是强调过度自信、复杂规则和平台激励如何共同放大认知偏差。",
            "reason": [
              "主题涉及行为经济学、消费者决策和数字平台，贴近考研英语经济与社会议题。",
              "文章以常见误区、研究证据、研究者解释和读者启示递进，适合细节题和观点态度题。",
              "可能考查 confidence、parlay、expected return、over-optimistic 和 market design 的语境含义。",
              "词汇覆盖 consumer、probability、algorithm、disadvantage 和 expectation 等抽象经济词。",
              "写作可借鉴先否定直觉，再用数据、专家观点和结构因素证明认知偏差。"
            ],
            "vocabulary": [
              {
                "word": "parlay",
                "phonetic": "/ˈpɑːrleɪ/",
                "part": "n./v.",
                "translation": "连串投注；把收益继续下注"
              },
              {
                "word": "over-optimistic",
                "phonetic": "/ˌoʊvərˌɑːptɪˈmɪstɪk/",
                "part": "adj.",
                "translation": "过度乐观的"
              },
              {
                "word": "consumer",
                "phonetic": "/kənˈsuːmər/",
                "part": "n.",
                "translation": "消费者"
              },
              {
                "word": "probability",
                "phonetic": "/ˌprɑːbəˈbɪləti/",
                "part": "n.",
                "translation": "概率"
              },
              {
                "word": "expected return",
                "phonetic": "/ɪkˈspektɪd rɪˈtɜːrn/",
                "part": "n.",
                "translation": "预期收益"
              },
              {
                "word": "market design",
                "phonetic": "/ˈmɑːrkɪt dɪˈzaɪn/",
                "part": "n.",
                "translation": "市场设计"
              },
              {
                "word": "algorithm",
                "phonetic": "/ˈælɡərɪðəm/",
                "part": "n.",
                "translation": "算法"
              },
              {
                "word": "sharp bettor",
                "phonetic": "/ʃɑːrp ˈbetər/",
                "part": "n.",
                "translation": "精通分析的专业投注者"
              },
              {
                "word": "cognitive bias",
                "phonetic": "/ˈkɑːɡnətɪv ˈbaɪəs/",
                "part": "n.",
                "translation": "认知偏差"
              },
              {
                "word": "incentive",
                "phonetic": "/ɪnˈsentɪv/",
                "part": "n.",
                "translation": "激励；动因"
              }
            ],
            "sentences": [
              {
                "original": "On average, sports bettors assume they are breaking even. They are not.",
                "analysis": [
                  "第一句以 On average 提出多数人的平均预期。",
                  "they are breaking even 表示盈利和亏损基本相抵。",
                  "第二句以短促反转否定前一判断。",
                  "并列分句制造事实与错觉之间的对比。",
                  "该句适合开头概括研究发现与公众认知差距。"
                ],
                "translation": "总体而言，体育投注者以为自己收支平衡。但事实并非如此。"
              },
              {
                "original": "More than a third of people assume they are making money by betting.",
                "analysis": [
                  "主干是 More than a third of people assume。",
                  "assume 后接省略的 that，引导人们的主观判断。",
                  "quantifier more than a third 给出具体比例。",
                  "making money 与随后可能的实际亏损形成对比。",
                  "该句适合写作中用数字揭示认知偏差。"
                ],
                "translation": "超过三分之一的人认为自己通过投注赚了钱。"
              },
              {
                "original": "It is possible to be skilled at sports betting in a way that it is not possible for lottery betting.",
                "analysis": [
                  "主句承认体育投注中可能存在技能优势。",
                  "way 引导比较方式，限定 skill 的存在范围。",
                  "not possible for lottery betting 则排除纯随机彩票中的同类能力。",
                  "该句体现既不完全否定技能，也不夸大普通用户优势。",
                  "适合分析体育博彩和彩票的结构差异。"
                ],
                "translation": "体育投注可能存在技巧，这一点在彩票投注中并不存在。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-12-04",
      "status": "ready",
      "ai": {
        "intro": "今日聚焦可直接尝试的实时 AI、Copilot 集成与账户用量变化；具体免费额度、地区和账户限制均以官方页面为准。",
        "updates": [
          {
            "event": "Gemini 4 Live 与 Live Translate 开放实时语音和翻译更新",
            "summary": "Google 宣布 Gemini 4 Live 和 Gemini 4 Live Translate，用更低延迟提供实时语音、Live Translate 在 70 多种语言间翻译，并提供超过 2,000 种预设声音和可调整思考级别。官方称更新支持主动视频和智能眼镜场景。",
            "howTo": "在 Gemini App、Google Translate 或 Google AI Studio 选择 Live/实时语音功能并开始对话；智能眼镜方面，官方说适用版本将于 12 月 10 日陆续推出。",
            "impact": "学生可练口语对话、听力和跨语言讨论，也可在上课前用实时翻译整理术语；仍应核对专业术语、口音差异和隐私设置。",
            "free": "官方未说明是否免费、具体配额、地区、账户类型或到期日；官方未说明使用这些实时能力是否会消耗付费 API 或产品额度。",
            "category": "聊天助手 / 实时语音",
            "source": {
              "name": "Google Blog",
              "published": "2026-12-02",
              "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/"
            }
          },
          {
            "event": "GitHub Copilot 新增 17 个外部服务连接器",
            "summary": "GitHub 为 Copilot 添加 17 个公开预览连接器，覆盖 Azure DevOps、Trello、Cypress、Evernote、Todoist、Semgrep 等；连接后可在 Copilot App、CLI、VS Code 或 github.com 中跨会话调用相应服务。",
            "howTo": "打开 Copilot 的 Customize 或连接器页面，选择目标服务并授权；CLI 中运行 /mcp，再切到 Connectors；VS Code 中进入 Agents 的 Customizations 后连接。",
            "impact": "学生可在课程项目里让 Copilot 查询工单、读取测试失败、整理会议纪要或检查安全问题，但应先确认仓库权限、第三方账号和数据共享范围。",
            "free": "官方说明连接器公开预览面向所有 Copilot 计划；部分服务另有账号要求，Business 或 Enterprise 管理员需启用预览策略并处理 MCP 白名单；配额、地区和期限官方未说明。",
            "category": "开发工具 / MCP 集成",
            "source": {
              "name": "GitHub Changelog",
              "published": "2026-12-03",
              "url": "https://blog.github.com/changelog/2026-12-03-connect-azure-devops-trello-cypress-and-more-to-copilot/"
            }
          },
          {
            "event": "GitHub Copilot AI 用量 API 增加逐模型 Token 明细",
            "summary": "GitHub REST API 的企业、组织和个人 AI 用量接口可返回每个模型的输入、输出、图像输入、图像输出、缓存读取和缓存写入 Token 数，不再只能下载汇总报告。",
            "howTo": "在 Copilot 账单设置中查看个人或组织用量接口文档，调用对应的 enterprises、organizations 或 users REST 端点，并按 time period 或 model 字段筛选。",
            "impact": "学生可以为课程项目制作每个模型的用量仪表盘，比较缓存和普通请求，也可用数据解释代理任务为何消耗更多配额。",
            "free": "逐模型明细对 Copilot 个人账户以及 Business/Enterprise 管理员开放；Token 字段从 2026-12-01 起一般可用，早期客户可能只有部分历史；具体配额、地区和费用官方未说明。",
            "category": "开发工具 / 账户用量",
            "source": {
              "name": "GitHub Changelog",
              "published": "2026-12-02",
              "url": "https://blog.github.com/changelog/2026-12-02-per-model-token-breakdown-in-the-ai-usage-rest-api/"
            }
          }
        ],
        "deals": [
          {
            "event": "GitHub Copilot Free",
            "summary": "GitHub 官方定价页提供无需信用卡的 Copilot Free，包含每月 2,000 次代码补全、基础模型访问、社区支持和 Copilot Fusion Standard。",
            "howTo": "登录 GitHub，打开 Copilot 定价页选择 Free；在 VS Code、JetBrains 或 Visual Studio 安装 Copilot，并确认已登录同一 GitHub 账户。",
            "impact": "适合课程代码补全、调试和小型代理实验；合并前仍需人工审查改动、依赖和仓库机密。",
            "free": "$0、无需信用卡、每月 2,000 次补全；聊天、代理和地区限制官方未统一说明。",
            "category": "免费编程助手",
            "source": {
              "name": "GitHub Copilot 官方定价",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Google AI Studio Gemini API 免费层",
            "summary": "Google AI Studio 的 Gemini Developer API 免费层为入门项目提供部分模型的免费输入、输出 Token 和受限访问，付费前可在免费层原型开发。",
            "howTo": "登录 Google AI Studio，创建 API key，选择官方定价页标记 Free Tier 的模型，并在控制台监控配额与请求。",
            "impact": "适合提示工程、课程文本生成和小型代码原型；上线前应核对模型可用性、速率限制、数据用途和地区限制。",
            "free": "官方说明免费且提供免费输入/输出 Token；具体 RPM、TPM、每日配额、地区和重置规则官方未统一说明，免费数据可能用于改进产品。",
            "category": "免费 API / 原型开发",
            "source": {
              "name": "Google AI Studio 官方定价",
              "published": "官方未说明",
              "url": "https://aistudio.google.com/docs/pricing"
            }
          },
          {
            "event": "Notion Education Plan",
            "summary": "Notion 为经认证的高校学生和教育者提供每年复核的免费 Education Plan，个人工作区可无限页块、文件上传、发布站点和使用 30 天版本历史。",
            "howTo": "使用学校邮箱登录 Notion，打开 Education 页面领取，确认学校在 WHED 中被系统识别；后续每年使用学校邮箱复核一次。",
            "impact": "适合论文资料库、课程笔记、社团协作和作品集；可集中管理跨学期任务与文献记录。",
            "free": "免费、到期日官方未设固定期限，需认证学校及学校邮箱，个人学生证或其他身份证明官方不接受；地区例外官方未说明。",
            "category": "学生教育 / 知识管理",
            "source": {
              "name": "Notion 官方 Education 页面",
              "published": "官方未说明",
              "url": "https://www.notion.com/product/notion-for-education"
            }
          },
          {
            "event": "Hugging Face Inference Providers 免费入口",
            "summary": "Hugging Face 提供统一的模型推理入口，可用一个 Hugging Face token 调用文本、图像、视频、语音等模型，并选择上游 provider。",
            "howTo": "打开 Inference Providers 文档或 Playground，生成 Fine-grained token，再用官方 SDK、HTTP 或兼容 API 运行公开模型并监控上游用量。",
            "impact": "适合比较开放模型、制作论文演示和小型多模态实验；可在不下载完整权重时测试推理效果。",
            "free": "官方提供免费可试用的 Playground/文档入口，但上游 provider 和账单规则按所选服务计算；免费配额、地区、额度和重置官方未统一说明。",
            "category": "免费模型推理入口",
            "source": {
              "name": "Hugging Face 官方文档",
              "published": "官方未说明",
              "url": "https://huggingface.co/docs/inference-providers/index"
            }
          },
          {
            "event": "DeepSeek-R1 开放权重",
            "summary": "DeepSeek 在 Hugging Face 发布 DeepSeek-R1、R1-Zero 和蒸馏模型；官方模型卡显示权重采用 MIT License，可下载用于研究、推理和微调。",
            "howTo": "打开 DeepSeek-R1 模型卡并核对 LICENSE、硬件需求和版本，再用 Transformers、Ollama 或兼容框架加载合适的蒸馏模型。",
            "impact": "适合数学推理、代码和本地部署实验；可比较显存、速度、推理质量与云端托管成本。",
            "free": "权重与蒸馏模型可免费下载，许可证为 MIT；硬件、托管推理、下载配额、地区和具体商业限制官方未统一说明。",
            "category": "开放权重 / 本地部署",
            "source": {
              "name": "Hugging Face - deepseek-ai",
              "published": "官方未说明",
              "url": "https://huggingface.co/deepseek-ai/DeepSeek-R1"
            }
          },
          {
            "event": "Qwen3-235B-A22B 开放权重",
            "summary": "Qwen 官方发布 Qwen3-235B-A22B 的开放权重，支持思考模式切换、100 多种语言，并提供原生上下文及扩展上下文能力。",
            "howTo": "打开官方模型卡下载权重，用 Transformers、SGLang、vLLM 或兼容推理工具部署，并在 /think 与 /no_think 模式间比较效果。",
            "impact": "适合多语言翻译、复杂推理、工具调用和创意写作实验；可在本地或自建云端研究性能与显存。",
            "free": "官方未说明免费推理配额、下载限额、地区或托管费用；特定商业场景可用性需逐项核对 LICENSE，官方未说明。",
            "category": "开放权重 / 多语言",
            "source": {
              "name": "Hugging Face - Qwen",
              "published": "官方未说明",
              "url": "https://huggingface.co/Qwen/Qwen3-235B-A22B"
            }
          },
          {
            "event": "GitHub Student Developer Pack",
            "summary": "GitHub Education 为通过学生身份验证的高校学生提供 Student Developer Pack，官方聚合开发工具、云资源、学习和证书等合作权益。",
            "howTo": "登录 education.github.com/pack，按页面完成学生身份验证或学校邮箱验证，然后逐项领取合作资源并核对权益条款。",
            "impact": "适合低成本搭建课程项目、部署演示、学习云开发和认证；可集中查看 Copilot 等教育资源。",
            "free": "面向认证学生；单项权益的数量、地区、到期日、续期资格和是否可领取官方未统一说明。",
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
            "title": "Voters prepare to drop their marbles in ‘uniquely Gambian’ electoral process",
            "source": "The Guardian",
            "published": "2026-12-03",
            "url": "https://www.theguardian.com/world/2026/dec/03/gambia-election-voters-drop-marbles",
            "readingTime": 6,
            "topic": "society and politics",
            "summary": "文章介绍冈比亚独特的弹珠投票制度及其在每次总统选举中的延续。作者先说明该制度源于1960年由英国殖民地举行的首次普选，当时约 5—10%的文盲率和国土南北跨河分散，使纸质计票难以实施；如今识字率已升至58%，弹珠投票却因透明、简单、成本低和熟悉度高而保留。文章随后描述投票、计票和监票过程，并追踪即将到来的三方角逐：在任者 Adama Barrow、其前盟友 Ousainou Darboe 和青年候选人 Talib Bensouda。结尾指出该制度几乎没有为某一候选人提供天然优势，但也因无法投空白票等局限。作者整体上把制度设计置于历史、识字率、地域治理和当前政治竞争中，强调低技术方案如何在现代选举中兼顾可审计性和社会熟悉度。",
            "reason": [
              "主题属于选举制度、公共治理与社会参与，贴近考研英语 II 对民主制度和技术可及性的命题。",
              "文章采用“制度起源—历史设计问题—当代透明性—选举形势—制度优缺点”的递进结构，适合主旨、细节和态度题。",
              "可能考查 low literacy、logistical difficulties、incumbency 和 protest vote 的逻辑关系，以及代词所指。",
              "词汇覆盖 suffrage、institution、incumbency、mobilisation 和 transparency 等社会政治抽象词。",
              "写作可借鉴先交代制度功能，再用数字和反方缺点组织“历史必要性—当代可行性—局限”的论证。"
            ],
            "vocabulary": [
              {
                "word": "suffrage",
                "phonetic": "/ˈsʌfrɪdʒ/",
                "part": "n.",
                "translation": "选举权；投票权"
              },
              {
                "word": "logistical",
                "phonetic": "/ləˈdʒɪstɪkl/",
                "part": "adj.",
                "translation": "后勤的；协调安排的"
              },
              {
                "word": "institute",
                "phonetic": "/ˈɪnstɪtjuːt/",
                "part": "v.",
                "translation": "建立；制定"
              },
              {
                "word": "transparency",
                "phonetic": "/trænsˈpærənsi/",
                "part": "n.",
                "translation": "透明度；公开性"
              },
              {
                "word": "affordability",
                "phonetic": "/əˌfɔːdəˈbɪləti/",
                "part": "n.",
                "translation": "可负担性；经济可行性"
              },
              {
                "word": "eligibility",
                "phonetic": "/ˌelɪdʒəˈbɪləti/",
                "part": "n.",
                "translation": "资格；合格条件"
              },
              {
                "word": "oust",
                "phonetic": "/aʊst/",
                "part": "v.",
                "translation": "罢免；赶下台"
              },
              {
                "word": "incumbency",
                "phonetic": "/ɪnˈkʌmbənsi/",
                "part": "n.",
                "translation": "在职优势；现任身份"
              },
              {
                "word": "mobilisation",
                "phonetic": "/ˌməʊbəlaɪˈzeɪʃn/",
                "part": "n.",
                "translation": "动员；调动"
              },
              {
                "word": "dispute",
                "phonetic": "/dɪˈspjuːt/",
                "part": "n.",
                "translation": "争议；纠纷"
              }
            ],
            "sentences": [
              {
                "original": "The voting system, unique to the small west African country, dates back to 1960 when the then British colony held its first election with universal suffrage.",
                "analysis": [
                  "主干是 The voting system dates back to 1960，核心在于制度的起源。",
                  "unique to 引出的限制性信息强调制度具有地域特殊性。",
                  "when 引导时间状语从句，说明制度起源于何种政治事件。",
                  "the then British colony 是时间修饰名词短语，表明当时的殖民地身份。",
                  "universal suffrage 明确制度所对应的普选概念。"
                ],
                "translation": "这种投票制度是这个西非小国独有的，最早可以追溯到1960年，当时的英国殖民地举行了首次普选。"
              },
              {
                "original": "Literacy rates now stand at 58%, according to the World Bank and Unesco, but the practice of dropping marbles into drums has endured.",
                "analysis": [
                  "主句通过 now stand at 58% 将识字率数字化。",
                  "according to World Bank and Unesco 表示数据来源，但不替代作者判断。",
                  "but 引出转折，说明识字率提高并未使制度消失。",
                  "of dropping marbles into drums 是 practice 的后置修饰成分，概括投票方式。",
                  "has endured 使用现在完成时，强调制度在时代变化中持续存在。"
                ],
                "translation": "根据世界银行和联合国教科文组织的数据，识字率现已达到58%，但将弹珠投入票箱的做法仍在延续。"
              },
              {
                "original": "One reason for this is transparency: after voting ends, the ballot drums are opened as party representatives, local monitors and international observers watch closely.",
                "analysis": [
                  "One reason for this is ... 用冒号引出透明性解释。",
                  "冒号后的从句具体说明公开计票的监看机制。",
                  "after voting ends 是时间状语从句，界定计票发生的时点。",
                  "party representatives、local monitors 和 international observers 构成三层监督主体。",
                  "整个句子体现制度虽简便，却能通过外部监督建立公众信任。"
                ],
                "translation": "制度得以延续的原因之一是透明度：投票结束后，票箱在政党代表、本地监督员和国际观察员的密切监看下被打开。"
              }
            ]
          },
          {
            "title": "Ready to find a new life purpose? Here's a tool to map your next chapter",
            "source": "NPR",
            "published": "2026-12-03",
            "url": "https://www.npr.org/2026/12/03/nx-s1-5996690/life-purpose-find-goals-midlife",
            "readingTime": 7,
            "topic": "education and culture",
            "summary": "NPR 文章针对中年人生方向转变提出一个非强迫性的目标探索框架。作者介绍 Designing Your Life 的理念，说明人生目的不等于野心或单一成就，而应是方向感、意义感和与更大事物的连接。文章依次建议重访优势、参加 VIA Character Strength Test，再用 Odyssey worksheet 设计当前轨迹、替代路径和彻底偏离的“Wildcard”三种未来方案；如果其中两种都没有吸引力，作者建议在小规模方式中实践。结尾强调研究表明更强的目的感与更好的睡眠、寿命和认知健康相关。整体结构把抽象的人生意义拆成可练习、可比较和可调整的步骤，既有健康依据，也为中年职业转型提供低风险实验方法。",
            "reason": [
              "主题涉及终身学习、职业转型和健康生活，贴近考研英语 II 对教育与个人发展的命题。",
              "文章采用“概念澄清—工具介绍—三种路径—小规模实验—健康结论”的递进结构，适合主旨和例证题。",
              "可能考查 purpose、ambition、strength 和 trajectory 的区别，以及 three 5-year life paths 如何支持论证。",
              "词汇覆盖 daunting、capacious、reimagine、trajectory 和 cultivate 等抽象表达。",
              "写作可借鉴先否定单一路径，再用工具和具体步骤把抽象建议落地。"
            ],
            "vocabulary": [
              {
                "word": "daunting",
                "phonetic": "/ˈdɔːntɪŋ/",
                "part": "adj.",
                "translation": "令人却步的；使人畏惧的"
              },
              {
                "word": "capacious",
                "phonetic": "/kəˈpeɪʃəs/",
                "part": "adj.",
                "translation": "宽广的；容量大的"
              },
              {
                "word": "reimagine",
                "phonetic": "/ˌriːɪˈmædʒɪn/",
                "part": "v.",
                "translation": "重新构想；重新设想"
              },
              {
                "word": "ambitious",
                "phonetic": "/æmˈbɪʃəs/",
                "part": "adj.",
                "translation": "有雄心的；宏大的"
              },
              {
                "word": "reacquaint",
                "phonetic": "/ˌriːəˈkweɪnt/",
                "part": "v.",
                "translation": "重新熟悉；重新了解"
              },
              {
                "word": "signature strengths",
                "phonetic": "/ˈsɪgnətʃə streŋθs/",
                "part": "n. phr.",
                "translation": "核心优势；标志性强项"
              },
              {
                "word": "cultivate",
                "phonetic": "/ˈkʌltɪveɪt/",
                "part": "v.",
                "translation": "培养；发展"
              },
              {
                "word": "trajectory",
                "phonetic": "/trəˈdʒektəri/",
                "part": "n.",
                "translation": "轨迹；发展方向"
              },
              {
                "word": "radical",
                "phonetic": "/ˈrædɪkl/",
                "part": "adj.",
                "translation": "根本性的；彻底的"
              },
              {
                "word": "iterative",
                "phonetic": "/ˈɪtərətɪv/",
                "part": "adj.",
                "translation": "迭代的；逐步改进的"
              }
            ],
            "sentences": [
              {
                "original": "Purpose doesn’t have to be huge and ambitious. The idea of a life purpose or a calling can be daunting.",
                "analysis": [
                  "第一句否定了把人生目的等同于宏大成就的常见预设。",
                  "第二句承接说明这种宏大观念为何令人却步。",
                  "purpose、life purpose 和 calling 构成概念并列，便于比较抽象名称。",
                  "The idea of ... can be daunting 使用“判断评估主语 + 表心理感受形容词”结构。",
                  "该句为下文将目的定义为日常意义感作铺垫。"
                ],
                "translation": "人生目标不必宏大而有雄心。人生目的或使命感这一想法可能令人望而却步。"
              },
              {
                "original": "Purpose is something in reach for all of us: if you wake up with a sense that your life has direction, that something you’re doing is meaningful, and with a sense of connection to something bigger than yourself, well, that feeling is purpose.",
                "analysis": [
                  "冒号后解释前半句中的 purpose 具体指什么。",
                  "三个 that 从句并列，分别描述方向感、意义感和归属感。",
                  "that something you’re doing is meaningful 是名词从句嵌套在感官结构中。",
                  "if 引导条件分句，well 强化结论性语气。",
                  "well 使原本抽象的定义更口语化，也体现文章面向普通读者的风格。"
                ],
                "translation": "人生目标是人人都能触及的东西：如果你醒来时能感到生活有方向、正在做的事有意义，并感到与自身之外的事物相连，那么这种感觉就是目标。"
              },
              {
                "original": "Life #1: the path you’re on now. Life #2: an alternative path. Life #3: the Wildcard!",
                "analysis": [
                  "三个并列短语用编号与冒号形成清晰的图示化结构。",
                  "Life #1 表示现实路径，是后续比较的基准。",
                  "Life #2 是替代方案，体现渐进式或迭代式转变。",
                  "Life #3 的 Wildcard 强调彻底偏离和突破资源限制。",
                  "感叹号使工具描述具有鼓励性，而不改变它作为测试工具的本质。"
                ],
                "translation": "人生方案一：你现在走的道路。人生方案二：一条替代道路。人生方案三：不按常理出牌！"
              }
            ]
          },
          {
            "title": "Scottish Budget: 'Landlord tax' to be introduced, Gilruth announces",
            "source": "BBC News",
            "published": "2026-12-03",
            "url": "https://www.bbc.co.uk/news/articles/c6qx5y8lgjn1o",
            "readingTime": 5,
            "topic": "economics and public policy",
            "summary": "BBC 报道苏格兰公布2027—28年度预算，新增房东税并提高私人飞机税。财政大臣 Jenny Gilruth 计划把房产收入所得税上调6个百分点，以弥补租房者政策所需资金，理由是有房东获得可观利润而部分租房者承受生活压力。文章还指出私人飞机税将于2028年4月从英国税率提高至五倍，短途伦敦航班预估税额约750英镑，长途航班约6000英镑。作者同时交代收入税门槛将随通胀调整、冻结高收入门槛可能把部分人推入更高税阶，以及预算需要应对650万英镑的实际削减和税收预测下调。反对党、研究机构和苏格兰差异化税制都被纳入，文章呈现税收再分配、预算约束与政策可行性的多方角力。",
            "reason": [
              "主题属于财政政策、税收分配和公共支出，贴近考研英语 II 对经济治理和社会公平的命题。",
              "文章采用“新税宣布—政策理由—具体数字—反对或替代意见—财政约束”的倒金字塔与递进结构。",
              "可能考查 levy、threshold、real-terms cut、block grant 和 shortfall 等经济词汇及数字关系。",
              "词汇覆盖 allowance、threshold、revenue、modelling、revaluation 和 settlement 等预算表达。",
              "写作可借鉴用具体税率、预算规模和反对意见构造“问题—措施—成本—争议”的经济议论文。"
            ],
            "vocabulary": [
              {
                "word": "levy",
                "phonetic": "/ˈlevi/",
                "part": "n./v.",
                "translation": "征收；税款"
              },
              {
                "word": "renter",
                "phonetic": "/ˈrentər/",
                "part": "n.",
                "translation": "租房者；承租人"
              },
              {
                "word": "threshold",
                "phonetic": "/ˈθreʃhəʊld/",
                "part": "n.",
                "translation": "门槛；起征点"
              },
              {
                "word": "real-terms",
                "phonetic": "/ˈriːəl tɜːmz/",
                "part": "adj.",
                "translation": "按实际价值计算的；剔除通胀的"
              },
              {
                "word": "block grant",
                "phonetic": "/blɒk grɑːnt/",
                "part": "n.",
                "translation": "一次性拨款；统筹拨款"
              },
              {
                "word": "modelling",
                "phonetic": "/ˈmɒdəlɪŋ/",
                "part": "n.",
                "translation": "模型分析；模型预测"
              },
              {
                "word": "shortfall",
                "phonetic": "/ˈʃɔːtfɔːl/",
                "part": "n.",
                "translation": "短缺；不足额"
              },
              {
                "word": "settlement",
                "phonetic": "/ˈsetlmənt/",
                "part": "n.",
                "translation": "拨款安排；和解方案"
              },
              {
                "word": "revaluation",
                "phonetic": "/ˌriːvæljuˈeɪʃn/",
                "part": "n.",
                "translation": "重新估值；重估"
              },
              {
                "word": "inflation-linked",
                "phonetic": "/ɪnˈfleɪʃn lɪŋkt/",
                "part": "adj.",
                "translation": "与通胀挂钩的"
              }
            ],
            "sentences": [
              {
                "original": "A “landlord tax” is to be introduced in Scotland, the government has announced.",
                "analysis": [
                  "主语是 A landlord tax，核心是政府宣布将征收房东税。",
                  "be to be introduced 表示被提议或计划实施，尚未等同于已经生效。",
                  "插入成分 the government has announced 是新闻报道常见的归因结构。",
                  "引号中的 landlord tax 是报道性简称，而非官方税种的正式名称。",
                  "该句适合训练新闻标题和导语中被动语态与归因表达。"
                ],
                "translation": "苏格兰政府宣布，将在苏格兰引入一种“房东税”。"
              },
              {
                "original": "The government has pledged real-terms increases for colleges, police and the fire service, with extra funding for the NHS and councils.",
                "analysis": [
                  "主干是 The government has pledged real-terms increases for ...。",
                  "for colleges, police and the fire service 指明新增支出的主要对象。",
                  "real-terms 表示扣除通胀后的实际增长，不等于名义增长。",
                  "with extra funding for the NHS and councils 是分词式附加状语，补充公共领域投入。",
                  "该句体现预算通过多个部门分配而非只削减或只征税。"
                ],
                "translation": "政府承诺对学院、警察和消防部门提供按实际价值计算的增长，并为 NHS 和地方议会追加资金。"
              },
              {
                "original": "Economists have pointed out that the government is getting less in real-terms next year because it received extra money this year.",
                "analysis": [
                  "主句 economists have pointed out 引入专家异议和解释。",
                  "that 从句说明预算数字在实际价值上低于表面印象。",
                  "less in real-terms 表示扣除通胀或基准变化后的实际下降。",
                  "because 引导原因，解释今年一次性教育拨款造成明年数据失真。",
                  "该句适合分析新闻报道中的数据争议和因果关系。"
                ],
                "translation": "经济学家指出，由于政府今年获得了额外资金，明年按实际价值计算得到的资金反而会减少。"
              }
            ]
          }
        ]
      }
    },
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
    }
  ]
};
