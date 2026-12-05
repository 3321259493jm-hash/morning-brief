window.BRIEFING_DATA = {
  "updatedAt": "2026-12-05T12:10:58+08:00",
  "issues": [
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
    }
  ]
}
