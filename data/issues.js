window.BRIEFING_DATA = {
  "updatedAt": "2026-12-17T03:07:46+08:00",
  "issues": [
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
    },
    {
      "date": "2026-12-12",
      "status": "ready",
      "ai": {
        "intro": "今日聚焦 GPT-6.3 Astra、Copilot 新模型与报告口径，以及 GitHub Desktop 的提交工作流；配额、地区和额外费用以官方页面为准。",
        "updates": [
          {
            "event": "OpenAI 发布 GPT-6.3 Astra 旗舰模型",
            "summary": "GPT-6.3 Astra 是 OpenAI 面向复杂任务的新旗舰模型，重点增强编程、视觉与音频理解、专业工作和长时自主执行；可直接感知运动和声音，并在 Codex 与 Responses API 中提供 persistent mode。",
            "howTo": "登录 chatgpt.com，在可用模型列表中选择 GPT-6.3 Astra；代码、动画或音视频任务可在 ChatGPT 或开发者入口尝试，API 用户可使用 Responses API。",
            "impact": "学生可用它拆解复杂问题、构建程序原型、分析录音或视频，并让任务持续执行；仍需核对事实、代码和多媒体分析。",
            "free": "官方未说明 ChatGPT 或 API 的免费配额、地区覆盖或账户资格；公开说明主要适用于 Plus、Pro、Business 和 API 用户。",
            "category": "OpenAI 模型发布",
            "source": {
              "name": "OpenAI 官方新闻",
              "published": "2026-12-11",
              "url": "https://openai.com/index/introducing-gpt-6-3-astra/"
            }
          },
          {
            "event": "GPT-6.3 Astra 已进入 GitHub Copilot",
            "summary": "GitHub Copilot 已在多款客户端中逐步提供 GPT-6.3 Astra，用于代理编程、长任务和终端工作；官方称早期测试中较 GPT-6.2 Astra 使用更少 token 和步骤。",
            "howTo": "在 VS Code、Visual Studio、Copilot CLI、Copilot app、github.com、移动端或 JetBrains 模型选择器中查找该模型；企业和组织可在模型策略中启用或禁用。",
            "impact": "课程项目可尝试让它规划复杂改动、调试终端任务或审查代码；合并前应核对补丁、权限变更和测试结果。",
            "free": "官方明确适用于 Copilot Pro+、Max、Business 和 Enterprise，按 provider list pricing 计费；Free、地区、精确配额官方未说明。",
            "category": "GitHub Copilot 新模型",
            "source": {
              "name": "GitHub 官方更新日志",
              "published": "2026-12-11",
              "url": "https://blog.github.com/changelog/2026-12-11-gpt-6-3-astra-in-github-copilot/"
            }
          },
          {
            "event": "GitHub 修正 Copilot 使用报告口径",
            "summary": "GitHub 将 Copilot code review 从 cloud agent 活动中剔除，并把每次 code review 统一计为一次 session；修正数据从 2026-12-10 的报告开始生效，计费和请求 token 总量不变。",
            "howTo": "在 Enterprise 或组织的 Copilot Usage Metrics 页面查看 exports、cloud agent 与 code review 字段；比较过去28天时需等待旧口径退出统计窗口。",
            "impact": "项目组可更准确地区分助手、云端代理和代码审查使用，不会把一次 code review 误算成多个 session；预算趋势需保留历史口径差异。",
            "free": "访问需相应 Enterprise 或组织权限并启用 metrics policy；地区、额外费用和其他账户资格官方未说明。",
            "category": "GitHub Copilot 管理指标",
            "source": {
              "name": "GitHub 官方更新日志",
              "published": "2026-12-11",
              "url": "https://blog.github.com/changelog/2026-12-11-two-fixes-to-copilot-usage-reporting-ga/"
            }
          },
          {
            "event": "GitHub Desktop 4.0 增加账户身份与 Copilot 提交",
            "summary": "GitHub Desktop 4.0 可为每个账户设置提交姓名和邮箱，并让 Copilot 根据选中的更改规划、拆分并创建多个聚焦提交及提交信息。",
            "howTo": "下载或更新 GitHub Desktop 4.0，在 Accounts 设置中为账户选择仓库和提交身份；在 Changes 面板选择更改并启动 Copilot-assisted commits。",
            "impact": "多人课程项目可避免个人邮箱带入工作仓库，也能让功能、修复和文档变更形成清晰提交历史；合并前仍应检查拆分和补丁。",
            "free": "Desktop 免费下载和使用；Copilot 提交功能要求能访问 GitHub Copilot，配额、地区和各计划费用官方未说明。",
            "category": "GitHub Desktop / Copilot",
            "source": {
              "name": "GitHub 官方更新日志",
              "published": "2026-12-10",
              "url": "https://blog.github.com/changelog/2026-12-10-github-desktop-4-0-account-aware-authorship-and-copilot-assisted-commits-ga-ga/"
            }
          }
        ],
        "deals": [
          {
            "event": "Gemini Free 每月零元使用",
            "summary": "Gemini 官方订阅页列出 Free 套餐，以 Google 帐号即可使用日常提问、写作、图像生成和编辑、Deep Research、Gemini Live 与 Canvas。",
            "howTo": "登录 gemini.google 或官方 Gemini app，选择 Free 后直接提问、改写、做研究或生成图像。",
            "impact": "适合英文摘要、课程提纲、创意构思和文献入口整理；引用、公式和事实仍需核验。",
            "free": "官方列出 0 美元/月；精确配额、地区、支持模型和每项功能限制官方未统一说明。",
            "category": "long-term free web/app access",
            "source": {
              "name": "Gemini 官方订阅页",
              "published": "官方未说明",
              "url": "https://gemini.google/subscriptions/"
            }
          },
          {
            "event": "GitHub Copilot Free 每月补全与聊天入口",
            "summary": "GitHub Copilot Free 标价为 0 美元，官方列出每月 2,000 次补全、有限聊天和代理使用，并支持 VS Code、CLI、github.com 等入口。",
            "howTo": "使用 GitHub 帐号登录 github.com/copilot 或支持 Copilot 的编辑器，选择 Free 并查看剩余补全与聊天额度。",
            "impact": "适合课程编程、调试和代码解释；可先免费验证工作流，再决定是否升级。",
            "free": "官方明确每月 2,000 次补全、不需要信用卡；地区、精确聊天与代理配额官方未统一说明。",
            "category": "daily/monthly replenishing free generations or calls",
            "source": {
              "name": "GitHub Copilot 官方套餐页",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "GitHub Student Developer Pack",
            "summary": "GitHub Education 为经审核学生汇集可领取的 GitHub 工具、云服务、学习资源和合作伙伴权益。",
            "howTo": "登录教育福利页面提交学生身份和学校证明，经审核后逐项领取 pack 内权益。",
            "impact": "适合课程项目、竞赛和作品集，可获得版本控制、开发环境、云部署或学习资源支持。",
            "free": "官方面向经验证的学生；具体地区、到期时间、单项额度和资格官方未统一说明。",
            "category": "verified student / education benefit",
            "source": {
              "name": "GitHub Education 官方页面",
              "published": "官方未说明",
              "url": "https://education.github.com/pack"
            }
          },
          {
            "event": "Claude Free 网页、桌面与移动端免费使用",
            "summary": "Claude 官方定价页列出 0 美元的 Free 计划，可在网页、桌面和移动端聊天、搜索、创建文件、运行代码并连接应用。",
            "howTo": "登录 claude.ai 或官方应用选择 Free，先使用聊天、文件、Artifacts 和可用工具完成阅读、改写和代码练习。",
            "impact": "适合英语改写、阅读摘要、编程入门和多格式资料整理；敏感资料和生成结论仍需人工核验。",
            "free": "官方标价为 0 美元，明确有限用量每 5 小时和每周刷新；精确配额、地区和账户资格官方未说明。",
            "category": "daily/monthly replenishing free generations or calls",
            "source": {
              "name": "Claude 官方定价页",
              "published": "官方未说明",
              "url": "https://claude.com/pricing"
            }
          },
          {
            "event": "Notion Education 免费升级权益",
            "summary": "Notion 官方定价页说明使用学校邮箱的学生与教师可获得 Plus 计划的教育免费权益，用于个人或小组的笔记、数据库与协作。",
            "howTo": "用学校邮箱注册 Notion，并在教育福利入口申请；审查现有账号后可获得 Plus 对应功能。",
            "impact": "适合课程笔记、论文资料、小组看板和阅读清单；可替代分散的文档与表格工具。",
            "free": "官方说明 Thousands of school domains eligible；精确地域、到期规则和审核要求官方未统一说明。",
            "category": "verified student / education benefit",
            "source": {
              "name": "Notion 官方定价页",
              "published": "官方未说明",
              "url": "https://www.notion.com/pricing"
            }
          },
          {
            "event": "Kaggle 免费云端 Notebook 与公开数据",
            "summary": "Kaggle 官方页面提供可运行 AI 与机器学习代码的免费云端 Notebook，可连接公开数据集、分享工作并与社区协作。",
            "howTo": "登录 Kaggle，打开 Code，选择 New Notebook，挂载公开数据集并运行或保存分析。",
            "impact": "适合数据分析、机器学习作业、竞赛复现和小型实验，免去购买本地 GPU 的门槛。",
            "free": "官方称提供免费云 Notebook 和 GPU 入口；精确配额、GPU 型号、地区和会话时长官方未统一说明。",
            "category": "long-term free web/app access",
            "source": {
              "name": "Kaggle 官方 Notebooks 页面",
              "published": "官方未说明",
              "url": "https://www.kaggle.com/code"
            }
          },
          {
            "event": "DeepSeek-R1 开放模型权重与 MIT License",
            "summary": "DeepSeek-R1 官方 Hugging Face 模型卡提供权重下载，并标注 MIT License；官方还列出多个基于 Qwen 和 Llama 的蒸馏模型。",
            "howTo": "在 Hugging Face DeepSeek-R1 模型卡选择下载或使用兼容推理库加载；部署前阅读 License、使用建议和硬件要求。",
            "impact": "适合课程中的推理模型对比、本地实验、微调和论文复现；可避免只依赖云端 API。",
            "free": "权重和 MIT License 可免费获取；托管推理配额、地区、硬件成本和第三方平台费用官方未说明。",
            "category": "downloadable open model weights with clear license",
            "source": {
              "name": "DeepSeek 官方 Hugging Face 模型卡",
              "published": "官方未说明",
              "url": "https://huggingface.co/deepseek-ai/DeepSeek-R1"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "Women drivers love these autorickshaws. So does Prince William’s Earthshot Prize",
            "source": "NPR",
            "published": "2026-12-12",
            "url": "https://www.npr.org/2026/12/12/g-s1-158133/earthshot-prize-prince-william-india-rickshaws",
            "readingTime": 10,
            "topic": "environment, economics and gender",
            "summary": "本文以印度女性自动人力车司机为切入点，报道马恒达为电动三轮车获颁 2026 年 Earthshot Prize 的清洁空气奖。文章先通过寡居母亲切换燃油车到电动车后收入翻倍，证明低碳交通可以同时降低油费、提高家庭收入；随后说明该企业已售出超过40万辆，并计划将奖金用于培训女性司机、维修员和充电设施。论证结构由个人故事上升到企业规模，再以性别偏见、充电和零配件供应等障碍收束。结论强调只有解决基础设施、培训和性别壁垒，电动车转型才能成为可持续的生计改善。",
            "reason": [
              "主题结合清洁能源、印度经济、性别就业与社会转型，符合考研英语中的社会经济议题。",
              "文章采用个人案例、企业成就、制度障碍和解决方案的递进结构，适合训练主旨和段落关系。",
              "阅读理解可考查收入变化、Earthshot 奖金用途、女性参与障碍及城市充电的因果关系。",
              "词汇集中于 livelihood、gender prejudice、charging infrastructure、taxi sector 和 mobility 等抽象名词。",
              "写作可借鉴把技术论证拆成经济收益、社会收益和基础设施三层，并以个人经历支撑宏观结论。"
            ],
            "vocabulary": [
              {
                "word": "breadwinner",
                "phonetic": "/ˈbredwɪnə(r)/",
                "part": "n.",
                "translation": "家庭主要挣钱者"
              },
              {
                "word": "ubiquitous",
                "phonetic": "/juːˈbɪkwɪtəs/",
                "part": "adj.",
                "translation": "无处不在的；普遍的"
              },
              {
                "word": "livelihood",
                "phonetic": "/ˈlaɪvlihʊd/",
                "part": "n.",
                "translation": "生计；谋生手段"
              },
              {
                "word": "male-dominated",
                "phonetic": "/ˌmeɪl ˈdɒmɪneɪtɪd/",
                "part": "adj.",
                "translation": "由男性主导的"
              },
              {
                "word": "conventional",
                "phonetic": "/kənˈvenʃənəl/",
                "part": "adj.",
                "translation": "传统的；常规的"
              },
              {
                "word": "infrastructure",
                "phonetic": "/ˈɪnfrəstrʌktʃə(r)/",
                "part": "n.",
                "translation": "基础设施"
              },
              {
                "word": "taxing",
                "phonetic": "/ˈtæksɪŋ/",
                "part": "adj.",
                "translation": "费力的；令人疲惫的"
              },
              {
                "word": "embrace",
                "phonetic": "/ɪmˈbreɪs/",
                "part": "v.",
                "translation": "接受；采纳"
              },
              {
                "word": "disruption",
                "phonetic": "/dɪsˈrʌpʃən/",
                "part": "n.",
                "translation": "扰乱；中断"
              },
              {
                "word": "household",
                "phonetic": "/ˈhaʊshəʊld/",
                "part": "n.",
                "translation": "家庭；户"
              }
            ],
            "sentences": [
              {
                "original": "The company has sold more than 400,000 electric autorickshaws over the last five years.",
                "analysis": [
                  "主干是 The company has sold more than 400,000 electric autorickshaws。",
                  "现在完成时强调到报道时为止的累计成果。",
                  "over the last five years 是时长状语，限定统计周期。",
                  "more than 400,000 以量化数字增强论证力度。",
                  "该句可用于描述一项技术在一定时间内的扩展规模。"
                ],
                "translation": "该公司在过去五年里已售出超过40万辆电动自动人力车。"
              },
              {
                "original": "It is almost like driving a scooter, with some training.",
                "analysis": [
                  "主干是 It is almost like driving a scooter。",
                  "like 引出类比，把新技术操作与熟悉交通工具相比较。",
                  "with some training 是条件信息，说明培训仍是必要前提。",
                  "almost 与 with 共同缓和绝对化表达。",
                  "句式适合解释新技术为何降低使用门槛。"
                ],
                "translation": "经过一些培训，它几乎就像骑一辆踏板摩托车一样。"
              },
              {
                "original": "This revolution is helping women break into a traditionally male-dominated profession.",
                "analysis": [
                  "主干是 This revolution is helping women break into a profession。",
                  "现在进行时表示技术转型正在持续产生社会效果。",
                  "traditionally male-dominated 是后置修饰 profession。",
                  "break into 表示进入原本较难进入的行业。",
                  "该句适合表达技术创新与性别包容的关系。"
                ],
                "translation": "这场变革正在帮助女性进入传统上由男性主导的行业。"
              }
            ]
          },
          {
            "title": "I tried to lower my biological age by 10 years in 10 weeks - here is how",
            "source": "BBC News",
            "published": "2026-12-12",
            "url": "https://www.bbc.com/news/articles/cqly4dgdplg3o",
            "readingTime": 9,
            "topic": "health and scientific evidence",
            "summary": "BBC 作者描述自己用十周尝试降低生物年龄的个人实验。文章先区分运动、饮食和睡眠等基础干预与高价补充疗法，并引入睡眠、营养、血液和生理指标作为不同测量依据；作者依次尝试力量训练、蛋白质与纤维摄入、固定作息、睡眠监测以及高压氧、静脉营养和磁刺激等疗法。文章承认个人指标有所改善，但强调多项疗法证据有限，部分结果可能来自安慰剂，商业生物黑客并不等同于可证实的抗衰老科学。结尾以更健康的生活习惯和有限指标改善作为实证结论，而非宣称可以逆转年龄。",
            "reason": [
              "主题涉及健康生活方式、医学证据与媒体信息，贴合考研英语的健康科普议题。",
              "文章以实验过程组织，同时不断区分证据强度和夸大宣传，论证层次清楚。",
              "阅读理解可考查生物年龄与实际年龄的区别、各项干预的证据及安慰剂问题。",
              "词汇重点包括 biological age、inflammatory、placebo、intervention、evidence 和 rejuvenation。",
              "写作可借鉴先承认改善，再限制结论的平衡结构，也可用于批判伪科学。"
            ],
            "vocabulary": [
              {
                "word": "chronological",
                "phonetic": "/ˌkrɒnəˈlɒdʒɪkəl/",
                "part": "adj.",
                "translation": "按时间计算的；实际年龄的"
              },
              {
                "word": "biohacking",
                "phonetic": "/ˈbaɪoʊˌhæking/",
                "part": "n.",
                "translation": "生物黑客；利用技术干预生理状态"
              },
              {
                "word": "baseline",
                "phonetic": "/ˈbeɪslaɪn/",
                "part": "n.",
                "translation": "基线；起始测量值"
              },
              {
                "word": "fundamental",
                "phonetic": "/ˌfʌndəˈmentəl/",
                "part": "adj.",
                "translation": "基本的；根本的"
              },
              {
                "word": "inflammatory",
                "phonetic": "/ɪnˈflæmətri/",
                "part": "adj.",
                "translation": "炎症性的；导致炎症的"
              },
              {
                "word": "intervention",
                "phonetic": "/ˌɪntəˈvenʃən/",
                "part": "n.",
                "translation": "干预措施"
              },
              {
                "word": "placebo",
                "phonetic": "/pləˈsiːboʊ/",
                "part": "n.",
                "translation": "安慰剂；无药理作用的对照"
              },
              {
                "word": "plausible",
                "phonetic": "/ˈplɔːzəbəl/",
                "part": "adj.",
                "translation": "貌似合理的；可信的"
              },
              {
                "word": "quantify",
                "phonetic": "/ˈkwɒntɪfaɪ/",
                "part": "v.",
                "translation": "量化；用数值表示"
              },
              {
                "word": "emphasis",
                "phonetic": "/ˈemfəsɪs/",
                "part": "n.",
                "translation": "强调；重点"
              }
            ],
            "sentences": [
              {
                "original": "Exercise, nutrition and sleep are three of the most fundamental, evidence-backed influences on human health.",
                "analysis": [
                  "主干是 Exercise, nutrition and sleep are influences。",
                  "三个并列名词由 and 连接。",
                  "three of the most ... influences 界定基础干预的重要性。",
                  "evidence-backed 是后置复合形容词，强调科学支持。",
                  "句式适合把多个因素归纳为并列的关键变量。"
                ],
                "translation": "运动、营养和睡眠是对人体健康影响最大且有证据支持的三个因素。"
              },
              {
                "original": "Plausible science and promising early research are a long way from proving I will actually live longer.",
                "analysis": [
                  "主干是 ... are a long way from proving。",
                  "两个并列主语共同强调证据状态。",
                  "a long way from 表示距离实际证明结论仍很远。",
                  "actually 与 live longer 形成目标和现实效果的比较。",
                  "该句适合区分初步研究与成熟结论。"
                ],
                "translation": "貌似合理的科学和有前景的早期研究，距离证明我真的会活得更久还很遥远。"
              },
              {
                "original": "The emphasis is not so much about adding years to my life, as adding life to my years.",
                "analysis": [
                  "主干是否定结构 The emphasis is not so much ... as ...。",
                  "两部分形成延长寿命和提高生活质量的对比。",
                  "该结构把论证重心从寿命年数转向生命质量。",
                  "about adding years 和 adding life to my years 构成修辞平衡。",
                  "该句适合总结健康干预的真正价值。"
                ],
                "translation": "重点不在于延长生命的年数，而在于让生命中的每一年更有质量。"
              }
            ]
          },
          {
            "title": "Tropical cyclone in Indian Ocean makes meteorological history",
            "source": "The Guardian",
            "published": "2026-12-11",
            "url": "https://www.theguardian.com/environment/2026/dec/11/tropical-cyclone-bertrand-meteorological-history",
            "readingTime": 8,
            "topic": "environment and extreme weather",
            "summary": "文章报道热带气旋 Bertrand 在赤道以南仅约500公里处增强，成为南半球纬度最北的大型热带气旋。作者解释科里奥利效应随纬度降低而减弱，因此低纬度风暴难以维持旋转，而这次风暴异常地在两项自然限制下仍持续增强。文章随后补充东亚和东南亚的异常高温，并引用上海接近30摄氏度、香港创下多个12月纪录及多地气温显著偏高等数据。结论强调 El Niño 和异常暖空气共同造成区域天气反常，冷空气近期已使局部降温，但异常热浪和暴雨仍体现天气的不稳定性。",
            "reason": [
              "主题属于气候、极端天气与环境政策，具有考研英语社会议题价值。",
              "文章先解释异常气旋，再用亚洲异常气温扩展影响范围，整体由特殊现象到区域证据。",
              "阅读理解可考查科里奥利效应、气旋增强条件及 El Niño 与异常天气的关系。",
              "词汇重点包括 meteorological、intensify、Coriolis effect、abnormal heat 和 tropical cyclone。",
              "写作可借鉴用数字、地理原因和多地实例共同论证气候异常。"
            ],
            "vocabulary": [
              {
                "word": "oddity",
                "phonetic": "/ˈɒdəti/",
                "part": "n.",
                "translation": "怪异现象；罕见事物"
              },
              {
                "word": "intensify",
                "phonetic": "/ɪnˈtensɪfaɪ/",
                "part": "v.",
                "translation": "增强；加剧"
              },
              {
                "word": "proximity",
                "phonetic": "/prɒkˈsɪməti/",
                "part": "n.",
                "translation": "接近；距离近"
              },
              {
                "word": "Coriolis effect",
                "phonetic": "/ˌkɔːriˈoʊlɪs/",
                "part": "n.",
                "translation": "科里奥利效应"
              },
              {
                "word": "maintain",
                "phonetic": "/meɪnˈteɪn/",
                "part": "v.",
                "translation": "维持；保持"
              },
              {
                "word": "consecutive",
                "phonetic": "/kənˈsekjətɪv/",
                "part": "adj.",
                "translation": "连续的"
              },
              {
                "word": "attribute",
                "phonetic": "/əˈtrɪbjuːt/",
                "part": "v.",
                "translation": "把……归因于"
              },
              {
                "word": "abnormal",
                "phonetic": "/æbˈnɔːməl/",
                "part": "adj.",
                "translation": "异常的；不正常的"
              },
              {
                "word": "significantly",
                "phonetic": "/sɪgˈnɪfɪkəntli/",
                "part": "adv.",
                "translation": "显著地"
              },
              {
                "word": "remarkable",
                "phonetic": "/rɪˈmɑːkəbəl/",
                "part": "adj.",
                "translation": "显著的；值得注意的"
              }
            ],
            "sentences": [
              {
                "original": "Bertrand was just over 500km south of the equator.",
                "analysis": [
                  "主干是 Bertrand was just over 500km south of the equator。",
                  "just over 表示略多于，避免夸张。",
                  "south of the equator 以地理位置解释异常。",
                  "具体数字为后文科里奥利效应分析提供依据。",
                  "该句可用于用精确数字说明罕见地理现象。"
                ],
                "translation": "Bertrand 位于赤道以南仅500多公里处。"
              },
              {
                "original": "The Coriolis effect weakens towards the equator, making it harder for a cyclone to develop.",
                "analysis": [
                  "主干是 The Coriolis effect weakens。",
                  "towards the equator 是方向和位置状语。",
                  "making 引导结果分句，说明旋转和增强变难。",
                  "making 结构清楚体现因果关系。",
                  "该句可用于解释地理因素如何影响自然现象。"
                ],
                "translation": "科里奥利效应在接近赤道时减弱，使气旋更难形成。"
              },
              {
                "original": "The unusual warmth has been attributed to El Niño and unusual weather patterns.",
                "analysis": [
                  "主干是 The unusual warmth has been attributed to El Niño and unusual weather patterns。",
                  "现在完成时的被动语态强调归因结论。",
                  "to 后并列 El Niño 和天气模式，说明两重原因。",
                  "attributed to 表示谨慎归因而非绝对断言。",
                  "句式适合在环境文章中呈现多重成因。"
                ],
                "translation": "这种异常暖和已被归因于厄尔尼诺现象和不寻常的天气模式。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-12-11",
      "status": "ready",
      "ai": {
        "intro": "今日聚焦 Copilot 工具编排与图像生成，以及 Gemini 的应用连接和图像创作能力；配额与地区限制以官方页面为准。",
        "updates": [
          {
            "event": "GitHub Copilot 支持“程序化工具调用”公开预览",
            "summary": "GitHub 为 Copilot CLI、Copilot 应用、VS Code 和 Copilot SDK 增加程序化工具调用。模型可写短 JavaScript 程序，通过 run_program 串联工具、循环处理项目并过滤大量结果，减少每次工具调用后的模型往返。",
            "howTo": "在 CLI 运行 /settings programmaticToolCalling on 后重启；应用需 v1.7.0+ 并开启 Settings → Experimental；VS Code 需开启 chat.copilot.programmaticToolCalling.enabled；SDK 需设置 tools.programmaticToolCalling.enabled。",
            "impact": "学生处理批量文件、聚合项目数据或多步代码任务时，可减少中间回复和上下文噪声，但仍需逐项核对权限提示、代码逻辑和程序输出。",
            "free": "公开预览适用于所有 GitHub Copilot 计划，企业和商业组织需遵循现有组织策略；官方未说明配额、地区、版本覆盖之外的额外费用。",
            "category": "GitHub Copilot 工具编排",
            "source": {
              "name": "GitHub 官方更新日志",
              "published": "2026-12-10",
              "url": "https://blog.github.com/changelog/2026-12-10-programmatic-tool-calling-in-github-copilot/"
            }
          },
          {
            "event": "GitHub Copilot 图像生成功能正式上线",
            "summary": "Copilot 图像生成现已 GA，可在聊天中描述需求生成项目用图，预览并反复修改，保存到项目；生成内容使用 GPT Image 2.5 Flare，也可选择显示“Made with AI”水印。",
            "howTo": "在 Copilot Pro、Pro+、Business 或 Enterprise 中打开 VS Code、Copilot 应用、CLI、或 github.com 的 Copilot 会话，在聊天里描述原型图、README 插图等需求并迭代修改。",
            "impact": "课程海报、原型图和 README 配图可直接在开发工作流中生成和微调，适合快速展示；仍需核对文字、版权来源和图像准确性。",
            "free": "可用账户限于 Copilot Pro、Pro+、Business 或 Enterprise；图像生成与模型会话分开计费并消耗 AI credits，精确配额、地区及每账号是否另收费官方未说明。",
            "category": "Copilot 图像生成",
            "source": {
              "name": "GitHub 官方更新日志",
              "published": "2026-12-10",
              "url": "https://blog.github.com/changelog/2026-12-10-image-generation-in-copilot-ga/"
            }
          },
          {
            "event": "Gemini 新增 70 多个应用连接能力",
            "summary": "Gemini 可连接日程、待办、会议纪要、域名、商店、健康和药价等应用，用户无需逐个切换即可下达日常任务；新增工具包括 any.do、ReadAI、GoDaddy、Hublocal、Calm 和 Cost Plus Drugs。",
            "howTo": "在 Gemini 设置中连接可用应用，或在聊天中输入 @ 或直接写出应用名下达任务；Apple Health 等健康应用接入即将面向 Gemini app 和 Search 推出。",
            "impact": "学生可集中安排日程、整理会议、比对药价或检查项目域名，但涉及健康、药品和日程决策时应核对官方来源，不应将模型结果视为专业诊断。",
            "free": "官方称当前已上线应用连接并列出支持类别，但未说明免费或付费用户资格、地区、应用数据权限配额或每项连接的费用。",
            "category": "Gemini 应用连接",
            "source": {
              "name": "Google Gemini 官方博客",
              "published": "2026-12-10",
              "url": "https://blog.google/innovation-and-ai/products/gemini-app/connected-apps/"
            }
          },
          {
            "event": "Google Flow 接入 Nano Banana 3 与新图像编辑器",
            "summary": "Nano Banana 3 已进入 Google Flow，新增精确对象选择、自然透明、层分离、批量编辑和多轮一致性；可按 1K/2K 原生生成、下载透明 PNG 并放大到 8K。",
            "howTo": "登录支持的 Google Flow 页面，选择 Nano Banana 3、上传最多 14 张参考图或使用 Style Packs，在交互式编辑器中分离图层、调整文字、颜色或批量编辑最多 5 张图。",
            "impact": "适合课程海报、产品展示和短片分镜快速迭代；透明背景、层分离和文字控制可减少后期重复工作，最终版仍需核对版权和事实标识。",
            "free": "官方未说明 Google Flow 中使用 Nano Banana 3 的免费额度、地区、账号资格、最大生成次数或是否需付费。",
            "category": "Gemini 图像创作",
            "source": {
              "name": "Google 官方博客",
              "published": "2026-12-08",
              "url": "https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-nano-banana-3/"
            }
          }
        ],
        "deals": [
          {
            "event": "Gemini Free 月度免费使用",
            "summary": "Gemini 官方订阅页列出 Free 套餐，价格为每月 $0，可用 Google 帐号进行日常提问、写作和创意构思。",
            "howTo": "登录 gemini.google，选择 Free 套餐，在网页或官方应用中提交提问、改写和创意任务。",
            "impact": "适合学生做初稿、概念解释和作业提纲；事实、公式和引用仍需回到可靠来源核验。",
            "free": "官方列出 $0/月及需 Google 帐号；精确免费配额、地区、年龄限制、模型与功能限制官方未说明。",
            "category": "免费 AI 助手",
            "source": {
              "name": "Gemini 官方订阅页",
              "published": "官方未说明",
              "url": "https://gemini.google/subscriptions/"
            }
          },
          {
            "event": "GitHub Copilot Free 免费套餐",
            "summary": "GitHub 官方套餐页列出面向个人的 Copilot Free，可在支持的编辑器和应用中使用部分 Copilot 功能，无需先付费订阅。",
            "howTo": "使用 GitHub 帐号登录 Copilot 产品或支持 Copilot 的编辑器，选择 Free，并在触发补全或聊天前查看账户配额。",
            "impact": "适合课程编程、调试和代码解释练习；生成代码仍需人工审查安全、许可证和可维护性。",
            "free": "官方列出 Free 及有限月度配额；精确地区、资格、补全与聊天配额及功能差异官方未统一说明。",
            "category": "免费 AI 编程助手",
            "source": {
              "name": "GitHub Copilot 官方套餐页",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "GitHub Student Developer Pack",
            "summary": "GitHub Education 为通过审核的学生提供 Student Developer Pack，可逐项领取合作伙伴开发工具、学习资源和云端权益。",
            "howTo": "访问 GitHub Education 的 Student Developer Pack 页面，用符合年满要求的 GitHub 帐号提交学生身份，经审核通过后领取权益。",
            "impact": "适合课程项目、竞赛和作品集，把版本控制、云部署、域名和开发服务整合进项目。",
            "free": "官方面向通过资格审核的学生；具体地区、时限、每项额度、到期规则和年龄要求官方未统一说明。",
            "category": "verified student / education benefit",
            "source": {
              "name": "GitHub Education 官方页面",
              "published": "官方未说明",
              "url": "https://education.github.com/pack"
            }
          },
          {
            "event": "Claude Free 网页、桌面与移动端",
            "summary": "Claude 官方定价页列出 $0 的 Free 套餐，可在网页、桌面和移动端使用聊天与相关功能。",
            "howTo": "注册或登录 Claude并选择 Free，在网页、桌面或移动应用中整理材料、改写文本和进行代码练习。",
            "impact": "适合阅读摘要、英语改写和编程入门；敏感资料、生成结论与引用仍须人工核验。",
            "free": "官方标价为 $0；免费使用有有限配额，精确地区、年龄限制和配额官方未说明。",
            "category": "免费 AI 助手",
            "source": {
              "name": "Claude 官方定价页",
              "published": "官方未说明",
              "url": "https://claude.com/pricing"
            }
          },
          {
            "event": "Notion Free 免费个人版",
            "summary": "Notion 官方定价页列出 Free 计划，面向个人可创建笔记、任务、数据库和协作页面。",
            "howTo": "注册 Notion 帐号并选择 Free，在网页或应用中新建课程笔记、阅读清单或项目看板。",
            "impact": "适合学生整理讲义、论文资料和小组任务；多人协作、文件上传和高级功能是否够用需看账号内限制。",
            "free": "官方列出 $0 的 Free 计划；精确地区、块内容、文件上传、成员上限和功能配额官方未统一说明。",
            "category": "免费学习与知识管理工具",
            "source": {
              "name": "Notion 官方定价页",
              "published": "官方未说明",
              "url": "https://www.notion.com/pricing"
            }
          },
          {
            "event": "Google Colab 免费云端 Notebook",
            "summary": "Google Colab 官方提供浏览器内运行 Python Notebook 的入口，可挂载数据、保存文件并运行机器学习和分析任务。",
            "howTo": "登录 Google 帐号，打开 Colab 新建 Notebook，选择可用运行时，上传或挂载公开数据并执行代码。",
            "impact": "适合课程数据分析、机器学习实验和论文复现，可先用免费资源验证方案再评估付费资源。",
            "free": "官方提供免费版入口；GPU/TPU 可用性、空闲容量、会话时长、配额和地区限制官方未统一说明。",
            "category": "免费数据与计算工具",
            "source": {
              "name": "Google Colab 官方页面",
              "published": "官方未说明",
              "url": "https://colab.research.google.com/"
            }
          },
          {
            "event": "DeepSeek-R1 开放模型权重",
            "summary": "DeepSeek 官方发布 DeepSeek-R1 模型权重，Hugging Face 模型卡标注 MIT License，可下载用于兼容环境的研究或应用开发。",
            "howTo": "在 Hugging Face 官方 DeepSeek-R1 模型卡下载权重或使用兼容推理库加载，部署前阅读模型卡与 MIT License。",
            "impact": "适合在课程中比较推理模型、做本地化实验或研究资源使用；硬件、推理速度、安全限制需自行测定。",
            "free": "权重和 MIT License 可免费获取；托管推理配额、地区、硬件成本和第三方服务价格官方未说明。",
            "category": "可下载开放模型权重",
            "source": {
              "name": "DeepSeek 官方 Hugging Face 模型卡",
              "published": "官方未说明",
              "url": "https://huggingface.co/deepseek-ai/DeepSeek-R1"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "UK economy stalls in October but overall growth robust",
            "source": "BBC News",
            "published": "2026-12-11",
            "url": "https://www.bbc.co.uk/news/articles/c34gnyrvexzpo",
            "readingTime": 9,
            "topic": "economics and business",
            "summary": "本文报道英国经济在十月零增长，而随后三个月仍按季增长0.6%。国家统计局将十月归因于生产和建筑业增长抵消了占主导地位的服务业下降，同时指出 AI 与计算机编程、咨询对三个月表现贡献最大。文章转而比较分析人士、央行和商界对通胀、房地产贷款、能源成本及利率的预测：短期停滞并不等于经济全面失速，但消费者支出可能放缓，央行仍可能进一步加息。结论区分了月度波动与季度韧性，并强调能源冲击、AI 投资和货币政策共同塑造增长前景。",
            "reason": [
              "主题属于考研英语常见的宏观经济、产业结构与政策取向。",
              "文章先给出数据，再通过官方机构、商界分析和政策背景分层解释，逻辑清楚。",
              "阅读理解可考查月度与季度增长的区别、因果关系、AI 对经济的作用及利率预测。",
              "词汇重点涉及 stagnate、robust、momentum、inflation、interest rates 与 resilience。",
              "写作可借鉴用数字、转折词和多方证据平衡短期问题与长期趋势。"
            ],
            "vocabulary": [
              {
                "word": "stagnate",
                "phonetic": "/stæɡˈneɪt/",
                "part": "v.",
                "translation": "停滞；不发展"
              },
              {
                "word": "robust",
                "phonetic": "/rəʊˈbʌst/",
                "part": "adj.",
                "translation": "强劲的；稳健的"
              },
              {
                "word": "volatile",
                "phonetic": "/ˈvɒlətaɪl/",
                "part": "adj.",
                "translation": "易变的；不稳定的"
              },
              {
                "word": "offset",
                "phonetic": "/ˈɒfset/",
                "part": "v.",
                "translation": "抵消；补偿"
              },
              {
                "word": "momentum",
                "phonetic": "/məˈmentəm/",
                "part": "n.",
                "translation": "势头；动力"
              },
              {
                "word": "subdued",
                "phonetic": "/səbˈdjuːd/",
                "part": "adj.",
                "translation": "低迷的；不活跃的"
              },
              {
                "word": "resilience",
                "phonetic": "/rɪˈzɪliəns/",
                "part": "n.",
                "translation": "韧性；恢复力"
              },
              {
                "word": "inflation",
                "phonetic": "/ɪnˈfleɪʃən/",
                "part": "n.",
                "translation": "通货膨胀"
              },
              {
                "word": "prediction",
                "phonetic": "/prɪˈdɪkʃən/",
                "part": "n.",
                "translation": "预测"
              },
              {
                "word": "temper",
                "phonetic": "/ˈtempə/",
                "part": "v.",
                "translation": "缓和；调节"
              }
            ],
            "sentences": [
              {
                "original": "The economy saw zero growth in October when a rise in output in the production and construction sectors was offset by a decline in the services sector.",
                "analysis": [
                  "主干是 The economy saw zero growth in October。",
                  "when 引导时间状语从句，说明零增长发生时的产业变化。",
                  "a rise in output 是生产和建筑业增长，后接介词短语明确行业范围。",
                  "was offset by a decline 表示增长被服务业下降抵消，体现因果关系。",
                  "句型可用于说明不同产业如何共同决定总体经济表现。"
                ],
                "translation": "十月经济出现零增长，因为生产和建筑部门产出的增长被服务业的下降抵消了。"
              },
              {
                "original": "The economy grew robustly in the latest three months, although the pace eased slightly.",
                "analysis": [
                  "主干是 The economy grew robustly。",
                  "in the latest three months 是时间状语，强调统计周期。",
                  "although 引出让步从句，承认增长速度略有放缓。",
                  "robustly 与 slightly eased 的搭配形成强弱对照。",
                  "该句适合区分总体良好表现与局部放缓。"
                ],
                "translation": "最近三个月经济增长强劲，尽管增速略有放缓。"
              },
              {
                "original": "A lot of the UK's solid economic performance is down to AI.",
                "analysis": [
                  "主干是 A lot of ... is down to AI。",
                  "A lot of the UK's solid economic performance 是被归因的总体现象。",
                  "be down to 表示结果在很大程度上归因于某因素。",
                  "AI 后文由具体的计算机、咨询和数字服务扩张支撑。",
                  "句式适合用来表达对某一增长因素或政策成果的归因。"
                ],
                "translation": "英国经济表现稳健在很大程度上归因于人工智能。"
              }
            ]
          },
          {
            "title": "Worst A&Es for corridor care revealed - is your local hospital one of them?",
            "source": "BBC News",
            "published": "2026-12-11",
            "url": "https://www.bbc.co.uk/news/articles/c8dx1ppy9e0zo",
            "readingTime": 8,
            "topic": "health and public policy",
            "summary": "BBC 分析英格兰 120 家医院急诊科的走廊护理数据，发现十一月超过43000名患者在临时走廊或类似设置中等待45分钟以上，半数集中在26家信托机构。诺丁汉大学医院的比例最高；政府承诺两年内消除走廊护理，但多方受访者指出，缺少呼叫铃、护理观察不足和院外支持不足使患者，尤其是老弱和临终者处于不安全状态。文章结合患者个案、医院承诺、监管机构和卫生部回应，呈现的是医院运行压力与患者尊严之间的制度矛盾。",
            "reason": [
              "主题涉及公共卫生、老年照护、医疗公平和政府责任，贴合社会政策类考题。",
              "文章以全国数据进入，再按机构集中度、个人案例和各方回应展开。",
              "阅读理解可考查数据含义、走廊护理的安全风险、政府承诺和医院责任。",
              "词汇重点包括 overwhelmed、palliative、dignity、eradicate、support和intervene。",
              "写作可借鉴用数据、个案和专家观点共同论证公共服务中的制度问题。"
            ],
            "vocabulary": [
              {
                "word": "concentrate",
                "phonetic": "/ˈkɒnsəntreɪt/",
                "part": "v.",
                "translation": "集中；聚集"
              },
              {
                "word": "inappropriate",
                "phonetic": "/ˌɪnəˈprəʊpriət/",
                "part": "adj.",
                "translation": "不适当的"
              },
              {
                "word": "eradicate",
                "phonetic": "/ɪˈrædɪkeɪt/",
                "part": "v.",
                "translation": "根除；消除"
              },
              {
                "word": "palliative",
                "phonetic": "/ˈpæliətɪv/",
                "part": "adj.",
                "translation": "姑息的；缓解症状的"
              },
              {
                "word": "dignified",
                "phonetic": "/ˈdɪɡnɪfaɪd/",
                "part": "adj.",
                "translation": "有尊严的"
              },
              {
                "word": "acute",
                "phonetic": "/əˈkjuːt/",
                "part": "adj.",
                "translation": "严重的；急性的"
              },
              {
                "word": "vulnerable",
                "phonetic": "/ˈvʌlnərəbl/",
                "part": "adj.",
                "translation": "脆弱的；易受伤害的"
              },
              {
                "word": "intervene",
                "phonetic": "/ˌɪntəˈviːn/",
                "part": "v.",
                "translation": "介入；干预"
              },
              {
                "word": "compassionate",
                "phonetic": "/kəmˈpæʃənət/",
                "part": "adj.",
                "translation": "富有同情心的"
              },
              {
                "word": "intensive",
                "phonetic": "/ɪnˈtensɪv/",
                "part": "adj.",
                "translation": "强化的；密集的"
              }
            ],
            "sentences": [
              {
                "original": "In November, the services recorded more than 43,000 patients being left in makeshift settings for 45 minutes or longer.",
                "analysis": [
                  "主干是 the services recorded more than 43,000 patients。",
                  "being left in makeshift settings 是现在分词的被动结构，说明患者所处状态。",
                  "for 45 minutes or longer 是时长状语，强调等待或护理的持续时间。",
                  "数据和情境共同强化了公共卫生压力的规模。",
                  "句式适合用具体数字和最低时长描述公共服务问题。"
                ],
                "translation": "十一月，各急诊服务记录到超过4.3万名患者在临时场所被滞留45分钟或更久。"
              },
              {
                "original": "It's not something we want in our hospitals, and it isn't right for our patients or for our staff.",
                "analysis": [
                  "主干是 It's not something we want，否定医院方面对走廊护理的接受。",
                  "and 连接第二个否定判断，将不正当性同时施加于患者和员工。",
                  "形式上重复两次代词和否定，增强道德与责任语气。",
                  "该句承认问题存在，但没有直接说明根本原因或解决进度。",
                  "句式可用于区分承认问题与提出有效解决措施。"
                ],
                "translation": "这不是我们希望在医院里看到的情况，也不符合患者或工作人员的利益。"
              },
              {
                "original": "Care in these circumstances isn't safe, with no call bell for patients and staff unable to properly observe and intervene.",
                "analysis": [
                  "主干是 Care in these circumstances isn't safe。",
                  "with 引导伴随状语，列出患者缺少呼叫铃和工作人员无法观察。",
                  "and 连接两个受保护不足的环节，形成原因和结果。",
                  "not safe 是直接判断，体现专家对医疗安全的关切。",
                  "句型适合通过两个具体限制说明制度不足为何危及安全。"
                ],
                "translation": "在这种情况下，护理并不安全，因为患者没有呼叫铃，工作人员也无法充分观察并及时介入。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-12-10",
      "status": "ready",
      "ai": {
        "intro": "今日聚焦可直接试用的 GitHub Copilot 文件协作与代码审查筛选，以及 ChatGPT 新增的风险干预；免费限制以官方页面为准。",
        "updates": [
          {
            "event": "GitHub Copilot 应用新增 Office 文件画布",
            "summary": "GitHub Copilot 应用进入公开预览后，可从 Word、Excel 和 PowerPoint 文件继续协作：用户可创建或修改文件、要求 Copilot 分析已有内容，并在会话旁边的画布中实时查看修改。",
            "howTo": "在 GitHub Copilot 应用中，让 Copilot 创建 Word、Excel 或 PowerPoint 文件，或提供 OneDrive/SharePoint 链接；以 Microsoft 帐号登录并在画布中逐项检查修改。",
            "impact": "学生可把课程报告、表格分析或答辩稿放进同一工作流中草拟和审阅，尤其适合小组同步；文件权限仍受 Microsoft 365 设置约束，成品仍需核对事实和格式。",
            "free": "官方称该能力处于公开预览；个人套餐默认启用，企业与商业套餐默认关闭。精确地区、配额、用户资格和是否另行收费官方未说明。",
            "category": "Copilot 办公协作",
            "source": {
              "name": "GitHub 官方更新日志",
              "published": "2026-12-10",
              "url": "https://github.blog/changelog/2026-12-09-create-and-edit-word-excel-and-powerpoint-files-in-the-github-copilot-app/"
            }
          },
          {
            "event": "Copilot code review 正式提供严重程度筛选",
            "summary": "GitHub 为 Copilot code review 增加仓库级评论严重程度设置。管理员可保留全部评论、只显示中高严重度，或只显示高严重度，以减少次要建议干扰。",
            "howTo": "在仓库设置中找到 Copilot code review 的过滤选项，选择显示全部、中高或仅高严重度评论；未更改设置时仍保持当前默认行为。",
            "impact": "课程项目或开源小组可先突出阻断构建、安全或逻辑风险，再由成员分别处理低优先级建议；合并前仍应人工复核所有被筛掉的评论。",
            "free": "官方未说明各 GitHub 套餐是否需要额外付费、配额、地区限制或 Copilot code review 的资格；具体以仓库可见设置为准。",
            "category": "GitHub 代码审查",
            "source": {
              "name": "GitHub 官方更新日志",
              "published": "2026-12-09",
              "url": "https://github.blog/changelog/2026-12-09-filter-comments-by-severity-in-copilot-code-review-ga/"
            }
          },
          {
            "event": "ChatGPT 增加暴力风险对话干预",
            "summary": "OpenAI 为 ChatGPT 新增面向潜在暴力伤害的上下文干预，包括对话内警告、结束有关对话，以及在某些情况下暂时暂停账户，配合现有拒绝、停用和危机支持机制。",
            "howTo": "正常使用 ChatGPT；若出现安全警告，应停止继续扩展危险计划并使用页面提供的危机支持、专业人员或可信联系人渠道。账户暂停期间需按通知流程等待人工或平台审核。",
            "impact": "学生遇到安全拦截时应理解这是对高风险互动的保护，不应尝试绕过；处理自身或他人的暴力风险时，应优先联系可信人士和本地专业机构。",
            "free": "官方未说明这些干预是否覆盖所有地区、账户级别或年龄组，也未说明暂停时长、配额或申诉方式的统一规则。",
            "category": "AI 安全与合规",
            "source": {
              "name": "OpenAI 官方博客",
              "published": "2026-12-09",
              "url": "https://openai.com/index/violence-interventions-in-chatgpt"
            }
          }
        ],
        "deals": [
          {
            "event": "Gemini 免费版网页与应用访问",
            "summary": "Google 官方订阅页列出每月 0 美元、需使用 Google 帐号的 Gemini Free。",
            "howTo": "登录 gemini.google，用网页或官方移动应用选择 Free 套餐进行日常提问、写作、总结和构思。",
            "impact": "适合学生做初稿、概念解释和作业提纲；事实、公式与引文仍需回到原始资料核验。",
            "free": "官方标价为 $0/月、使用需 Google 帐号；具体免费配额、地区、年龄限制和支持模型官方未说明。",
            "category": "免费 AI 助手",
            "source": {
              "name": "Gemini 官方订阅页",
              "published": "官方未说明",
              "url": "https://gemini.google/subscriptions/"
            }
          },
          {
            "event": "GitHub Copilot Free 免费使用",
            "summary": "GitHub 官方列出面向个人的 Copilot Free 计划，可在支持的编辑器和应用中免费使用部分 Copilot 功能，不需要先付费订阅。",
            "howTo": "使用 GitHub 帐号登录并打开 Copilot 产品或 GitHub 支持的编辑器，选择 Free 计划；触发补全或聊天前先查看账户中的剩余配额。",
            "impact": "适合课程编程、调试和代码解释练习；仍需人工审查生成代码、许可证和安全问题。",
            "free": "官方列出 Free 计划及有限月度配额，但精确地区、年龄资格、补全与聊天配额及功能差异官方未统一说明。",
            "category": "免费 AI 编程助手",
            "source": {
              "name": "GitHub Copilot 官方套餐页",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "GitHub Student Developer Pack 免费学生工具",
            "summary": "GitHub Education 为符合资格的学生提供 Student Developer Pack，可领取合作伙伴提供的免费开发工具、学习资源和云端产品权益。",
            "howTo": "访问 GitHub Education 的 Student Pack 页面，用年满要求的 GitHub 帐号提交学生身份和学校证明，经审核通过后逐项领取权益。",
            "impact": "适合课程项目、竞赛和个人作品集，能把版本控制、云部署、域名和开发服务整合进一次性项目。",
            "free": "官方称该计划面向学生并提供多项免费权益；是否具备资格须经 GitHub 验证，具体地区、时限、每项额度和到期规则官方未统一说明。",
            "category": "Verified student / education benefit",
            "source": {
              "name": "GitHub Education 官方页面",
              "published": "官方未说明",
              "url": "https://education.github.com/pack"
            }
          },
          {
            "event": "Kaggle 免费云端 Notebook 与公开数据",
            "summary": "Kaggle 官方提供网页端免费云 Notebook，可运行 Python、使用公开数据集并保存或分享分析；官方页面标明 Notebook 可直接分配计算资源。",
            "howTo": "登录 Kaggle，打开 Code 或 Notebooks，选择免费环境，新建 Notebook 后上传公开或私有数据集并运行代码。",
            "impact": "学生可用于数据分析、机器学习课程作业和竞赛复现，不必先购买本地 GPU。",
            "free": "官方称 Notebook 免费且提供 GPU 云计算入口；每日或每周精确配额、GPU 型号、地区和会话时长官方未统一说明。",
            "category": "免费数据与计算工具",
            "source": {
              "name": "Kaggle 官方 Notebooks 页面",
              "published": "官方未说明",
              "url": "https://www.kaggle.com/code"
            }
          },
          {
            "event": "DeepSeek-R1 开放模型权重",
            "summary": "DeepSeek 官方发布 DeepSeek-R1 模型权重，Hugging Face 模型卡标注 MIT License，可下载用于兼容环境的研究或应用开发。",
            "howTo": "在 Hugging Face 官方 DeepSeek-R1 模型卡下载权重或使用兼容推理库加载；部署前先阅读并遵守 MIT License 与模型卡说明。",
            "impact": "适合在课程中比较推理模型、做本地化实验或研究资源使用，但部署硬件需求、推理速度和精确安全限制需自行测定。",
            "free": "权重与许可证可免费获取；官方未说明各托管推理服务的配额、地区、硬件成本或托管服务价格。",
            "category": "可下载开放模型权重",
            "source": {
              "name": "DeepSeek 官方 Hugging Face 模型卡",
              "published": "官方未说明",
              "url": "https://huggingface.co/deepseek-ai/DeepSeek-R1"
            }
          },
          {
            "event": "Google Colab 免费云端 Notebook",
            "summary": "Google Colab 提供浏览器内运行 Python Notebook 的免费入口，可挂载存储、连接公开数据并运行机器学习和分析任务。",
            "howTo": "登录 Google 帐号，打开 Colab 新建 Notebook，选择免费的 CPU 运行时，上传或挂载数据并执行代码。",
            "impact": "适合课程数据分析、机器学习实验和论文复现；可先用免费资源验证方案，再评估是否需要付费资源。",
            "free": "官方提供免费版入口；空闲容量、GPU/TPU 可用性、会话时长、配额和地区限制官方未统一说明。",
            "category": "免费数据与计算工具",
            "source": {
              "name": "Google Colab 官方页面",
              "published": "官方未说明",
              "url": "https://colab.research.google.com/"
            }
          },
          {
            "event": "Claude Free 网页、桌面与移动端",
            "summary": "Claude 官方定价页列出 $0 的 Free 套餐，可在网页、桌面和移动端使用聊天及相关功能。",
            "howTo": "登录 Claude并选择 Free，在网页、桌面或移动应用中整理材料、改写文本和进行代码练习。",
            "impact": "适合阅读摘要、英语改写和编程入门；敏感资料、生成结论与引用仍须人工核验。",
            "free": "官方标价为 $0；免费使用有有限配额，精确地区、年龄限制和配额官方未说明。",
            "category": "免费 AI 助手",
            "source": {
              "name": "Claude 官方定价页",
              "published": "官方未说明",
              "url": "https://claude.com/pricing"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "This California city already had a soda tax. Voters just agreed to double it",
            "source": "NPR",
            "published": "2026-12-10",
            "url": "https://www.npr.org/2026/12/10/nx-s1-6049119/this-california-city-already-had-a-soda-tax-voters-just-agreed-to-double-it",
            "readingTime": 8,
            "topic": "economics, health and public policy",
            "summary": "文章以伯克利市中学生购买含糖饮料的消费选择为切入点，报道选民决定把既有苏打税从每 12盎司含糖饮料 12 美分提高到 24 美分。支持者援引研究称，提高价格和牙科、健康与营养教育的组合可降低糖摄入、改善体重、口腔健康和妊娠结果；反对者则认为罚款性税收最重要的效果是伤害家庭预算和商铺经营。文章进而说明税收收入的一半用于低收入社区的健康与牙科服务，另一半用于公立学校营养课和种植园；结论呈现的是一种政策权衡：公共健康收益、税收再分配和消费者负担并存。",
            "reason": [
              "主题同时涉及健康、消费、地方税收和教育，符合考研英语常见的社会经济议题。",
              "文章以个人购买场景进入，再用健康研究、企业反对和税收用途展开，形成清晰的总分结构。",
              "阅读理解可考查税收目的、证据支持程度、两方立场及健康政策与经济负担的关系。",
              "重点词汇集中在 taxation、sugar consumption、behavior change、revenue 和 public health。",
              "写作可借鉴用具体个体、量化税额和多方证据说明政策实施中的收益与代价。"
            ],
            "vocabulary": [
              {
                "word": "penalize",
                "phonetic": "/ˈpiːnəlaɪz/",
                "part": "v.",
                "translation": "处罚；以罚款方式施压"
              },
              {
                "word": "proponent",
                "phonetic": "/prəˈpəʊnənt/",
                "part": "n.",
                "translation": "支持者；倡导者"
              },
              {
                "word": "intake",
                "phonetic": "/ˈɪnteɪk/",
                "part": "n.",
                "translation": "摄入量"
              },
              {
                "word": "oral health",
                "phonetic": "/ˈɔːrəl helθ/",
                "part": "n.",
                "translation": "口腔健康"
              },
              {
                "word": "revenue",
                "phonetic": "/ˈrevənjuː/",
                "part": "n.",
                "translation": "财政收入；收益"
              },
              {
                "word": "low-income",
                "phonetic": "/ləʊ ˈɪnkʌm/",
                "part": "adj.",
                "translation": "低收入的"
              },
              {
                "word": "behavior change",
                "phonetic": "/bɪˈheɪvjə tʃeɪndʒ/",
                "part": "n.",
                "translation": "行为改变"
              },
              {
                "word": "affordability",
                "phonetic": "/əˌfɔːdəˈbɪləti/",
                "part": "n.",
                "translation": "可负担性"
              },
              {
                "word": "initiative",
                "phonetic": "/ɪˈnɪʃətɪv/",
                "part": "n.",
                "translation": "提案；倡议"
              },
              {
                "word": "constrain",
                "phonetic": "/kənˈstreɪn/",
                "part": "v.",
                "translation": "限制；约束"
              }
            ],
            "sentences": [
              {
                "original": "Kopman said his purchase was driven by the caffeine content, but he was hit with some sticker shock when he looked at how much sugar was in it.",
                "analysis": [
                  "主干是 Kopman said his purchase was driven...，后接宾语从句表达他购买饮料的动因。",
                  "but 引出转折，由关注咖啡因转向被糖含量的具体数字震惊。",
                  "when 引导时间从句，说明消费者发现糖含量这一动作发生的节点。",
                  "sticker shock 是习语，表示价格或数字超出预期，衬托个人预算压力。",
                  "句式可用于把抽象政策影响落到一个具体受众身上。"
                ],
                "translation": "科普曼说促使他购买这罐饮料的是咖啡因含量，但他看到其中的糖含量时，还是感到相当震惊。"
              },
              {
                "original": "This kind of behavior change is exactly the outcome proponents of soda taxes hope for.",
                "analysis": [
                  "主干是 behavior change is exactly the outcome，强调政策支持者的预期目标。",
                  "This kind of 指向前文学生表示会更少购买苏打饮料这一具体行为。",
                  "proponents of soda taxes 是名词短语，说明政策支持者的身份。",
                  "hope for 是及物介词搭配，后接 outcome，表现目标而非已证实事实。",
                  "该句适合区分政策的预期效果与现实成效。"
                ],
                "translation": "这种行为改变正是苏打税支持者所期待的结果。"
              },
              {
                "original": "Education is more important than penalizing.",
                "analysis": [
                  "主干是 Education is more important，使用比较结构直接表达反对税收的立场。",
                  "than penalizing 中动名词作比较对象，省略具体施罚主体。",
                  "句中将教育与惩罚性收费并列比较，突出政策手段的优先选择。",
                  "该观点与前文支持税收营收用于教育形成观点交叉，而非单向论证。",
                  "句式适合写作中提出以支持性措施替代惩罚性措施。"
                ],
                "translation": "教育比处罚更重要。"
              }
            ]
          },
          {
            "title": "Top retailers sold real ostrich feathers labelled as fake, investigation finds",
            "source": "The Guardian",
            "published": "2026-12-10",
            "url": "https://www.theguardian.com/environment/2026/dec/10/top-retailers-sold-real-ostrich-feathers-labelled-as-fake-investigation-finds",
            "readingTime": 9,
            "topic": "culture, consumer protection and environment",
            "summary": "调查报道指出，多家国际时尚零售商将真实鸵鸟羽毛标注为人造羽毛出售，使消费者误以为产品不涉及动物屠宰或活拔羽毛。报道引用调查和动物保护组织的证据，描述鸵鸟被戴袋罩住、羽毛被拔下以及部分长期用于羽毛贸易的养殖流程；部分零售商已下架商品或表示正在核查，行业组织则承认问题并暂停某场认证。文章还引用产品标签的民意调查和南非羽毛出口数据，说明标签透明度不仅是信息准确问题，也关系到动物福利、消费者选择和全球供应链责任。",
            "reason": [
              "主题联系时尚消费、动物福利、商业透明与供应链监管，具有较强现实和写作价值。",
              "文章先展示调查结论，再用零售商、动物组织、行业机构和民调分层论证。",
              "阅读理解可考查误导性标签的影响、证据来源、各方立场和零售责任。",
              "重点词汇包括 live plucking、nonconformity、transparent labelling、misleading和supply chain。",
              "写作可借鉴用调查数据、权威机构和受影响群体共同支撑消费者保护论点。"
            ],
            "vocabulary": [
              {
                "word": "embellished",
                "phonetic": "/ɪmˈbelɪʃt/",
                "part": "adj.",
                "translation": "有装饰的"
              },
              {
                "word": "live plucking",
                "phonetic": "/laɪv ˈplʌkɪŋ/",
                "part": "n.",
                "translation": "活拔羽毛"
              },
              {
                "word": "misleading",
                "phonetic": "/ˌmɪsˈliːdɪŋ/",
                "part": "adj.",
                "translation": "误导性的"
              },
              {
                "word": "certification",
                "phonetic": "/ˌsɜːtɪfɪˈkeɪʃən/",
                "part": "n.",
                "translation": "认证；证明"
              },
              {
                "word": "supply chain",
                "phonetic": "/səˈplaɪ tʃeɪn/",
                "part": "n.",
                "translation": "供应链"
              },
              {
                "word": "disclose",
                "phonetic": "/dɪsˈkləʊz/",
                "part": "v.",
                "translation": "披露；公开"
              },
              {
                "word": "nonconformity",
                "phonetic": "/ˌnɒnkənˈfɔːməti/",
                "part": "n.",
                "translation": "不符合项；违规行为"
              },
              {
                "word": "regulation",
                "phonetic": "/ˌreɡjuˈleɪʃən/",
                "part": "n.",
                "translation": "规章；监管规则"
              },
              {
                "word": "welfare",
                "phonetic": "/ˈwelfeər/",
                "part": "n.",
                "translation": "福利；健康状况"
              },
              {
                "word": "labelling",
                "phonetic": "/ˈleɪbəlɪŋ/",
                "part": "n.",
                "translation": "标签标识"
              }
            ],
            "sentences": [
              {
                "original": "Seven leading fashion retailers have been selling products made with real ostrich feathers labelled as fake.",
                "analysis": [
                  "主干是 retailers have been selling products，使用现在完成进行时强调持续性。",
                  "Seven leading fashion retailers 是主体限定词，既点明规模又保持对报道范围的明确。",
                  "made with real ostrich feathers 是过去分词短语，说明产品材质来源。",
                  "labelled as fake 是非限制性补充，揭示虚假标签与真实材质的矛盾。",
                  "句式适合新闻导语中以数字和矛盾事实概括调查结论。"
                ],
                "translation": "调查发现，七家大型时尚零售商一直在出售标注为人造羽毛、实际却是真鸵鸟羽毛的产品。"
              },
              {
                "original": "If a major global retailer cannot distinguish a real ostrich feather from a synthetic one, it has no way of knowing how ostriches are treated in its supply chain.",
                "analysis": [
                  "首句由 If 引导条件从句，提出零售商连真伪羽毛都无法识别的前提。",
                  "主句中的 no way of knowing 是否定结果，强调供应链透明度的缺口。",
                  "distinguish ... from 是固定搭配，突出真假识别能力不足。",
                  "从句和主句形成因果链，显示标签问题会延伸为动物福利监管问题。",
                  "句中可用于写作中论证形式合规不能替代实质供应链管理。"
                ],
                "translation": "如果一家大型全球零售商无法区分真正的鸵鸟羽毛与合成羽毛，它就无法知道供应链中的鸵鸟受到何种待遇。"
              },
              {
                "original": "This misleading labelling denies them the opportunity to shop in alignment with their values.",
                "analysis": [
                  "主干是 labelling denies them the opportunity，动词 deny 后接双宾语结构。",
                  "misleading 是前置修饰语，明确标签信息的不准确性质。",
                  "shop in alignment with their values 表达消费者按个人伦理选择商品的权利。",
                  "them 指前文关心动物保护的消费者，体现文章的人物视角。",
                  "句式可用于把商业误导与消费者自主选择权联系起来。"
                ],
                "translation": "这种误导性标签剥夺了消费者根据自身价值观进行购物选择的机会。"
              }
            ]
          }
        ]
      }
    }
  ]
};
