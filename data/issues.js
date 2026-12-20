window.BRIEFING_DATA = {
  "updatedAt": "2026-12-20T09:45:39+08:00",
  "issues": [
    {
      "date": "2026-12-20",
      "status": "ready",
      "ai": {
        "intro": "今日聚焦多模态实时、ChatGPT界面、Copilot模型退役与密码迁移告警；可用性、配额和地区以官方页面为准。",
        "updates": [
          {
            "event": "OpenAI 发布 GPT-Live-1.2 全双工视频能力",
            "summary": "OpenAI 发布 GPT-Live-1.2，将全双工视频引入 ChatGPT 和 OpenAI API；模型可在用户观看、收听和分享内容时实时理解画面并回应。",
            "howTo": "先在 OpenAI 官方产品或 API 文档中确认 GPT-Live-1.2 的可用入口与权限；在 ChatGPT 或兼容应用中共享视频画面，测试边说边看、边听边回应的场景，并核验音视频延迟与隐私设置。",
            "impact": "学生可用于口语练习、演示讲解和现场作业辅导：屏幕或摄像头画面变化时，模型能同步给出解释；涉及考试资料或个人影像时应先检查数据处理设置。",
            "free": "官方未说明免费额度、ChatGPT套餐资格、API定价、地区限制或可用期限；官方未说明。",
            "category": "ChatGPT / OpenAI 多模态更新",
            "source": {
              "name": "OpenAI 官方新闻",
              "published": "2026-12-18",
              "url": "https://openai.com/index/introducing-gpt-live-1-2"
            }
          },
          {
            "event": "OpenAI 推出 ChatGPT Intelligent UI",
            "summary": "OpenAI 说明 ChatGPT 的 Intelligent UI 使用新的响应格式、服务端编译器、客户端运行时和平台原生渲染器，可让界面中的回答以更适合平台的方式呈现。",
            "howTo": "在支持的 ChatGPT 网页或应用入口中直接使用回答中的交互界面；开发者可阅读官方工程说明，确认响应格式、渲染器和客户端运行时的接入方式。",
            "impact": "学生可在复杂课程任务中获得表格、步骤控件或平台原生视图，而不是只读纯文本；在引用、复制和交付作业时仍需核对结构化结果。",
            "free": "官方未说明哪些 ChatGPT套餐或地区可用，也未说明配额、API价格或正式版期限；官方未说明。",
            "category": "ChatGPT 界面更新",
            "source": {
              "name": "OpenAI 官方工程文章",
              "published": "2026-12-18",
              "url": "https://openai.com/index/how-we-built-intelligent-ui"
            }
          },
          {
            "event": "GitHub Copilot 部分模型于12月18日退役",
            "summary": "GitHub 宣布 Kimi K3 和 MAI-Code-1.1-Flash 自2026年12月18日起在全部 Copilot 体验中停用，并给出替代模型。",
            "howTo": "在 Copilot Chat、内联编辑、Agent模式和代码补全中检查已保存的模型选择；将项目配置中的 Kimi K3 切换到 Kimi K3.1 Pro，将 MAI-Code-1.1-Flash 切换到 MAI Code 2 Flash，组织管理员再确认模型策略。",
            "impact": "学生若课程仓库、插件或脚本固定调用旧模型，应立即更新模型名并重新验证；可先在小型项目比较替代模型的补全和代理行为。",
            "free": "官方未说明替代模型的免费额度、地区、套餐资格或精确配额；管理员可在 Copilot设置中核对模型策略。",
            "category": "GitHub Copilot 模型治理",
            "source": {
              "name": "GitHub 官方更新日志",
              "published": "2026-12-18",
              "url": "https://blog.github.com/changelog/2026-12-18-github-copilot-models-deprecated-on-december-18-2026/"
            }
          },
          {
            "event": "GitHub Code Scanning AI Scan 公测密码强度告警",
            "summary": "GitHub 在 Code Scanning 中公测 AI Scan 的弱密码学和经典密码迁移告警，可帮助仓库识别后量子密码迁移任务。",
            "howTo": "在启用 GitHub Code Scanning 的仓库中打开 AI Scan 公测入口，运行扫描并按弱加密或PQC迁移告警逐项检查；先确认组织和仓库是否已开启该功能，再修复或记录例外。",
            "impact": "学生可在课程或开源项目中发现过时算法、生成迁移清单并学习密码演进；修复前应查阅算法兼容性和项目威胁模型，不能仅凭告警盲目替换。",
            "free": "官方称为公测；定价、地区、配额、仓库类型资格和公测期限官方未说明。",
            "category": "GitHub 安全更新",
            "source": {
              "name": "GitHub 官方更新日志",
              "published": "2026-12-18",
              "url": "https://blog.github.com/changelog/2026-12-18-ai-scan-support-for-cryptographic-strength-and-pqc-migration-alerts-public-previ"
            }
          }
        ],
        "deals": [
          {
            "event": "ChatGPT Free 可长期使用基础网页与应用功能",
            "summary": "OpenAI 官方定价页列出 ChatGPT Free 等级，并将 Plus、Pro、Business、Enterprise作为付费或组织套餐单独列出。",
            "howTo": "访问 chatgpt.com 或官方应用，在未付费套餐中注册或登录使用；进入设置中的套餐页面确认当前等级和可用模型。",
            "impact": "适合日常问答、英语改写、阅读摘要和作业构思；如果任务需要更大配额或特定模型，应先核对套餐限制。",
            "free": "官方提供明确的 Free 等级；精确配额、地区、重置周期、可用模型和年龄资格官方未说明。",
            "category": "long-term free web/app access",
            "source": {
              "name": "OpenAI ChatGPT官方定价页",
              "published": "官方未说明",
              "url": "https://openai.com/chatgpt/pricing/"
            }
          },
          {
            "event": "GitHub Copilot Free 每月补全与有限代理入口",
            "summary": "GitHub Copilot Free 标价为 $0，并提供每月 2,000 次补全、有限聊天与代理使用以及 Copilot Fusion Standard。",
            "howTo": "登录 GitHub 后选择 Copilot Free，在 VS Code、CLI 或 github.com 等支持入口使用；在账户用量页面查看剩余额度。",
            "impact": "适合课程项目代码补全、调试和代码解释；生成补丁仍需人工审查。",
            "free": "官方明确为 $0、每月 2,000 次补全且无需信用卡；地区、聊天与代理配额和重置细节官方未统一说明。",
            "category": "daily/monthly replenishing free generations or calls",
            "source": {
              "name": "GitHub Copilot 官方套餐页",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Gemini API Free 等级与实时限额",
            "summary": "Gemini API 的免费等级按模型限制 RPM、TPM和RPD；配额与项目使用情况可在 Google AI Studio查看。",
            "howTo": "在 Google AI Studio 创建项目和 API key，在 Rate limits 页面核对具体模型限额，再按官方文档调用 Gemini API。",
            "impact": "适合摘要、翻译和小型课程原型；应在代码中处理429限流并确认当前模型配额。",
            "free": "官方提供 Free 等级；精确 RPM、TPM、RPD、地区资格和模型配额由 AI Studio实时限额或官方文档显示，官方未给统一固定数值。",
            "category": "new-user API credits",
            "source": {
              "name": "Google Gemini API 官方文档",
              "published": "官方未说明",
              "url": "https://ai.google.dev/gemini-api/docs/rate-limits"
            }
          },
          {
            "event": "Hugging Face 免费 Hub 与 ZeroGPU",
            "summary": "Hugging Face 官方定价页列出公开 Hub 仓库、免费CPU/ZeroGPU Spaces 和基础共享计算入口。",
            "howTo": "注册 Hugging Face 账号，在 Spaces 创建公开应用或运行带 ZeroGPU 标签的项目，并按官方硬件和使用限制选择资源。",
            "impact": "适合复现开源模型、制作课程演示和共享数据集；可先免费验证，再决定是否升级或购买硬件。",
            "free": "官方列出 ZeroGPU 为 $0；精确配额、排队、会话时长和地区官方未统一说明。",
            "category": "daily/monthly replenishing free generations or calls",
            "source": {
              "name": "Hugging Face 官方定价页",
              "published": "官方未说明",
              "url": "https://huggingface.co/pricing"
            }
          },
          {
            "event": "GitHub Student Developer Pack",
            "summary": "GitHub Education 为经审核学生汇集开发工具、云资源、学习课程和合作伙伴权益。",
            "howTo": "登录 GitHub Education 提交学校与学生身份，经审核后在 Pack 页面逐项领取合作伙伴优惠或课程资源。",
            "impact": "适合课程项目、作品集、云部署和竞赛准备；可集中管理版本控制、开发环境与学习资源。",
            "free": "官方面向经审核的学生；地区、学校资格、每项额度、有效期和审核要求官方未统一说明。",
            "category": "verified student / education benefit",
            "source": {
              "name": "GitHub Education 官方页面",
              "published": "官方未说明",
              "url": "https://education.github.com/pack"
            }
          },
          {
            "event": "DeepSeek-V3.2 可下载并采用MIT许可",
            "summary": "DeepSeek 官方 Hugging Face 模型卡提供 DeepSeek-V3.2 权重与 MIT License。",
            "howTo": "访问 deepseek-ai/DeepSeek-V3.2 模型卡下载权重或使用兼容推理库加载；部署前阅读许可证和模型卡中的硬件要求。",
            "impact": "适合本地推理、课程原型、检索增强生成和模型对比；应先评估显存、上下文和推理成本。",
            "free": "官方提供可下载权重和MIT License；托管推理配额、地区、商用细节、硬件成本官方未统一说明。",
            "category": "downloadable open model weights with clear license",
            "source": {
              "name": "DeepSeek 官方 Hugging Face 模型卡",
              "published": "官方未说明",
              "url": "https://huggingface.co/deepseek-ai/DeepSeek-V3.2"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "How far back in time do you have to go to find an Australia as hot as 2026? Ancient trees offer clues",
            "source": "The Guardian",
            "published": "2026-12-20",
            "url": "https://www.theguardian.com/environment/2026/dec/20/tasmanias-ancient-pines-reveal-2000-years-of-summer-temperatures-and-a-dramatic-recent-rise",
            "readingTime": 8,
            "topic": "environment and climate history",
            "summary": "文章以塔斯马尼亚古松树重建过去两千年夏季温度为主线，展示自然档案如何帮助判断2026年的高温是否远超现代背景。报道先说明环年代学证据能把生长记录与气候变迁对应，再把当代观测与千年尺度数据比较，并强调澳大利亚可能已有逾十万年未出现与近期相近的热度。文章未止于证明变暖，更说明古气候证据的科学价值：它能区分短期异常与长期基线，也能揭示现代气温变化的速度；结论是当代高温是罕见且需要更严格气候背景解释的现象。",
            "reason": [
              "主题涉及气候变化、古气候证据与环境治理，贴合考研英语科技与环境议题。",
              "文章由研究方法、证据比较和科学结论递进，适合训练“证据—结论”的论证结构。",
              "阅读理解可考查古树年轮含义、历史基线、时间尺度、比较对象和置信度。",
              "词汇覆盖 archive、proxy、baseline、attribution、paleoclimate 等学术表达。",
              "写作可借鉴用跨时间尺度证据说明当前问题，避免把一次异常直接等同于趋势。"
            ],
            "vocabulary": [
              {
                "word": "archive",
                "phonetic": "/ˈɑːkaɪv/",
                "part": "n.",
                "translation": "档案；记录"
              },
              {
                "word": "proxy",
                "phonetic": "/ˈprɒksi/",
                "part": "n.",
                "translation": "替代指标；代理变量"
              },
              {
                "word": "baseline",
                "phonetic": "/ˈbeɪslaɪn/",
                "part": "n.",
                "translation": "基线；参照水平"
              },
              {
                "word": "reveal",
                "phonetic": "/rɪˈviːl/",
                "part": "v.",
                "translation": "揭示；表明"
              },
              {
                "word": "attribution",
                "phonetic": "/ˌætrɪˈbjuːʃən/",
                "part": "n.",
                "translation": "归因；归属"
              },
              {
                "word": "ancient",
                "phonetic": "/ˈeɪnʃənt/",
                "part": "adj.",
                "translation": "古老的；远古的"
              },
              {
                "word": "climate",
                "phonetic": "/ˈklaɪmət/",
                "part": "n.",
                "translation": "气候"
              },
              {
                "word": "warmth",
                "phonetic": "/wɔːmθ/",
                "part": "n.",
                "translation": "温暖；高温"
              },
              {
                "word": "compare",
                "phonetic": "/kəmˈpeə(r)/",
                "part": "v.",
                "translation": "比较；对照"
              }
            ],
            "sentences": [
              {
                "original": "Scientists use Tasmanian pines to reveal 2,000 years of temperatures.",
                "analysis": [
                  "主干是 Scientists use pines to reveal temperatures。",
                  "Scientists是施事主语，use引出研究方法。",
                  "to reveal 引导目的状语，说明古树的功能是揭示温度记录。",
                  "2,000 years限定证据覆盖的时间长度。",
                  "句子适合概括古气候研究中的资料来源和目的。"
                ],
                "translation": "科学家利用塔斯马尼亚松树揭示过去两千年的温度变化。"
              },
              {
                "original": "It could be more than 100,000 years since the country was this warm.",
                "analysis": [
                  "主干是 It could be more than 100,000 years since...。",
                  "could表示谨慎推测而非绝定结论。",
                  "since引导时间状语从句，表示高温发生的起点。",
                  "country指代报道中的澳大利亚。",
                  "句式适合表达历史罕见程度及研究的不确定性。"
                ],
                "translation": "澳大利亚可能已有超过十万年没有如此温暖。"
              },
              {
                "original": "Ancient trees offer clues.",
                "analysis": [
                  "主干是 Ancient trees offer clues。",
                  "Ancient修饰trees，强调时间跨度和自然档案价值。",
                  "offer比provide更口语化，表示提供间接证据。",
                  "clues暗示证据需要推断，而非直接观测。",
                  "该短句可用于转折或提炼研究主题。"
                ],
                "translation": "古老的树木提供了线索。"
              }
            ]
          },
          {
            "title": "High fuel costs are eating into city budgets, which has a domino effect",
            "source": "NPR",
            "published": "2026-12-19",
            "url": "https://www.npr.org/2026/12/19/nx-s1-6047805/diesel-fuel-gas-city-budgets-cities",
            "readingTime": 9,
            "topic": "economics and public finance",
            "summary": "文章报道燃油价格下降并未使美国城市摆脱预算压力：虽然油价从此前更高水平回落，许多市政车队仍因燃料支出超预算而挤压其他公共服务资金。报道以俄克拉荷马城为例，说明原本预算为450万美元、实际可能接近700万美元的燃料支出如何迫使官员重新安排采购和项目资金；休斯敦等城市虽在推动电动车队，但多数车辆短期内仍依赖燃油，转型成本不能立即抵消财政压力。文章强调油价波动不仅影响私人出行，也通过公共采购、车辆结构和预算优先级形成连锁效应。",
            "reason": [
              "主题涉及市政财政、能源成本和公共服务预算，贴合考研英语经济与社会议题。",
              "文章采用现象、具体数据、个案、替代方案和连锁影响的递进结构。",
              "阅读理解可考查油价与预算的关系、财政年份数字、电动化限制和机会成本。",
              "词汇覆盖 municipal、fleet、budget、domino effect、transition 等实用表达。",
              "写作可借鉴用具体数字和地方个案说明宏观成本如何传导到公共服务。"
            ],
            "vocabulary": [
              {
                "word": "municipal",
                "phonetic": "/mjuːˈnɪsɪpəl/",
                "part": "adj.",
                "translation": "市政的；地方政府的"
              },
              {
                "word": "fleet",
                "phonetic": "/fliːt/",
                "part": "n.",
                "translation": "（车辆等）车队；机群"
              },
              {
                "word": "budget",
                "phonetic": "/ˈbʌdʒɪt/",
                "part": "n.",
                "translation": "预算；预算安排"
              },
              {
                "word": "domino effect",
                "phonetic": "/ˈdɒmɪnəu ɪˈfekt/",
                "part": "n.",
                "translation": "多米诺效应；连锁反应"
              },
              {
                "word": "fuel",
                "phonetic": "/ˈfjʊəl/",
                "part": "n.",
                "translation": "燃料；燃油"
              },
              {
                "word": "transition",
                "phonetic": "/trænˈzɪʃən/",
                "part": "n./v.",
                "translation": "过渡；转变"
              },
              {
                "word": "priority",
                "phonetic": "/praɪˈɒrəti/",
                "part": "n.",
                "translation": "优先事项；优先权"
              },
              {
                "word": "fiscal year",
                "phonetic": "/ˈfɪskəl jɪə(r)/",
                "part": "n.",
                "translation": "财政年度"
              },
              {
                "word": "track",
                "phonetic": "/træk/",
                "part": "v.",
                "translation": "追踪；预计走向"
              }
            ],
            "sentences": [
              {
                "original": "Gas prices are down, but cities are blowing through their fuel budgets.",
                "analysis": [
                  "主干是 Gas prices are down和 cities are blowing through their budgets。",
                  "but连接油价下降与财政支出超预算的反差。",
                  "blowing through是非正式动词短语，强调支出迅速消耗预算。",
                  "their fuel budgets明确支出对象和责任主体。",
                  "句子体现表面改善与实际压力并存的转折逻辑。"
                ],
                "translation": "油价在下降，但城市正在迅速耗尽燃料预算。"
              },
              {
                "original": "This is hurting their ability to fund other priorities.",
                "analysis": [
                  "主干是 This is hurting their ability。",
                  "This回指燃料支出超预算这一具体结果。",
                  "动名词短语fund other priorities作ability的补足。",
                  "present progressive强调持续影响，而非一次性后果。",
                  "句子清楚呈现机会成本与公共服务挤压。"
                ],
                "translation": "这正在削弱它们为其他优先事项提供资金的能力。"
              },
              {
                "original": "Chris Daniels said the city originally set a fuel budget of $4.5 million.",
                "analysis": [
                  "主干是 Chris Daniels said the city set a fuel budget。",
                  "said引出间接陈述，体现记者引用官员信息。",
                  "originally表示预算规划的初始状态。",
                  "$4.5 million用具体数字使公共预算问题可量化。",
                  "句式适合将抽象财政压力落到地方个案数据。"
                ],
                "translation": "克里斯·丹尼尔斯说，该市原先设定的燃料预算为450万美元。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-12-19",
      "status": "ready",
      "ai": {
        "intro": "今日聚焦 GitHub Copilot 新模型、移动端治理与工作流安全；配额、地区和套餐资格以官方页面为准。",
        "updates": [
          {
            "event": "Gemini Helium 正式进入 GitHub Copilot",
            "summary": "Google Gemini Helium 现已正式提供于 GitHub Copilot，适合多步工具调用和代理式编程；可在 Copilot 应用、CLI、VS Code及多个其他客户端的模型选择器中选择。",
            "howTo": "在 GitHub Copilot 支持的客户端打开模型选择器并选择 Gemini Helium；可先用多步改动、终端任务或跨文件重构测试，若未显示需等待或确认组织策略。",
            "impact": "学生可用它规划和执行较复杂的课程项目改动，比较不同模型的工具调用与补丁质量；提交前仍需运行测试并审查权限变更。",
            "free": "官方列出可用于 Copilot Pro、Pro+、Max、Business 和 Enterprise，按 provider list pricing 的用量计费；年付 premium request 套餐不含该模型，免费额度、地区和精确配额官方未说明。",
            "category": "Gemini / GitHub Copilot 模型更新",
            "source": {
              "name": "GitHub 官方更新日志",
              "published": "2026-12-18",
              "url": "https://blog.github.com/changelog/2026-12-18-gemini-helium-in-github-copilot/"
            }
          },
          {
            "event": "GitHub Mobile Copilot 获得独立企业策略",
            "summary": "Copilot in GitHub Mobile 现在可由 enterprise AI controls 单独管理；管理员可在保留 GitHub.com 可用性的同时关闭移动端访问。",
            "howTo": "Copilot Business 或 Enterprise 管理员进入 Enterprise 的 AI controls，找到 Copilot in the cloud 下的 GitHub Mobile 子策略并设置为关闭或启用。",
            "impact": "学校或团队可按设备和工作场景限制移动端 AI，保留桌面端协作；不会改变用户在 GitHub.com 上的已授权策略。",
            "free": "官方说明面向 Copilot Business 或 Enterprise 管理员；具体定价、地区、组织资格和配额官方未说明。",
            "category": "GitHub Copilot 治理更新",
            "source": {
              "name": "GitHub 官方更新日志",
              "published": "2026-12-18",
              "url": "https://blog.github.com/changelog/2026-12-18-standalone-policy-for-copilot-in-github-mobile-ga/"
            }
          },
          {
            "event": "GitHub Apps 支持 Actions workload federation",
            "summary": "GitHub Apps 公测版 workload federation 可让受信任的 Actions 工作流用 OIDC 令牌换取短期安装令牌，减少私钥和静态 secret 的存储与轮换。",
            "howTo": "组织管理员在 GitHub App 中创建 workload federation policy，限定仓库、工作流文件、分支和事件；工作流升级 actions/create-github-app-token 至 v3.5.0 或更高，并设置 id-token: write。",
            "impact": "课程项目可用短期凭据访问组织资源，降低泄漏静态私钥的风险；迁移后应删除旧 secret，并用最小仓库与权限逐项验证。",
            "free": "官方称为 public preview，并限制私有 GitHub Apps 与同组织工作流；价格、配额、地区和正式版期限官方未说明。",
            "category": "GitHub Actions 安全更新",
            "source": {
              "name": "GitHub 官方更新日志",
              "published": "2026-12-18",
              "url": "https://blog.github.com/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/"
            }
          }
        ],
        "deals": [
          {
            "event": "Copilot Free 每月补全与有限代理入口",
            "summary": "GitHub Copilot Free 标价为 $0，并提供每月 2,000 次补全、有限聊天与代理使用以及 Copilot Fusion Standard。",
            "howTo": "登录 GitHub 后在 Copilot 套餐页选择 Free，在 VS Code、CLI 或 github.com 等支持入口使用；在账户用量页面查看剩余额度。",
            "impact": "适合课程项目代码补全、调试和代码解释；生成补丁仍需人工审查。",
            "free": "官方明确为 $0、每月 2,000 次补全且无需信用卡；地区、聊天与代理配额和重置细节官方未统一说明。",
            "category": "daily/monthly replenishing free generations or calls",
            "source": {
              "name": "GitHub Copilot 官方套餐页",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Gemini API Free 等级与实时限额",
            "summary": "Gemini API 的免费等级按模型限制 RPM、TPM 和 RPD；配额与项目使用情况可在 Google AI Studio 查看。",
            "howTo": "在 Google AI Studio 创建项目和 API key，在 Rate limits 页面核对具体模型限额，再按官方文档调用 Gemini API。",
            "impact": "适合摘要、翻译和小型课程原型；应在代码中处理 429 限流，并确认当前模型配额。",
            "free": "官方提供 Free 等级；精确 RPM、TPM、RPD、地区资格和模型配额由 AI Studio 实时限额或官方文档显示，官方未给统一固定数值。",
            "category": "new-user API credits",
            "source": {
              "name": "Google Gemini API 官方文档",
              "published": "官方未说明",
              "url": "https://ai.google.dev/gemini-api/docs/rate-limits"
            }
          },
          {
            "event": "Hugging Face 免费 Hub 与 ZeroGPU",
            "summary": "Hugging Face 官方定价页列出公开 Hub 仓库、免费 CPU/ZeroGPU Spaces 和免费推出的基础共享计算入口。",
            "howTo": "注册 Hugging Face 账号，在 Spaces 创建公开应用或运行带 ZeroGPU 标签的项目，并按官方限制选择硬件。",
            "impact": "适合复现开源模型、制作课程演示和共享数据集；可先免费验证，再决定是否升级或购买硬件。",
            "free": "官方列出 ZeroGPU 为 $0；精确配额、排队、会话时长和地区官方未统一说明。",
            "category": "daily/monthly replenishing free generations or calls",
            "source": {
              "name": "Hugging Face 官方定价页",
              "published": "官方未说明",
              "url": "https://huggingface.co/pricing"
            }
          },
          {
            "event": "Claude Free 网页、桌面与移动端",
            "summary": "Claude Free 为 $0，可在网页、桌面和移动端进行有限聊天、网页搜索、文件创建、代码运行和应用连接。",
            "howTo": "登录 claude.ai 或官方应用选择 Free，在聊天中上传资料或使用 Artifacts 完成阅读、改写和代码练习。",
            "impact": "适合英语改写、资料梳理和编程入门；引用、敏感数据和结论仍需人工核验。",
            "free": "官方标价为 $0，明确有每 5 小时和每周使用限制；精确配额、地区、年龄资格和重置规则官方未说明。",
            "category": "long-term free web/app access",
            "source": {
              "name": "Claude 官方定价页",
              "published": "官方未说明",
              "url": "https://claude.com/pricing"
            }
          },
          {
            "event": "GitHub Student Developer Pack",
            "summary": "GitHub Education 为经审核学生汇集开发工具、云资源、学习课程和合作伙伴权益。",
            "howTo": "登录 GitHub Education 提交学校与学生身份，经审核后在 Pack 页面逐项领取合作伙伴优惠或课程资源。",
            "impact": "适合课程项目、作品集、云部署和竞赛准备；可集中管理版本控制、开发环境与学习资源。",
            "free": "官方面向经审核的学生；地区、学校资格、每项额度、有效期和审核要求官方未统一说明。",
            "category": "verified student / education benefit",
            "source": {
              "name": "GitHub Education 官方页面",
              "published": "官方未说明",
              "url": "https://education.github.com/pack"
            }
          },
          {
            "event": "Kimi K2.5 可下载开放权重",
            "summary": "Moonshot AI 官方 Hugging Face 模型卡提供 Kimi-K2.5 权重、运行方式和 Modified MIT License。",
            "howTo": "访问 moonshotai/Kimi-K2.5 模型卡下载权重或使用兼容推理库加载，部署前阅读 License 和硬件要求。",
            "impact": "适合视觉理解、跨模态推理和 agent 工具实验；可在本地或托管环境比较推理与部署成本。",
            "free": "官方提供可下载权重和 Modified MIT License；托管推理配额、地区、商用限制细节和硬件成本官方未统一说明。",
            "category": "downloadable open model weights with clear license",
            "source": {
              "name": "Moonshot AI 官方 Hugging Face 模型卡",
              "published": "官方未说明",
              "url": "https://huggingface.co/moonshotai/Kimi-K2.5"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "Schoolgirl from viral BBC clip now senior lawyer with an OBE",
            "source": "BBC",
            "published": "2026-12-18",
            "url": "https://www.bbc.co.uk/news/articles/ck4gnn13rr6mo",
            "readingTime": 8,
            "topic": "education, culture and gender",
            "summary": "文章从一段 1971 年被重新传播的 BBC 采访切入：两名当时的中学生批评女性就业机会与职业声望不足，并直言要等长大后证明自己。报道随后追踪其中一位 Polly Weitzman 的职业轨迹，说明她从爱丁堡大学毕业后成为律师合伙人，并在公职通讯监管领域担任总法律顾问，2021年获 OBE；文章用她的回忆把个人成就与家庭、学校和时代支持联系起来。结构依次为旧访谈争议、个人职业发展、长期制度变化、当事人的当下反思。结论既肯定个人突破，也指出这段影像之所以引发共鸣，是因为男女职业机会不均的历史仍需在教育、家庭和公共机构中持续检视。",
            "reason": [
              "主题涉及性别、教育机会、职业身份和社会变迁，贴合考研英语的文化与社会议题。",
              "文章以历史影像、个人履历和记者访谈递进，适合训练个案与制度意义的关系。",
              "阅读理解可考查旧访谈语境、职业成就、OBE 意义、支持系统及“挑战现状”的含义。",
              "词汇覆盖 status quo、inequality、career、public sector、glass ceiling 等抽象表达。",
              "写作可借鉴用复古影像与最新成就形成跨度，再讨论个人努力与制度支持的相互作用。"
            ],
            "vocabulary": [
              {
                "word": "status quo",
                "phonetic": "/ˌsteɪtəskwəʊ/",
                "part": "n.",
                "translation": "现状；既有秩序"
              },
              {
                "word": "inequality",
                "phonetic": "/ˌɪnɪˈkwɒləti/",
                "part": "n.",
                "translation": "不平等"
              },
              {
                "word": "challenge",
                "phonetic": "/ˈtʃælɪndʒ/",
                "part": "v./n.",
                "translation": "质疑；挑战"
              },
              {
                "word": "public sector",
                "phonetic": "/ˌpʌblɪk ˈsektə(r)/",
                "part": "n.",
                "translation": "公共部门"
              },
              {
                "word": "appointed",
                "phonetic": "/əˈpɔɪntɪd/",
                "part": "adj./v.",
                "translation": "被任命的；委任"
              },
              {
                "word": "belief",
                "phonetic": "/bɪˈliːf/",
                "part": "n.",
                "translation": "信念；信任"
              },
              {
                "word": "glass ceiling",
                "phonetic": "/ˌglɑːs ˈsiːlɪŋ/",
                "part": "n.",
                "translation": "职业晋升中的隐形障碍"
              },
              {
                "word": "achieve",
                "phonetic": "/əˈtʃiːv/",
                "part": "v.",
                "translation": "实现；取得成就"
              },
              {
                "word": "corporate",
                "phonetic": "/ˈkɔːpərət/",
                "part": "adj.",
                "translation": "公司的；企业的"
              }
            ],
            "sentences": [
              {
                "original": "You always see these men telling you what the news is, I’ve never seen a lady.",
                "analysis": [
                  "主干是 You see men telling you...和 I’ve never seen a lady。",
                  "always 与强调媒体中男性长期占据新闻话语位置。",
                  "telling you what the news is是现在分词短语作宾语补足语。",
                  "never seen与现在完成时表示至今未见女性出现在该位置。",
                  "句子通过对比建立性别可见性与职业机会不均的具体例证。"
                ],
                "translation": "你总能看到这些男性告诉你新闻是什么，我却从未见过一位女性。"
              },
              {
                "original": "If we were allowed to try, we would prove that we could do men’s jobs.",
                "analysis": [
                  "主句是 we would prove，if从句使用过去时间虚拟结构表示机会受限。",
                  "were allowed强调当时缺乏尝试机会，而非能力不足。",
                  "that从句说明“证明”的具体内容是能够胜任男性职业。",
                  "if...would体现反事实逻辑，突出制度限制的因果作用。",
                  "句式适合表达“去除障碍后才能检验潜能”的论点。"
                ],
                "translation": "如果允许我们尝试，我们会证明自己能胜任男性的工作。"
              },
              {
                "original": "I’m proud of my legal and public policy career and hope that I’ve helped to challenge the status quo.",
                "analysis": [
                  "主干是 I’m proud和 I hope。",
                  "of引出的career和public policy限定成就领域。",
                  "challenge the status quo是名词性宾语从句hope后接的that从句核心。",
                  "完成时’ve helped表示长期职业对现状的累积影响。",
                  "句子把个人职业成就与公共制度变革连接起来。"
                ],
                "translation": "我为自己的法律和公共政策事业感到自豪，并希望自己曾帮助过挑战现状。"
              }
            ]
          },
          {
            "title": "Congress passes long-awaited farm bill, with 2-year delay to federal SNAP cuts",
            "source": "NPR",
            "published": "2026-12-18",
            "url": "https://www.npr.org/2026/12/18/nx-s1-6076328/farm-bill-snap-food-assistance-delay-cuts",
            "readingTime": 10,
            "topic": "economics and social policy",
            "summary": "文章报道美国参议院以88票对9票通过长期停滞的农业与食品法案，并给出两年缓冲，以推迟州政府分担联邦食品援助资金的安排。报道先说明该法案是2018年以来首个完整农法案，随后解释原定改革把部分SNAP成本转移给州政府，可能迫使预算紧张地区缩减资格或撤出项目。文章引用民主党、州机构、反饥饿组织和共和党人的不同立场：支持者认为两年可用于降低申报差错而不牺牲援助，反对者担心拖延仍无法解决即将到来的成本压力。结论是法案赢得了短期呼吸空间，但尚未解决运营资金削减、工作要求和申请程序负担，可能继续影响低收入家庭。",
            "reason": [
              "主题涉及社会保障、联邦州关系、农业政策和家庭福利，符合考研英语经济与社会议题。",
              "文章采用立法通过、政策背景、争议各方和未决影响的递进结构，适合训练因果与立场分析。",
              "阅读理解可考查投票数字、成本分担、两年延缓、申报差错与援助覆盖面的区别。",
              "词汇覆盖 funding model、cost-sharing、eligibility、work requirements、administrative burden等公共政策表达。",
              "写作可借鉴用数字、主要争议和利益方立场解释政策妥协，并区分短期缓解与结构性问题。"
            ],
            "vocabulary": [
              {
                "word": "concession",
                "phonetic": "/kənˈseʃən/",
                "part": "n.",
                "translation": "让步；妥协"
              },
              {
                "word": "cost-sharing",
                "phonetic": "/ˈkɒstˌʃeərɪŋ/",
                "part": "n.",
                "translation": "成本分担"
              },
              {
                "word": "eligibility",
                "phonetic": "/ˌelɪdʒəˈbɪləti/",
                "part": "n.",
                "translation": "资格；合格条件"
              },
              {
                "word": "work requirements",
                "phonetic": "/wɜːk rɪˈkwaɪəmənts/",
                "part": "n.",
                "translation": "工作要求"
              },
              {
                "word": "administrative burden",
                "phonetic": "/ədˌmɪnɪstreɪtɪv ˈbɜːdən/",
                "part": "n.",
                "translation": "行政负担"
              },
              {
                "word": "payment error",
                "phonetic": "/ˈpeɪmənt ˈerə(r)/",
                "part": "n.",
                "translation": "支付差错"
              },
              {
                "word": "funding model",
                "phonetic": "/ˈfʌndɪŋ ˈmɒdəl/",
                "part": "n.",
                "translation": "资金模式"
              },
              {
                "word": "breathing room",
                "phonetic": "/ˈbriːðɪŋ ruːm/",
                "part": "n.",
                "translation": "缓冲时间；喘息空间"
              },
              {
                "word": "anti-hunger",
                "phonetic": "/ˌæntiˈhʌŋgər/",
                "part": "adj.",
                "translation": "反饥饿的"
              }
            ],
            "sentences": [
              {
                "original": "For the first time ever, states will be required to pay for a portion of food aid.",
                "analysis": [
                  "主干是 states will be required to pay。",
                  "For the first time ever强调这是前所未有的政策变化。",
                  "a portion限定州政府只需承担援助的一部分。",
                  "of food aid明确资金流向，避免与一般州财政混淆。",
                  "句子是政策转变的核心，解释联邦与地方责任重新分配。"
                ],
                "translation": "州政府将首次被要求承担一部分食品援助资金。"
              },
              {
                "original": "This measure gives states more time to implement the cost-sharing requirement.",
                "analysis": [
                  "主干是 This measure gives states time。",
                  "more time是直接宾语补充，说明政策功能是延迟执行。",
                  "to implement引导目的状语，限定州政府需要完成的动作。",
                  "the cost-sharing requirement回指州政府承担部分援助成本。",
                  "句子用支持者立场把争议表述为实施时间问题。"
                ],
                "translation": "这项措施让各州有更多时间实施成本分担要求。"
              },
              {
                "original": "The legislation does not go far enough and more work is needed.",
                "analysis": [
                  "前半句主干是 the legislation does not go far enough。",
                  "far enough表示现有政策目标没有达到批评者要求的程度。",
                  "and连接并列否定对政策的批评和后续行动建议。",
                  "more work is needed强调仅靠法案无法解决援助结构问题。",
                  "逻辑关系为短期妥协之后仍需继续改革。"
                ],
                "translation": "该立法还不够深入，仍需要更多工作。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-12-18",
      "status": "ready",
      "ai": {
        "intro": "今日聚焦 GitHub Copilot 云端个性化、代码质量排查与拉取请求协作；配额、地区和套餐资格以官方页面为准。",
        "updates": [
          {
            "event": "Copilot 可通过 dotfiles 同步云端个性化",
            "summary": "GitHub 新增将个人 skills、自定义 agents 和自定义 instructions 放进 dotfiles 仓库并同步到 Copilot 云端会话的能力；GitHub.com、GitHub Mobile 和其他云端客户端可共享这些个性化配置。",
            "howTo": "在个人 dotfiles 仓库中放入 `.copilot` 目录及相应 skills、agents 和 instructions；打开 Copilot 在云端设置，选择该仓库并启用“Sync your customizations to the cloud”，随后在 github.com 的 Customize 页面或 agent picker 中查看。",
            "impact": "学生可把课程代码规范、常用审查规则和项目提示模板随项目同步，减少重复配置，也能在 github.com 与移动端使用一致的工作方式；提交前仍需检查 agent 权限和生成的变更。",
            "free": "官方称现已在 github.com 和 GitHub Enterprise Cloud 可用，GitHub Enterprise Server 3.25 将支持；具体哪些套餐、用户配额、地区和额度限制官方未说明。",
            "category": "GitHub Copilot 个性化",
            "source": {
              "name": "GitHub 官方更新日志",
              "published": "2026-12-17",
              "url": "https://blog.github.com/changelog/2026-12-17-sync-your-copilot-customizations-to-the-cloud-with-dotfiles/"
            }
          },
          {
            "event": "GitHub MCP 新增代码质量发现列表工具",
            "summary": "GitHub MCP server 的 `list_code_quality_findings` 工具可让 AI agents 列出、排序和翻页查看仓库中的开放或关闭代码质量发现，并与现有详情工具衔接。",
            "howTo": "在 GitHub MCP server 配置中启用 `code_quality` toolset；仓库需已启用 GitHub Code Quality，并向 agent 提问“列出开放的代码质量发现”或“显示最近 10 条并修复第一条”。",
            "impact": "课程项目或开源仓库可让 agent 汇总重复、复杂度或可维护性问题，再逐项核对修复方案；生成补丁后仍应运行测试并人工审查。",
            "free": "官方说明可用于 GitHub Team 和 Enterprise Cloud，不支持 Enterprise Server；价格、配额、地区和其他套餐资格官方未统一说明。",
            "category": "GitHub MCP 与代码质量",
            "source": {
              "name": "GitHub 官方更新日志",
              "published": "2026-12-17",
              "url": "https://blog.github.com/changelog/2026-12-17-list-github-code-quality-findings-with-the-github-mcp-server/"
            }
          },
          {
            "event": "拉取请求 Overview 支持重跑检查与管理评审",
            "summary": "GitHub 为拉取请求 Overview 公测页新增从页面直接重跑失败的 Checks、从评审卡片 dismiss review，以及查看描述编辑历史、反馈 Copilot review 和恢复分支等操作。",
            "howTo": "打开拉取请求并选择新 Overview，展开 Checks 后对失败任务使用 Re-run job；有权限时可从 review 卡片的 More actions 菜单选择 Dismiss review 并填写原因。",
            "impact": "学生在小组项目或课程作业中可减少页面切换，快速重跑构件、整理评审意见并追踪描述变化；dismiss 权限和重跑资格仍需遵守仓库设置。",
            "free": "官方称该页面在 GitHub Free、Team 和 Enterprise plans 公测；精确配额、地区限制和企业策略官方未说明。",
            "category": "GitHub 协作更新",
            "source": {
              "name": "GitHub 官方更新日志",
              "published": "2026-12-17",
              "url": "https://blog.github.com/changelog/2026-12-17-pull-request-overview-page-improvements-public-preview/"
            }
          }
        ],
        "deals": [
          {
            "event": "GitHub Copilot Free 每月补全与基础入口",
            "summary": "GitHub 官方套餐页提供 Copilot Free，并列出每月 2,000 次代码补全及支持的编程与聊天入口。",
            "howTo": "登录 GitHub，在 Copilot 套餐页选择 Free，并在支持的编辑器或 github.com 使用；在账户页面查看剩余用量。",
            "impact": "适合课程项目代码补全、调试和代码解释；生成内容仍需人工审查。",
            "free": "官方明确为 $0/月、每月 2,000 次补全且无需信用卡；聊天配额、地区、年龄资格和额度重置规则官方未统一说明。",
            "category": "daily/monthly replenishing free generations or calls",
            "source": {
              "name": "GitHub Copilot 官方套餐页",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "GitHub Student Developer Pack",
            "summary": "经 GitHub Education 审核的学生可领取开发工具、云资源、学习课程和合作伙伴权益。",
            "howTo": "登录 GitHub Education，提交学校与学生身份信息申请 Student Developer Pack；审核通过后逐项领取合作伙伴权益。",
            "impact": "适合课程项目、作品集、云部署和竞赛准备；每项合作伙伴权益可能有独立资格和期限。",
            "free": "官方说明面向经审核的学生；具体地区、学校资格、额度、有效期和审核要求官方未统一说明。",
            "category": "verified student / education benefit",
            "source": {
              "name": "GitHub Education 官方页面",
              "published": "官方未说明",
              "url": "https://education.github.com/pack"
            }
          },
          {
            "event": "Gemini API Free 等级",
            "summary": "Google 官方文档说明 Gemini API Free 等级按 RPM、TPM 和 RPD 限制可用，配额可在 Google AI Studio 查看。",
            "howTo": "登录 Google AI Studio 创建项目和 API key，在实时配额页面查看模型限额，再按官方文档调用 Gemini API。",
            "impact": "适合课程原型、摘要、翻译和小型应用验证；开发时应处理 429 限流并核对模型实际配额。",
            "free": "官方存在 Free 等级；具体模型 RPM、TPM、RPD、地区资格和配额重置以 AI Studio 实时显示为准。",
            "category": "new-user API credits",
            "source": {
              "name": "Google Gemini API 官方文档",
              "published": "官方未说明",
              "url": "https://ai.google.dev/gemini-api/docs/rate-limits"
            }
          },
          {
            "event": "Claude Free 网页、桌面与移动端",
            "summary": "Anthropic 官方定价页列出 Claude Free 为 $0，并可在网页、桌面和移动端使用有限的聊天、文件、搜索和代码功能。",
            "howTo": "登录 Claude并选择 Free，在网页、桌面或移动应用中进行阅读、改写、构思或代码练习。",
            "impact": "适合英语改写、资料梳理和编程入门；敏感资料、引用与结论仍需人工核验。",
            "free": "官方标价为 $0，Free 有每 5 小时和每周的限制；精确配额、地区、年龄限制和重置规则官方未说明。",
            "category": "long-term free web/app access",
            "source": {
              "name": "Claude 官方定价页",
              "published": "官方未说明",
              "url": "https://claude.com/pricing"
            }
          },
          {
            "event": "Hugging Face 免费 Hub 与 ZeroGPU",
            "summary": "Hugging Face 官方定价页列出公开仓库、Spaces 和 ZeroGPU 的免费入口，并明确 ZeroGPU 为免费计算。",
            "howTo": "注册 Hugging Face 账号，在 Spaces 中创建公开应用或运行支持 ZeroGPU 的项目，按官方文档确认框架与排队限制。",
            "impact": "适合复现开源模型、制作课程演示、共享数据集或运行小型多模态实验。",
            "free": "官方列出免费 Hub 与 ZeroGPU；具体配额、排队、会话时长、地区和额度重置规则官方未统一说明。",
            "category": "daily/monthly replenishing free generations or calls",
            "source": {
              "name": "Hugging Face 官方定价页",
              "published": "官方未说明",
              "url": "https://huggingface.co/pricing"
            }
          },
          {
            "event": "Kimi K2.5 可下载开放权重",
            "summary": "Moonshot AI 在 Hugging Face 的官方模型卡提供 Kimi-K2.5 权重，并标注 Modified MIT License。",
            "howTo": "访问 Moonshot AI 官方 Hugging Face 模型仓库，在兼容环境下载权重或打开仓库中的运行说明；使用前阅读 LICENSE 和模型卡限制。",
            "impact": "适合本地或托管环境中的视觉理解、跨模态推理和 agentic 工具实验；硬件需求和部署成本需自行测试。",
            "free": "官方模型卡提供可下载权重并标注 Modified MIT License；托管推理配额、地区、商用限制细节和硬件成本官方未统一说明。",
            "category": "downloadable open model weights with clear license",
            "source": {
              "name": "Moonshot AI 官方 Hugging Face 模型卡",
              "published": "官方未说明",
              "url": "https://huggingface.co/moonshotai/Kimi-K2.5"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "My £83 a year pension forecast was a shock - it’s never too late to start saving",
            "source": "BBC",
            "published": "2026-12-17",
            "url": "https://www.bbc.co.uk/news/articles/c63rg228pjrpo",
            "readingTime": 9,
            "topic": "economics and retirement",
            "summary": "文章以一位女性打开养老金年度结算通知、发现退休年金只有每年83英镑为切入点，先说明个人在育儿和兼职工作中中断或忽视储蓄的经历，再用咨询、合并旧养老金和持续投资三个步骤展示补救过程。随后报道把个案上升到制度层面：约1800万英国成年人未存养老，1500万人存得不足，职业中断、兼职和低薪使女性更容易依赖国家养老金。文章还引用养老金顾问和专业人士，强调追踪旧账户、复利、定期小额供款和尽早开始都能改变退休准备程度；结论不是人人都能补上既有差距，而是财富积累与可负担退休生活高度依赖长期行动和制度支持。",
            "reason": [
              "主题涉及养老财政、性别差距、个人理财和社会保障，符合考研英语经济与社会议题。",
              "文章采用个案—制度数据—专家建议—再次个案的递进结构，便于分析例证与概括之间的关系。",
              "阅读理解可考查复利、职业中断、养老金追踪、男女差距及个人补救与公共问题的区分。",
              "词汇覆盖pot、consolidate、under-saving、career breaks、compound interest等金融与政策表达。",
              "写作可借鉴用具体数字和个人经历铺垫，再用官方数据说明结构性问题并给出可操作建议。"
            ],
            "vocabulary": [
              {
                "word": "pension pot",
                "phonetic": "/ˈpenʃən pɒt/",
                "part": "n.",
                "translation": "养老金账户结余"
              },
              {
                "word": "consolidate",
                "phonetic": "/kənˈsɒlɪdeɪt/",
                "part": "v.",
                "translation": "合并；整合"
              },
              {
                "word": "under-saving",
                "phonetic": "/ˌʌndəˈseɪvɪŋ/",
                "part": "n.",
                "translation": "储蓄不足"
              },
              {
                "word": "auto-enrolment",
                "phonetic": "/ˌɔːtəʊ ɪnˈrəlmənt/",
                "part": "n.",
                "translation": "自动参保；自动加入养老金计划"
              },
              {
                "word": "career break",
                "phonetic": "/kəˈrɪə breɪk/",
                "part": "n.",
                "translation": "职业中断"
              },
              {
                "word": "compound interest",
                "phonetic": "/ˈkɒmpaʊnd ˈɪntrəst/",
                "part": "n.",
                "translation": "复利"
              },
              {
                "word": "contribution",
                "phonetic": "/ˌkɒntrɪˈbjuːʃən/",
                "part": "n.",
                "translation": "缴款；贡献"
              },
              {
                "word": "reliant",
                "phonetic": "/rɪˈlaɪənt/",
                "part": "adj.",
                "translation": "依赖的"
              },
              {
                "word": "retirement prospect",
                "phonetic": "/rɪˈtaɪəmənt ˈprɒspekt/",
                "part": "n.",
                "translation": "退休前景"
              }
            ],
            "sentences": [
              {
                "original": "That would give her just £83 a year in her retirement.",
                "analysis": [
                  "句子主干是 That would give her £83 a year。",
                  "That回指前文的约2000英镑养老金账户结余。",
                  "would表示以当前账户价值推算未来年金，体现假设与条件。",
                  "介词短语 in her retirement限定供款所能支持的时间段。",
                  "数字和年金之间形成鲜明对比，是新闻导语中常用的冲击性表达。"
                ],
                "translation": "照这样的数额估算，她退休后每年只能得到83英镑。"
              },
              {
                "original": "The sooner we start, the more options we'll have when we reach retirement.",
                "analysis": [
                  "句首使用The sooner... the more...的相关比较结构。",
                  "start与reach retirement构成时间上的先后关系。",
                  "options表示退休后可选择的生活和财务方案。",
                  "句中以顾问建议把长期储蓄与未来自由联系起来。",
                  "该句适合写作中论证“越早行动、选择越多”的因果关系。"
                ],
                "translation": "开始得越早，我们退休时能够拥有的选择就越多。"
              },
              {
                "original": "Starting at 40 or 50 still gives you years of potential growth.",
                "analysis": [
                  "主干是 Starting at 40 or 50 gives you years。",
                  "动名词短语作主语，表达特定年龄开始储蓄这一行为。",
                  "still强调即使起步较晚，仍然存在改进空间。",
                  "potential growth兼指复利和长期资金增长。",
                  "句式适合用来提出具有鼓励意义但不夸大效果的建议。"
                ],
                "translation": "即使在40岁或50岁才开始，仍然有多年的潜在增长时间。"
              }
            ]
          },
          {
            "title": "“Demonic activity is alive and well”: the exorcists of the Caribbean",
            "source": "The Guardian",
            "published": "2026-12-17",
            "url": "https://www.theguardian.com/world/2026/dec/17/exorcists-caribbean-christianity-demonic-activity-possession",
            "readingTime": 10,
            "topic": "culture and health",
            "summary": "文章报道加勒比地区天主教和新教驱魔实践如何与传统宗教、殖民历史及现代精神健康体系交织。报道先描写圣卢西亚神父Lambert St Rose声称驱除恶魔的经历，并说明国际驱魔组织正呼吁教区配备受训人员；随后引用牙买加精神科医生Wendel Abel强调，没有证据显示驱魔本身是有效治疗，失神状态也可能由压力、癫痫、物质滥用或精神疾病引起。文章在宗教信仰与科学证据之间呈现不同的解释标准，也说明许多社区会先求助宗教人士，或者同时接受宗教与精神科帮助。结论并非简单否定文化信念，而是主张尊重信仰、识别危险症状，并让医疗与精神干预协同，而不是互相取代。",
            "reason": [
              "主题涉及宗教、文化、精神健康和证据标准，适合考研英语文化与社会议题。",
              "文章由个案引入，再引入教会政策、文化结构、医学证据和安全风险，形成多层论证。",
              "阅读理解可考查宗教解释与医学解释的分歧、文化背景、协作模式及拒绝治疗的危险。",
              "词汇覆盖deliverance、possession、dissociative disorders、dysfunction、persecutory等抽象表达。",
              "写作可借鉴在尊重文化差异的同时区分信仰体验与临床证据，并提出协作性解决方案。"
            ],
            "vocabulary": [
              {
                "word": "deliverance",
                "phonetic": "/dɪˈlɪvə.rəns/",
                "part": "n.",
                "translation": "解脱；驱除（邪灵）"
              },
              {
                "word": "possession",
                "phonetic": "/pəˈzeʃən/",
                "part": "n.",
                "translation": "附体；被精神力量控制"
              },
              {
                "word": "exorcist",
                "phonetic": "/ˈeksɔːsɪst/",
                "part": "n.",
                "translation": "驱魔者"
              },
              {
                "word": "dissociative",
                "phonetic": "/dɪˈsəʊʃiətɪv/",
                "part": "adj.",
                "translation": "分离性的；解离的"
              },
              {
                "word": "dysfunction",
                "phonetic": "/dɪsˈfʌŋkʃən/",
                "part": "n.",
                "translation": "功能障碍"
              },
              {
                "word": "precede",
                "phonetic": "/prɪˈsiːd/",
                "part": "v.",
                "translation": "先于；在…之前发生"
              },
              {
                "word": "persecutory",
                "phonetic": "/pəˈsjuːkətəri/",
                "part": "adj.",
                "translation": "被迫害妄想的"
              },
              {
                "word": "discern",
                "phonetic": "/dɪˈsɜːn/",
                "part": "v.",
                "translation": "辨别；识别"
              },
              {
                "word": "indigenous",
                "phonetic": "/ɪnˈdɪdʒənəs/",
                "part": "adj.",
                "translation": "本土的；原住的"
              }
            ],
            "sentences": [
              {
                "original": "There are no comprehensive figures showing how many exorcisms are performed across the Caribbean.",
                "analysis": [
                  "句子主干是 there are no figures，使用存在句强调资料缺失。",
                  "comprehensive修饰 figures，说明现有数据既不完整也缺乏统一统计。",
                  "showing引导非谓语从句，说明这些数据本应揭示的对象。",
                  "across the Caribbean限定报道范围，避免把个案推断为全区事实。",
                  "句式常用于区分可信事实与地区传闻。"
                ],
                "translation": "目前没有全面的数据可以显示整个加勒比地区执行了多少次驱魔仪式。"
              },
              {
                "original": "From a scientific point of view, there’s not any evidence base to support the fact that exorcism is an effective form of treatment.",
                "analysis": [
                  "主干是 there’s not any evidence base。",
                  "From a scientific point of view限定作者所呈现的证据立场。",
                  "support the fact后接that从句，说明证据所需证明的核心主张。",
                  "not...any与effective的否定搭配清楚区分信仰观点和治疗证据。",
                  "该句适合写作中通过限定视角避免绝对否定文化实践。"
                ],
                "translation": "从科学角度来看，目前没有证据基础支持驱魔是一种有效治疗形式这一说法。"
              },
              {
                "original": "Rather than dismiss those beliefs, he advocates collaboration.",
                "analysis": [
                  "Rather than引导否定比较，突出不应直接否认信仰。",
                  "dismiss作动词表示轻率驳斥；collaboration表示多方合作。",
                  "主语he回指精神科医生，体现专家对文化敏感性的立场。",
                  "句式以but或rather than形成观点转折，是议论文常见结构。",
                  "该句可用于论证尊重文化与保障医疗安全并行。"
                ],
                "translation": "他主张的不是驳斥这些信仰，而是推动各方合作。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-12-17",
      "status": "ready",
      "ai": {
        "intro": "今日聚焦 Copilot 在 Xcode 与安全审查中的新能力，以及 OpenAI 与电信网络的实时翻译落地；配额、地区和费用以官方页面为准。",
        "updates": [
          {
            "event": "GitHub Copilot 正式进入 Xcode",
            "summary": "GitHub 宣布 Copilot 在 Xcode 27.3 中正式可用，可直接通过 Xcode 内置 Coding Intelligence 完成写代码、探索代码库和跨文件修改；原有独立 Xcode 扩展仍保留。",
            "howTo": "升级至 Xcode 27.3，在 Xcode > Settings > Intelligence 中配置 GitHub Copilot；也可继续使用 GitHub Copilot for Xcode 独立扩展。",
            "impact": "学生可在 macOS 的原生 Xcode 工作流中解释项目、生成代码并跨文件改动，适合课程或竞赛中的 Swift/iOS 开发；提交前仍需运行测试并逐段审查变更。",
            "free": "官方称所有 Copilot plans 均受支持；具体套餐是否免费、地区、配额、额度消耗和额度重置规则官方未统一说明。",
            "category": "GitHub Copilot 集成更新",
            "source": {
              "name": "GitHub Changelog",
              "published": "2026-12-16",
              "url": "https://blog.github.com/changelog/2026-12-16-github-copilot-in-xcode-now-in-stable-ga/"
            }
          },
          {
            "event": "GitHub 代码扫描告警可批量交给 Agentic Autofix",
            "summary": "GitHub REST API 新增将同一仓库最多 25 条代码扫描告警一次性分配给 agentic autofix 的能力，提交后可队列化生成修复会话。",
            "howTo": "仓库启用 agentic autofix 后，向 POST /repos/{owner}/{repo}/code-scanning/agentic-autofixes 发送含 alert_numbers 数组的请求；调用者需要仓库写权限和代码扫描告警管理权限。",
            "impact": "学生维护课程或开源仓库时，可批量把同仓库告警交给 Copilot 生成修复草案，再逐条核对代码、权限和测试结果。",
            "free": "官方明确面向 GitHub Code Security 和 GitHub Advanced Security 客户，限 GitHub Enterprise Cloud（含数据驻留），不支持 Enterprise Server；价格、配额和地区官方未说明。",
            "category": "GitHub 安全代理更新",
            "source": {
              "name": "GitHub Changelog",
              "published": "2026-12-16",
              "url": "https://blog.github.com/changelog/2026-12-16-assign-code-scanning-alerts-to-agentic-autofix-with-github-rest-api/"
            }
          },
          {
            "event": "Deutsche Telekom 将实时翻译嵌入电话网络",
            "summary": "Deutsche Telekom 使用 OpenAI 模型、Codex 和现有网络能力推出 Magenta AI Assistant 的实时通话翻译；该服务于 2026 年 12 月上线，无需额外应用或专用手机。",
            "howTo": "在支持 Magenta AI Assistant 的德电网络或设备中发起或接听电话，并选择实时翻译；具体国家、设备和操作入口官方未在该页面统一列出。",
            "impact": "学生可设想跨语言看病、求职、旅行和紧急求助场景，并用于练习口语表达、术语核对和对跨语言沟通的风险评估。",
            "free": "官方未说明免费使用范围、地区、设备资格、通话分钟数、月度配额或价格。",
            "category": "OpenAI 电信应用更新",
            "source": {
              "name": "OpenAI 官方案例",
              "published": "2026-12-16",
              "url": "https://openai.com/business/customer-stories/deutsche-telekom-iaw"
            }
          }
        ],
        "deals": [
          {
            "event": "GitHub Copilot Free 每月补全与基础入口",
            "summary": "GitHub 官方套餐页提供 Copilot Free，列出每月 2,000 次代码补全和 CLI、agent mode 等基础入口。",
            "howTo": "登录 GitHub，在 GitHub Copilot 页面选择 Free，并在支持的编辑器或 github.com 中使用。可在 Copilot 账户页面查看剩余用量。",
            "impact": "适合课程项目代码补全、调试、解释代码和小型代理任务；需要云端审查或高级模型时先核对套餐限制。",
            "free": "官方明确为 $0/月、每月 2,000 次补全且无需信用卡；聊天、agent 配额、地区和账户资格官方未统一说明。",
            "category": "daily/monthly replenishing free generations or calls",
            "source": {
              "name": "GitHub Copilot 官方套餐页",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "GitHub Student Developer Pack 学生权益",
            "summary": "经 GitHub Education 审核的学生可领取开发工具、云资源、学习课程和合作伙伴权益。",
            "howTo": "登录 GitHub Education，提交学校与身份信息申请 Student Developer Pack；审核通过后逐项领取合作伙伴产品或教育权益。",
            "impact": "适合课程项目、作品集、云部署、竞赛与开发认证准备；每项服务可能有独立资格和额度。",
            "free": "官方说明面向经审核的学生；具体地区、学校资格、额度、有效期和审核要求官方未统一说明。",
            "category": "verified student / education benefit",
            "source": {
              "name": "GitHub Education 官方页面",
              "published": "官方未说明",
              "url": "https://education.github.com/pack"
            }
          },
          {
            "event": "Hugging Face 免费 Hub 与 ZeroGPU",
            "summary": "Hugging Face 官方定价页提供免费 Hub 共享入口，并列出免费 ZeroGPU 计算与公开模型、数据集和 Spaces。",
            "howTo": "注册 Hugging Face 账号，在 Spaces 中创建公开应用或运行支持 ZeroGPU 的项目；按官方文档确认框架、排队和运行限制。",
            "impact": "适合复现开源模型、制作课程演示、共享数据集或运行文本、图像和多模态小实验。",
            "free": "官方列出免费 Hub 与 ZeroGPU；具体配额、排队、单次时长、地区和额度重置规则官方未统一说明。",
            "category": "daily/monthly replenishing free generations or calls",
            "source": {
              "name": "Hugging Face 官方定价页",
              "published": "官方未说明",
              "url": "https://huggingface.co/pricing"
            }
          },
          {
            "event": "Google Colab 免费云端 Notebook",
            "summary": "Google Colab 提供可在浏览器中运行 Python 和共享 Notebook 的免费入口，适合数据分析、机器学习和课程复现。",
            "howTo": "登录 Google 账号并访问 Colab，打开或上传 Notebook，选择运行时后执行代码；可挂载 Google Drive 保存与分享项目。",
            "impact": "适合无需本地配置即可完成数据清洗、统计分析、模型训练、图表绘制和作业演示。",
            "free": "官方提供免费入口；具体免费算力型号、配额、会话时长、地区和每日额度官方未统一说明。",
            "category": "long-term free web/app access",
            "source": {
              "name": "Google Colab 官方入口",
              "published": "官方未说明",
              "url": "https://colab.research.google.com/signup"
            }
          },
          {
            "event": "Kaggle 免费 Notebook 与公开数据",
            "summary": "Kaggle 官方提供免费云端 Notebook、公开数据集、代码共享和机器学习竞赛入口。",
            "howTo": "登录 Kaggle，进入 Code 创建或复制 Notebook，挂载公开数据集并运行 Python 或 R 代码。",
            "impact": "适合数据分析作业、机器学习实验、公开数据复现和竞赛准备；可保存并分享可复现项目。",
            "free": "官方提供免费入口并列出 Notebook 算力选项；精确 GPU、会话时长、配额、地区和额度规则官方未统一说明。",
            "category": "long-term free web/app access",
            "source": {
              "name": "Kaggle 官方 Notebooks 页面",
              "published": "官方未说明",
              "url": "https://www.kaggle.com/code"
            }
          },
          {
            "event": "Gemini API 免费开发者等级",
            "summary": "Google 官方文档说明 Gemini Developer API 的 Free 等级可在未付费项目或免费试用中使用，并按 RPM、TPM、RPD 限流。",
            "howTo": "登录 Google AI Studio，创建 API key 和项目，查看当前模型的 active rate limits，再按官方文档调用 Gemini API。",
            "impact": "适合课程原型、摘要、翻译和小型应用验证；开发前应读取账号显示的实时配额并处理 429 限流。",
            "free": "官方明确存在 Free 等级；具体模型 RPM、TPM、RPD、地区资格和配额重置以账号页面实时显示为准。",
            "category": "new-user API credits",
            "source": {
              "name": "Google Gemini API 官方文档",
              "published": "官方未说明",
              "url": "https://ai.google.dev/gemini-api/docs/rate-limits"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "UK diplomats call for release of UN report on UAE’s role in Sudan civil war",
            "source": "The Guardian",
            "published": "2026-12-16",
            "url": "https://www.theguardian.com/world/2026/dec/16/uk-diplomats-united-nations-report-uae-sudan-civil-war",
            "readingTime": 8,
            "topic": "society and international politics",
            "summary": "文章围绕一份被反复搁置的联合国专家报告展开：英国外交官要求尽快公开报告对苏丹内战、阿联酋、反政府武装及联合国停飞制裁的认定。报道先引用报告声称阿联酋违反武器禁运、为快速支援部队提供武装和雇佣军，并指出埃尔法舍陷落后发生的大规模杀戮与性暴力。随后文章转向外交博弈，说明报告的公开会影响前阿联酋外长娜赛贝竞选联合国秘书长；英、美、俄等安理会成员的立场使候选人争议和机构僵局相互交织。结论并非简单证实各方主张，而是揭示人权证据、武器调查、盟友关系和高层任命如何形成相互牵制的政治结构。",
            "reason": [
              "主题涉及国际组织、武装冲突、外交任命与人权，符合考研英语的社会和国际政治议题。",
              "文章采用问题提出—证据陈述—外交影响—机构规则—争议总结的递进结构，适合训练主旨和论证关系。",
              "阅读理解可考查报告延迟的原因、雇佣军路线、英方立场及秘书长候选人争议之间的因果链。",
              "词汇覆盖entrenched、instrumental、successor、straw poll、caretaker等抽象表达与外交术语。",
              "写作可借鉴用调查数据与具体程序并置，既展示事实分量，也解释外交选择如何重塑公共判断。"
            ],
            "vocabulary": [
              {
                "word": "embargo",
                "phonetic": "/ɛmˈbɑːrɡəʊ/",
                "part": "n.",
                "translation": "禁运；贸易限制"
              },
              {
                "word": "in defiance of",
                "phonetic": "/ɪn dɪˈfaɪəns əv/",
                "part": "prep. phrase",
                "translation": "不顾；违抗"
              },
              {
                "word": "entrenched",
                "phonetic": "/ɪnˈtrentʃt/",
                "part": "adj.",
                "translation": "根深蒂固的；盘踞的"
              },
              {
                "word": "impede",
                "phonetic": "/ɪmˈpiːd/",
                "part": "v.",
                "translation": "阻碍；妨碍"
              },
              {
                "word": "instrumental",
                "phonetic": "/ˌɪnstrəˈmentl/",
                "part": "adj.",
                "translation": "起重要作用的"
              },
              {
                "word": "denial",
                "phonetic": "/dɪˈnaɪəl/",
                "part": "n.",
                "translation": "否认；拒绝承认"
              },
              {
                "word": "straw poll",
                "phonetic": "/strɔː pəʊl/",
                "part": "n.",
                "translation": "非正式投票；摸底投票"
              },
              {
                "word": "caretaker",
                "phonetic": "/ˈkeəteɪkə(r)/",
                "part": "n./adj.",
                "translation": "临时代理人；过渡的"
              },
              {
                "word": "frontrunner",
                "phonetic": "/ˈfrʌnˌrʌnə(r)/",
                "part": "n.",
                "translation": "领跑者；最有力候选人"
              },
              {
                "word": "stalemate",
                "phonetic": "/ˈsteɪlmeɪt/",
                "part": "n.",
                "translation": "僵局；僵持状态"
              }
            ],
            "sentences": [
              {
                "original": "The report was completed in August and contains authoritative accounts of the brutality shown by the UAE-backed Rapid Support Forces.",
                "analysis": [
                  "句子主干是 The report was completed and contains accounts。",
                  "completed in August为过去分词作状语，交代报告完成时间。",
                  "accounts of...是名词性搭配，限定报告包含的具体证据内容。",
                  "and连接完成状态与报告内涵，体现调查事实与所涉暴行的并列关系。"
                ],
                "translation": "报告已于八月完成，其中包含有权威性的描述，说明阿联酋支持的快速支援部队所实施的暴行。"
              },
              {
                "original": "The report’s publication has twice been delayed due to objections from Bahrain, a close ally of the UAE.",
                "analysis": [
                  "句子主干是 The report’s publication has twice been delayed。",
                  "due to objections from Bahrain说明两次延期的直接原因。",
                  "a close ally of the UAE是Bahrain的同位语，补充盟友关系。",
                  "现在完成时强调过去两次行动对当前出版进程的持续影响。"
                ],
                "translation": "由于阿联酋的亲密盟友巴林提出反对，该报告的发布已两次被推迟。"
              },
              {
                "original": "If the UK continues to object, the UN will have to appoint an alternative candidate or defer the appointment for months.",
                "analysis": [
                  "句首If引导真实或假设条件从句。",
                  "主句主干是 the UN will have to appoint an alternative candidate or defer the appointment。",
                  "or连接两种并列后果，体现选择范围。",
                  "句中用外交否决条件推导机构结果，是典型的if–will因果结构。"
                ],
                "translation": "如果英国继续反对，联合国将不得不任命另一位候选人，或将任命推迟数月。"
              }
            ]
          },
          {
            "title": "Britain’s tap water is overwhelmingly safe. So why are some people worried?",
            "source": "BBC News",
            "published": "2026-12-17",
            "url": "https://www.bbc.co.uk/news/articles/cke89rm31487o",
            "readingTime": 9,
            "topic": "health and environment",
            "summary": "文章提出一个表面矛盾：英国官方统计表明约99.97%的饮用水样本合格，监管机构和水务专家也普遍认为供水质量很高，但公众对自来水的信任仍在下降，瓶装水消费持续上升。报道先以Brixham的隐孢子虫污染为例，说明罕见事故如何产生长期恐惧，再通过供水处理流程、实验室检测、国际比较和消费者调查解释科学安全、现实风险与公众感受并不完全同步。文章没有否认个别故障，而是区分系统总体可靠性与局部事件造成的心理影响，最终强调透明沟通、事故问责和信任修复的重要性。",
            "reason": [
              "主题属于健康、环境与公共政策，贴合考研英语常考的公共风险和生活安全议题。",
              "文章以个案和质疑引入，再由数据、流程、专家意见与调查形成解释，适合训练现象—原因—解决结构。",
              "阅读理解可考查统计数据与公众信任的差异、Brixham污染的影响以及科学管理方法。",
              "词汇覆盖overwhelmingly、parasite、contamination、pathogen、confidence等抽象与科技表达。",
              "写作可借鉴用反问句提出矛盾，再用局部数据和跨国比较避免绝对化结论。"
            ],
            "vocabulary": [
              {
                "word": "overwhelmingly",
                "phonetic": "/ˌəʊvəˈwelmɪŋli/",
                "part": "adv.",
                "translation": "压倒性地；绝大多数地"
              },
              {
                "word": "cryptosporidium",
                "phonetic": "/ˌkrɪptəspɔːˈrɪdiəm/",
                "part": "n.",
                "translation": "隐孢子虫（一种寄生虫）"
              },
              {
                "word": "contamination",
                "phonetic": "/kənˌtæmɪˈneɪʃn/",
                "part": "n.",
                "translation": "污染；受污染"
              },
              {
                "word": "disinfection",
                "phonetic": "/ˌdɪsɪnˈfekʃn/",
                "part": "n.",
                "translation": "消毒；杀菌"
              },
              {
                "word": "coagulant",
                "phonetic": "/kəʊˈægjələnt/",
                "part": "n.",
                "translation": "凝结剂；促凝剂"
              },
              {
                "word": "pathogen",
                "phonetic": "/ˈpæθədʒən/",
                "part": "n.",
                "translation": "病原体"
              },
              {
                "word": "confidence",
                "phonetic": "/ˈkɒnfɪdəns/",
                "part": "n.",
                "translation": "信心；可信度"
              },
              {
                "word": "justification",
                "phonetic": "/ˌdʒʌstɪfɪˈkeɪʃn/",
                "part": "n.",
                "translation": "理由；正当理由"
              },
              {
                "word": "perception",
                "phonetic": "/pəˈsepʃn/",
                "part": "n.",
                "translation": "看法；感知"
              },
              {
                "word": "uneasy",
                "phonetic": "/ʌnˈiːzi/",
                "part": "adj.",
                "translation": "不安的；不放心的"
              }
            ],
            "sentences": [
              {
                "original": "What happened in Brixham was so shocking partly because it was so unusual.",
                "analysis": [
                  "句子主干是 What happened was shocking。",
                  "What happened in Brixham是主语从句，概括前文污染事故。",
                  "partly because引出部分原因，避免把结论绝对化。",
                  "句中将事故强度和罕见性联系，解释公众反应为何比常规数据更有冲击力。"
                ],
                "translation": "Brixham发生的事情之所以如此令人震惊，部分原因在于它非常罕见。"
              },
              {
                "original": "The gap between the scientific data and public perception raises important questions.",
                "analysis": [
                  "句子主干是 The gap raises questions。",
                  "between the scientific data and public perception是介词短语，指出两个领域的差距。",
                  "raises重要表示提出问题而非解决问题。",
                  "句子承上启下，从事故叙述转入公众信任与风险沟通分析。"
                ],
                "translation": "科学数据与公众认知之间的差距引发了重要问题。"
              },
              {
                "original": "If we change pH levels and add certain chemicals, then we can clean this water up.",
                "analysis": [
                  "If引导条件从句，说明改变酸碱度和投放化学品。",
                  "主句主干是 we can clean this water up。",
                  "then强化条件与结果之间的直接逻辑。",
                  "句中使用可读的操作步骤解释复杂净水过程，是典型的process语料。"
                ],
                "translation": "如果我们改变酸碱度并添加某些化学物质，就能净化这些水。"
              }
            ]
          },
          {
            "title": "A Trump order led to an English-only federal voter registration form and a lawsuit",
            "source": "NPR",
            "published": "2026-12-16",
            "url": "https://www.npr.org/2026/12/16/nx-s1-6080202/federal-voter-registration-form-multilingual-support",
            "readingTime": 8,
            "topic": "society and politics",
            "summary": "文章报道美国民权组织对联邦选举机构提起诉讼，指控政府在没有说明理由的情况下移除20种语言的全国选民登记表和其他投票资源，使归化公民获得英文以外的投票信息更困难。报道将该变化与2025年将英语定为官方语言的行政命令，以及2026年司法部要求各机构削减非法或非必要的多语言援助计划相连接，但也说明行政命令本身未要求删除其他语言文档。文章重点考察程序合法性、机构成员空缺和法定使命，指出争议并非只涉及语言偏好，而是政策改变是否遵守法规、是否歧视特定族裔和是否损害公民参与。",
            "reason": [
              "主题涉及投票权、语言政策、行政程序和少数群体，符合社会与政治类考研英语阅读。",
              "文章先陈述诉讼，再追溯行政令、DOJ指示和机构法定职责，适合训练因果链与证据组织。",
              "阅读理解可考查表单何时被移除、行政令是否要求删除、民权组织的法律依据及机构权限。",
              "词汇覆盖multilingual、discriminated、proficiency、national origin、removals等抽象政治与法律表达。",
              "写作可借鉴区分直接政策依据与间接舆论解释，避免把未说明的动机当作已证事实。"
            ],
            "vocabulary": [
              {
                "word": "multilingual",
                "phonetic": "/ˌmʌltiˈlɪŋgwəl/",
                "part": "adj.",
                "translation": "多语言的"
              },
              {
                "word": "discriminate",
                "phonetic": "/dɪˈskrɪməneɪt/",
                "part": "v.",
                "translation": "歧视；区别对待"
              },
              {
                "word": "proficiency",
                "phonetic": "/prəˈfɪʃnsi/",
                "part": "n.",
                "translation": "熟练程度；能力"
              },
              {
                "word": "national origin",
                "phonetic": "/ˈnæʃnəl ˈɒrɪdʒɪn/",
                "part": "n.",
                "translation": "民族出身；原籍国"
              },
              {
                "word": "legal challenge",
                "phonetic": "/ˈliːgl ˈtʃælɪndʒ/",
                "part": "n.",
                "translation": "法律诉讼；司法挑战"
              },
              {
                "word": "remove",
                "phonetic": "/rɪˈmuːv/",
                "part": "v.",
                "translation": "移除；撤销"
              },
              {
                "word": "authority",
                "phonetic": "/ɔːˈθɒrəti/",
                "part": "n.",
                "translation": "权力；权限"
              },
              {
                "word": "eligible voter",
                "phonetic": "/ˈelɪdʒəbl ˈvəʊtə(r)/",
                "part": "n.",
                "translation": "符合资格的选民"
              },
              {
                "word": "bipartisan",
                "phonetic": "/baɪˈpɑːtɪzæn/",
                "part": "adj.",
                "translation": "两党参与的；跨党派的"
              },
              {
                "word": "accessible",
                "phonetic": "/əkˈsesəbl/",
                "part": "adj.",
                "translation": "可获得的；易使用的"
              }
            ],
            "sentences": [
              {
                "original": "The Trump administration has illegally cut off public access to multilingual federal voter registration forms.",
                "analysis": [
                  "句子主干是 The administration has cut off access。",
                  "illegally是方式状语，直接表达民权组织的法律判断。",
                  "to forms是介词短语，说明access的对象。",
                  "本句是诉讼主张而非中性事实，应注意报道中随后引用机构和反对意见。"
                ],
                "translation": "民权组织声称，特朗普政府非法切断了公众获取多语言联邦选民登记表的渠道。"
              },
              {
                "original": "Those changes did not follow proper procedures and discriminated against naturalized U.S. citizens.",
                "analysis": [
                  "句子主干是 Those changes did not follow procedures and discriminated。",
                  "did not ... and...并列否定程序和歧视两个判断。",
                  "against naturalized U.S. citizens限定歧视对象。",
                  "句中把制度程序与权益影响并列，是法律论证常见结构。"
                ],
                "translation": "诉讼认为，这些变更既没有遵循适当程序，也歧视了归化后的美国公民。"
              },
              {
                "original": "Providing language assistance to eligible voters has been part of the EAC’s mission from the beginning.",
                "analysis": [
                  "句子主干是 Providing language assistance has been part of the mission。",
                  "Providing language assistance是动名词短语作主语。",
                  "to eligible voters限定援助对象。",
                  "from the beginning强调机构职责具有历史连续性，支持被告方的长期使命论证。"
                ],
                "translation": "从一开始，为符合资格的选民提供语言帮助就一直是选举援助委员会使命的一部分。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-12-16",
      "status": "ready",
      "ai": {
        "intro": "今日聚焦 GitHub Copilot 的云端代理、代码审查和开发工作台更新；配额、地区、费用与企业策略以官方页面为准。",
        "updates": [
          {
            "event": "GitHub Copilot 云端会话新增电脑操作",
            "summary": "GitHub 在 12 月 15 日宣布，Copilot 可在云端沙箱中直接运行、测试和调试应用，并操作预装浏览器或桌面应用，还能分享截图和视频供人工复核。",
            "howTo": "在 GitHub Copilot App、Visual Studio Code、github.com 或 GitHub Mobile 中打开支持云端会话的 Copilot agent；让它运行应用、查看浏览器结果并在对话中请求截图或视频复核。",
            "impact": "学生可让课程项目在远程环境中启动、截图并回放操作过程，适合网页作业、前端调试和跨设备演示；仍需人工检查依赖、端口和最终提交内容。",
            "free": "官方未说明 Free 套餐是否可用、地区是否全量开放、配额或额度消耗；电脑操作在支持云端会话的 Copilot 表面提供。",
            "category": "GitHub Copilot 云端编程更新",
            "source": {
              "name": "GitHub Changelog",
              "published": "2026-12-15",
              "url": "https://github.blog/changelog/2026-12-15-github-copilot-computer-use-available-on-linux-and-in-the-cloud-select-an-option/"
            }
          },
          {
            "event": "Copilot code review 正式提供自适应与 Max 审查",
            "summary": "GitHub 在 12 月 15 日宣布，自适应审查和 Max 审查已全面开放。自适应模式按拉取请求复杂度和风险选择 Lite、Balanced 或 Max；Max 会跨模型独立审查并汇总结果，Secret Protection AI Scan 与依赖等安全检查也已全面开放。",
            "howTo": "在支持的仓库拉取请求的 Reviewers 菜入口选择 Copilot，并设置 Lite、Balanced、Max 或 Adaptive；组织和企业也可在仓库设置中限定最高审查级别与安全扫描选项。",
            "impact": "学生可用 Adaptive 先做低成本复核，再对认证、共享库和部署改动选择 Max；提交前应逐条核对建议并运行项目测试，避免把模型意见当作合并结论。",
            "free": "官方说明功能面向已有 Copilot 计划的用户或相应组织配置；Free 是否可用、地区、配额和精确费用官方未统一说明。",
            "category": "GitHub Copilot 代码审查更新",
            "source": {
              "name": "GitHub Changelog",
              "published": "2026-12-15",
              "url": "https://github.blog/changelog/2026-12-15-copilot-code-review-max-adaptive-security-scans-and-holiday-discount/"
            }
          },
          {
            "event": "Copilot 云端会话新增工作台、终端与端口转发",
            "summary": "GitHub 将云端沙箱的文件浏览、终端、端口转发和 Tailscale 连接能力正式开放：可直接上传下载文件、在同一环境测试应用，并从本机通过私有链接访问运行中的网页或 API。",
            "howTo": "在 github.com 的 agent 会话中点击 Open workbench；在 Copilot App、VS Code 或 GitHub Mobile 中打开 Terminal 或端口转发。需要内部资源时，可在仓库或组织级 Agents secrets 中配置 COPILOT_TAILSCALE_AUTH_KEY，并用 Tailscale grants 限定资源。",
            "impact": "学生可在云端完成文件检查、依赖安装、测试和浏览器交互，不必把本地环境逐项复现；项目涉及私有网络时，应先确认密钥、数据和仓库权限范围。",
            "free": "官方称端口转发在逐步部署到全部 Copilot 套餐并支持企业数据驻留；具体可用区域、配额、额度消耗和付费要求官方未统一说明。",
            "category": "GitHub Copilot 开发环境更新",
            "source": {
              "name": "GitHub Changelog",
              "published": "2026-12-15",
              "url": "https://github.blog/changelog/2026-12-15-new-ways-to-build-and-test-with-copilot-in-the-cloud/"
            }
          }
        ],
        "deals": [
          {
            "event": "GitHub Copilot Free 每月补全与有限代理入口",
            "summary": "GitHub 官方套餐页提供 0 美元的 Copilot Free 计划，每月包含 2,000 次补全，并列出 Copilot CLI、agent mode 与社区支持入口。",
            "howTo": "登录 GitHub，在 GitHub Copilot 页面或支持的编辑器中选择 Free，并在 Copilot 账号页面查看剩余补全与信用额度。",
            "impact": "适合课程项目代码补全、调试、解释代码和小型代理任务；需要云端审查或高级模型时要先核对套餐限制。",
            "free": "官方明确标价为 $0/月、每月 2,000 次补全且无需信用卡；精确聊天、agent 配额、地区和账户资格官方未统一说明。",
            "category": "daily/monthly replenishing free generations or calls",
            "source": {
              "name": "GitHub Copilot 官方套餐页",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Copilot 自动代码审查自适应档位 30% 限时折扣",
            "summary": "GitHub 提供 12 月 15 日至 12 月 31 日的限时折扣：太平洋时间调度的自动 Adaptive Copilot code reviews 费用降低 30%。",
            "howTo": "在仓库或组织设置中开启 automatic review，并将 review effort 设为 Adaptive；手动审查及 Lite、Balanced、Max 自动审查不适用折扣。",
            "impact": "适合已有 Copilot 项目在截止日前批量验证自适应审查，但仍应记录每次审查的额度消耗与人工复核结果。",
            "free": "官方明确折扣为 30%，适用于 2026-12-15 至 2026-12-31 23:59 PT 的自动 Adaptive 审查；仅面向已有或促销期间注册的 Copilot 计划用户，其他价格和地区限制官方未说明。",
            "category": "limited-time trials or discounts",
            "source": {
              "name": "GitHub Changelog",
              "published": "2026-12-15",
              "url": "https://github.blog/changelog/2026-12-15-copilot-code-review-max-adaptive-security-scans-and-holiday-discount/"
            }
          },
          {
            "event": "GitHub Student Developer Pack 学生工具包",
            "summary": "经 GitHub Education 审核的学生可领取开发工具、云资源、学习课程和合作伙伴权益，并可在 Intro to Copilot 等体验包中查看 GitHub Copilot 与 Codespaces。",
            "howTo": "登录 GitHub Education，进入 Student Developer Pack 申请页提交学校与身份信息完成审核；通过后逐项领取合作伙伴产品或教育权益。",
            "impact": "适合课程项目、作品集、云部署、竞赛与开发认证准备；每项服务可能有独立资格和额度。",
            "free": "官方说明面向经审核的学生；具体地区、学校资格、额度、有效期与审核要求官方未统一说明。",
            "category": "verified student / education benefit",
            "source": {
              "name": "GitHub Education 官方页面",
              "published": "官方未说明",
              "url": "https://education.github.com/pack"
            }
          },
          {
            "event": "Hugging Face 免费 Hub 与 ZeroGPU 算力入口",
            "summary": "Hugging Face 官方定价页列出 Hub 的免费创建与共享入口，并提供免费的 ZeroGPU 硬件选项：页面列出动态显存最高 96 GB。",
            "howTo": "注册 Hugging Face 账号，在 Spaces 中创建或运行公开应用；选择 ZeroGPU 时按官方文档确认框架、排队与运行限制。",
            "impact": "适合复现开源模型、制作课程演示、共享数据集或运行图像、文本和多模态小实验。",
            "free": "官方明确 ZeroGPU 为 FREE，最高显示为 96 GB；精确配额、排队、单次时长、地区和到期规则官方未统一说明。",
            "category": "daily/monthly replenishing free generations or calls",
            "source": {
              "name": "Hugging Face 官方定价页",
              "published": "官方未说明",
              "url": "https://huggingface.co/pricing"
            }
          },
          {
            "event": "Kaggle 免费 Notebook 与公开数据入口",
            "summary": "Kaggle 官方页面提供免费云端 Notebook、公开数据集、代码共享和机器学习竞赛入口。",
            "howTo": "登录 Kaggle，进入 Code 创建或复制 Notebook，挂载公开数据集并运行 Python 或 R 代码。",
            "impact": "适合数据分析作业、机器学习实验、公开数据复现和竞赛准备；可直接保存项目成果并分享复现链接。",
            "free": "官方提供免费入口并列出 Notebook 算力选项；精确 GPU 型号、会话时长、配额、地区和到账规则官方未统一说明。",
            "category": "long-term free web/app access",
            "source": {
              "name": "Kaggle 官方 Notebooks 页面",
              "published": "官方未说明",
              "url": "https://www.kaggle.com/code"
            }
          },
          {
            "event": "Gemini API Free 开发者额度与实时用量查看",
            "summary": "Google 官方文档说明 Gemini Developer API 的 Free 等级可使用未付费项目或免费试用，并按 RPM、TPM、RPD 等维度限流；AI Studio 可查看每个项目的实际可用配额。",
            "howTo": "登录 Google AI Studio，创建 API key 和项目，查看 active rate limits，再在官方文档选择模型与客户端调用 Gemini API。",
            "impact": "适合课程原型、自动摘要、翻译、图像处理和小型应用验证；开发前应读取当前账号显示的模型配额并处理 429 限流。",
            "free": "官方明确存在 Free 等级且每日配额按太平洋时间午夜重置；具体每模型 RPM、TPM、RPD 和地区资格会随账号与模型变化，官方未给出固定全量数字。",
            "category": "new-user API credits",
            "source": {
              "name": "Google Gemini API 官方文档",
              "published": "官方未说明",
              "url": "https://ai.google.dev/gemini-api/docs/rate-limits"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "Survivors struggle to find help as sexual violence surges in DRC, doctors report",
            "source": "The Guardian",
            "published": "2026-12-15",
            "url": "https://www.theguardian.com/global-development/2026/dec/15/survivors-struggle-to-find-help-as-sexual-violence-surges-in-drc-doctors-report",
            "readingTime": 9,
            "topic": "health and society",
            "summary": "文章以刚果（金）东部女性幸存者的亲身经历切入，报告冲突武装造成的大规模性暴力正在上升，并援引 Physicians for Human Rights 的数据：2025年九个月内，北基伍和南基伍有超过9万起报告病例。报道随后说明，幸存者不仅要面对袭击后的身体和心理创伤，还会因道路战火、医疗机构受威胁、警方报案前置要求和72小时救治窗口而失去及时治疗机会。它引用MSF、地区医生与联合组织的数据，显示求医人数下降、医护人员遭恐吓或受阻。文章结构由个案引入规模，再由政策障碍、医疗工作者处境和幸存者逃生经历展开，结论是冲突中的性暴力既是直接人权危机，也是公共卫生和医疗系统崩溃的复合危机。",
            "reason": [
              "主题属于社会冲突、人权与公共卫生，贴合考研英语中社会、健康和国际发展议题。",
              "文章采用个案—机构报告—数据—政策障碍—幸存者叙事的递进结构，适合训练主旨概括和论证链分析。",
              "阅读理解可考查幸存者求医受阻的直接原因、72小时窗口、MSF数据和武装组织对医院的影响。",
              "词汇覆盖surges、obstacles、confidentiality、prophylaxis、intimidation等抽象名词与卫生表达。",
              "写作可借鉴用个案建立情感具体性，再用数字、机构和政策细节避免空泛控诉。"
            ],
            "vocabulary": [
              {
                "word": "surge",
                "phonetic": "/sɜːdʒ/",
                "part": "n./v.",
                "translation": "激增；猛增"
              },
              {
                "word": "perpetrate",
                "phonetic": "/ˈpɜːpətreɪt/",
                "part": "v.",
                "translation": "实施；犯下（不法行为）"
              },
              {
                "word": "obstacle",
                "phonetic": "/ˈɒbstəkl/",
                "part": "n.",
                "translation": "障碍；阻碍"
              },
              {
                "word": "prophylaxis",
                "phonetic": "/ˌprɒfɪˈlæksɪs/",
                "part": "n.",
                "translation": "预防；预防性治疗"
              },
              {
                "word": "confidentiality",
                "phonetic": "/ˌkɒnfɪdenʃiˈæləti/",
                "part": "n.",
                "translation": "保密性；机密性"
              },
              {
                "word": "intimidate",
                "phonetic": "/ɪnˈtɪmədeɪt/",
                "part": "v.",
                "translation": "恐吓；威吓"
              },
              {
                "word": "persistent fighting",
                "phonetic": "/pəˈsɪstənt ˈfaɪtɪŋ/",
                "part": "n.",
                "translation": "持续战斗；连绵冲突"
              },
              {
                "word": "hail of bullets",
                "phonetic": "/heɪl əv ˈbʊlɪts/",
                "part": "n.",
                "translation": "如雨般的子弹；密集枪击"
              },
              {
                "word": "crucial window",
                "phonetic": "/ˈkruːʃəl ˈwɪndəʊ/",
                "part": "n.",
                "translation": "关键时间窗口"
              },
              {
                "word": "access to care",
                "phonetic": "/ˈækses tə keə/",
                "part": "n.",
                "translation": "获得医疗服务的机会"
              }
            ],
            "sentences": [
              {
                "original": "Adele’s story is one of tens of thousands.",
                "analysis": [
                  "主干是 Adele’s story is one of tens of thousands。",
                  "Adele’s story作主语，指前文中的具体幸存者经历。",
                  "one of tens of thousands表示个体仅是庞大群体中的一例。",
                  "句中以具体个案承接抽象规模，是由个人经验引向群体现象的衔接句。"
                ],
                "translation": "阿黛尔的经历只是成千上万起案例中的一例。"
              },
              {
                "original": "The upsurge in brutality has continued this year.",
                "analysis": [
                  "主干是 The upsurge has continued。",
                  "in brutality限定暴力的范围和性质。",
                  "has continued使用现在完成时，把前文九个月的数据延伸到今年。",
                  "句中强调趋势持续而非单次事件，为后文障碍分析提供时间背景。"
                ],
                "translation": "残暴行为的激增今年仍在持续。"
              },
              {
                "original": "Survivors increasingly face obstacles to accessing medical care.",
                "analysis": [
                  "主干是 Survivors face obstacles。",
                  "increasingly作状语，强调问题随时间加剧。",
                  "to accessing medical care是不定式介宾结构，说明障碍所指向的行为。",
                  "句子将暴力受害者的处境概括为求医障碍，为后文列举具体原因铺垫。"
                ],
                "translation": "幸存者在获得医疗救助方面面临越来越多的障碍。"
              }
            ]
          },
          {
            "title": "How Indiana businesses got Republicans and Democrats to tackle hospital prices",
            "source": "NPR / KFF Health News",
            "published": "2026-12-15",
            "url": "https://www.npr.org/2026/12/15/nx-s1-6068285/health-care-cost-control-indiana",
            "readingTime": 10,
            "topic": "health economics and politics",
            "summary": "文章报道印第安纳州企业、商会与两党立法者如何共同推动医院价格管制。报道先从饮料经销商因不断上涨的雇员医疗支出而难以维持福利切入，说明企业与普通选民为什么在深红州支持政府干预。接着介绍 Employers’ Forum of Indiana 的研究：印第安纳医院价格曾长期处于全国前列，系统整合又使多家机构成为拥有巨大收入的寡大主体。文章说明州政府以税收豁免地位作为杠杆，要求大型医院达到价格基准；它援引州议员、医保顾问和企业代表，比较联邦、州和医院各方立场。结论是医疗费用可成为跨党派的“共同立场”，但税收豁免、医院整合和区域定价差异决定了政策是否真正抑制价格。",
            "reason": [
              "主题是医疗经济、企业利益与跨党派政策，适合考研英语中的经济、公共管理和社会议题。",
              "文章使用个案—数据—政策杠杆—各方观点—限制因素的完整结构，适合训练因果分析。",
              "阅读理解可考查企业为何支持监管、税收豁免如何发挥作用以及印第安纳与其他州的比较。",
              "词汇覆盖clamp down、behemoth、tax-exempt、price limits、consolidation和bipartisan等表达。",
              "写作可借鉴用具体企业成本引出宏观问题，再用数字和两党共识建立可行政策论证。"
            ],
            "vocabulary": [
              {
                "word": "bipartisan",
                "phonetic": "/ˌbaɪpɑːtɪˈzæn/",
                "part": "adj.",
                "translation": "两党的；跨党派的"
              },
              {
                "word": "clamp down",
                "phonetic": "/klæmp daʊn/",
                "part": "phr. v.",
                "translation": "采取严厉措施；压制"
              },
              {
                "word": "behemoth",
                "phonetic": "/bɪˈhiːməθ/",
                "part": "n.",
                "translation": "庞然大物；规模巨大的机构"
              },
              {
                "word": "consolidation",
                "phonetic": "/kənˌsɒlɪˈdeɪʃn/",
                "part": "n.",
                "translation": "合并；整合"
              },
              {
                "word": "tax-exempt",
                "phonetic": "/tæks ɪgˈzempt/",
                "part": "adj.",
                "translation": "免税的"
              },
              {
                "word": "price limit",
                "phonetic": "/praɪs ˈlɪmɪt/",
                "part": "n.",
                "translation": "价格上限；定价限制"
              },
              {
                "word": "price benchmark",
                "phonetic": "/praɪs ˈbentʃmɑːk/",
                "part": "n.",
                "translation": "价格基准"
              },
              {
                "word": "employer",
                "phonetic": "/ɪmˈplɔɪər/",
                "part": "n.",
                "translation": "雇主；用人单位"
              },
              {
                "word": "deductible",
                "phonetic": "/dɪˈdʌktəbl/",
                "part": "n.",
                "translation": "免赔额；需自付额"
              },
              {
                "word": "novel solution",
                "phonetic": "/ˈnɒvl səˈluːʃn/",
                "part": "n.",
                "translation": "新颖的解决方案"
              }
            ],
            "sentences": [
              {
                "original": "They decided to pull on a completely different lever.",
                "analysis": [
                  "主干是 They decided to pull on a lever。",
                  "pull on a lever是比喻用法，表示启动一种新政策工具。",
                  "completely different强调方法与常规监管或市场手段不同。",
                  "句中承接医院税收豁免这一具体杠杆的引入，具有解释与转折功能。"
                ],
                "translation": "他们决定使用一种完全不同的政策杠杆。"
              },
              {
                "original": "People were in a position to decide whether to eat that day or pay the bill.",
                "analysis": [
                  "主干是 People were in a position to decide。",
                  "whether引导选择性宾语从句，呈现吃饭与支付医疗账单之间的极端权衡。",
                  "that day和pay the bill形成具体生活场景，增强情绪与政策力度。",
                  "句中用个人困境解释为什么医保费用能成为跨党派议题。"
                ],
                "translation": "人们不得不在那一天买食物和支付医疗账单之间作出选择。"
              },
              {
                "original": "It is a novel solution, said Michael Bailit.",
                "analysis": [
                  "主干是 It is a novel solution。",
                  "said Michael Bailit采用倒装式引语，突出专家评价。",
                  "novel表示方案具有创新性而非肯定其效果。",
                  "句子承接前文税收豁免杠杆，体现报道对政策新颖性的限定性评价。"
                ],
                "translation": "迈克尔·贝利特表示，这是一个新颖的解决方案。"
              }
            ]
          },
          {
            "title": "Millions of drivers face possible payment delays after car finance compensation scheme axed",
            "source": "BBC News",
            "published": "2026-12-15",
            "url": "https://www.bbc.co.uk/news/articles/crq5vn2nw4jyo",
            "readingTime": 8,
            "topic": "economics and consumer policy",
            "summary": "BBC 报道英国金融行为监管局放弃原有行业统一赔偿方案，数以百万计遭误售车贷的消费者可能面临更长等待。文章交代约1900万投诉受影响、平均每份协议赔偿可能约829英镑，也说明已提交申请者无需重新表格，但FCA将与111家放贷机构逐家协商。报道援引监管机构的时间成本、资本准备和消费者个人案例，指出即使整体赔偿机制被推翻，误售借贷索赔仍可通过金融监察服务处理。文章还解释差别佣金如何刺激经销商提高利率，并指出新机制可能延长诉讼与造成地区和机构间的不一致。整体结论是补偿仍可能发生，但监管工具的改变把处理效率、个案公平和消费者等待时间重新置于争议核心。",
            "reason": [
              "主题是消费金融、监管与补偿，符合考研英语经济、商业和社会议题。",
              "文章采用事件事实—流程变化—数据影响—个人案例—监管评价的清晰结构。",
              "阅读理解可考查 scheme 被取消的原因、1900万投诉的影响、逐家协商及监察申诉机制。",
              "词汇覆盖mis-sold、discretionary commission、backstop、redress和judicial review等金融法律表达。",
              "写作可借鉴用数字、机构口径和个人案例共同论证制度改革的短期代价与长期目标。"
            ],
            "vocabulary": [
              {
                "word": "mis-sold",
                "phonetic": "/ˌmɪs ˈsəʊld/",
                "part": "adj.",
                "translation": "被不当销售的；误导销售的"
              },
              {
                "word": "redress",
                "phonetic": "/rɪˈdres/",
                "part": "n.",
                "translation": "赔偿；纠正补救"
              },
              {
                "word": "discretionary commission",
                "phonetic": "/dɪˈskreʃənəri kəˈmɪʃn/",
                "part": "n.",
                "translation": "酌情佣金；可自由决定的佣金安排"
              },
              {
                "word": "judicial review",
                "phonetic": "/dʒuˈdɪʃəl rɪˈvjuː/",
                "part": "n.",
                "translation": "司法审查；法院复核"
              },
              {
                "word": "backstop",
                "phonetic": "/ˈbækstɒp/",
                "part": "n.",
                "translation": "兜底机制；最后保障措施"
              },
              {
                "word": "scheme",
                "phonetic": "/skiːm/",
                "part": "n.",
                "translation": "计划；方案；制度安排"
              },
              {
                "word": "watchdog",
                "phonetic": "/ˈwɒtʃdɒg/",
                "part": "n.",
                "translation": "监督机构；监管者"
              },
              {
                "word": "fragmented",
                "phonetic": "/frægˈmentɪd/",
                "part": "adj.",
                "translation": "分散的；碎片化的"
              },
              {
                "word": "compensation",
                "phonetic": "/ˌkɒmpenˈseɪʃn/",
                "part": "n.",
                "translation": "赔偿；补偿"
              },
              {
                "word": "market uncertainty",
                "phonetic": "/ˈmɑːkɪt ʌnˈsɜːtnti/",
                "part": "n.",
                "translation": "市场不确定性"
              }
            ],
            "sentences": [
              {
                "original": "The FCA said it would no longer defend the scheme.",
                "analysis": [
                  "主干是 The FCA said。",
                  "it would no longer defend the scheme是宾语从句，表述监管机构不再支持原方案。",
                  "no longer明确体现政策决定的时态变化。",
                  "句中是事件的直接转折，也是后文所有处理延误和协商安排的主因。"
                ],
                "translation": "金融行为监管局表示，它将不再为该赔偿方案辩护。"
              },
              {
                "original": "The watchdog had previously warned that without the scheme, millions of complaints would need to be handled individually.",
                "analysis": [
                  "主干是 The watchdog had warned。",
                  "previously修饰过去警告，形成与当前决定之间的对比。",
                  "that引导宾语从句，并使用would表达机构预测。",
                  "句中通过个案化处理揭示取消统一方案可能带来的成本和时效问题。"
                ],
                "translation": "监管机构此前曾警告，若没有该方案，数百万投诉将需要逐一处理。"
              },
              {
                "original": "It is just a different mechanism to get money to customers.",
                "analysis": [
                  "主干是 It is a different mechanism。",
                  "just强调作者或引语者认为两种机制目标相同但方式不同。",
                  "to get money to customers是不定式目的结构，说明机制的实际功能。",
                  "句子体现引用者对监管变化的辩护性评价，并与后文个人不确定形成对照。"
                ],
                "translation": "这只是一种向客户支付赔偿款的不同机制。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-12-14",
      "status": "ready",
      "ai": {
        "intro": "今日聚焦编程模型、决策型模型与 Gemini 应用连接；配额、地区、费用与企业策略以官方页面为准。",
        "updates": [
          {
            "event": "GPT-6.3 Astra 在 GitHub Copilot 正式开放",
            "summary": "GitHub 官方宣布 GPT-6.3 Astra 可用于 Copilot 的代理编程、长任务和终端工作；官方称早期测试中它以更少的 token 和步骤完成终端任务，并在代码审查中发现更多真实问题。",
            "howTo": "在支持的 VS Code、Copilot CLI、GitHub coding agent、GitHub Copilot app 或 github.com 等入口打开模型选择器，选择 GPT-6.3 Astra；若未见到该模型，需等待渐进式部署或由企业管理员检查策略。",
            "impact": "学生可用它处理跨文件重构、终端自动化、代码审查和较长的课程项目；仍应要求输出附带改动位置，并运行测试确认结果。",
            "free": "官方未说明 Copilot Free 是否可用；该模型面向 Pro+、Max、Business 和 Enterprise 用户，按供应商统一价格计费，Gradual rollout 和地区或精确配额官方未说明。",
            "category": "GitHub Copilot 模型更新",
            "source": {
              "name": "GitHub Changelog",
              "published": "2026-12-11",
              "url": "https://github.blog/changelog/2026-12-11-gpt-6-3-astra-in-github-copilot/"
            }
          },
          {
            "event": "GitHub Copilot 增加决策模型",
            "summary": "Copilot SDK 与所有 Copilot 客户端开始提供决策模型公共预览，可一次处理是非题、多选题和概率评分，适合路由、升级判断和结构化分类。",
            "howTo": "在 Copilot SDK 中调用 decisions.ask 与 models.list；在 Copilot CLI 中可用 copilot -p 配合 --decision 和管道输入。决策模型不出现在交互式模型选择器中。",
            "impact": "学生写自动评分、issue 分类或代理工作流时，可用它替代冗长的聊天回合，但应保留原始文本、阈值和人工复核。",
            "free": "官方称公共预览覆盖所有 Copilot 套餐；配额、地区、企业策略和计费规则官方未说明。",
            "category": "GitHub Copilot 编程工具更新",
            "source": {
              "name": "GitHub Changelog",
              "published": "2026-12-12",
              "url": "https://github.blog/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/"
            }
          },
          {
            "event": "Gemini 新增 70+ 连接应用",
            "summary": "Gemini 官方公布新增日程、待办、会议纪要、域名、房产、健康和药品比较等连接应用，用户可在聊天中通过 @ 提及或直接点名应用来交接任务。",
            "howTo": "在 Gemini 设置中连接 Any.do、ReadAI、GoDaddy、Hublocal、Realtor.com、Calm 或 Cost Plus Drugs 等应用；也可在对话中写出应用名或使用 @ 提及。",
            "impact": "学生可用已授权连接整理日程、制作会议纪要或比较药品与健康选项，但涉及账号、住址和医疗信息时应先检查权限与隐私。",
            "free": "官方未说明哪些地区、账号或套餐可用，也未说明应用可能产生的订阅费、配额或数据处理限制。",
            "category": "Gemini 应用生态更新",
            "source": {
              "name": "Google 官方博客",
              "published": "2026-12-10",
              "url": "https://blog.google/innovation-and-ai/products/gemini-app/connected-apps/"
            }
          }
        ],
        "deals": [
          {
            "event": "Gemini Free 零元长期网页与应用入口",
            "summary": "Gemini 官方订阅页列出 0 美元/月的 Free 套餐，包含网页及移动端的 Gemini app、图像生成与编辑、Deep Research、Gemini Live、Canvas 和 Notebook 等入口。",
            "howTo": "登录含 Google Account 的 Gemini 应用或网页，保持 Free 套餐即可在兼容功能中使用。",
            "impact": "适合课程资料整理、英文改写、阅读摘要、基础图像构思和研究提纲；功能与地区差异仍需现场核验。",
            "free": "官方明确标价为 0 美元/月；精确地域、每项功能配额、动态限额和到期规则官方未说明。",
            "category": "long-term free web/app access",
            "source": {
              "name": "Gemini 官方订阅页",
              "published": "官方未说明",
              "url": "https://gemini.google/subscriptions/"
            }
          },
          {
            "event": "GitHub Copilot Free 每月补全与有限代理入口",
            "summary": "GitHub Copilot 官方套餐页提供 0 美元 Free 计划，每月包含 2,000 次补全，并可访问 Copilot CLI、代理模式和 Fusion Standard。",
            "howTo": "登录 GitHub 账号，在 Copilot 页面或支持的编辑器中选择 Free 计划并查看剩余额度。",
            "impact": "适合课程编程、代码解释、调试、项目原型与小型代理任务。",
            "free": "官方明确为 0 美元、每月 2,000 次补全且无需信用卡；聊天、代理精确配额、地区和账户资格官方未统一说明。",
            "category": "daily/monthly replenishing free generations or calls",
            "source": {
              "name": "GitHub Copilot 官方套餐页",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "GitHub Student Developer Pack",
            "summary": "经 GitHub Education 审核的学生可领取开发工具、云资源、学习内容和合作伙伴权益，并可查看 Copilot 等体验包。",
            "howTo": "使用学生身份登录 GitHub Education，提交学校信息和证明并完成审核；通过后逐项领取 pack 内权益。",
            "impact": "适合课程项目、作品集、云部署、竞赛和准备开发认证。",
            "free": "官方说明面向经验证学生；资格、地区、每项额度、有效期和审核要求官方未统一说明。",
            "category": "verified student / education benefit",
            "source": {
              "name": "GitHub Education 官方页面",
              "published": "官方未说明",
              "url": "https://education.github.com/pack"
            }
          },
          {
            "event": "Kaggle 免费云端 Notebook 与公开数据",
            "summary": "Kaggle 官方页面提供免费云端 Notebook、公开数据集、社区分享和运行 AI/ML代码的入口。",
            "howTo": "登录 Kaggle，进入 Code，创建或复制 Notebook，挂载公开数据集并运行。",
            "impact": "适合数据分析作业、机器学习实验、公开数据复现和竞赛准备。",
            "free": "官方称可免费使用并提供 GPU；精确 GPU 型号、会话时长、配额、地区和到账规则官方未统一说明。",
            "category": "long-term free web/app access",
            "source": {
              "name": "Kaggle 官方 Notebooks 页面",
              "published": "官方未说明",
              "url": "https://www.kaggle.com/code"
            }
          },
          {
            "event": "Hugging Face 免费 Hub 与 ZeroGPU 空间",
            "summary": "Hugging Face 官方定价页列出免费账号与免费的 CPU/ZeroGPU Space 算力入口，可用于共享模型、数据集和实验应用。",
            "howTo": "注册账号，在 Spaces 中选择公开或 ZeroGPU 应用；开发者也可把模型或数据集发布到 Hub。",
            "impact": "适合复现开源模型、做小型演示、共享课程项目和运行免费实验。",
            "free": "官方列出 ZeroGPU 为免费，且说明其最高显存可达 96 GB；精确排队、单次运行时长、地区和配额官方未统一说明。",
            "category": "daily/monthly replenishing free generations or calls",
            "source": {
              "name": "Hugging Face 官方定价页",
              "published": "官方未说明",
              "url": "https://huggingface.co/pricing"
            }
          },
          {
            "event": "Google Colab 免费云端 Notebook",
            "summary": "Google 官方 Colab 登录入口提供在浏览器中运行 Python 和机器学习 Notebook 的云端工具。",
            "howTo": "在 Google Colab 登录账号，新建 notebook，上传或挂载数据并运行代码；可在文件中安装所需 Python 包。",
            "impact": "适合课程数据分析、深度学习实验、图表处理和小型模型复现。",
            "free": "官方未说明精确免费配额、GPU 型号、地区、会话时长或付费升级限制。",
            "category": "long-term free web/app access",
            "source": {
              "name": "Google Colaboratory 官方入口",
              "published": "官方未说明",
              "url": "https://colab.research.google.com/signup"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "BP agrees $3.6bn deal to exit North Sea after 60 years",
            "source": "BBC",
            "published": "2026-12-14",
            "url": "https://www.bbc.co.uk/news/articles/c9zr5zyk16r5o",
            "readingTime": 8,
            "topic": "economics and energy transition",
            "summary": "文章报道 BP 将以36亿美元把北海剩余资产出售给 Serica，结束逾60年的英国海域经营。文章先交代交易规模、资产范围和BP的战略撤退，再说明北海油气正因税负高、油气储量减少及全球资本竞争而失去吸引力；它引用BP首席执行官和前战略高管的观点，指出重组可简化业务，却可能引发就业、税收和能源安全问题。文章还把气候评估纳入讨论：环境组织认为继续开发难以兼容减排目标，而官方数据显示，拟议项目只占未来十年天然气需求的一小部分。整体结论不是简单支持退出或继续开采，而是强调资本、税收、就业与气候目标之间的结构性冲突。",
            "reason": [
              "主题是能源企业战略与经济转型，贴合考研英语商业、经济和环境议题。",
              "结构以交易事实开篇，再对比企业、政府、地方就业和环保组织立场，适合训练“现象—原因—争议—影响”的阅读框架。",
              "阅读理解可考查北海退出的直接原因、Serica的角色、税收政策及 Rosebank 等后续影响。",
              "词汇覆盖 assets、hostile environment、windfall tax、productive life 和 exploration 等经济与能源表达。",
              "写作可借鉴用数字和多方观点论证产业转型中的取舍，而非只呈现单一立场。"
            ],
            "vocabulary": [
              {
                "word": "asset",
                "phonetic": "/ˈaset/",
                "part": "n.",
                "translation": "资产；财产"
              },
              {
                "word": "exit",
                "phonetic": "/ˈeksɪt/",
                "part": "n./v.",
                "translation": "退出；撤出"
              },
              {
                "word": "hostile",
                "phonetic": "/ˈhɒstaɪl/",
                "part": "adj.",
                "translation": "敌意的；不利的"
              },
              {
                "word": "windfall tax",
                "phonetic": "/ˈwɪndfɔːl tæks/",
                "part": "n.",
                "translation": "暴利税；意外利润税"
              },
              {
                "word": "exploration",
                "phonetic": "/ˌekspləˈreɪʃn/",
                "part": "n.",
                "translation": "勘探；探索"
              },
              {
                "word": "supply chain",
                "phonetic": "/səˈplaɪ tʃeɪn/",
                "part": "n.",
                "translation": "供应链"
              },
              {
                "word": "untapped",
                "phonetic": "/ˌʌnˈtæpt/",
                "part": "adj.",
                "translation": "未开发的；尚未利用的"
              },
              {
                "word": "productive life",
                "phonetic": "/prəˈdʌktɪv laɪf/",
                "part": "n.",
                "translation": "生产寿命；有效开采期"
              },
              {
                "word": "portfolio",
                "phonetic": "/pɔːtˈfəʊliəʊ/",
                "part": "n.",
                "translation": "投资组合；业务组合"
              },
              {
                "word": "transitional",
                "phonetic": "/trænˈzɪʃənəl/",
                "part": "adj.",
                "translation": "过渡性的"
              }
            ],
            "sentences": [
              {
                "original": "BP’s sale of the operation ... was announced in July following a review by the then new chief executive, Meg O’Neill.",
                "analysis": [
                  "主干是 sale was announced",
                  "介词短语 in July限定宣布时间",
                  "following引出先前已完成的review",
                  "by Meg O’Neill说明review的实施者",
                  "句中把交易与管理层审查相联系"
                ],
                "translation": "在当时新上任的首席执行官梅格·奥尼尔完成一次审查后，BP于7月宣布出售该业务。"
              },
              {
                "original": "Butler said the North Sea is a hostile environment for oil and gas businesses because of high taxes.",
                "analysis": [
                  "主干是 Butler said",
                  "宾语从句用 the North Sea is a hostile environment",
                  "for oil and gas businesses限定受影响主体",
                  "because of high taxes给出主因",
                  "句子体现引用观点与因果解释的组合"
                ],
                "translation": "巴特勒表示，由于税负高，北海对石油和天然气企业而言是一个不利环境。"
              },
              {
                "original": "The following year, as BP attempted to move the rig to a new site, the Sea Gem collapsed.",
                "analysis": [
                  "主句是 the Sea Gem collapsed",
                  "the following year交代时间背景",
                  "as引导时间同时发生的动作",
                  "move the rig表达转移钻井平台",
                  "句中由当代交易扩展到历史事故"
                ],
                "translation": "第二年，当BP试图将钻井平台迁往新地点时，Sea Gem平台发生坍塌。"
              }
            ]
          },
          {
            "title": "Human rights must not be afterthought in dealings with Gulf states, EU told",
            "source": "The Guardian",
            "published": "2026-12-14",
            "url": "https://www.theguardian.com/world/2026/dec/14/human-rights-must-not-be-afterthought-in-dealings-with-gulf-states-eu-told",
            "readingTime": 9,
            "topic": "society and international relations",
            "summary": "文章报道人权组织敦促欧盟在与海湾国家建立贸易及安全关系时，把人权作为核心议题，而不是交易的附带考虑。文章首先交代欧盟—海湾合作委员会会议的地缘政治背景，随后列举政治犯、劳工虐待、死刑、战争罪指控及被指受压制的言论自由。作者援引Human Rights Watch的统计和对欧盟作用的批评，并说明海湾国家否认相关指控及欧盟尚未回应。文章最后指出欧盟在外交分歧与经济安全利益间的张力，提出以具体人权要求约束双边协议这一论点。",
            "reason": [
              "主题涉及人权、外交合作与经济利益，适合考研英语社会与国际关系议题。",
              "文章采用会议背景—组织诉求—具体证据—官方回应缺口的清晰递进结构。",
              "阅读理解可考查EU应优先何种原则、人权组织援引哪些例证，以及报道为何保留对当事方的中立表达。",
              "词汇覆盖 afterthought、leverage、bilateral、migrant workers 和 freedom of expression 等高频表达。",
              "写作可借鉴用具体数字、引语和反对观点建立有层次的论证。"
            ],
            "vocabulary": [
              {
                "word": "afterthought",
                "phonetic": "/ˈɑːftəθɔːt/",
                "part": "n.",
                "translation": "事后想法；附带考虑"
              },
              {
                "word": "volatility",
                "phonetic": "/ˌvɒləˈtɪləti/",
                "part": "n.",
                "translation": "不稳定性；波动性"
              },
              {
                "word": "leverage",
                "phonetic": "/ˈliːvərɪdʒ/",
                "part": "n.",
                "translation": "影响力；杠杆作用"
              },
              {
                "word": "bilateral",
                "phonetic": "/baɪˈlætrəl/",
                "part": "adj.",
                "translation": "双边的"
              },
              {
                "word": "plight",
                "phonetic": "/plaɪt/",
                "part": "n.",
                "translation": "困境；苦境"
              },
              {
                "word": "prisoner",
                "phonetic": "/ˈprɪzənər/",
                "part": "n.",
                "translation": "囚犯"
              },
              {
                "word": "migrant worker",
                "phonetic": "/ˈmaɪɡrənt ˈwɜːrkər/",
                "part": "n.",
                "translation": "外来务工人员；移民劳动者"
              },
              {
                "word": "counter-terrorism",
                "phonetic": "/ˌkaʊntəˈterərɪzəm/",
                "part": "n./adj.",
                "translation": "反恐的；反恐措施"
              },
              {
                "word": "freedom of expression",
                "phonetic": "/ˈfriːdəm əv ɪkˈspreʃn/",
                "part": "n.",
                "translation": "表达自由"
              },
              {
                "word": "shortcoming",
                "phonetic": "/ˈʃɔːtkʌmɪŋ/",
                "part": "n.",
                "translation": "缺点；不足"
              }
            ],
            "sentences": [
              {
                "original": "The EU was urged to press for human rights reforms in the Gulf as European ministers met counterparts from that region to discuss security.",
                "analysis": [
                  "主干是 The EU was urged",
                  "to press for human rights reforms是被动后接的不定式目的",
                  "in the Gulf限定改革地区",
                  "as引导与会议同时发生的背景",
                  "句中以 as 连接人权诉求和安全会议"
                ],
                "translation": "正当欧洲部长与海湾地区官员会谈安全问题时，欧盟被敦促推动海湾地区的人权改革。"
              },
              {
                "original": "Human rights should be the core of EU relations with GCC countries, but they have become less than an afterthought.",
                "analysis": [
                  "第一分句提出规范性判断",
                  "second分句用转折说明现实偏离",
                  "core of ...强调人权应占中心位置",
                  "less than an afterthought是夸张式评价",
                  "but构成政策应然与现实落差的逻辑"
                ],
                "translation": "人权应当成为欧盟与海湾合作委员会国家关系的核心，但现实中它甚至不如事后才考虑的附带事项。"
              },
              {
                "original": "HRW claims the EU is failing to use its leverage to push for progress on human rights.",
                "analysis": [
                  "主干是 HRW claims",
                  "宾语从句描述欧盟未能使用杠杆",
                  "use its leverage是核心行为表达",
                  "to push for progress说明影响力的目标",
                  "句中保留了 advocacy group 的主体立场"
                ],
                "translation": "人权观察组织声称，欧盟未能利用其影响力推动人权进步。"
              }
            ]
          },
          {
            "title": "Earthquake in China kills at least 62 as rescuers search in freezing temperatures",
            "source": "NPR",
            "published": "2026-12-14",
            "url": "https://www.npr.org/2026/12/14/nx-s1-6077987/earthquake-northwest-china",
            "readingTime": 7,
            "topic": "environment and public safety",
            "summary": "文章报道甘肃省与宁夏交界发生强震，至少62人遇难、121人受伤，救援人员在零下3摄氏度左右搜救被困者。报道先核对州地震监测机构和美国地质调查局的震级差异，再列出人员伤亡、救援力量、道路管制和紧急物资等具体数据。文章还说明当局派发冬季帐篷、炉具和大衣，并疏散居民、限制航拍和聚集，凸显灾害救援中的协调与寒冷风险。报道以官方来源为主，未把各方数据混为一谈，因此既呈现事件规模，也保留震级口径差异。",
            "reason": [
              "主题涉及自然灾害、公共安全与应急管理，适合考研英语健康、环境和社会治理主题。",
              "结构先呈现灾害数据，再解释救援部署、气温与临时管制，适合训练事实型新闻的层次识别。",
              "阅读理解可考查不同震级来源、伤亡分布、救援规模以及临时措施的目的。",
              "词汇覆盖 magnitude、rubble、rescue team、evacuate 和 emergency shelter 等公共安全表达。",
              "写作可借鉴按地点、时间、规模、措施和结果组织突发事件报道。"
            ],
            "vocabulary": [
              {
                "word": "earthquake",
                "phonetic": "/ˈɜːθkweɪk/",
                "part": "n.",
                "translation": "地震"
              },
              {
                "word": "magnitude",
                "phonetic": "/ˈmæɡnɪtjuːd/",
                "part": "n.",
                "translation": "震级；重要性"
              },
              {
                "word": "rubble",
                "phonetic": "/ˈrʌbl/",
                "part": "n.",
                "translation": "瓦砾；碎石"
              },
              {
                "word": "rescue team",
                "phonetic": "/ˈreskjuː tiːm/",
                "part": "n.",
                "translation": "救援队"
              },
              {
                "word": "evacuate",
                "phonetic": "/ɪˈvækjueɪt/",
                "part": "v.",
                "translation": "疏散；撤离"
              },
              {
                "word": "injury",
                "phonetic": "/ˈɪndʒəri/",
                "part": "n.",
                "translation": "受伤；损伤"
              },
              {
                "word": "temporary shelter",
                "phonetic": "/ˈtemprəri ˈʃeltər/",
                "part": "n.",
                "translation": "临时住所；避难所"
              },
              {
                "word": "emergency",
                "phonetic": "/ɪˈmɜːdʒənsi/",
                "part": "n./adj.",
                "translation": "紧急情况；应急的"
              },
              {
                "word": "instruct",
                "phonetic": "/ɪnˈstrʌkt/",
                "part": "v.",
                "translation": "指示；要求"
              },
              {
                "word": "restricted",
                "phonetic": "/rɪˈstrɪktɪd/",
                "part": "adj.",
                "translation": "受限制的"
              }
            ],
            "sentences": [
              {
                "original": "A strong earthquake struck northwestern China’s Gansu province early Monday, killing at least 62 people and injuring 121.",
                "analysis": [
                  "主句是 A strong earthquake struck",
                  "northwestern China’s Gansu province是地点补充",
                  "early Monday限定发生时间",
                  "killing ...是现在分词表示伴随结果",
                  "and injuring并列伤亡统计"
                ],
                "translation": "周一早间，一次强烈地震袭击中国西北部甘肃省，造成至少62人死亡、121人受伤。"
              },
              {
                "original": "Rescuers searched for people trapped in the rubble in freezing temperatures around 27 degrees Fahrenheit.",
                "analysis": [
                  "主干是 Rescuers searched",
                  "for people trapped是搜寻对象",
                  "in the rubble限定被困地点",
                  "in freezing temperatures说明环境条件",
                  "around 27 degrees Fahrenheit补充具体低温"
                ],
                "translation": "救援人员在大约华氏27度的严寒中搜寻困在瓦砾中的人员。"
              },
              {
                "original": "China’s emergency management agency said authorities were sending relief items to Gansu and Ningxia.",
                "analysis": [
                  "主干是 agency said",
                  "宾语从句 authorities were sending relief items表达进行中救援",
                  "to Gansu and Ningxia限定物资流向",
                  "emergency management agency是信息来源",
                  "句中体现官方来源、物资与地区的因果关系"
                ],
                "translation": "中国应急管理部门表示，当局正在向甘肃和宁夏发送救灾物资。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-12-13",
      "status": "ready",
      "ai": {
        "intro": "今日聚焦多模型编程路由、AI 能耗透明度与 Gemini 工作代理；配额、地区、收费与折扣以官方页面为准。",
        "updates": [
          {
            "event": "GitHub 发布 Copilot Fusion，多模型按每轮任务路由",
            "summary": "Copilot Fusion 是面向代理编程任务的模型编排系统，可按每一轮的复杂度选择模型、工作流和推理强度，并在单模型、级联、批判三种模式间切换；GitHub 公告称它已面向所有 Copilot 套餐正式开放。",
            "howTo": "更新 Copilot 客户端，在支持的模型选择器中选择 Copilot Fusion，再在 Standard、High、Max 中选择任务强度；可在 Copilot CLI、编辑器和其他代理入口尝试。",
            "impact": "学生做课程项目时，可用 Standard 处理日常改动，用 High 处理调试，用 Max 处理多步骤重构；应先核对测试、补丁与依赖变更。",
            "free": "官方称所有 Copilot 套餐可用，但未说明 Free、地区和精确配额；官方表示模型调用按各模型标准费率计费，付费套餐在 2026-12-31 前可享模型成本 30% 折扣。",
            "category": "GitHub Copilot 产品更新",
            "source": {
              "name": "The GitHub Blog",
              "published": "2026-12-07",
              "url": "https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/"
            }
          },
          {
            "event": "OpenAI 发布 ChatGPT 与 Codex 的水电用量估算方法",
            "summary": "OpenAI 官方公布了如何估算典型 ChatGPT 与 Codex 查询的能耗、水资源和碳排放，并说明估算只适用于特定服务与时段，不能等同于所有 AI 请求。",
            "howTo": "阅读该官方方法页面，按总查询量、模型、地区和服务类型区分，若要比较方案再将自身用量代入官方给出的估算框架。",
            "impact": "学生写报告或做课题时，可引用官方口径讨论 AI 的环境成本，但需保留地区、方法假设和时间范围，不能把单个平均值泛化。",
            "free": "该方法公开可读；官方未说明每个账户可用的查询配额、地区覆盖或额外费用。",
            "category": "OpenAI 官方透明度更新",
            "source": {
              "name": "OpenAI 官方新闻",
              "published": "2026-12-09",
              "url": "https://openai.com/index/how-much-water-and-electricity-does-ai-use"
            }
          },
          {
            "event": "Google 为 Gemini agent 增加 20+ 插件与 300+ 连接器",
            "summary": "Google Cloud 官方说明 Gemini agent 可通过合作伙伴插件和连接器接入更多工作场景，目标是让代理获得更完整的业务上下文并跨应用执行任务。",
            "howTo": "在支持的 Gemini 企业入口中查看 agent、插件或连接器目录，按组织策略启用所需应用，并在执行前审查权限与数据范围。",
            "impact": "课程小组可用合规连接器整理跨工具资料、自动生成工作摘要或编排重复流程；仍需核实输出，并避免上传受限数据。",
            "free": "官方未说明免费配额、地区、账户资格、插件费用或管理员批准要求。",
            "category": "Gemini agent 产品更新",
            "source": {
              "name": "Google Cloud 官方博客",
              "published": "2026-12-09",
              "url": "https://cloud.google.com/blog/products/ai/bringing-context-to-gemini-agent-introducing-20-partner-plugins-and-300-connectors"
            }
          }
        ],
        "deals": [
          {
            "event": "Gemini Free 零元长期网页与应用入口",
            "summary": "Gemini 官方订阅页列出 Free 套餐，用户可使用基础聊天、写作、图像与部分研究功能。",
            "howTo": "登录 gemini.google 或 Gemini 官方应用，选择 Free 计划并直接使用可用工具。",
            "impact": "适合英文改写、阅读摘要、提纲与基础图像构思；生成内容仍需事实核查。",
            "free": "官方列出 0 美元/月；精确配额、地区和各功能限制官方未统一说明。",
            "category": "long-term free web/app access",
            "source": {
              "name": "Gemini 官方订阅页",
              "published": "官方未说明",
              "url": "https://gemini.google/subscriptions/"
            }
          },
          {
            "event": "GitHub Copilot Free 每月补全与聊天入口",
            "summary": "GitHub Copilot Free 面向个人开发者提供免费补全、聊天和代理入口，可在常用编辑器与 GitHub 上使用。",
            "howTo": "使用 GitHub 账号登录 Copilot 页面或支持 Copilot 的编辑器，选择 Free 后查看剩余额度。",
            "impact": "适合课程编程、调试、代码解释和小型项目原型。",
            "free": "官方列出 0 美元，并说明每月 2,000 次补全；精确聊天、代理配额和地区官方未统一说明。",
            "category": "daily/monthly replenishing free generations or calls",
            "source": {
              "name": "GitHub Copilot 官方套餐页",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "GitHub Student Developer Pack",
            "summary": "经审核学生可逐项领取 GitHub Education 汇集的开发工具、云服务、学习资源和合作伙伴权益。",
            "howTo": "登录教育福利页面提交学生身份和学校证明，审核通过后逐项领取可用权益。",
            "impact": "适合课程项目、竞赛、作品集和云部署练习。",
            "free": "面向经验证学生；具体地区、到期时间、单项额度和资格官方未统一说明。",
            "category": "verified student / education benefit",
            "source": {
              "name": "GitHub Education 官方页面",
              "published": "官方未说明",
              "url": "https://education.github.com/pack"
            }
          },
          {
            "event": "Copilot Fusion 模型成本限时 30% 优惠",
            "summary": "付费 GitHub Copilot 套餐在 2026-12-31 前使用 Copilot Fusion 时可享模型成本 30% 折扣。",
            "howTo": "更新 Copilot 客户端，在模型选择器中选择 Copilot Fusion，并确认账户属于付费 Copilot 套餐。",
            "impact": "适合需要长任务和多轮调试的课程项目，可先比较折扣前后用量与成本。",
            "free": "官方说明优惠截至 2026-12-31；适用账户、地区、配额和折扣计算官方未统一说明。",
            "category": "limited-time trial or discount",
            "source": {
              "name": "The GitHub Blog",
              "published": "2026-12-07",
              "url": "https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/"
            }
          },
          {
            "event": "Kaggle 免费云端 Notebook 与公开数据",
            "summary": "Kaggle 提供免费云端 Notebook，可加载公开数据集、运行代码、保存分析并与社区协作。",
            "howTo": "登录 Kaggle，进入 Code，创建 New Notebook，挂载公开数据集并运行。",
            "impact": "适合数据分析、机器学习作业、竞赛复现和小型 GPU 实验。",
            "free": "官方提供免费云 Notebook 和 GPU 入口；精确配额、GPU 型号、地区和会话时长官方未统一说明。",
            "category": "long-term free web/app access",
            "source": {
              "name": "Kaggle 官方 Notebooks 页面",
              "published": "官方未说明",
              "url": "https://www.kaggle.com/code"
            }
          },
          {
            "event": "Claude Free 网页、桌面与移动端入口",
            "summary": "Claude 官方定价页列出 0 美元 Free 计划，可在网页、桌面和移动端进行聊天、文件和代码任务。",
            "howTo": "登录 claude.ai 或官方应用，选择 Free 后使用聊天、Artifacts 和可用工具。",
            "impact": "适合英语改写、阅读摘要、编程入门和资料整理。",
            "free": "官方标价 0 美元，并说明有限用量按 5 小时及每周刷新；精确配额、地区和账户资格官方未说明。",
            "category": "daily/monthly replenishing free generations or calls",
            "source": {
              "name": "Claude 官方定价页",
              "published": "官方未说明",
              "url": "https://claude.com/pricing"
            }
          },
          {
            "event": "Notion Education Plus 免费权益",
            "summary": "Notion 的教育福利面向经审核学生和教师提供 Plus 计划对应功能，用于笔记、数据库与协作。",
            "howTo": "使用学校邮箱注册 Notion，并在教育福利入口申请审核。",
            "impact": "适合课程笔记、论文资料库、小组看板与阅读清单。",
            "free": "官方说明面向符合资格的学生和教师；地区、有效期、审核要求和单项额度官方未统一说明。",
            "category": "verified student / education benefit",
            "source": {
              "name": "Notion 官方定价页",
              "published": "官方未说明",
              "url": "https://www.notion.com/pricing"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "Pride and Prejudice fans fired-up over feminist scene - how far is too far when reinventing a classic?",
            "source": "BBC",
            "published": "2026-12-13",
            "url": "https://www.bbc.co.uk/news/articles/cmr4gpre6pxxo",
            "readingTime": 8,
            "topic": "culture and adaptation",
            "summary": "文章报道 Netflix 新版《傲慢与偏见》因增加了原著没有的女性主义独白而引发争议。作者先指出经典改编历来会因不同时代和观众而重塑角色，随后以观众、传记作者和评论者的反应说明分歧：支持者认为改写让描写更有深度，反对者则认为贝内特太太失去了喜剧愚人形象并偏离奥斯汀原意。文章还考察了角色关系、选角和角色化学反应等争论，表明改编争议不仅关乎情节忠实度，也涉及价值观迁移与受众期待。结论并未站队，而是提出经典作品何时应被保留、何时应被重写的开放问题。",
            "reason": [
              "主题涉及文化改编、性别视角和经典作品接受史，适合考研英语文化类议题。",
              "结构从争议现象进入支持与反对，再以具体场景和人物修改展开，适合训练态度和例证关系。",
              "阅读理解可考查独白是否出自原著、贝内特角色为何产生分歧，以及改编中的忠实度含义。",
              "词汇覆盖 retelling、purist、reinterpretation、feminist 和 chemistry 等学术及媒体常用表达。",
              "写作可借鉴用具体争议展示文化重构，并同时列出保守与开放立场。"
            ],
            "vocabulary": [
              {
                "word": "retelling",
                "phonetic": "/riːˈtelɪŋ/",
                "part": "n.",
                "translation": "重新讲述；改编叙述"
              },
              {
                "word": "purist",
                "phonetic": "/ˈpjʊərɪst/",
                "part": "n.",
                "translation": "纯粹主义者；原味主义者"
              },
              {
                "word": "reinterpretation",
                "phonetic": "/ˌriːɪntɜːprəˈteɪʃn/",
                "part": "n.",
                "translation": "重新解释；新的诠释"
              },
              {
                "word": "reinvent",
                "phonetic": "/ˌriːɪnˈvent/",
                "part": "v.",
                "translation": "重塑；重新构想"
              },
              {
                "word": "chemistry",
                "phonetic": "/ˈkemɪstri/",
                "part": "n.",
                "translation": "（人物间的）默契或吸引力"
              },
              {
                "word": "crass",
                "phonetic": "/kræs/",
                "part": "adj.",
                "translation": "粗俗的；愚钝的"
              },
              {
                "word": "savvy",
                "phonetic": "/ˈsævi/",
                "part": "adj.",
                "translation": "精明的；懂行的"
              },
              {
                "word": "reinterpret",
                "phonetic": "/ˌriːɪntəˈprɪt/",
                "part": "v.",
                "translation": "重新解释"
              },
              {
                "word": "diehard",
                "phonetic": "/ˈdaɪhɑːd/",
                "part": "n./adj.",
                "translation": "顽固拥护者；顽固的"
              },
              {
                "word": "contemporary",
                "phonetic": "/kənˈtemprəri/",
                "part": "adj.",
                "translation": "当代的；同时代的"
              }
            ],
            "sentences": [
              {
                "original": "But while some critics have praised it as a much-needed retelling of a beloved classic, others, particularly Jane Austen purists and fans, have been up in arms.",
                "analysis": [
                  "句子核心是 critics have praised 和 others have been up in arms，构成正反两派对比。",
                  "while 引导让步状语，先承认支持者评价，再转到反对者立场。",
                  "much-needed 修饰 retelling，体现支持者对新视角的需求。",
                  "beloved classic 指作品受众基础，purists and fans 进一步限定反对群体。",
                  "逻辑关系是让步转折，have been up in arms 是强烈反对的习语表达。"
                ],
                "translation": "但有些评论者称这是一部应运而生的经典重新演绎，而奥斯汀的原著派和其他粉丝则强烈反对。"
              },
              {
                "original": "If you see her as savvy and not a fool, it changes the meaning of Darcy's reaction.",
                "analysis": [
                  "主干是 it changes the meaning of Darcy’s reaction。",
                  "If you see ... 引导条件从句，提出角色解读变化。",
                  "as ... and not ... 是并列方式状语，强调贝内特被理解为精明而非愚蠢。",
                  "两个角色形象之间的因果关系决定 Darcy 反应的语义。",
                  "该句可用于论证人物设定改变会连带改变叙事意义。"
                ],
                "translation": "如果把她看作精明而不是傻瓜，就会改变达西反应的意义。"
              },
              {
                "original": "The series has reignited discussion about how far contemporary adaptations should stray from the original.",
                "analysis": [
                  "主干是 The series has reignited discussion。",
                  "介词短语 about 引出讨论主题，即改编与原著的距离。",
                  "how far 引导名词从句，形成程度疑问。",
                  "contemporary adaptations 与 the original 形成新旧文本对照。",
                  "其逻辑指向改编忠实度与创新性的平衡问题。"
                ],
                "translation": "该剧重新点燃了人们关于当代改编应在多大程度上偏离原著的讨论。"
              }
            ]
          },
          {
            "title": "Plain cakes and fewer parties: Santa tightens his belt in Japan amid surging prices",
            "source": "The Guardian",
            "published": "2026-12-11",
            "url": "https://www.theguardian.com/world/2026/dec/11/japan-inflation-surging-prices-food-costs-christmas",
            "readingTime": 9,
            "topic": "economics and cost of living",
            "summary": "本文报道日本通胀挤压节庆消费，家庭和职场不得不削减蛋糕、聚会和外出就餐等支出。文章先将物价上涨与圣诞季消费收缩并列，再列举便利店和超市推出低价或朴素蛋糕的例证，同时追踪居酒屋需求下降及高价食材对餐饮经营的影响。结构由消费现象进入商家反应，最后通过企业与家庭的调整说明通胀如何改变日常生活中的社会仪式。结论是物价上涨不仅是宏观指数变化，也会通过产品选择、聚会规模和餐饮习惯重塑季节性生活。",
            "reason": [
              "主题聚焦通胀、消费与生活方式，符合考研英语经济社会议题。",
              "文章采用现象、具体商家、行业影响和社会后果的递进结构，适合训练段落主旨。",
              "阅读理解可考查平价蛋糕的用途、居酒屋困境以及节庆消费收缩的原因。",
              "词汇覆盖 inflation、frugal、stripped-down、demand 和 cost of living 等高频表达。",
              "写作可借鉴用具体商品和价格说明抽象通胀，并分析消费者与企业双重反应。"
            ],
            "vocabulary": [
              {
                "word": "surging",
                "phonetic": "/ˈsɜːdʒɪŋ/",
                "part": "adj.",
                "translation": "急剧上升的"
              },
              {
                "word": "inflationary",
                "phonetic": "/ɪnˈfleɪʃənəri/",
                "part": "adj.",
                "translation": "通胀性的"
              },
              {
                "word": "frugal",
                "phonetic": "/ˈfruːɡl/",
                "part": "adj.",
                "translation": "节俭的"
              },
              {
                "word": "stripped-down",
                "phonetic": "/ˌstrɪpt ˈdaʊn/",
                "part": "adj.",
                "translation": "精简的；去掉多余装饰的"
              },
              {
                "word": "indulgence",
                "phonetic": "/ɪnˈdʌldʒəns/",
                "part": "n.",
                "translation": "放纵；奢侈享受"
              },
              {
                "word": "consumer prices",
                "phonetic": "/kənˈsjuːmə praɪsɪz/",
                "part": "phr.",
                "translation": "消费者物价"
              },
              {
                "word": "declining demand",
                "phonetic": "/dɪˈklaɪnɪŋ dɪˈmɑːnd/",
                "part": "phr.",
                "translation": "需求下降"
              },
              {
                "word": "cost of living",
                "phonetic": "/kɒst əv ˈlɪvɪŋ/",
                "part": "phr.",
                "translation": "生活成本"
              },
              {
                "word": "tighten their belts",
                "phonetic": "/ˈtaɪtn ðeə belts/",
                "part": "phr.",
                "translation": "勒紧裤带；节省开支"
              },
              {
                "word": "soaring costs",
                "phonetic": "/ˈsɔːrɪŋ kɒsts/",
                "part": "phr.",
                "translation": "飞涨的成本"
              }
            ],
            "sentences": [
              {
                "original": "Surging consumer prices in the world’s fourth-biggest economy are forcing households and workplaces to tighten their belts.",
                "analysis": [
                  "主干是 consumer prices are forcing households and workplaces to tighten their belts。",
                  "surging 作现在分词修饰 consumer prices，强调物价快速上升。",
                  "in the world’s fourth-biggest economy 限定讨论范围为日本。",
                  "notional subject是价格上升，后接 force 使 households and workplaces 发生反应。",
                  "逻辑关系是原因推动行为改变，体现宏观通胀对微观支出的影响。"
                ],
                "translation": "世界第四大经济体中急剧上涨的消费者物价正迫使家庭和职场勒紧开支。"
              },
              {
                "original": "Stores are offering stripped-down versions of items that once symbolised a brief period of indulgence.",
                "analysis": [
                  "主干是 Stores are offering stripped-down versions。",
                  "of items 引出商家精简的商品类别。",
                  "that once symbolised a brief period of indulgence 是定语从句，说明这些商品曾代表短暂奢侈。",
                  "once 与 now 的隐含对比突出消费标准变化。",
                  "逻辑上由物价压力引出商家推出低配、低价产品。"
                ],
                "translation": "商店正在提供精简版商品，这些商品曾象征短暂的奢侈享受。"
              },
              {
                "original": "Inflation has hit food items and venues, taking the seasonal cheer out of parties and dining out.",
                "analysis": [
                  "主干是 Inflation has hit food items and venues。",
                  "现在完成时强调通胀对节庆领域的持续影响。",
                  "taking the seasonal cheer out of parties and dining out 是现在分词结果状语。",
                  "food items and venues 分别体现商品和场所两方面。",
                  "逻辑关系为通胀影响成本，继而削弱节庆气氛和外出消费。"
                ],
                "translation": "通胀冲击食品和消费场所，削弱了聚会和外出就餐中的节日气氛。"
              }
            ]
          },
          {
            "title": "How poetry can help you when you have a beauty emergency",
            "source": "NPR",
            "published": "2026-12-12",
            "url": "https://www.npr.org/2026/12/12/nx-s1-6070981/how-poetry-can-help-you-when-you-have-a-beauty-emergency",
            "readingTime": 7,
            "topic": "culture and education",
            "summary": "NPR 节目通过与诗歌播客主编的对话讨论诗歌如何进入日常生活。主持人在一部关于南非橄榄球队与纳尔逊·曼德拉的电影中回忆亨利的《Invictus》，说明诗句可能以记忆、仪式和朗读的方式保持在个人生活中。文章及访谈不仅将诗歌视为文学文本，也把它当作应对焦虑、身体形象和日常危机的声音工具。结构由个人回忆过渡到诗歌的朗读场景，再讨论诗歌如何提供情感表达和共同体话语。结论是诗歌的价值不只在历史经典或考试文本中，也存在于日常自我安抚和文化记忆中。",
            "reason": [
              "主题涉及诗歌、文化记忆和情感教育，适合考研英语文化与教育议题。",
              "文章采用主持人回忆、诗歌朗读和访谈意义的递进结构，适合训练例证与主旨关系。",
              "阅读理解可考查诗歌为何能进入记忆、朗读如何形成仪式，以及电影场景如何支撑观点。",
              "词汇覆盖 ritual、spoken word、memory、prayer 和 identity 等抽象文化词汇。",
              "写作可借鉴用个人经历引出文化产品，并用朗读、回忆和身份解释其教育价值。"
            ],
            "vocabulary": [
              {
                "word": "ritual",
                "phonetic": "/ˈrɪtʃuəl/",
                "part": "n.",
                "translation": "仪式；固定习惯"
              },
              {
                "word": "cousin",
                "phonetic": "/ˈkʌzn/",
                "part": "n.",
                "translation": "近似或相关的事物；比喻用法"
              },
              {
                "word": "spoken word",
                "phonetic": "/ˈspəʊkən wɜːd/",
                "part": "n.",
                "translation": "口头朗读形式；朗诵"
              },
              {
                "word": "emergency",
                "phonetic": "/ɪˈmɜːdʒənsi/",
                "part": "n.",
                "translation": "紧急情况"
              },
              {
                "word": "prayer",
                "phonetic": "/preə(r)/",
                "part": "n.",
                "translation": "祷告"
              },
              {
                "word": "captain",
                "phonetic": "/ˈkæptɪn/",
                "part": "n.",
                "translation": "首领；掌控者"
              },
              {
                "word": "memory",
                "phonetic": "/ˈmeməri/",
                "part": "n.",
                "translation": "记忆"
              },
              {
                "word": "identity",
                "phonetic": "/aɪˈdentəti/",
                "part": "n.",
                "translation": "身份；认同"
              },
              {
                "word": "master",
                "phonetic": "/ˈmɑːstə(r)/",
                "part": "v./n.",
                "translation": "掌握；主人"
              },
              {
                "word": "beautiful",
                "phonetic": "/ˈbjuːtəfl/",
                "part": "adj.",
                "translation": "美的；可称作美好体验的"
              }
            ],
            "sentences": [
              {
                "original": "And for me, that was William Ernest Henley’s “Invictus.”",
                "analysis": [
                  "主干是 that was William Ernest Henley’s “Invictus”。",
                  "And 表示承接前文关于祈祷和诗歌仪式的讨论。",
                  "for me 引出说话者的个人经验，形成主观视角。",
                  "that 指代前文提到的留存于内心的诗歌。",
                  "逻辑上这是从一般说明转向具体个人例证。"
                ],
                "translation": "对我来说，那首诗就是威廉·欧内斯特·亥利的《无敌》。"
              },
              {
                "original": "I learned it way back in middle school, which was a long time ago.",
                "analysis": [
                  "主干是 I learned it。",
                  "way back 是时间副词短语，强调记忆年代久远。",
                  "in middle school 说明最初学习场景。",
                  "which was a long time ago 是非限制性定语从句补充时间感。",
                  "逻辑关系以旧有记忆说明诗句为何能长期留存。"
                ],
                "translation": "我在很久以前的中学时代就学会了这首诗。"
              },
              {
                "original": "The poem just spilled out of my mouth, and for me, that was a moment of connection.",
                "analysis": [
                  "前半句主干是 The poem spilled out of my mouth。",
                  "just 表示诗句在不经意间自然脱口而出。",
                  "and 连接朗诵行为与其情感意义。",
                  "for me 引出主观评价，that 指代记忆被触发的瞬间。",
                  "逻辑关系是自动回忆自然生成文化和情感连接。"
                ],
                "translation": "那首诗就这样脱口而出，对我而言，那是一个产生连接的时刻。"
              }
            ]
          }
        ]
      }
    }
  ]
};
