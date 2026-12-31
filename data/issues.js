window.BRIEFING_DATA = {
  "updatedAt": "2026-12-31T11:31:47+08:00",
  "issues": [
    {
      "date": "2026-12-31",
      "status": "ready",
      "ai": {
        "intro": "今日聚焦 Gemini后训练与安全Agent、GM车载OnStar助手，以及Anthropic对前沿AI研究的训练与预训练限制；配额、地区和到期日均以官方实时页面为准。",
        "updates": [
          {
            "event": "Google 报告 Gemini后训练与安全Agent改进",
            "summary": "Google于2026年12月22日发布Gemini团队访谈：新后训练流程使对多步Agent任务的失配降至千分之一以内，编码任务绕过捷径的比例降至1.2%；官方同时说明，真实场景会叠加沙箱、权限边界、提示注入防护和实时监控。",
            "howTo": "在Google AI Studio或Gemini App使用Gemini；让模型完成多步研究或编程时，在独立工作区、工具权限和沙箱中运行，并要求最终输出附来源或测试证据。",
            "impact": "学生可用Gemini拆分文献检索、代码调试和实验复现，但应逐项核对中间步骤；Agent任务应限制外发、文件写入和安装权限。",
            "free": "官方未说明该后训练改进的免费额度、地区资格、配额或到期日；Google提到的内部评测数据不等同于公开用户配额承诺。",
            "category": "Gemini 模型与Agent能力",
            "source": {
              "name": "Google 官方博客",
              "published": "2026-12-22",
              "url": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/"
            }
          },
          {
            "event": "GM 与 Google Cloud 合作上线 Gemini车载OnStar助手",
            "summary": "Google于2026年12月22日宣布，通用汽车的新OnStar AI Assistant由Google Cloud Automotive agent in Gemini for customer experience和Gemini前沿模型驱动，可结合车辆状态与自然语言完成更复杂的车内对话和控制。",
            "howTo": "在已配备新OnStar AI Assistant的支持车辆中通过语音自然询问导航、车辆状态或车内控制；具体车型、交付区域和功能入口以通用汽车或经销商公告为准。",
            "impact": "学生可了解多模态、上下文感知和车辆工具调用如何在真实场景中组合，但高风险操作仍应设置确认步骤并核对车辆系统反馈。",
            "free": "官方未说明面向用户的免费使用期限、订阅包含项、地区资格或配额；页面未提供定价或统一开通日期。",
            "category": "Gemini 汽车与Agent应用",
            "source": {
              "name": "Google Cloud 官方博客",
              "published": "2026-12-22",
              "url": "https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/gm-onstar-gemini-cadillac-lyriq/"
            }
          },
          {
            "event": "Anthropic 收紧下一代Opus的AI研究与预训练能力",
            "summary": "Anthropic于2026年12月18日说明，将阻断对下一代Opus模型进行可显著推进模型能力的预训练研究，并放慢Claude进行LLM研发的速度；训练中的拒绝仍存在，但会叠加高风险阻断作为纵深防御。",
            "howTo": "使用Claude与API时，可继续将普通编程、论文和软件任务交给模型；涉及AI自我改进、自动化预训练或大规模扩展研究时，先核对Anthropic政策和可用模型能力边界。",
            "impact": "学生和研究人员可据此规划合规的模型评测、代码实验和论文复现，不应把“更强推理能力”当作绕过安全限制或开展高风险模型训练的许可。",
            "free": "官方未说明该安全限制是否改变Claude免费额度、API定价、地区资格或配额；页面只说明能力限制会纳入未来模型。",
            "category": "Claude 安全与研究治理",
            "source": {
              "name": "Anthropic 官方公告",
              "published": "2026-12-18",
              "url": "https://www.anthropic.com/news/expanding-safeguards-ai-research"
            }
          }
        ],
        "deals": [
          {
            "event": "ChatGPT Free 长期免费入口",
            "summary": "OpenAI官方定价页列出$0/月的Free；可在网页、iOS和Android登录使用聊天、受限上传、图像、语音、记忆和部分深度研究功能。",
            "howTo": "打开chatgpt.com或官方App注册账号并选择Free；上传前核对实时用量提示、隐私设置和模型可用性。",
            "impact": "适合英文改写、阅读提纲、代码解释和课程复盘；批量或高负载任务可先用小范围测试。",
            "free": "官方标注$0/月；精确配额、地区资格、文本聊天滥用限制和到期日官方未说明。",
            "category": "长期免费网页/App",
            "source": {
              "name": "OpenAI 官方定价",
              "published": "官方未说明",
              "url": "https://chatgpt.com/pricing/"
            }
          },
          {
            "event": "Claude Free 长期免费账号",
            "summary": "Anthropic官方定价页列出$0的Free；网页、桌面和移动端可使用聊天、动态用量、文件、网页搜索、代码运行和Artifacts等功能。",
            "howTo": "登录claude.ai并选择Free；上传公开资料或粘贴文本后要求逐条引用，再按实时用量提示控制长任务。",
            "impact": "适合论文提纲、代码审查、英文润色和资料整理；大文档或高负载任务可能更快触发动态上限。",
            "free": "官方标注$0；精确配额、地区资格和到期日官方未说明。",
            "category": "长期免费网页/App",
            "source": {
              "name": "Anthropic Claude 官方定价",
              "published": "官方未说明",
              "url": "https://claude.com/pricing"
            }
          },
          {
            "event": "GitHub Copilot Free 每月补全入口",
            "summary": "GitHub官方定价页列出$0的Copilot Free，每月提供2,000次代码补全，并可访问编辑器内Copilot功能和列出的模型选项。",
            "howTo": "登录GitHub Copilot页面选择Free，再在VS Code、Visual Studio、JetBrains、Xcode、Neovim或Eclipse等官方支持平台登录。",
            "impact": "适合课程项目、补全、测试草稿和编辑器内提问；可把配额用于关键代码段，而不是高频批量生成。",
            "free": "官方标注$0且无需信用卡；补全配额为每月2,000次，聊天配额、地区资格和到期日官方未说明。",
            "category": "长期免费开发工具",
            "source": {
              "name": "GitHub Copilot 官方定价",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Google Colab 免费Notebook入口",
            "summary": "Google Colab官方注册页提供可登录使用的免费浏览器Notebook，适合运行Python、调用GPU/TPU资源和保存课程项目。",
            "howTo": "打开colab.research.google.com/signup或直接打开Colab，登录Google账号，创建Notebook并在运行时选择可用硬件。",
            "impact": "适合机器学习作业、数据可视化、论文复现和算法演示；依赖资源分配和实时可用性。",
            "free": "官方提供免费入口；精确算力配额、地区资格、时限、GPU/TPU可用性和到期日官方未说明。",
            "category": "长期免费学习与计算工具",
            "source": {
              "name": "Google Colab 官方注册页",
              "published": "官方未说明",
              "url": "https://colab.research.google.com/signup"
            }
          },
          {
            "event": "GitHub Education 学生免费开发资源",
            "summary": "GitHub Education面向合格学生提供GitHub Pro、每月3,000分钟Actions、180小时Codespaces、2 GB Packages存储、20 GB Codespaces存储和Student Developer Pack等资源。",
            "howTo": "登录GitHub Education学生页面提交在读证明或学校邮箱完成年龄和学籍验证，通过后领取资源并核对合作福利条款。",
            "impact": "适合课程仓库、自动化测试、云端开发和开源协作；可在验证有效期内使用，每项合作福利仍需单独核验。",
            "free": "官方列出上述额度；学生资格、地区、续期和合作福利截止日期官方未统一说明。",
            "category": "学生教育福利",
            "source": {
              "name": "GitHub Education 官方学生页",
              "published": "官方未说明",
              "url": "https://github.com/education/students"
            }
          },
          {
            "event": "NotebookLM 免费研究与学习入口",
            "summary": "Google NotebookLM可基于用户上传或选择的资料生成摘要、音频概览、测验、闪卡、思维导图、幻灯片和数据表，并尽量将回答关联到来源。",
            "howTo": "访问notebooklm.google并用Google账号创建笔记本，上传公开文档或链接后要求逐条引用来源，再生成测验或音频概览复习。",
            "impact": "适合考研英语精读、文献综述、课程笔记和口语复述；结论仍需逐条与原文核对。",
            "free": "官方提供直接入口；精确免费配额、地区资格、账户限制和到期日官方未说明。",
            "category": "长期免费学习工具",
            "source": {
              "name": "Google NotebookLM 官方主页",
              "published": "官方未说明",
              "url": "https://notebooklm.google/"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "Global temperatures rise again as record-breaking El Niño wreaks havoc",
            "source": "The Guardian",
            "published": "2026-12-30",
            "url": "https://www.theguardian.com/environment/2026/dec/30/temperatures-rise-again-el-nino-wreaks-havoc-pacific",
            "readingTime": "约12分钟",
            "topic": "environment",
            "summary": "文章从太平洋El Niño引发的洪水、泥石流、干旱和全球气温回升切入，指出人类排放的全球变暖叠加周期性海洋热量释放，正在同时制造东部和西部太平洋的对立灾害：东部国家遭受暴雨和滑坡，西部岛屿则面临缺水与粮食短缺。报道以厄瓜多尔、秘鲁、玻利维亚、加利福尼亚和南太平洋国家为例，展示灾害的层级结构、国际援助和基础设施影响；后半部分转向农业与采矿，把气候冲击与粮食产量、通胀和商品供给相连。结论强调El Niño即使减弱后，其全球影响仍可能持续数月，并警告2027年可能继续刷新极端温度。",
            "reason": [
              "主题属于环境与气候风险，贴近考研英语中的社会治理、跨国援助和可持续发展议题。",
              "文章采用现象—地域证据—援助与经济影响—长期预测的递进结构。",
              "可训练主旨判断、因果关系、数字细节定位、作者态度及段落例证题。",
              "词汇覆盖atmospheric river、mudslide、drought、humanitarian relief等学术与媒体表达。",
              "写作可借鉴“自然现象叠加人为因素—对立性影响—跨区域援助—长期后果”的论证框架。"
            ],
            "vocabulary": [
              {
                "word": "devastate",
                "phonetic": "/ˈdevəsteɪt/",
                "part": "v.",
                "translation": "使荒废；严重破坏"
              },
              {
                "word": "mudslide",
                "phonetic": "/ˈmʌdslaɪd/",
                "part": "n.",
                "translation": "泥石流；山体滑坡"
              },
              {
                "word": "arid",
                "phonetic": "/ˈærɪd/",
                "part": "adj.",
                "translation": "干旱的；贫瘠的"
              },
              {
                "word": "displace",
                "phonetic": "/dɪsˈpleɪs/",
                "part": "v.",
                "translation": "迫使迁移；取代"
              },
              {
                "word": "humanitarian",
                "phonetic": "/hjuːˌmænɪˈteəriən/",
                "part": "adj.",
                "translation": "人道主义的"
              },
              {
                "word": "parched",
                "phonetic": "/pɑːtʃt/",
                "part": "adj.",
                "translation": "干透的；极度缺水的"
              },
              {
                "word": "shortfall",
                "phonetic": "/ˈʃɔːtfɔːl/",
                "part": "n.",
                "translation": "不足；短缺"
              },
              {
                "word": "disrupted",
                "phonetic": "/dɪsˈrʌptɪd/",
                "part": "adj./v.",
                "translation": "被扰乱的；中断的"
              },
              {
                "word": "respite",
                "phonetic": "/ˈrespɪt/",
                "part": "n.",
                "translation": "暂缓；喘息"
              },
              {
                "word": "persistent",
                "phonetic": "/pəˈsɪstənt/",
                "part": "adj.",
                "translation": "持续的；顽固的"
              }
            ],
            "sentences": [
              {
                "original": "The periodic discharge of heat from the world’s biggest ocean is adding to human-driven global heating and inflicting a rising toll on many countries.",
                "analysis": [
                  "句子主干是The periodic discharge is adding and inflicting。",
                  "介词短语from the world’s biggest ocean修饰discharge。",
                  "现在分词adding和inflicting并列，强调叠加与结果。",
                  "并列动词将自然周期与人为变暖并置。",
                  "rising toll是抽象名词化表达，适合概括灾害成本。"
                ],
                "translation": "世界最大海洋周期性释放的热量正在叠加人为导致的全球变暖，并给多个国家带来越来越重的损失。"
              },
              {
                "original": "As has been the case with previous El Niño events, the southern and western areas of the Pacific have suffered the opposite problem.",
                "analysis": [
                  "句子以As从句建立与既往事件的类比关系。",
                  "主干是the areas have suffered the opposite problem。",
                  "介词短语in previous El Niño events限定比较对象。",
                  "opposite problem体现文章东湿西旱的对照结构。",
                  "该句可用于宏观分析中的“历史对比—现状延续”表达。"
                ],
                "translation": "与以往的厄尔尼诺事件一样，太平洋南部和西部地区遭遇了相反的问题。"
              },
              {
                "original": "Longer-term threats include reduced food production, higher imports and inflation pressures on international markets.",
                "analysis": [
                  "主干是threats include three nominal objects。",
                  "reduced、higher和inflation都是修饰名词的降格表达。",
                  "三个并列名词短语表现气候冲击的链式经济影响。",
                  "include明确表述列举而非因果证明。",
                  "句型适合把环境事件扩展为经济后果。"
                ],
                "translation": "更长期的威胁包括粮食产量下降、进口增加以及国际市场上的通胀压力。"
              }
            ]
          },
          {
            "title": "How the social safety net has shrunk under Trump",
            "source": "NPR",
            "published": "2026-12-30",
            "url": "https://www.npr.org/2026/12/30/nx-s1-6065802/snap-medicaid-trump-safety-net",
            "readingTime": "约14分钟",
            "topic": "society",
            "summary": "文章以特朗普执政期间美国社会保障网络收缩为主线，比较食品援助、医疗保险和住房补助的政策变化及其实际影响。它说明《大漂亮法案》削减资助、扩大工作要求，近600万人失去食品援助，其中一部分是文书、面谈或材料失误所致；同时指出工作要求对就业提升的证据有限。文章进一步分析新生效或面临法律争议的Medicaid工作要求、无证家庭住房限制和HUD人员削减，既呈现支持者对节省成本与定向救助的理由，也引用州政府混乱、程序性拒绝和无家可归者处境作为反证。结论是减少联邦救助政策会受国会、总统否决权、司法裁决和地方执行能力共同制约。",
            "reason": [
              "主题涉及社会福利、贫困、医疗和住房，具有考研英语常见的公共政策议题价值。",
              "文章采用政策背景—三项领域—支持与反对证据—执行问题—政治约束的完整结构。",
              "可训练数字细节、政策因果、观点对比、态度推断和法律/行政术语题。",
              "词汇覆盖work requirement、disenroll、procedural reasons、chilling effect等抽象表达。",
              "写作可借鉴“政策目标—执行机制—数据证据—群体影响—制度制约”的论证框架。"
            ],
            "vocabulary": [
              {
                "word": "safety net",
                "phonetic": "/ˈseɪfti net/",
                "part": "n.",
                "translation": "社会保障网；安全屏障"
              },
              {
                "word": "work requirement",
                "phonetic": "/wɜːk rɪˈkwaɪəmənt/",
                "part": "n.",
                "translation": "工作要求；就业条件"
              },
              {
                "word": "disenroll",
                "phonetic": "/ˌdɪsɪnˈrəʊl/",
                "part": "v.",
                "translation": "取消资格；使退出登记"
              },
              {
                "word": "procedural",
                "phonetic": "/prəˈsiːdʒərəl/",
                "part": "adj.",
                "translation": "程序性的"
              },
              {
                "word": "chilling effect",
                "phonetic": "/ˈtʃɪlɪŋ ɪˈfekt/",
                "part": "n.",
                "translation": "寒蝉效应；抑制性影响"
              },
              {
                "word": "eligible",
                "phonetic": "/ˈelɪdʒəbl/",
                "part": "adj.",
                "translation": "符合资格的"
              },
              {
                "word": "self-sufficiency",
                "phonetic": "/ˌself səˈfɪʃənsi/",
                "part": "n.",
                "translation": "自给自足；自立"
              },
              {
                "word": "subsidized",
                "phonetic": "/ˈsʌbsɪdaɪzd/",
                "part": "adj.",
                "translation": "获得补贴的"
              },
              {
                "word": "confusion",
                "phonetic": "/kənˈfjuːʒən/",
                "part": "n.",
                "translation": "混乱；困惑"
              },
              {
                "word": "reallocate",
                "phonetic": "/ˌriːˈæləkeɪt/",
                "part": "v.",
                "translation": "重新分配"
              }
            ],
            "sentences": [
              {
                "original": "Affordability tops the agenda for Democrats as they prepare to take charge in Congress.",
                "analysis": [
                  "主干是Affordability tops the agenda。",
                  "for Democrats限定议题对谁具有优先性。",
                  "as从句交代政治时间和角色变化。",
                  "tops the agenda是抽象比喻性表达。",
                  "句子为后文的政策调整和党派博弈铺垫。"
                ],
                "translation": "随着民主党准备在国会掌握更多权力，可负担性成为他们的首要议题。"
              },
              {
                "original": "Federal food aid is facing its fastest decline in decades since the passage of President Trump’s signature domestic policy law.",
                "analysis": [
                  "主干是Federal food aid is facing its fastest decline。",
                  "介词短语in decades限定下降速度的历史尺度。",
                  "since引出政策变化与结果之间的时间关系。",
                  "signature domestic policy law是对一项核心政策的修饰。",
                  "该句用最快下降这一夸张但有数据支撑的表达建立争议。"
                ],
                "translation": "自特朗普总统的标志性国内政策法案通过以来，联邦食品援助正面临数十年来最快的下降。"
              },
              {
                "original": "There’s little evidence that work requirements boost employment.",
                "analysis": [
                  "主干是There is little evidence。",
                  "that从句说明证据所指的内容。",
                  "work requirements是政策中较大的名词短语主语。",
                  "little evidence弱化了政策的就业效果依据。",
                  "该句体现反驳结构，可用于议论文中的证据评价。"
                ],
                "translation": "几乎没有证据表明工作要求能够促进就业。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-12-30",
      "status": "ready",
      "ai": {
        "intro": "今日聚焦 Claude宪法更新、Gemini Helium与密钥加密防护；结论以官方公告为准，配额和地区资格以实时页面为准。",
        "updates": [
          {
            "event": "Anthropic 更新 Claude宪法并公开多智能体协作规范",
            "summary": "Anthropic 于2026年12月20日发布Claude宪法v2，重组为“角色与品格”框架，并明确自主多智能体协作、拒绝违规行为、向人工求助等规则；官方称这主要提升文档清晰度和安全训练指导，不意味着日常行为发生显著变化。",
            "howTo": "访问Anthropic宪法页面阅读v2原文；使用Claude时，可在涉及多Agent、长任务或敏感领域的提示中要求模型遵守边界、记录依据并主动寻求人类确认。",
            "impact": "学生可据此审查论文助理、编程Agent或小组协作流程中的越权、虚构和自我开发行为，并把自动化任务拆成可人工复核的步骤。",
            "free": "宪法文本以CC0 1.0公开；官方未说明Claude是否因此新增免费额度、地区资格、配额或可用期限。",
            "category": "Claude 研究与安全治理",
            "source": {
              "name": "Anthropic 官方公告",
              "published": "2026-12-20",
              "url": "https://www.anthropic.com/news/updating-claudes-constitution"
            }
          },
          {
            "event": "Google 发布 Gemini Helium高吞吐模型",
            "summary": "Google于2026年12月18日发布Gemini Helium，面向高频工作流、并行子Agent和复杂日常任务；官方称默认思考设置下可在保持Helium顶级智力分数时减少40%以上输出Token，并在实时编码测试中减少开发者取消或回退。",
            "howTo": "在Google AI Studio、Gemini API、Gemini App、Google Antigravity或已获权的企业入口选择Helium；适合批量代码改动、并行研究、SQL/API任务和多步工作流。",
            "impact": "学生可用它拆分作业仓库中的调试、文献检索和文件整理任务，但仍应逐项核对引用、测试结果和安全性。",
            "free": "官方API定价为每百万输入Token 1.50美元、每百万输出Token 7.50美元；免费或订阅配额、地区资格、截止日期官方未说明。",
            "category": "Gemini 模型与Agent能力",
            "source": {
              "name": "Google 官方博客",
              "published": "2026-12-18",
              "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"
            }
          },
          {
            "event": "Google DeepMind 为 Gemini 加强密码分析防护",
            "summary": "Google DeepMind于2026年12月27日宣布，正在向最新Gemini模型Carbon和Neon滚出密码分析限制，用于阻止削弱广泛使用密码方案安全性的请求；防御性移植、算法教育、数学证明和安全审查仍被允许。",
            "howTo": "在Gemini中可继续练习教材密码学、生成和检查数学证明、将代码移植到后量子密码库；不要据此尝试削弱真实密码方案、绕过密码限制或开展未授权操作。",
            "impact": "信息安全、密码学和软件工程学生可用Gemini复习后量子迁移、密码库调用和安全审查流程，同时保留人工验证和合规边界。",
            "free": "官方未说明使用此防护的免费额度、地区资格、配额或到期日；页面称滚出范围覆盖最新Carbon和Neon模型。",
            "category": "Gemini 安全与合规更新",
            "source": {
              "name": "Google DeepMind 官方博客",
              "published": "2026-12-27",
              "url": "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/"
            }
          }
        ],
        "deals": [
          {
            "event": "ChatGPT Free 长期免费入口",
            "summary": "OpenAI官方定价页列出$0/月的Free，提供网页、iOS和Android入口，以及无限文本聊天和受限上传、图像、语音、深度研究、记忆与Codex能力。",
            "howTo": "打开chatgpt.com或官方App注册账号并选择Free；上传前核对实时用量提示和隐私设置。",
            "impact": "适合英文改写、阅读提纲、代码解释和课程复盘；高负载任务可先用小范围批次测试。",
            "free": "官方标注$0/月；文本聊天受滥用防护约束，上传、图像、语音、深度研究等配额、地区资格和到期日官方未说明。",
            "category": "长期免费网页/App",
            "source": {
              "name": "OpenAI 官方定价",
              "published": "官方未说明",
              "url": "https://chatgpt.com/pricing/"
            }
          },
          {
            "event": "Claude Free 长期免费账号",
            "summary": "Anthropic官方定价页列出$0的Claude Free，可在网页、桌面和移动端使用，并提供每5小时和每周动态用量、网页搜索、文件、代码运行和Artifacts。",
            "howTo": "登录claude.ai并选择Free；可把公开资料上传或粘贴到对话，并按实时用量提示控制长任务。",
            "impact": "适合论文提纲、代码审查、英文润色和资料整理；大文档或高负载任务可能更快触发动态上限。",
            "free": "官方标注$0；精确配额、地区资格和到期日官方未说明。",
            "category": "长期免费网页/App",
            "source": {
              "name": "Anthropic Claude 官方定价",
              "published": "官方未说明",
              "url": "https://claude.com/pricing"
            }
          },
          {
            "event": "GitHub Copilot Free 每月补全入口",
            "summary": "GitHub官方定价页列出$0的Copilot Free，每月提供2,000次代码补全，并可访问Haiku 4.5、GPT-5 mini等模型及Copilot Fusion Standard。",
            "howTo": "登录GitHub Copilot页面选择Free，再在VS Code、Visual Studio、JetBrains、Xcode、Neovim或Eclipse等官方支持平台登录。",
            "impact": "适合课程项目、补全、测试草稿和编辑器内提问；可把配额用于关键代码段，而不是高频批量生成。",
            "free": "官方标注$0且无需信用卡；补全配额为每月2,000次，聊天和区域资格等其他配额官方未说明。",
            "category": "长期免费开发工具",
            "source": {
              "name": "GitHub Copilot 官方定价",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Hugging Face Hub 免费公开协作与实验入口",
            "summary": "Hugging Face官方定价页列出免费账号可访问公共仓库、模型、数据集、Spaces等Hub功能，并提供可选付费存储和算力。",
            "howTo": "注册账号后在Models、Datasets或Spaces筛选公开项目；启动前检查许可证、依赖、硬件和实时配额。",
            "impact": "适合复现论文、分享课程作品、部署小型演示和比较开源模型；若需要受保护数据，应先核对仓库隐私和许可证。",
            "free": "Hub公开功能官方未标示到期日；精确免费算力配额、地区资格、队列和截止日期官方未说明。",
            "category": "长期免费开源工具与算力",
            "source": {
              "name": "Hugging Face 官方定价",
              "published": "官方未说明",
              "url": "https://huggingface.co/pricing"
            }
          },
          {
            "event": "GitHub Education 学生免费开发资源",
            "summary": "GitHub Education面向合格学生提供免费GitHub Pro、每月3,000分钟Actions、180小时Codespaces、2 GB Packages存储、20 GB Codespaces存储和Student Developer Pack。",
            "howTo": "登录GitHub Education学生页面提交在读证明或学校邮箱完成年龄和学籍验证，通过后领取资源。",
            "impact": "适合课程仓库、自动化测试、云端开发和开源协作；可在验证有效期内使用，每项合作福利仍需单独核验。",
            "free": "官方列出上述额度；学生资格、地区、续期和合作福利截止日期官方未统一说明。",
            "category": "学生教育福利",
            "source": {
              "name": "GitHub Education 官方学生页",
              "published": "官方未说明",
              "url": "https://github.com/education/students"
            }
          },
          {
            "event": "Gemini Notebook 免费研究与学习入口",
            "summary": "Google官方Gemini Notebook提供以用户资料为依据的研究、摘要、音频概览、思维导图、测验、闪卡、视频概览、幻灯片和数据表等学习工具。",
            "howTo": "访问notebook.google.com并用Google账号创建笔记本，上传公开文档或链接后要求逐条引用来源，再生成测验或音频概览复习。",
            "impact": "适合考研英语精读、文献综述、课程笔记和口语复述；结论仍需逐条与原文核对。",
            "free": "官方未说明价格、配额、地区资格或到期日；公开页面可直接尝试。",
            "category": "长期免费学习工具",
            "source": {
              "name": "Google Gemini Notebook 官方主页",
              "published": "官方未说明",
              "url": "https://notebook.google/"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "What is happening to UK prices?",
            "source": "BBC",
            "published": "2026-12-16",
            "url": "https://www.bbc.com/news/articles/c17rgd8e9gjo",
            "readingTime": "10分钟",
            "topic": "economics",
            "summary": "文章从英国2026年11月通胀率回到3.6%切入，解释英国通胀衡量、物价与利率之间的联系，并区分整体通胀、核心通胀、食品和能源价格的不同影响。报道指出，通胀虽低于2022年的峰值，但价格并未回落，只是涨幅放缓；汽油、柴油下降部分抵消食品和服装上涨。文章再通过能源冲击、利率政策和家庭借贷分析结论：通胀仍高于央行目标，利率继续影响抵押贷款、储蓄、企业投资和就业，政策处于抑制需求与避免经济损伤之间的平衡。",
            "reason": [
              "主题是通胀、物价、利率和家庭经济，贴近考研英语经济议题。",
              "文章先给数据，再用定义、原因、政策影响和例证层层展开。",
              "可训练数据概括、政策因果、主旨判断、作者态度和图表转述题。",
              "词汇覆盖inflation、basket、core CPI、volatility等抽象经济表达。",
              "写作可借鉴“现象—指标—机制—政策权衡—结论”的段落结构。"
            ],
            "vocabulary": [
              {
                "word": "inflation",
                "phonetic": "/ɪnˈfleɪʃən/",
                "part": "n.",
                "translation": "通货膨胀；物价上涨"
              },
              {
                "word": "consumer prices",
                "phonetic": "/kənˈsjuːmə praɪsɪz/",
                "part": "n.",
                "translation": "消费者物价"
              },
              {
                "word": "basket of goods",
                "phonetic": "/ˈbæskɪt əv ɡʊdz/",
                "part": "n.",
                "translation": "一篮子商品（统计商品组合）"
              },
              {
                "word": "core CPI",
                "phonetic": "/kɔːr siː piː aɪ/",
                "part": "n.",
                "translation": "剔除波动项后的核心消费者价格指数"
              },
              {
                "word": "volatile",
                "phonetic": "/ˈvɒlətaɪl/",
                "part": "adj.",
                "translation": "易变的；不稳定的"
              },
              {
                "word": "mortgage repayments",
                "phonetic": "/ˈmɔːɡɪdʒ rɪˈpeɪmənts/",
                "part": "n.",
                "translation": "抵押贷款还款"
              },
              {
                "word": "borrowing costs",
                "phonetic": "/ˈbɒrəʊɪŋ kɔːsts/",
                "part": "n.",
                "translation": "借贷成本"
              },
              {
                "word": "demand",
                "phonetic": "/dɪˈmɑːnd/",
                "part": "n.",
                "translation": "需求"
              },
              {
                "word": "surge",
                "phonetic": "/sɜːdʒ/",
                "part": "n./v.",
                "translation": "激增；猛涨"
              },
              {
                "word": "balancing act",
                "phonetic": "/ˈbælənsɪŋ ækt/",
                "part": "n.",
                "translation": "难以平衡的政策或行动"
              }
            ],
            "sentences": [
              {
                "original": "Prices in the UK rose by 3.6% in the year to November, the highest rate of inflation in nearly a year and above the Bank of England's 2% target.",
                "analysis": [
                  "句子主干是Prices rose by 3.6%。",
                  "介词短语in the year to November限定统计区间。",
                  "the highest...和above...是并列补充，强调涨幅和政策偏差。",
                  "该句通过具体数据与目标值形成对比。",
                  "核心修辞是用数字建立文章开篇的问题意识。"
                ],
                "translation": "截至11月的过去一年里，英国物价上涨了3.6%，这是近一年来的最高通胀率，且高于英格兰银行的2%目标。"
              },
              {
                "original": "Putting rates up makes borrowing more expensive, giving people and businesses less money to spend, reducing demand for goods and slowing price rises.",
                "analysis": [
                  "主干是Putting rates up makes borrowing more expensive。",
                  "现在分词giving引出直接结果，形成过程性补充。",
                  "reducing和slowing并列说明对需求和物价的连续影响。",
                  "这是以政策手段为起点的因果链。",
                  "句中less...和slowing体现政策的传导逻辑。"
                ],
                "translation": "提高利率会使借贷更加昂贵，让个人和企业可支配资金减少，从而降低商品需求并减缓物价上涨。"
              },
              {
                "original": "Inflation remaining steady in November was mostly due to the fall in petrol and diesel prices during the month.",
                "analysis": [
                  "主语是动名词结构Inflation remaining steady in November。",
                  "was mostly due to引出主要原因。",
                  "介词短语during the month限定下降发生的时间。",
                  "句子把表面稳定与结构性构成区分开。",
                  "mostly表示部分归因，避免绝对判断。"
                ],
                "translation": "11月通胀保持稳定主要归因于汽油和柴油价格在当月下降。"
              }
            ]
          },
          {
            "title": "‘Christmastown USA’ built its economy on a snowy fantasy. Warming winters are rewriting the script",
            "source": "The Guardian",
            "published": "2026-12-24",
            "url": "https://www.theguardian.com/us-news/2026/dec/24/christmastown-leavenworth-washington-climate-change",
            "readingTime": "12分钟",
            "topic": "environment and economy",
            "summary": "文章以华盛顿州Leavenworth镇为例，展示一个依赖冬季雪景和巴伐利亚旅游形象的地方经济如何受到气候变暖冲击。报道先说明该镇因铁路改线和木材产业衰落而重塑为旅游城市，随后以居民访谈、滑雪场缺雪、人工造雪受温湿度限制和跨季旅游变化为证据，说明天气的不确定性正在削弱季节性收入。文章不只列举气候现象，还讨论适应成本、旅游品牌与地方韧性的关系，并指出技术只能部分弥补自然条件变化。结论是，即使城市成功用文化和旅游重塑经济，气候变化仍会改写其前提，需要更长期的经济与环境规划。",
            "reason": [
              "主题涉及气候变暖、地方经济、旅游和就业，适合社会与环境议题写作。",
              "文章采用历史成因—商业依赖—气温变化—适应成本的递进结构。",
              "可练习主旨概括、例证作用、原因分析、趋势判断和态度题。",
              "词汇包括alpine、reinvent、identity、artificial snow、adaptation等。",
              "写作可借鉴用一个具体社区串联全球气候与地方经济影响。"
            ],
            "vocabulary": [
              {
                "word": "quintessential",
                "phonetic": "/ˌkwɪntɪˈsenʃəl/",
                "part": "adj.",
                "translation": "典型的；最完美的"
              },
              {
                "word": "reinvent",
                "phonetic": "/ˌriːɪnˈvent/",
                "part": "v.",
                "translation": "重塑；彻底改变"
              },
              {
                "word": "on the verge",
                "phonetic": "/ɒn ðə vɜːdʒ/",
                "part": "phr.",
                "translation": "濒临；接近于"
              },
              {
                "word": "tourist magnet",
                "phonetic": "/ˈtʊərɪst ˈmægnət/",
                "part": "n.",
                "translation": "旅游胜地；吸引游客的地方"
              },
              {
                "word": "flaky",
                "phonetic": "/ˈfleɪki/",
                "part": "adj.",
                "translation": "不稳定的；出现状况的"
              },
              {
                "word": "artificial snow",
                "phonetic": "/ˌɑːtɪˈfɪʃəl snəʊ/",
                "part": "n.",
                "translation": "人工雪"
              },
              {
                "word": "adaptation",
                "phonetic": "/ˌædəpˈteɪʃən/",
                "part": "n.",
                "translation": "适应；适应措施"
              },
              {
                "word": "resilience",
                "phonetic": "/rɪˈzɪliəns/",
                "part": "n.",
                "translation": "韧性；恢复能力"
              },
              {
                "word": "uncertainty",
                "phonetic": "/ʌnˈsɜːtənti/",
                "part": "n.",
                "translation": "不确定性"
              },
              {
                "word": "cooperate",
                "phonetic": "/kəʊˈɒpəreɪt/",
                "part": "v.",
                "translation": "配合；协作"
              }
            ],
            "sentences": [
              {
                "original": "Leavenworth has built its entire identity, and its economy, around delivering that exact winter fantasy.",
                "analysis": [
                  "句子主干是Leavenworth has built identity and economy around...。",
                  "entire identity和its economy形成并列宾语。",
                  "around delivering that exact winter fantasy表明经济依赖的核心方式。",
                  "its entire identity的夸张强调品牌与现实高度绑定。",
                  "句子为后文气候冲击埋下因果前提。"
                ],
                "translation": "Leavenworth将其完整身份和经济都建立在呈现这种冬季幻想之上。"
              },
              {
                "original": "Lately, however, the weather inside that snow globe has been decidedly flaky.",
                "analysis": [
                  "Lately限定变化发生在近期。",
                  "however引入与前文的转折。",
                  "inside that snow globe用隐喻延续雪景意象。",
                  "has been decidedly flaky是系表结构，强调天气不稳定。",
                  "转折句概括气候变化对旅游品牌的直接冲击。"
                ],
                "translation": "然而近来，这个雪景球里的天气明显变得不稳定。"
              },
              {
                "original": "Even technology has its limits when temperatures refuse to cooperate.",
                "analysis": [
                  "主干是technology has its limits。",
                  "Even加强让步，说明即使技术介入仍有边界。",
                  "when引导时间条件从句。",
                  "temperatures refuse拟人化，强调自然条件的约束。",
                  "句子形成技术乐观与气候现实之间的张力。"
                ],
                "translation": "即使温度拒绝配合，技术也有其局限。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-12-29",
      "status": "ready",
      "ai": {
        "intro": "今日聚焦 Claude 5.6、GPT-6.2 Cyber 与 Voyager 动画工作流；学生应以官方地区、账号、接入资格和实时配额为准。",
        "updates": [
          {
            "event": "Claude Opus 5.6 与 Sonnet 5.6 正式更新能力组合",
            "summary": "Anthropic 于2026年12月21日发布 Opus 5.6 和 Sonnet 5.6：Opus强调复杂编码、深度分析、视觉与前端工作，Sonnet提升高负载任务可靠性并成为 claude.ai Free 的默认模型；官方同时推出更易编辑的3D构件能力。",
            "howTo": "登录 claude.ai，在Free中直接使用默认的Sonnet 5.6；付费用户可按页面选择Opus 5.6或Sonnet 5.6；Claude Code、API和Claude Duet用户可在对应模型选择或模型列表中调用。",
            "impact": "学生可用Sonnet整理长文档、复盘代码和制作报告，用Opus处理复杂编码、图表和3D构件；涉及安全敏感任务时仍应人工检查。",
            "free": "官方未说明各地区的免费额度、地区资格、到期日或Sonnet在API中的价格；声明Sonnet为claude.ai Free的新默认模型，并称12月21日至2027年1月3日面向符合条件的付费计划将用量上限提高至最高2倍。",
            "category": "Claude 模型与能力更新",
            "source": {
              "name": "Anthropic 官方公告",
              "published": "2026-12-21",
              "url": "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
            }
          },
          {
            "event": "OpenAI 发布 GPT-6.2 Cyber 与面向防御的 Daybreak 接入",
            "summary": "OpenAI 于2026年12月21日推出 GPT-6.2 Cyber，强化漏洞发现、补丁生成和二进制分析能力，并通过Daybreak向合格客户开放；官方同时列出用于网络防御任务的多个模型接入层级。",
            "howTo": "组织可通过OpenAI Daybreak申请页面提交资格申请；获批的Daybreak Red客户可尝试GPT-6.2 Cyber或GPT-6.3 Astra，Blue客户可申请测试列入列表的更大样本模型。个人学生通常不能直接假定已有访问权。",
            "impact": "网络安全、软件工程和计算机课程学生可用公开案例学习漏洞报告、补丁验证和回归测试流程；只有授权环境下才能进行测试，不能据此开展未授权漏洞利用或攻击。",
            "free": "官方未说明个人免费额度、地区资格、申请条件、使用期限或配额；页面明确面向合格组织客户，收费或免费状态需以申请获批结果为准。",
            "category": "OpenAI 网络安全与接入更新",
            "source": {
              "name": "OpenAI 官方公告",
              "published": "2026-12-21",
              "url": "https://openai.com/index/introducing-gpt-6-2-cyber/"
            }
          },
          {
            "event": "OpenAI 展示 GPT-Ada 生成可编辑的完整动画世界",
            "summary": "OpenAI 于2026年12月23日展示GPT-Ada通过代码控制角色、场景、灯光、摄影机和物理仿真，生成可独立编辑的动画片段；该能力来自面向合格公司的Voyager研究计划。",
            "howTo": "普通用户可先阅读公开案例和示例代码，理解角色、服装、相机与物理场景如何拆分；若组织符合Voyager资格，可通过OpenAI官方申请入口争取早期接入，不应假定ChatGPT个人账号已开放。",
            "impact": "动画、设计、游戏和计算机可视化课程可借公开案例练习镜头分镜、布光、物理仿真和模块化修改；仍需人工审核版权、模型输出和复杂场景的可视一致性。",
            "free": "官方未说明个人免费额度、地区资格、接入期限或配额；页面称仅向选定公司和研究机构提供较早接入。",
            "category": "OpenAI 创意与生成式工作流",
            "source": {
              "name": "OpenAI 官方案例",
              "published": "2026-12-23",
              "url": "https://openai.com/index/animating-worlds/"
            }
          }
        ],
        "deals": [
          {
            "event": "ChatGPT Free 长期免费入口",
            "summary": "OpenAI官方定价页列出0美元/月的Free，可在网页、iOS和Android使用，包含文本、有限上传、图像、语音、深度研究和Codex等受限功能。",
            "howTo": "访问chatgpt.com或官方App注册后选择Free；使用前查看实时用量提示，并在上传私人资料前确认隐私设置。",
            "impact": "适合英文改写、阅读提纲、代码解释、题目复盘和小型原型，适合不希望长期付费的学生。",
            "free": "官方标注$0/月；精确地域资格、各功能配额、到期日和未说明功能官方未说明。",
            "category": "长期免费网页/App",
            "source": {
              "name": "OpenAI 官方定价",
              "published": "官方未说明",
              "url": "https://chatgpt.com/pricing/"
            }
          },
          {
            "event": "Claude Free 长期免费账号",
            "summary": "Anthropic官方定价页列出$0的Claude Free，可在网页、桌面和移动端使用，包含每5小时和每周动态用量、网页搜索、文件、代码和Artifacts等功能。",
            "howTo": "访问claude.ai/login?plan=free登录或注册，建立项目或上传公开资料；触达实时用量上限时等待周期恢复或切换低负载任务。",
            "impact": "适合论文提纲、英文润色、代码审查、资料整理和快速研究；大文档和高负载任务更容易先触发动态上限。",
            "free": "官方标注$0；受每5小时和每周动态用量限制约束，精确配额、地区资格和截止日期官方未说明。",
            "category": "长期免费网页/App",
            "source": {
              "name": "Anthropic Claude 官方定价",
              "published": "官方未说明",
              "url": "https://claude.com/pricing"
            }
          },
          {
            "event": "GitHub Copilot Free 每月补全与聊天入口",
            "summary": "GitHub官方Free计划提供每月2,000次代码补全和有限聊天、代理用量，无需信用卡，并列出Haiku 4.5、GPT-5 mini等模型入口。",
            "howTo": "登录GitHub Copilot页面选择Free，再在VS Code、Visual Studio、JetBrains、Xcode、Neovim或Eclipse等官方支持平台登录同一账号。",
            "impact": "适合课程项目、代码补全、测试草稿和编辑器内提问；代理与聊天是否消耗额度以账户实时提示为准。",
            "free": "官方标注$0/月、每月2,000次补全；地区资格、聊天和代理配额、截止日期官方未说明。",
            "category": "长期免费网页/App",
            "source": {
              "name": "GitHub Copilot 官方定价",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Hugging Face Hub 与免费社区算力入口",
            "summary": "Hugging Face官方定价页列出公开模型、数据集、仓库和Spaces等免费Hub功能，并提供CPU Basic等免费基础算力入口及按资源计费的可选能力。",
            "howTo": "注册账号，在Models、Datasets或Spaces中筛选公开项目；启动CPU Basic或其他项目前检查许可证、依赖和实时硬件限制。",
            "impact": "适合课程原型、模型复现、数据集分享、论文演示和小型Web应用；排队、显存、运行时和许可证需逐项目核验。",
            "free": "官方列出免费Hub和免费CPU Basic；精确额度、队列配额、地区资格和运行期限官方未说明。",
            "category": "长期免费工具与算力",
            "source": {
              "name": "Hugging Face 官方定价",
              "published": "官方未说明",
              "url": "https://huggingface.co/pricing"
            }
          },
          {
            "event": "Gemini Notebook 资料整理与学习入口",
            "summary": "Google官方Gemini Notebook页面提供以上传资料为依据的研究、摘要、音频概览、思维导图、测验、闪卡、视频概览和幻灯片生成。",
            "howTo": "打开notebook.google.com，用Google账号创建笔记本并上传公开文档或链接；提问时要求逐条引用来源，再生成摘要、测验或音频概览复习。",
            "impact": "适合考研英语精读、文献综述、课程笔记整理和口语复述；数字、因果和引文仍需逐条与原文核对。",
            "free": "官方未说明价格、配额、地区资格或免费时限；页面说明可跨网页和移动端使用。",
            "category": "长期免费学习工具",
            "source": {
              "name": "Google Gemini Notebook 官方主页",
              "published": "官方未说明",
              "url": "https://notebook.google/"
            }
          },
          {
            "event": "GitHub Education 学生开发资源",
            "summary": "GitHub Education面向合格的年龄13岁以上在读学生提供免费GitHub Pro、每月3,000分钟Actions、180小时Codespaces、2 GB Packages存储、20 GB Codespaces存储和Student Developer Pack。",
            "howTo": "登录GitHub Education学生页面提交学校邮箱或有日期的在读证明完成认证，通过后领取GitHub Pro、开发资源和合作福利。",
            "impact": "适合课程仓库、自动化测试、云端开发、开源协作和编程证书准备；每项合作福利可能有独立资格、地区和领取规则。",
            "free": "官方列出上述GitHub权益；验证资格、续期、地区和合作福利到期日官方未统一说明。",
            "category": "学生教育福利",
            "source": {
              "name": "GitHub Education 官方学生页",
              "published": "官方未说明",
              "url": "https://github.com/education/students"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "‘It never ended’: former imperial powers accused of perpetuating colonialism",
            "source": "The Guardian",
            "published": "2026-12-28",
            "url": "https://www.theguardian.com/news/2026/dec/28/former-imperial-powers-accused-perpetuating-colonialism",
            "readingTime": "11分钟",
            "topic": "economics and society",
            "summary": "文章围绕新书《Prisoners of Empire》提出的核心论点展开：殖民统治并未在政治独立后彻底结束，而是通过债务体系、贸易结构和国际经济关系继续转化为前殖民国家的影响力。作者以殖民原材料出口结构、债务负担、英国和共同wealth国家的政策讨论为证据，区分债务重组与真正的历史赔偿，并援引沃尔特·罗德尼等学者与加勒比共同体的立场，说明经济结构会把过去的不平等延伸到当下。报道并未把所有现状简单归因于殖民，而是强调制度被历史塑造、失败叙事可能掩盖结构性原因的论证；结论指向一个判断：若政策只处理最贫困国家的债务而不承认和纠正由殖民遗产造成的不平衡，就可能继续复制原有格局。",
            "reason": [
              "主题是经济不平等、殖民遗产、债务与国际关系，符合考研英语社会与经济议题。",
              "文章先提出论点，再通过新书、专家观点、国际组织立场和反驳性问题展开。",
              "可训练主旨概括、作者态度、证据支持、因果关系和观点—例证题。",
              "词汇涉及entrapment、subjugate、reparatory justice、legacy等抽象表达。",
              "写作可借鉴“结构性原因—具体证据—政策区分—结论”的分层论证。"
            ],
            "vocabulary": [
              {
                "word": "perpetuate",
                "phonetic": "/pəˈpetʃueɪt/",
                "part": "v.",
                "translation": "使持续；使永久化"
              },
              {
                "word": "subjugate",
                "phonetic": "/ˈsʌbdʒuɡeɪt/",
                "part": "v.",
                "translation": "征服；使臣服"
              },
              {
                "word": "reparatory justice",
                "phonetic": "/rɪˈpærətəri ˈdʒʌstɪs/",
                "part": "n.",
                "translation": "赔偿性正义"
              },
              {
                "word": "unsustainable",
                "phonetic": "/ˌʌnsəˈsteɪnəbl/",
                "part": "adj.",
                "translation": "不可持续的"
              },
              {
                "word": "fiscal entrapment",
                "phonetic": "/ˈfɪskəl ɪnˈtræpmənt/",
                "part": "n.",
                "translation": "财政困局；财政陷阱"
              },
              {
                "word": "legacy",
                "phonetic": "/ˈleɡəsi/",
                "part": "n.",
                "translation": "遗产；历史影响"
              },
              {
                "word": "intrinsic",
                "phonetic": "/ɪnˈtrɪnsɪk/",
                "part": "adj.",
                "translation": "内在的；固有的"
              },
              {
                "word": "barrage",
                "phonetic": "/ˈbærɑːʒ/",
                "part": "n.",
                "translation": "大量连续的攻击或信息"
              },
              {
                "word": "chattel enslavement",
                "phonetic": "/ˈtʃætl ɪnˈsleɪvmənt/",
                "part": "n.",
                "translation": "奴役制下的人身奴役"
              },
              {
                "word": "discourse",
                "phonetic": "/ˈdɪskɔːrs/",
                "part": "n.",
                "translation": "话语；论述体系"
              }
            ],
            "sentences": [
              {
                "original": "Colonialism did not end with independence but has been perpetuated through international debt and economic relationships.",
                "analysis": [
                  "句子主干是Colonialism did not end with independence but has been perpetuated through...。",
                  "did not end与has been perpetuated形成过去到现在的对比。",
                  "through...列出殖民影响延续的制度渠道。",
                  "被动结构弱化施动者，突出结构性机制。",
                  "not...but构成否定—转折关系，是文章的核心论点。"
                ],
                "translation": "殖民主义并没有随着独立而结束，而是通过国际债务和经济关系得以延续。"
              },
              {
                "original": "Debt restructuring cannot replace reparative justice, which may exclude poorer members despite substantial debt burdens.",
                "analysis": [
                  "主干是Debt restructuring cannot replace reparative justice。",
                  "which引导非限制性定语从句，补充政策限制。",
                  "despite引入让步关系，强调即使负债严重也可能得不到救济。",
                  "cannot replace表达一种政策边界。",
                  "句子把经济处理与道德—政治纠正区分开。"
                ],
                "translation": "债务重组不能取代赔偿性正义，后者可能使负债严重的较贫困成员被排除在外。"
              },
              {
                "original": "Countries do not just appear out of nowhere; they are constructed over time, and the structures of the past are passed on.",
                "analysis": [
                  "分号连接两个并列分句，形成递进论证。",
                  "not just appear out of nowhere否定单线因果解释。",
                  "are constructed over time强调制度形成的历史过程。",
                  "and后分句说明历史结构如何延续到当下。",
                  "该句以被动语态突出国家与制度的建构性。"
                ],
                "translation": "国家并不是凭空出现的；它们是在漫长时间中被构建出来的，过去的结构会被传递下来。"
              }
            ]
          },
          {
            "title": "Doctors describe their own distress trying to treat immigrant patients fearful of ICE",
            "source": "NPR / KFF Health News",
            "published": "2026-12-28",
            "url": "https://www.npr.org/2026/12/28/nx-s1-6084175/ice-immigration-raids-denver-primary-care-doctors-moral-injury",
            "readingTime": "12分钟",
            "topic": "health and society",
            "summary": "报道以科罗拉多州移民患者因担心ICE介入而拒绝就医为切入，说明移民执法政策如何压缩患者的获得医疗机会，并把压力从患者转移到医生。文章引用一项JAMA Internal Medicine研究中的38位医生访谈，介绍远程医疗、调整治疗方案和取消手术准备等应对方式，同时用“道德伤害”概念解释医生明知应提供何种治疗却因外部政策无法实现时的心理困境。报道没有把问题简化为个人压力，而是把执法政策、医疗隐私、制度资源和医生职业伦理联系起来。结论是，即使患者最终获得治疗，执法恐惧也会破坏连续性、延误预防和加重医患双方的心理负担。",
            "reason": [
              "主题涉及医疗公平、移民、执法压力和职业伦理，属于社会与健康热点。",
              "文章采用个案、政策变化、研究证据和医生评价的递进结构。",
              "可练习主旨概括、例证作用、原因推断、态度题和因果链分析。",
              "词汇包含moral injury、rescind、impediment、continuity、distress等抽象表达。",
              "写作可借鉴用个人经历、定量或访谈证据与制度分析共同论证医疗公平。"
            ],
            "vocabulary": [
              {
                "word": "moral injury",
                "phonetic": "/ˈmɒrəl ˈɪndʒəri/",
                "part": "n.",
                "translation": "道德伤害；价值观与现实冲突造成的心理创伤"
              },
              {
                "word": "rescind",
                "phonetic": "/rɪˈsɪnd/",
                "part": "v.",
                "translation": "撤销；废除"
              },
              {
                "word": "impediment",
                "phonetic": "/ɪmˈpedɪmənt/",
                "part": "n.",
                "translation": "阻碍；障碍"
              },
              {
                "word": "continuity",
                "phonetic": "/ˌkɒntɪˈnjuːəti/",
                "part": "n.",
                "translation": "连续性；持续性"
              },
              {
                "word": "deportation",
                "phonetic": "/ˌdiːpɔːˈteɪʃən/",
                "part": "n.",
                "translation": "驱逐出境；递解出境"
              },
              {
                "word": "distress",
                "phonetic": "/dɪˈstres/",
                "part": "n./v.",
                "translation": "痛苦；使苦恼"
              },
              {
                "word": "precarious",
                "phonetic": "/prɪˈkeəriəs/",
                "part": "adj.",
                "translation": "不稳定的；危险的"
              },
              {
                "word": "workforce",
                "phonetic": "/ˈwɜːkfɔːrs/",
                "part": "n.",
                "translation": "劳动力；工作人员队伍"
              },
              {
                "word": "burden",
                "phonetic": "/ˈbɜːdən/",
                "part": "n.",
                "translation": "负担；重担"
              },
              {
                "word": "intervene",
                "phonetic": "/ˌɪntəˈviːn/",
                "part": "v.",
                "translation": "介入；干预"
              }
            ],
            "sentences": [
              {
                "original": "She saw depression and anxiety start to spike in some patient populations that had to think about this all the time.",
                "analysis": [
                  "主干是She saw depression and anxiety start to spike。",
                  "start to spike是“开始急剧上升”的动态表达。",
                  "in some patient populations限定受影响人群范围。",
                  "that引导定语从句说明持续恐惧的原因。",
                  "this指代执法恐惧，形成典型的心理—政策因果链。"
                ],
                "translation": "她看到，一些不得不时刻考虑这一问题的患者群体中，抑郁和焦虑开始激增。"
              },
              {
                "original": "It is this sense that you cannot provide the care that you know the patient needs because of outside forces.",
                "analysis": [
                  "主干是It is this sense that...。",
                  "that从句解释“道德伤害”的具体心理感受。",
                  "cannot provide与know the patient needs形成能力与责任的冲突。",
                  "the care ... that引导定语从句，强调医生确知的必要治疗。",
                  "because of outside forces将困境归因于政策等外部制度力量。"
                ],
                "translation": "正是这种感觉：因为外部力量的存在，你无法提供自己明知患者需要的照护。"
              },
              {
                "original": "The policy change can hamper or change medical care and affect doctors’ understanding of their ability to keep patients safe and healthy.",
                "analysis": [
                  "主干是The policy change can hamper or change medical care。",
                  "or change与hamper并列，表明影响方式包括阻碍和改变。",
                  "and affect引出第二个影响对象：医生对自身能力的判断。",
                  "their ability to keep patients safe and healthy是名词化的职业目标。",
                  "句子把政策影响从治疗流程扩展到医护职业感受。"
                ],
                "translation": "政策变化可能阻碍或改变医疗服务，并影响医生对自身保护患者安全与健康能力的认知。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-12-28",
      "status": "ready",
      "ai": {
        "intro": "今日聚焦 Claude 5.6 模型发布、OpenAI Voyager 与金融工作流更新；学生应以官方地区、账号和实时配额为准。",
        "updates": [
          {
            "event": "Claude Opus 5.6 与 Sonnet 5.6 发布",
            "summary": "Anthropic 于2026年12月21日发布 Opus 5.6 和 Sonnet 5.6：前者强调复杂编码、分析、视觉与高风险任务的更强检查能力，后者成为 claude.ai Free 的默认模型，并据官方说明提高了高负载工作的可靠性与回答可读性。",
            "howTo": "登录 claude.ai；Free 用户可直接在模型选择或默认会话中使用 Sonnet 5.6，付费用户可按页面选项调用 Opus 5.6 与 Sonnet 5.6，Claude Code 和 API 用户可在模型列表中选择对应模型名。",
            "impact": "学生可用 Sonnet 5.6整理长文档、复盘代码和制作报告，用 Opus 5.6处理更复杂的编码、图表分析或前端可视化；高风险与安全敏感任务仍应保留人工审核。",
            "free": "官方未说明 Sonnet 5.6 在各地区的免费额度、模型可见性或到期日期；页面只说明 Sonnet 5.6 是 claude.ai Free 的新默认模型，并称限时用量上限从2026年12月21日至2027年1月3日面向符合条件的付费计划提高至最高2倍。",
            "category": "Claude 模型与能力更新",
            "source": {
              "name": "Anthropic 官方公告",
              "published": "2026-12-21",
              "url": "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
            }
          },
          {
            "event": "OpenAI 推出 Voyager 合作计划与 GPT-Ada",
            "summary": "OpenAI 于2026年12月21日推出 Voyager，将对企业和研究机构开放前沿能力；首批能力以 GPT-Ada 为代表，官方展示了芯片设计、软件优化、动画和机器人等复杂任务中的协作成果。",
            "howTo": "面向组织的申请者可通过官方早期接入入口提交申请；个人用户可先在 OpenAI 新闻页核对 GPT-Ada 是否已开放为公开产品，若未开放则只能阅读公开案例，不应假定可直接调用。",
            "impact": "学生可借公开案例学习如何给复杂任务写规范、拆分步骤、进行仿真验证和人工复核，尤其适合计算机、硬件、自动化与创意制作课程；公开案例不代表学生账号已可直接使用同一模型。",
            "free": "官方未说明 Voyager 或 GPT-Ada的个人免费额度、地区、申请资格、使用期限或配额；该页面明确面向公司与研究组织，个人需以正式页面公示为准。",
            "category": "OpenAI 前沿能力与合作更新",
            "source": {
              "name": "OpenAI 官方新闻",
              "published": "2026-12-21",
              "url": "https://openai.com/index/voyager/"
            }
          },
          {
            "event": "ChatGPT for Financial Services 获得金融搜索与数据更新",
            "summary": "OpenAI 于2026年12月22日更新 ChatGPT for Financial Services，结合 GPT-6.3 Astra，新增公司筛选、邮件摘要、Office跨应用续接、财报实时片段与更多金融数据集。",
            "howTo": "现有 ChatGPT Enterprise 金融机构客户可通过账户团队申请使用；管理员应先设置应用、数据源、角色权限与留存规则，再让研究或分析人员在经授权的数据范围内完成筛选和核验。",
            "impact": "经管和金融学生可用公开市场信息练习公司筛选、财报阅读、估值假设与跨文档引用，但官方说明中的功能面向金融机构；个人无法据此推断普通 ChatGPT 已获得相同数据权限。",
            "free": "官方未说明个人免费版是否包含这些金融工具、地区资格或额外配额；页面称面向金融机构，现有 Enterprise 客户可向账户团队申请，新客户需联系销售。",
            "category": "ChatGPT 企业与专业工作流更新",
            "source": {
              "name": "OpenAI 官方新闻",
              "published": "2026-12-22",
              "url": "https://openai.com/index/chatgpt-financial-services-updates/"
            }
          }
        ],
        "deals": [
          {
            "event": "ChatGPT Free 长期免费入口",
            "summary": "OpenAI 官方定价页列出0美元/月的 Free，网页、iOS和Android均有入口，并提供文本、有限上传、图像、语音、深度研究和Codex等受限功能。",
            "howTo": "访问 chatgpt.com 或官方 App，注册或登录后选择Free；上传前确认隐私设置，并在需要时查看实时提示的用量、模型与工具限制。",
            "impact": "适合英文改写、阅读提纲、代码解释、题目复盘和小型原型，尤其适合不希望长期付费的学生。",
            "free": "官方标注$0/月；精确地域资格、各功能配额和截止日期官方未说明。",
            "category": "长期免费网页/App",
            "source": {
              "name": "OpenAI 官方定价",
              "published": "官方未说明",
              "url": "https://chatgpt.com/pricing/"
            }
          },
          {
            "event": "Claude Free 免费账号",
            "summary": "Anthropic Claude Free 可在网页、桌面和移动端使用，官方列出有限的每5小时和每周用量，以及网页搜索、文件、代码、Artifacts和记忆等功能。",
            "howTo": "访问 claude.ai/login?plan=free登录或注册，先建立项目或上传公开资料，再查看界面中的实时用量提示；耗尽时可切换低负载任务或等待额度恢复。",
            "impact": "适合论文提纲、英文润色、代码审查、资料整理和快速研究；高负载或长文档任务可能先触发账户的动态用量上限。",
            "free": "官方标注0美元；使用受每5小时和每周的动态用量限制约束，精确配额、地区和到期日官方未说明。",
            "category": "长期免费网页/App",
            "source": {
              "name": "Anthropic Claude 官方定价",
              "published": "官方未说明",
              "url": "https://claude.com/pricing"
            }
          },
          {
            "event": "GitHub Copilot Free 每月补全与聊天入口",
            "summary": "GitHub 官方为个人Copilot Free计划提供每月2,000次代码补全，并列出Haiku 4.5、GPT-5 mini等模型和Copilot Fusion Standard入口，无需信用卡。",
            "howTo": "登录GitHub Copilot页面选择Free，再在VS Code、Visual Studio、JetBrains、Xcode、Neovim或Eclipse等官方支持平台登录同一账号。",
            "impact": "适合课程项目、代码补全、测试草稿和终端或编辑器内提问；代理、聊天及补全是否消耗额度以账户实时提示为准。",
            "free": "官方标注0美元/月、每月2,000次补全；地区资格、其他聊天或代理额度和截止日期官方未说明。",
            "category": "长期免费网页/App",
            "source": {
              "name": "GitHub Copilot 官方定价",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Hugging Face 免费公开Hub与免费算力入口",
            "summary": "Hugging Face 官方提供公开模型、数据集、仓库和Spaces等免费Hub功能，并列出CPU Basic、ZeroGPU等免费或按需硬件入口。",
            "howTo": "注册huggingface.co账号，在Spaces筛选CPU Basic或ZeroGPU项目运行；下载模型和数据集前检查官方许可证，启动项目时先阅读依赖和硬件说明。",
            "impact": "适合课程原型、模型复现、数据集分享、论文演示和小型应用；排队、显存、运行时与许可证仍需逐项目核验。",
            "free": "官方列出CPU Basic为免费、ZeroGPU为免费；精确队列配额、地区和运行期限官方未说明。",
            "category": "长期免费工具与算力",
            "source": {
              "name": "Hugging Face 官方定价",
              "published": "官方未说明",
              "url": "https://huggingface.co/pricing"
            }
          },
          {
            "event": "Gemini Notebook 免费研究与多格式学习入口",
            "summary": "Google 官方页面把NotebookLM升级为Gemini Notebook，可上传或连接资料，以来源为依据生成摘要、音频概览、思维导图、测验、闪卡、视频概览和幻灯片。",
            "howTo": "打开 notebook.google.com，用Google账号创建笔记本并上传公开文档或链接，在提问时要求逐条引用来源，再生成摘要、测验或音频概览辅助复习。",
            "impact": "适合考研英语文章精读、文献综述、课程笔记整理和口语复述；生成结果仍需与原文逐句核对，尤其是数字和因果关系。",
            "free": "官方未明确列出单独价格、配额、地区资格或免费时限；页面说明可跨网页和移动端使用，个人资料未用于训练除非反馈分享。",
            "category": "长期免费学习工具",
            "source": {
              "name": "Google Gemini Notebook 官方主页",
              "published": "官方未说明",
              "url": "https://notebook.google/"
            }
          },
          {
            "event": "GitHub Education 学生开发资源",
            "summary": "GitHub Education 面向合格的年龄13岁以上在读学生提供GitHub Pro、每月3,000分钟Actions、180小时Codespaces、2 GB Packages与20 GB Codespaces存储，以及Student Developer Pack。",
            "howTo": "登录github.com教育学生页面提交学校邮箱或有日期的在读证明完成认证，通过后领取GitHub Pro和Pack中的对应资源。",
            "impact": "适合课程仓库、自动化测试、云端开发、开源协作和编程证书准备；每项合作福利可能有独立资格和领取规则。",
            "free": "官方列出GitHub Pro、3,000 Actions分钟、180 Codespaces小时、2 GB Packages和20 GB Codespaces存储；具体续期、地区、剩余合作福利和到期日官方未统一说明。",
            "category": "学生教育福利",
            "source": {
              "name": "GitHub Education 官方学生页",
              "published": "官方未说明",
              "url": "https://github.com/education/students"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "Economic hardship bites as Nigeria’s president ‘T-Pain’ seeks re-election",
            "source": "The Guardian",
            "published": "2026-12-26",
            "url": "https://www.theguardian.com/world/2026/dec/26/nigera-election-economic-hardship-bola-tinubu",
            "readingTime": "10分钟",
            "topic": "economics and society",
            "summary": "文章以尼日利亚警员Sunday因薪酬与生活成本倒挂而筹划副业切入，说明Bola Tinubu的燃油补贴取消、汇率贬值等改革虽被投资者视为经济稳定措施，却直接提高普通家庭的燃油、食品和电力支出。报道随后把个体压力放入选举背景：安全恶化、腐败争议、基础设施短缺和对国有权力的不满可能转化为投票行为，但低参与率和城市、乡村中的政治冷漠仍会削弱问责。作者没有把经济痛苦简单等同于选举胜负，而是通过警员、学生、商贩、州政府和反对党人物的不同处境，呈现改革受益者与承受者之间的分层。结论是，若政府不能把宏观稳定转化为可感知的生活改善，经济不满将持续侵蚀执政合法性，但精确的选举走向仍取决于组织动员与选民参与。",
            "reason": [
              "主题关联经济改革、生活成本、民主参与与公共政策，是考研英语经济与社会热点。",
              "文章采用个人案例、政策背景、数据与多方人物言论的递进结构。",
              "可练习主旨概括、态度题、例证作用、原因与结果以及作者立场判断。",
              "词汇涵盖cost-of-living crisis、devalued、deteriorating security等抽象表达。",
              "写作可借鉴用普通个体、宏观政策和选举场景共同论证改革成效。"
            ],
            "vocabulary": [
              {
                "word": "cost-of-living crisis",
                "phonetic": "/kɒst əv ˈlɪvɪŋ ˈkraɪsɪs/",
                "part": "n.",
                "translation": "生活成本危机"
              },
              {
                "word": "devalued",
                "phonetic": "/diːˈvæljuːd/",
                "part": "adj.",
                "translation": "贬值的"
              },
              {
                "word": "moniker",
                "phonetic": "/ˈmɒnɪkə/",
                "part": "n.",
                "translation": "绰号"
              },
              {
                "word": "deteriorating",
                "phonetic": "/dɪˈtɪəriəreɪtɪŋ/",
                "part": "adj.",
                "translation": "恶化的"
              },
              {
                "word": "apathy",
                "phonetic": "/ˈæpəθi/",
                "part": "n.",
                "translation": "冷漠"
              },
              {
                "word": "purchasing power",
                "phonetic": "/ˈpɜːtʃəsɪŋ paʊə/",
                "part": "n.",
                "translation": "购买力"
              },
              {
                "word": "grated",
                "phonetic": "/ˈɡreɪtɪd/",
                "part": "v.",
                "translation": "使人烦躁；引起不满"
              },
              {
                "word": "contingent",
                "phonetic": "/kənˈtɪndʒənt/",
                "part": "adj.",
                "translation": "取决于；视情况而定的"
              },
              {
                "word": "clamour",
                "phonetic": "/ˈklæmə/",
                "part": "v.",
                "translation": "强烈要求"
              },
              {
                "word": "legitimacy",
                "phonetic": "/lɪˈdʒɪtɪməsi/",
                "part": "n.",
                "translation": "合法性"
              }
            ],
            "sentences": [
              {
                "original": "Within 18 months Tinubu had earned the moniker T-Pain.",
                "analysis": [
                  "主干是Tinubu had earned the moniker T-Pain。",
                  "Within 18 months限定政策实施后绰号形成的时间。",
                  "moniker表示公众赋予的绰号。",
                  "have earned强调政策与公众反应之间的因果。",
                  "该句通过历史称谓强调经济不满已固化为政治情绪。"
                ],
                "translation": "在十八个月内，Tinubu便得到了“T-Pain”的绰号。"
              },
              {
                "original": "Many in the opposition hope everyday citizens can turn their anger into votes.",
                "analysis": [
                  "主干是Many hope citizens can turn anger into votes。",
                  "in the opposition是地点/身份短语作后置修饰。",
                  "can turn ... into ...是一个因果式表达。",
                  "anger是抽象名词，votes是具体政治结果。",
                  "句子体现报道对选民行动能否改变选举的审慎推测。"
                ],
                "translation": "许多反对派人士希望普通公民能把怒火转化为选票。"
              },
              {
                "original": "Whether we vote or we don’t vote, he’s still going to win.",
                "analysis": [
                  "whether ... or ...构成让步关系。",
                  "主语we指普通选民，he指Tinubu。",
                  "still going to win表达一种确定的悲观预期。",
                  "该引语采用口语化句式增强人物真实感。",
                  "这一让步句揭示政治冷漠与制度无力感的关系。"
                ],
                "translation": "不管我们投票还是不投票，他还是会赢。"
              }
            ]
          },
          {
            "title": "Dementia symptoms can cause a psychiatric crisis. Healthcare systems aren’t prepared",
            "source": "NPR",
            "published": "2026-12-27",
            "url": "https://www.npr.org/2026/12/27/nx-s1-6035816/dementia-psychiatric-crisis-suicide-alzheimers-aging-montana",
            "readingTime": "9分钟",
            "topic": "health and society",
            "summary": "文章从Montana一名痴呆患者出现幻觉、自杀念头和攻击行为写起，指出痴呆不仅损害记忆，还可能引发精神与行为危机，而美国部分医疗系统缺少能同时处理器质性疾病与精神问题的机构。报道在家庭个案之外援引危机响应队、医院、州立精神病院和养老机构，说明患者常在急诊治疗后因无处安置而再次出院、复发，形成循环。作者还比较了Montana取消单纯痴呆住院强制送诊、Wisconsin建立专门稳定单元的政策差异，论证医疗能力并非仅取决于病床，而取决于跨部门责任和长期照护。结论是，老龄化社会需要在危机发生前建立记忆照护、家庭支持、精神科和地方政策之间的衔接。",
            "reason": [
              "主题涉及老龄化、精神健康与公共医疗资源，贴合考研英语健康和社会治理语境。",
              "文章以个案开头，再通过专家、机构、政策差异和替代方案展开因果论证。",
              "可练习主旨概括、原因分析、观点态度、政策对比和细节定位。",
              "词汇包括hallucinations、psychiatric crisis、involuntary commitment等高频学术表达。",
              "写作可借鉴用家庭叙事、数据缺口和地方政策共同论证公共体系缺口。"
            ],
            "vocabulary": [
              {
                "word": "hallucinations",
                "phonetic": "/həˌluːsɪˈneɪʃənz/",
                "part": "n.",
                "translation": "幻觉"
              },
              {
                "word": "psychiatric crisis",
                "phonetic": "/saɪkiˈætrɪk ˈkraɪsɪs/",
                "part": "n.",
                "translation": "精神危机"
              },
              {
                "word": "delusional thoughts",
                "phonetic": "/dɪˈluːʒənəl θɔːts/",
                "part": "n.",
                "translation": "妄想性思维"
              },
              {
                "word": "inpatient",
                "phonetic": "/ˈɪnpeɪʃənt/",
                "part": "n.",
                "translation": "住院患者"
              },
              {
                "word": "involuntary commitment",
                "phonetic": "/ɪnˈvɒləntəri kəˈmɪtmənt/",
                "part": "n.",
                "translation": "非自愿收治"
              },
              {
                "word": "aging population",
                "phonetic": "/ˈeɪdʒɪŋ ˌpɒpjəˈleɪʃən/",
                "part": "n.",
                "translation": "老龄化人口"
              },
              {
                "word": "memory care",
                "phonetic": "/ˈmeməri keə/",
                "part": "n.",
                "translation": "记忆照护"
              },
              {
                "word": "fall between the cracks",
                "phonetic": "/fɔːl bɪˈtwiːn ðə kræks/",
                "part": "phr.",
                "translation": "被制度漏掉"
              },
              {
                "word": "stabilization unit",
                "phonetic": "/ˌsteɪbəlaɪˈzeɪʃən ˈjuːnɪt/",
                "part": "n.",
                "translation": "稳定护理单元"
              },
              {
                "word": "discharge",
                "phonetic": "/dɪsˈtʃɑːdʒ/",
                "part": "v.",
                "translation": "让患者出院"
              }
            ],
            "sentences": [
              {
                "original": "Dementia causes memory problems, but can also include psychiatric symptoms that endanger the patient or others.",
                "analysis": [
                  "主干是Dementia causes memory problems, but can also include symptoms。",
                  "but连接两个并列分句，构成语义的补充与转折。",
                  "that endanger the patient or others是修饰symptoms的定语从句。",
                  "句子把痴呆的认知症状扩展为行为与安全风险。",
                  "逻辑核心是“记忆问题并非唯一风险”。"
                ],
                "translation": "痴呆会导致记忆问题，但也可能包括危及患者本人或他人的精神症状。"
              },
              {
                "original": "The problem isn’t isolated to rural areas.",
                "analysis": [
                  "主干是The problem isn’t isolated to rural areas。",
                  "isolate to表明问题局限在特定地区。",
                  "否定结构强调同类问题具有更广泛适用性。",
                  "它承接前文个案并引入城市与农村的跨地域对比。",
                  "句子用于驳斥把危机仅归因于乡村资源不足。"
                ],
                "translation": "这一问题并不限于农村地区。"
              },
              {
                "original": "If crisis teams don’t respond, the situation can escalate, said Lowe.",
                "analysis": [
                  "主干倒装为Lowe said前置插入。",
                  "If引导条件状语从句。",
                  "don’t respond与can escalate构成条件—结果关系。",
                  "escalate表达危机从可控走向恶化。",
                  "said Lowe使专家判断更具来源性。"
                ],
                "translation": "Lowe表示，如果危机应对团队不作出响应，情况可能会进一步恶化。"
              }
            ]
          },
          {
            "title": "Serbia’s student-led movement declares victory in presidential election",
            "source": "BBC",
            "published": "2026-12-27",
            "url": "https://www.bbc.co.uk/news/articles/cw2447qzr0vro",
            "readingTime": "8分钟",
            "topic": "society and politics",
            "summary": "文章报道塞尔维亚Student List候选人Radomir Saičić依据初步结果赢得总统选举，并以约83.7%至86.6%的票数与约33.2%的投票率形成对比。报道将胜利置于2024年铁路站灾难引发的抗议、前政府下台、Student List赢得议会选举以及随后爆炸事故调查等连续事件中，说明学生运动正从街头问责走向制度治理。与此同时，文章指出总统职权主要是礼仪性和提名总理、统帅武装力量，选举胜利还要面对议会批准、事故调查与地缘政治不确定性。作者采用中立、克制的报道结构：先给出票数，再交代竞选背景和反对者，最后指出新政府必须解决透明调查与民主制度巩固问题。结论是运动已获得强大民意授权，但能否把抗议动能转化为稳定治理仍有待检验。",
            "reason": [
              "主题涉及青年运动、民主政治与事故问责，贴合考研英语社会治理与政治制度。",
              "文章采用票数概述、人物与事件背景、制度职责、后续挑战的总分结构。",
              "可练习数字细节、主旨概括、转折关系、人物观点与因果推理题。",
              "词汇覆盖ceremonial、preliminary results、political dominance等考试常见表达。",
              "写作可借鉴用一场运动从危机抗议、选举胜利到制度治理的历时结构。"
            ],
            "vocabulary": [
              {
                "word": "preliminary results",
                "phonetic": "/prɪˈlɪmɪnəri rɪˈzʌlts/",
                "part": "n.",
                "translation": "初步结果"
              },
              {
                "word": "turnout",
                "phonetic": "/ˈtɜːnaʊt/",
                "part": "n.",
                "translation": "投票率"
              },
              {
                "word": "ceremonial role",
                "phonetic": "/ˌserɪˈməʊniəl rəʊl/",
                "part": "n.",
                "translation": "礼仪性职务"
              },
              {
                "word": "political dominance",
                "phonetic": "/pəˈlɪtɪkəl ˈdɒmɪnəns/",
                "part": "n.",
                "translation": "政治主导地位"
              },
              {
                "word": "candidate",
                "phonetic": "/ˈkændɪdət/",
                "part": "n.",
                "translation": "候选人"
              },
              {
                "word": "overshadowed",
                "phonetic": "/ˌəʊvəˈʃædəʊd/",
                "part": "adj.",
                "translation": "被遮蔽的"
              },
              {
                "word": "geopolitical uncertainty",
                "phonetic": "/ˌdʒiːəʊpəˈlɪtɪkəl ʌnˈsɜːtənti/",
                "part": "n.",
                "translation": "地缘政治不确定性"
              },
              {
                "word": "accountability",
                "phonetic": "/əˌkaʊntəˈbɪləti/",
                "part": "n.",
                "translation": "问责"
              },
              {
                "word": "transparent investigation",
                "phonetic": "/trænˈspærənt ɪnˈvestɪˈɡeɪʃən/",
                "part": "n.",
                "translation": "透明调查"
              },
              {
                "word": "democratic path",
                "phonetic": "/ˌdeməˈkrætɪk pɑːθ/",
                "part": "n.",
                "translation": "民主道路"
              }
            ],
            "sentences": [
              {
                "original": "Sunday’s vote was held to decide who would replace long-time nationalist leader Aleksandar Vučić.",
                "analysis": [
                  "主干是Sunday’s vote was held。",
                  "不定式to decide说明举行选举的目的。",
                  "who would replace是宾语从句，who作主语。",
                  "long-time nationalist leader是对Vučić的身份修饰。",
                  "句子建立选举与政治更替之间的直接关系。"
                ],
                "translation": "周日举行的投票旨在决定由谁接替长期执政的民族主义领导人Aleksandar Vučić。"
              },
              {
                "original": "The student movement that toppled Vučić began as a wave of protests demanding accountability.",
                "analysis": [
                  "主干是The student movement began as a wave of protests。",
                  "that toppled Vučić是修饰student movement的定语从句。",
                  "demanding accountability是现在分词作后置定语。",
                  "began as强调运动起源与当前胜利之间的转变。",
                  "句子体现问责诉求如何演变为政治运动。"
                ],
                "translation": "推翻Vučić的学生运动最初是一波要求问责的抗议浪潮。"
              },
              {
                "original": "If the tragedy is confirmed, Serbia’s new leaders will be plunged into a period of geopolitical uncertainty.",
                "analysis": [
                  "If引导真实条件状语从句。",
                  "the tragedy指前文的爆炸事故及其可能原因。",
                  "be plunged into是被动短语，强调突然陷入不确定状态。",
                  "主从句形成事故核查与政治风险的因果关系。",
                  "period of geopolitical uncertainty是文章的后续挑战。"
                ],
                "translation": "如果这场悲剧被证实并非意外，塞尔维亚的新领导人将直接陷入地缘政治不确定时期。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-12-27",
      "status": "ready",
      "ai": {
        "intro": "今日聚焦 Gemini 后训练改进、Claude 在科研工作流中的角色变化，以及 Claude 行为宪法更新；学生应以官方定价、地区和实时配额为准。",
        "updates": [
          {
            "event": "Google DeepMind 重建 Gemini 后训练流程",
            "summary": "Google 发布 Gemini 后训练团队访谈，说明团队重建了训练流程，以更快发现问题、让安全代理更可靠，并每天用约10万名 Google 工程师进行真实测试。",
            "howTo": "在 gemini.google.com 登录可用账号，选择当前可见的 Gemini 模型进行编程、长文档和多步骤任务；若使用企业环境，可由管理员在 Gemini 或 Google Workspace 管理控制台设置模型与权限。",
            "impact": "学生可用同一提示比较新旧任务表现，用于代码调试、跨资料归纳和复核；对于科研或考试材料，应保留原始来源并人工核验结论。",
            "free": "官方未说明此次后训练改进对个人免费额度、地区、账号层级或期限的具体影响；页面没有公布独立价格或配额。",
            "category": "Gemini 模型与训练更新",
            "source": {
              "name": "Google 官方 The Keyword",
              "published": "2026-12-22",
              "url": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/"
            }
          },
          {
            "event": "Anthropic 详解 Claude 在暗物质实验中的辅助作用",
            "summary": "Anthropic 发布理论物质物理学家 Ben Safdi 的技术说明：Claude 可以帮助分析 axion 搜索实验、组织文献、设计和检查实验代码，但不会直接发现暗物质。",
            "howTo": "在 claude.ai 或可用 API 环境中上传公开论文、实验记录或代码片段，要求 Claude 提出假设、列出证据缺口，并生成可复现的计算或检查清单；不要让模型直接处理未经核验的原始测量结论。",
            "impact": "理工科和研究生可用 Claude 加快文献梳理、解释术语、审查代码与生成复验步骤；必须保留数据来源、公式假设和人工审查。",
            "free": "官方未说明此类研究工作流是否有额外免费额度、地区资格、期限或用量上限。",
            "category": "Claude 科研应用更新",
            "source": {
              "name": "Anthropic 官方研究文章",
              "published": "2026-12-21",
              "url": "https://www.anthropic.com/research/will-claude-discover-dark-matter"
            }
          },
          {
            "event": "Anthropic 更新 Claude 的宪法",
            "summary": "Anthropic 更新 Claude constitution，重新说明模型应具备的价值观、行为边界和在冲突规则中的优先顺序，为公开透明的训练与安全治理提供新版依据。",
            "howTo": "在 claude.ai 使用 Claude 时，可先阅读官方宪法了解哪些行为和安全原则可能影响拒绝、解释或高风险请求的处理；开发者也应在系统提示与应用逻辑中明确可验证的使用边界。",
            "impact": "学生和开发者可据此理解 Claude 对敏感请求、事实核验和不确定性的处理方式，并在课程作业、模型评测或应用设计中预设人工复核步骤。",
            "free": "官方未说明宪法更新是否影响免费额度、地区、可用模型或现有账号期限。",
            "category": "Claude 安全与行为更新",
            "source": {
              "name": "Anthropic 官方公告",
              "published": "2026-12-20",
              "url": "https://www.anthropic.com/news/updating-claudes-constitution"
            }
          }
        ],
        "deals": [
          {
            "event": "ChatGPT Free 日常免费使用",
            "summary": "OpenAI 提供无需订阅的 ChatGPT Free 网页、iOS 和 Android入口，可用于文本、上传、图像、语音和有限工具调用。",
            "howTo": "访问 chatgpt.com 或官方 App 注册并登录，选择 Free；发起任务前查看页面实时显示的模型、工具和用量提示。",
            "impact": "适合英文改写、阅读提纲、代码解释、题目复盘和小型原型；处理隐私材料前应先确认账号与数据设置。",
            "free": "官方标注月费为0美元；精确配额、地区、入口和功能期限官方未统一说明。",
            "category": "长期免费网页/App",
            "source": {
              "name": "OpenAI ChatGPT 官方定价",
              "published": "官方未说明",
              "url": "https://chatgpt.com/pricing/"
            }
          },
          {
            "event": "Claude Free 免费账号",
            "summary": "Anthropic Claude 提供 Free 免费层，可在网页、桌面和移动端进行有限聊天、文件和工具操作。",
            "howTo": "访问 claude.ai 注册或登录 Free；用量不足时可在设置和计费页面查看实时限制与升级选项。",
            "impact": "适合论文提纲、英文润色、代码解释、资料整理和快速研究；长文档或高负载任务可能更快达到用量上限。",
            "free": "官方标注0美元/月；精确配额随模型和内容变化，地区资格和截止日期官方未说明。",
            "category": "长期免费网页/App",
            "source": {
              "name": "Claude 官方定价",
              "published": "官方未说明",
              "url": "https://claude.com/pricing"
            }
          },
          {
            "event": "GitHub Copilot Free",
            "summary": "GitHub Copilot Free 为个人提供代码补全、聊天和代理入口的免费计划，无需信用卡，可在多种编辑器和 GitHub 中使用。",
            "howTo": "登录 GitHub，在 Copilot 计划页面选择 Free，再在 VS Code、JetBrains 或 GitHub 界面登录同一账号。",
            "impact": "适合课程项目、代码解释、测试草稿和小项目调试；执行远程或修改文件前应逐项审查代理操作。",
            "free": "官方标注月费0美元，并列出每月2,000次代码补全和有限聊天、代理用量；精确地区、模型及实时配额官方未统一说明。",
            "category": "长期免费网页/App",
            "source": {
              "name": "GitHub Copilot 官方定价",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Hugging Face 免费公开算力与仓库",
            "summary": "Hugging Face 免费账号可托管公开模型、数据集和部分 Spaces，并提供免费 CPU 与共享 ZeroGPU 等入口。",
            "howTo": "登录 huggingface.co，在 Spaces 中筛选免费 CPU 或 ZeroGPU Demo，或直接下载公开模型和数据集；启动前阅读项目依赖与硬件说明。",
            "impact": "适合运行课程原型、复现实验、分享数据集和演示小型模型；排队、显存和运行时长仍受实时资源限制。",
            "free": "官方列出免费 CPU Basic、免费 ZeroGPU 和公开 Hub 功能；精确配额、地区、队列规则和期限官方未说明。",
            "category": "长期免费工具与算力",
            "source": {
              "name": "Hugging Face 官方定价",
              "published": "官方未说明",
              "url": "https://huggingface.co/pricing"
            }
          },
          {
            "event": "GitHub Student Developer Pack",
            "summary": "GitHub Education 面向合格在读学生提供 Copilot、Codespaces、认证学习、云与开发工具等教育体验，需完成学生身份验证。",
            "howTo": "登录 GitHub，在 education.github.com/pack 提交在读证明并等待审核；通过后逐项领取页面中的 Experience。",
            "impact": "适合课程项目、开源协作、云环境练习、代码助理和认证考试准备；合作福利通常需在各合作方完成独立认证。",
            "free": "福利面向合格学生；具体额度、地区、期限、信用卡要求和续期官方未统一说明。",
            "category": "学生教育福利",
            "source": {
              "name": "GitHub Education 官方页面",
              "published": "官方未说明",
              "url": "https://education.github.com/pack"
            }
          },
          {
            "event": "Google Colab 免费开发环境",
            "summary": "Google Colab 提供可在浏览器中运行 Python 笔记本和免费计算资源的入口，适合课程作业、数据分析与小型模型实验。",
            "howTo": "使用 Google账号打开 colab.research.google.com，选择“New notebook”，按笔记本说明运行或连接可用运行时；下载数据和模型前先核查许可证。",
            "impact": "适合机器学习、数据可视化、论文复现和 GPU 课程练习；不适合要求稳定长时或专用资源的生产任务。",
            "free": "官方提供免费访问入口；精确 CPU/GPU 配额、地区、运行时限制和付费前提官方未统一说明。",
            "category": "长期免费工具与算力",
            "source": {
              "name": "Google Colab 官方注册页",
              "published": "官方未说明",
              "url": "https://colab.research.google.com/signup"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "Korean food is having a global moment - but is struggling at home",
            "source": "BBC",
            "published": "2026-12-26",
            "url": "https://www.bbc.com/news/articles/ck987736p3v4o",
            "readingTime": "8分钟",
            "topic": "culture and business",
            "summary": "文章以传统韩餐餐馆经营者为切入点，指出韩餐在全球因韩剧和社交媒体走红，却在韩国本土面临租金、人工、原料和顾客心理共同挤压。报道列出近四年米价上涨近20%、海苔上涨逾40%，并说明餐馆若把原料成本控制在菜价30%才能维持，相关成本现已逼近菜价的一半。接着，文章比较传统定食、日料和汉堡、外卖及社交媒体美学，论证传统餐馆正被消费习惯和效率需求重塑。结论并非文化失去吸引力，而是传统技艺、免费配菜、家族传承与现代成本结构之间出现张力；没有充足利润和劳动激励，文化价值未必能转化为可持续商业模式。",
            "reason": [
              "主题同时涉及文化传承、餐饮产业和生活方式，贴合考研英语文化、经济与社会热点。",
              "文章采用案例切入、成本数据、行业比较和经营者反思的递进结构。",
              "可练习主旨概括、细节数字、例证题、作者态度及原因与结果题。",
              "词汇涵盖culinary traditions、banchan、brutal、patronise等中等抽象表达。",
              "写作可借鉴用个体案例与行业数据共同论证文化产业的可持续性问题。"
            ],
            "vocabulary": [
              {
                "word": "culinary traditions",
                "phonetic": "/ˈkʌlɪnəri trəˈdɪʃnz/",
                "part": "n.",
                "translation": "烹饪传统"
              },
              {
                "word": "legacy",
                "phonetic": "/ˈleɡəsi/",
                "part": "n.",
                "translation": "传承；遗产"
              },
              {
                "word": "relish",
                "phonetic": "/ˈrelɪʃ/",
                "part": "v.",
                "translation": "以愉悦心情面对"
              },
              {
                "word": "ingredient",
                "phonetic": "/ɪnˈɡriːdiənt/",
                "part": "n.",
                "translation": "原料；要素"
              },
              {
                "word": "banchan",
                "phonetic": "/ˈbæntʃæn/",
                "part": "n.",
                "translation": "韩国小菜配菜"
              },
              {
                "word": "brutal",
                "phonetic": "/ˈbruːtl/",
                "part": "adj.",
                "translation": "残酷的；难以承受的"
              },
              {
                "word": "patronise",
                "phonetic": "/ˈpætrənaɪz/",
                "part": "v.",
                "translation": "光顾"
              },
              {
                "word": "Instagrammable",
                "phonetic": "/ˌɪnstəˈɡræməbl/",
                "part": "adj.",
                "translation": "适合拍照发Instagram的"
              },
              {
                "word": "pre-made",
                "phonetic": "/ˌpriːˈmeɪd/",
                "part": "adj.",
                "translation": "预制的"
              },
              {
                "word": "hand down",
                "phonetic": "/hænd daʊn/",
                "part": "phr. v.",
                "translation": "传承；传给后代"
              }
            ],
            "sentences": [
              {
                "original": "Problems piled up quickly, she says.",
                "analysis": [
                  "主干是Problems piled up quickly。",
                  "主语Problems概括租金、人工、原料等复合压力。",
                  "piled up是以堆积作喻，强调问题迅速叠加。",
                  "quickly限定变化速度。",
                  "she says插入引语，引用经营者亲身经验。"
                ],
                "translation": "她说，问题很快就堆积起来。"
              },
              {
                "original": "While tangy, spicy kimchi, colourful bibimbap rice bowls and the succulent meats of Korean barbecue have become global hits, it is a different story back home.",
                "analysis": [
                  "While引导让步状语，从海外受欢迎与本土困境形成对比。",
                  "主句it is a different story概括本土格局不同。",
                  "kimchi、bibimbap和barbecue构成并列例证。",
                  "have become global hits使用现在完成时强调全球影响。",
                  "这是文章核心对比关系，可用于转折题。"
                ],
                "translation": "虽然辛酸辣的泡菜、色彩丰富的拌饭以及多汁的韩式烤肉已成为全球热门，在韩国国内情况却截然不同。"
              },
              {
                "original": "Those that make their own are vanishing.",
                "analysis": [
                  "主干是Those are vanishing。",
                  "Those that make their own是主语中的定语从句。",
                  "that make their own指自行熬制汤底的餐馆。",
                  "vanishing表达产业退出速度。",
                  "句子与前文的成本压力形成因果和趋势结果。"
                ],
                "translation": "那些自行制作汤底的餐馆正在消失。"
              }
            ]
          },
          {
            "title": "How a Virginia auto shop owner got hooked on harvesting rainwater",
            "source": "NPR",
            "published": "2026-12-26",
            "url": "https://www.npr.org/2026/12/26/nx-s1-5860973/virginia-rainwater-capture-climate",
            "readingTime": "7分钟",
            "topic": "environment and society",
            "summary": "文章讲述弗吉尼亚一家汽修店因水管泄漏和暴雨径流问题开始收集雨水，并最终推动州立法和校园示范项目。Jarvis一家先是在店顶收集雨水、过滤消毒，再发现州内缺少明确规则，于是联合州议员推动正式规范，同时成立非营利组织推广雨水利用。报道将个人行动置于地下水减少、极端降雨与干旱交替、暴雨污染切萨皮克湾等公共问题中，说明雨水收集不仅是家庭节约措施，也可能减缓污染和提高社区韧性。全文以意外问题、技术尝试、政策缺口、立法行动和地方示范为结构，结论强调地方倡议如何把个人经验转化为公共治理实验。",
            "reason": [
              "主题涉及气候适应、地方治理与社区行动，适合考研英语环境和社会治理阅读。",
              "文章采用“个人事件—技术尝试—政策灰区—立法—示范”的因果叙事结构。",
              "可练习主旨题、人物态度、细节定位、因果题及政策行动正反面分析。",
              "词汇覆盖harvesting、diminishing groundwater、potable、storm drains等环境表达。",
              "写作可借鉴用普通人经历、公共数据和地方政策共同论证草根行动。"
            ],
            "vocabulary": [
              {
                "word": "harvesting",
                "phonetic": "/ˈhɑːvɪstɪŋ/",
                "part": "n./v.",
                "translation": "收集；采集"
              },
              {
                "word": "storm drain",
                "phonetic": "/stɔːm dreɪn/",
                "part": "n.",
                "translation": "雨水排水管"
              },
              {
                "word": "diminishing groundwater",
                "phonetic": "/dɪˈmɪnɪʃɪŋ ˈɡraʊndwɔːtə(r)/",
                "part": "n. phr.",
                "translation": "日益减少的地下水"
              },
              {
                "word": "potable",
                "phonetic": "/ˈpəʊtəbl/",
                "part": "adj.",
                "translation": "可饮用的"
              },
              {
                "word": "gray area",
                "phonetic": "/ɡreɪ ˈeəriə/",
                "part": "n.",
                "translation": "灰色地带；无明确规则"
              },
              {
                "word": "algae",
                "phonetic": "/ˈældʒiː/",
                "part": "n.",
                "translation": "藻类"
              },
              {
                "word": "sustainable",
                "phonetic": "/səˈsteɪnəbl/",
                "part": "adj.",
                "translation": "可持续的"
              },
              {
                "word": "advocate",
                "phonetic": "/ˈædvəkət/",
                "part": "n./v.",
                "translation": "倡导者；倡导"
              },
              {
                "word": "resilience",
                "phonetic": "/rɪˈzɪliəns/",
                "part": "n.",
                "translation": "韧性；恢复能力"
              },
              {
                "word": "divert",
                "phonetic": "/daɪˈvɜːt/",
                "part": "v.",
                "translation": "转移；改变方向"
              }
            ],
            "sentences": [
              {
                "original": "It set him and his family on a years-long quest to expand the practice.",
                "analysis": [
                  "主干是It set them on a quest。",
                  "It指代先前的评论和对雨水收集的关注。",
                  "a years-long quest是名词性宾语补足结构。",
                  "to expand the practice是不定式，说明行动目的。",
                  "句子体现个人意外原因如何演变为长期公共倡议。"
                ],
                "translation": "这促使他和家人展开了持续多年的推广雨水收集之路。"
              },
              {
                "original": "Storing rainwater is a powerful way to keep some control as climate change makes weather more unpredictable.",
                "analysis": [
                  "主干是Storing rainwater is a powerful way。",
                  "Storing rainwater是动名词主语。",
                  "to keep some control是不定式表达作用。",
                  "as引导时间或伴随原因，连接气候变化与不确定性。",
                  "句子是全文支持雨水收集的核心论证之一。"
                ],
                "translation": "随着气候变化使天气越来越难预测，储存雨水是一种有力的掌控方式。"
              },
              {
                "original": "Each state has its own rules about rainwater harvesting, especially when it comes to drinking rainwater.",
                "analysis": [
                  "主干是Each state has its own rules。",
                  "about引出规则涉及的主题。",
                  "especially when it comes to...表示重点限定饮用水。",
                  "饮用雨水比收集雨水需要更严格处理。",
                  "句子连接技术实践与州级法规差异。"
                ],
                "translation": "每个州对雨水收集都有自己的规则，尤其涉及饮用雨水时更是如此。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-12-26",
      "status": "ready",
      "ai": {
        "intro": "今日更新聚焦 JetBrains 自动化、可编辑动画预览与金融研究能力；免费额度、地区和资格以官方实时页面为准。",
        "updates": [
          {
            "event": "GitHub Copilot for JetBrains 增强自动化与远程会话",
            "summary": "GitHub 在 Copilot for JetBrains 中增加 cron 定时触发、停止运行、远程双向会话、MCP elicitation 响应和工具请求反馈，并改善内联聊天与键盘操作体验。",
            "howTo": "安装最新版 JetBrains Copilot 插件，在 Copilot agent 的 Automations 中配置 cron trigger；远程环境允许时，可在本机或远程环境创建并恢复共享会话。",
            "impact": "学生可定时运行代码检查、测试或文档生成，并在 IDE 与远程主机间继续同一任务；执行工具调用前应先核对命令、目录和审批设置。",
            "free": "官方未说明该更新是否另增免费额度、地区资格、账号层级或期限；是否可用取决于 Copilot 计划和组织策略。",
            "category": "GitHub Copilot 更新",
            "source": {
              "name": "GitHub 官方 Changelog",
              "published": "2026-12-24",
              "url": "https://blog.github.com/changelog/2026-12-24-automations-cron-trigger-and-more-in-copilot-for-jetbrains/"
            }
          },
          {
            "event": "OpenAI 展示 GPT-Ada 的可编辑动画工作流",
            "summary": "OpenAI 的“Animating worlds”展示 GPT-Ada 为角色、环境、材质、灯光、镜头和动作编写代码，并让艺术家独立编辑场景元素以持续迭代。",
            "howTo": "访问官方演示查看作品与代码片段；只有通过 OpenAI Voyager 获选的公司或研究组织才能获得更早访问，普通学生账号暂无公开入口。",
            "impact": "学生可借鉴把创作拆成角色、环境、动作、灯光和镜头等独立模块，再用现有三维或视频工具迭代；需核验素材版权、许可和生成结果。",
            "free": "官方未说明公开可用性、费用、配额、地区或期限；演示明确说明这些能力通过 Voyager 向获选公司和研究组织提供。",
            "category": "OpenAI 创作预览",
            "source": {
              "name": "OpenAI 官方公告",
              "published": "2026-12-23",
              "url": "https://openai.com/index/animating-worlds/"
            }
          },
          {
            "event": "ChatGPT for Financial Services 新增 Astra 与金融搜索",
            "summary": "OpenAI 为金融服务版 ChatGPT 增强 GPT-6.3 Astra 的财务推理、公司筛选和财务文档搜索，并接入 LSEG 共识估值和 Grata 私企数据。",
            "howTo": "面向金融机构的产品入口需联系销售或使用客户提供的环境；在可用环境中搜索财报、研报或交易材料，并逐条核对原始披露。",
            "impact": "金融和会计方向学生可练习跨年报、电话会议纪要和估值资料的证据整理；不能把内部评测或汇总结论直接当作独立审计结果。",
            "free": "官方未说明个人免费额度、地区、试用期限或学生资格；页面要求销售联系，具体费用需以客户方案为准。",
            "category": "ChatGPT 金融能力",
            "source": {
              "name": "OpenAI 官方公告",
              "published": "2026-12-22",
              "url": "https://openai.com/index/chatgpt-financial-services-updates"
            }
          }
        ],
        "deals": [
          {
            "event": "ChatGPT Free",
            "summary": "ChatGPT 官方将 Free 标注为每月0美元，提供网页、iOS 和 Android 上的日常文本、上传、图像、语音、深度研究和 Codex 访问入口。",
            "howTo": "打开 chatgpt.com 注册或登录，选择 Free；功能页面会按实时状态显示模型或工具的限制。",
            "impact": "适合英文改写、阅读提纲、代码解释、题目复盘和小型原型；上传资料前应确认隐私与版权。",
            "free": "官方价格为0美元/月；上传、图像、语音、深度研究、Codex 和上下文均标注有限，精确配额、地区和入口官方未统一说明。",
            "category": "长期免费网页/App",
            "source": {
              "name": "OpenAI ChatGPT 官方定价",
              "published": "官方未说明",
              "url": "https://chatgpt.com/pricing/"
            }
          },
          {
            "event": "GitHub Copilot Free",
            "summary": "GitHub Copilot Free 提供每月2,000次代码补全、有限聊天与代理使用，并提供部分 Copilot Fusion 和模型入口，无需信用卡。",
            "howTo": "登录 GitHub，在 Copilot plans 选择 Free，再在 VS Code、GitHub 或支持的 IDE 中登录使用。",
            "impact": "适合课程作业、代码解释、测试草稿和小项目调试；聊天、代理和高级模型可能消耗实时 AI Credits。",
            "free": "官方标注$0且每月2,000次补全；精确聊天、代理配额、地区和组织策略以实时页面和文档为准。",
            "category": "长期免费网页/App",
            "source": {
              "name": "GitHub Copilot 官方定价",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Claude Free",
            "summary": "Anthropic Claude 官方提供免费层，支持网页、桌面和移动端聊天，以及有限的文件、搜索、记忆和代码运行能力。",
            "howTo": "在 claude.ai 登录免费账号；使用时按页面提示查看约5小时或每周的动态用量限制。",
            "impact": "适合论文提纲、英文润色、代码解释、资料整理和快速研究；高负载模型或长文档可能更快消耗周用量。",
            "free": "官方标注$0、免费供所有人使用，但精确配额随模型与内容长度动态变化；地区资格和截止日期官方未统一说明。",
            "category": "长期免费网页/App",
            "source": {
              "name": "Claude 官方定价",
              "published": "官方未说明",
              "url": "https://claude.com/pricing"
            }
          },
          {
            "event": "Hugging Face 免费计算与公共仓库",
            "summary": "Hugging Face 公开提供免费 CPU Spaces、免费 ZeroGPU 共享算力、模型与数据集托管入口，并支持通过免费账号探索开源机器学习资源。",
            "howTo": "注册账号，在 Spaces 找到免费 CPU 或 ZeroGPU Demo，或直接浏览和下载公开模型、数据集；按单个项目的运行说明启动。",
            "impact": "适合演示小型模型、运行课程原型、分享数据集、复现开源实验；实际排队、显存和运行时长受实时额度限制。",
            "free": "官方列出免费 CPU Basic、免费 ZeroGPU 和公开 Hub 功能；精确队列、地区、配额与重新分配规则官方未说明。",
            "category": "长期免费工具与算力",
            "source": {
              "name": "Hugging Face 官方定价",
              "published": "官方未说明",
              "url": "https://huggingface.co/pricing"
            }
          },
          {
            "event": "GitHub Student Developer Pack",
            "summary": "GitHub Education 面向合格在读学生提供 Copilot、Codespaces、认证学习与合作工具的教育体验，需完成学生身份验证。",
            "howTo": "登录 GitHub，在 education.github.com/pack 提交在读证明并等待审核，然后逐项领取页面中的 Experience 和合作权益。",
            "impact": "适合课程项目、开源协作、云环境练习、代码助理和认证考试准备；各合作服务仍有独立资格和额度。",
            "free": "福利面向合格学生；具体额度、地区、期限、信用卡要求和续期官方未统一说明。",
            "category": "学生教育福利",
            "source": {
              "name": "GitHub Education 官方页面",
              "published": "官方未说明",
              "url": "https://education.github.com/pack"
            }
          },
          {
            "event": "DeepSeek-V3.2 开源权重",
            "summary": "DeepSeek 官方 Hugging Face 仓库提供 DeepSeek-V3.2 权重与相关运行资料，并标注可下载用于推理、微调和研究的开源模型。",
            "howTo": "打开官方模型卡阅读许可、依赖和运行说明，再按仓库步骤下载权重或通过兼容平台运行。",
            "impact": "适合本地推理、课程原型、模型微调、离线研究和工具调用实验；需自行准备硬件并核算部署成本。",
            "free": "权重可免费下载；账号、地区、下载配额、硬件和推理费用官方未统一说明。",
            "category": "开源模型权重",
            "source": {
              "name": "Hugging Face DeepSeek 官方模型卡",
              "published": "官方未说明",
              "url": "https://huggingface.co/deepseek-ai/DeepSeek-V3.2"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "Canada's bet to make Niagara Falls the Las Vegas of the north faces long odds",
            "source": "BBC",
            "published": "2026-12-26",
            "url": "https://www.bbc.co.uk/news/articles/cw0k66dg5dn3o",
            "readingTime": "8分钟",
            "topic": "economics and tourism",
            "summary": "文章报道加拿大安大略省希望通过新建高端赌场，将尼亚加拉瀑布从白天短停景点变成可与拉斯维加斯竞争的四季旅游目的地。报道列出至少C$15亿元建设成本、C$1亿元竞标费、9.75%的博彩税，以及竞标截止日延至1月29日等具体条件。文章随后指出在线博彩正在侵蚀实体赌场收入：尼亚加拉现有赌场同比净收入下降4.6%，拉斯维加斯旅游人数也下降约7.5%，使项目面临需求和盈利双重风险。市长和专家则要求政府先开展公众咨询，因为税收已较高峰下降30%，失败可能伤及城市财政。全文通过项目愿景、投资条件、行业趋势和地方风险形成递进论证，结论是该赌注并非只取决于游客流量，也取决于税负、公共接受度和不断变化的娱乐消费。",
            "reason": [
              "主题涉及旅游投资、地方财政和在线博彩冲击，贴合考研英语经济、产业转型与公共治理命题。",
              "文章采用“愿景—成本—行业数据—地方反对—不确定结论”的清晰时间和逻辑结构。",
              "可练习数字题、因果题、主旨概括、态度推断和政府政策利弊分析。",
              "词汇覆盖anchor、foot traffic、tax burden、brick-and-mortar和seasonal cycle等行业表达。",
              "写作可借鉴以具体成本、数据和利益相关者声音支撑一个政策是否可行的论证。"
            ],
            "vocabulary": [
              {
                "word": "natural wonder",
                "phonetic": "/ˈnætʃrəl ˈwʌndə(r)/",
                "part": "n.",
                "translation": "自然奇观"
              },
              {
                "word": "destination",
                "phonetic": "/ˌdestɪˈneɪʃn/",
                "part": "n.",
                "translation": "目的地"
              },
              {
                "word": "entrance fee",
                "phonetic": "/ˈentrəns fiː/",
                "part": "n.",
                "translation": "入场费；竞标门槛费"
              },
              {
                "word": "brick-and-mortar",
                "phonetic": "/ˌbrɪk ən ˈmɔːtə(r)/",
                "part": "adj.",
                "translation": "实体店/实体场所的"
              },
              {
                "word": "tax burden",
                "phonetic": "/tæks ˈbɜːdn/",
                "part": "n.",
                "translation": "税负"
              },
              {
                "word": "anchor piece",
                "phonetic": "/ˈæŋkə piːs/",
                "part": "n.",
                "translation": "核心项目；引爆项目"
              },
              {
                "word": "seasonal cycle",
                "phonetic": "/ˈsiːzənl ˈsaɪkl/",
                "part": "n.",
                "translation": "季节性周期"
              },
              {
                "word": "foot traffic",
                "phonetic": "/fʊt ˈtræfɪk/",
                "part": "n.",
                "translation": "客流量"
              },
              {
                "word": "uphill battle",
                "phonetic": "/ˌʌphɪl ˈbætl/",
                "part": "n.",
                "translation": "艰难斗争"
              },
              {
                "word": "public consultation",
                "phonetic": "/ˌpʌblɪk ˌkɒnsəlˈteɪʃn/",
                "part": "n.",
                "translation": "公众咨询"
              }
            ],
            "sentences": [
              {
                "original": "But Doug Ford, the leader of the Canadian province of Ontario, thinks it can be even more.",
                "analysis": [
                  "句子主干是Doug Ford thinks it can be even more。",
                  "But表示转折，把景点现状与政府雄心相对照。",
                  "定语the leader of...补充Doug Ford的身份。",
                  "it指代尼亚加拉地区的旅游潜力。",
                  "even more构成发展目标的递进表达。"
                ],
                "translation": "但加拿大安大略省领导人道格·福特认为尼亚加拉瀑布还可以发挥更大潜力。"
              },
              {
                "original": "It remains to be seen if any of these big fish will bite, as online gambling eats into the profits of brick-and-mortar casinos.",
                "analysis": [
                  "主干是It remains to be seen加whether从句。",
                  "if引导的宾语从句回答是否会有投资者竞标。",
                  "big fish是形象化比喻，指大型赌场运营商。",
                  "as引导原因状语，说明实体赌场面临线上竞争。",
                  "整体形成“未确定投资意愿—线上博彩侵蚀利润”的逻辑。"
                ],
                "translation": "由于网络赌博正在蚀刻实体赌场的利润，这些大玩家是否会参与竞标仍有待观察。"
              },
              {
                "original": "The economy is very different, and people are struggling more than they used to be.",
                "analysis": [
                  "句子由and连接两个并列分句。",
                  "different为省略比较，强调经济环境发生变化。",
                  "more than they used to be构成过去与现在的对比。",
                  "这是引用证据，表达市长对项目风险的担忧。",
                  "可用于论证政策制定应考虑居民实际承受能力。"
                ],
                "translation": "如今经济状况非常不同，人们比过去承受了更大的压力。"
              }
            ]
          },
          {
            "title": "Western oil firms’ profits likely to top $200bn this year amid Iran war",
            "source": "The Guardian",
            "published": "2026-12-24",
            "url": "https://www.theguardian.com/business/2026/dec/24/western-oil-firms-profits-iran-war-oil-gas-prices",
            "readingTime": "7分钟",
            "topic": "economics and energy",
            "summary": "文章根据各公司已公布的前三季度净收入和第四季度预测，估计八家西方石油公司2026年合计利润可能达到2180亿美元，远高于2025年的1040亿美元。核心原因是伊朗战争造成的能源供给中断：布伦特原油峰值曾超过每桶138美元，全年均价约96美元，天然气和成品油价格亦显著上涨。文章逐一列出埃克森、美孚、壳牌、Equinor等公司的利润预测，并引用市场分析师说明此轮盈利可能接近2022年俄乌冲突后的高点，但更近期油价回落。结论并非简单把收益归因于通胀，而强调冲突、供应中断、商品市场和投资者预期共同塑造巨额利润；同时文章指出沙特阿美也可能获利，但因绕行霍尔木兹海峡等成本承压。全文结构是设定预测、追溯原因、比较企业、解释反向风险和展望下阶段。",
            "reason": [
              "主题属于能源、通胀、企业利润与地缘政治，适合考研英语经济与国际形势类阅读。",
              "文章采用“预测数字—产业原因—逐企比较—风险与展望”的新闻议论文结构。",
              "可练习数字对应、因果关系、主旨概括、态度推断和趋势预测题。",
              "词汇覆盖windfall、disruption、benchmark、commodity和supply and demand等经济表达。",
              "写作可借鉴用数据、第三方分析和不确定性限定共同说明复杂经济现象。"
            ],
            "vocabulary": [
              {
                "word": "profit",
                "phonetic": "/ˈprɒfɪt/",
                "part": "n.",
                "translation": "利润"
              },
              {
                "word": "windfall",
                "phonetic": "/ˈwɪndfɔːl/",
                "part": "n.",
                "translation": "意外之财；暴利"
              },
              {
                "word": "disruption",
                "phonetic": "/dɪsˈrʌpʃn/",
                "part": "n.",
                "translation": "中断；扰乱"
              },
              {
                "word": "benchmark",
                "phonetic": "/ˈbentʃmɑːk/",
                "part": "n.",
                "translation": "基准；参照指标"
              },
              {
                "word": "forecast",
                "phonetic": "/ˈfɔːkɑːst/",
                "part": "n./v.",
                "translation": "预测"
              },
              {
                "word": "net income",
                "phonetic": "/net ˈɪnkʌm/",
                "part": "n.",
                "translation": "净收入"
              },
              {
                "word": "commodity",
                "phonetic": "/kəˈmɒdəti/",
                "part": "n.",
                "translation": "商品；大宗商品"
              },
              {
                "word": "geopolitical",
                "phonetic": "/ˌdʒiːəpəˈlɪtɪkl/",
                "part": "adj.",
                "translation": "地缘政治的"
              },
              {
                "word": "de-escalation",
                "phonetic": "/diːˌeskəˈleɪʃn/",
                "part": "n.",
                "translation": "降级；缓和"
              },
              {
                "word": "supply and demand",
                "phonetic": "/səˈplaɪ ən dɪˈmɑːnd/",
                "part": "n.",
                "translation": "供求关系"
              }
            ],
            "sentences": [
              {
                "original": "The Iran war caused the most severe disruption to global energy supplies in the history of the market.",
                "analysis": [
                  "句子主干是the war caused disruption。",
                  "caused连接冲突与供给中断的因果关系。",
                  "the most severe构成最高级修饰disruption。",
                  "to global energy supplies说明受影响的具体领域。",
                  "in the history of the market限定范围并强化程度。"
                ],
                "translation": "伊朗战争造成了市场历史上对全球能源供应最严重的中断。"
              },
              {
                "original": "The near-record windfall for western oil companies was calculated using the published net income figures for the first three quarters.",
                "analysis": [
                  "主干是windfall was calculated。",
                  "near-record修饰windfall，使用限定词避免绝对表述。",
                  "for western oil companies说明受益主体。",
                  "using引导方法状语，指出数据来源和计算方式。",
                  "for the first three quarters限定核算期限。"
                ],
                "translation": "西方石油公司的近纪录意外暴利，是利用前三季度已公布的净收入数据计算得出的。"
              },
              {
                "original": "Commodity prices are notoriously difficult to predict, with supply and demand influenced by geopolitical tensions and production decisions.",
                "analysis": [
                  "句子主干是commodity prices are difficult to predict。",
                  "notoriously修饰difficult，强调长期不可预测性。",
                  "with引导独立伴随结构，说明影响因素。",
                  "supply and demand是被动影响的核心对象。",
                  "geopolitical tensions和production decisions构成并列修饰语。"
                ],
                "translation": "大宗商品价格 notoriously 难以预测，因为供需会受到地缘政治紧张局势和生产决策的影响。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-12-25",
      "status": "ready",
      "ai": {
        "intro": "今日更新聚焦 JetBrains、Gemini 与可编辑动画预览；免费额度、地区、资格和限额以官方实时页面为准。",
        "updates": [
          {
            "event": "GitHub Copilot for JetBrains 增加自动化 cron 触发和远程会话能力",
            "summary": "GitHub 为 JetBrains 插件带来内联聊天接续、自动化 cron 定时触发、停止运行、双向远程会话和 MCP elicitation 响应等变化，并改进代理请求复核与快捷键体验。",
            "howTo": "在 JetBrains 安装最新版 GitHub Copilot 插件；在 Copilot agent 的自动化预览中设置 cron 触发，在远程环境允许的情况下可从任一端创建会话。",
            "impact": "学生可定时运行代码检查、文档生成或测试任务，并在 IDE 与远程服务器之间继续同一段代理会话；审批工具调用前应先核对命令和目录权限。",
            "free": "官方未说明 JetBrains 插件更新是否包含额外免费额度、地区资格、账号层级或期限；是否可用取决于 Copilot 计划和组织策略。",
            "category": "GitHub Copilot 更新",
            "source": {
              "name": "GitHub 官方 Changelog",
              "published": "2026-12-24",
              "url": "https://blog.github.com/changelog/2026-12-24-automations-cron-trigger-and-more-in-copilot-for-jetbrains/"
            }
          },
          {
            "event": "OpenAI 展示通过对话生成并精修可编辑动画",
            "summary": "OpenAI 的“Animating worlds”展示 GPT-Ada 如何用代码和专业 3D 工具生成角色、环境、灯光、镜头，并允许通过对话或手工继续精修独立场景元素。",
            "howTo": "访问 OpenAI 官方“Animating worlds”页面查看研究演示；OpenAI Voyager 仅面向获选公司和研究机构，普通用户不能据此假定已有公开入口。",
            "impact": "学生可把复杂作业拆成环境、角色、动作、灯光和镜头等可单独修改的步骤，用现有课件或视频工具迭代，仍需核验版权、素材许可和输出质量。",
            "free": "官方未说明公开可用性、费用、配额、地区或期限；展示能力通过 Voyager 向少数获选公司和研究组织提供早期访问。",
            "category": "OpenAI 创作工具预览",
            "source": {
              "name": "OpenAI 官方公告",
              "published": "2026-12-23",
              "url": "https://openai.com/index/animating-worlds/"
            }
          },
          {
            "event": "Google 发布 Gemini Helium 高频工作负载模型",
            "summary": "Gemini Helium 面向高频、并行子代理和复杂日常任务，官方称其在多步工作流与编码场景中兼顾速度和效率，并以较低成本运行。",
            "howTo": "在 Gemini API、Google AI Studio、Antigravity、Gemini app、Gemini for business 或符合资格的 AI Mode 中选择 Helium；具体模型名称和入口以各产品页面实时显示为准。",
            "impact": "适合拆分代码排查、文档交叉核验、批量数据处理和长上下文文件研究；学生应验证结果并保留引用来源，不应将官方内部评测直接当作独立第三方基准结论。",
            "free": "官方公布 API 输入价每百万 tokens 1.50美元、输出价7.50美元，并提供部分产品入口；免费额度、地区、订阅资格和配额官方未统一说明。",
            "category": "Gemini 模型更新",
            "source": {
              "name": "Google DeepMind 官方博客",
              "published": "2026-12-18",
              "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"
            }
          }
        ],
        "deals": [
          {
            "event": "ChatGPT Free",
            "summary": "ChatGPT Free 套餐标注每月0美元，提供网页、iOS 和 Android 上的日常文本能力，以及有限的上传、图像、语音、深度研究和 Codex 访问。",
            "howTo": "在 chatgpt.com 注册或登录，选择 Free 套餐；需要时在功能上会看到有限访问或升降带宽提示。",
            "impact": "适合英文改写、阅读提纲、代码解释、题目复盘和小型项目原型；上传资料前应确认隐私和版权。",
            "free": "官方价格为0美元/月；上传、图像、语音、深度研究、Codex 和上下文均标注有限，精确配额、地区和模型入口官方未统一说明。",
            "category": "长期免费网页/App",
            "source": {
              "name": "OpenAI ChatGPT 官方定价",
              "published": "官方未说明",
              "url": "https://chatgpt.com/pricing/"
            }
          },
          {
            "event": "GitHub Copilot Free",
            "summary": "GitHub Copilot Free 提供每月2,000次代码补全，并可访问部分聊天、模型与 Copilot Fusion Standard，且无需信用卡。",
            "howTo": "登录 GitHub，在 Copilot 计划页选择 Free，再在 VS Code、GitHub 或支持的 IDE 中登录使用。",
            "impact": "适合课程作业、代码解释、测试草稿和小型项目调试；可在计费文档中检查聊天或代理是否消耗 AI Credits。",
            "free": "官方标注$0且每月2,000次补全；具体聊天、代理和地区限制以实时套餐页及组织策略为准。",
            "category": "长期免费网页/App",
            "source": {
              "name": "GitHub Copilot 官方定价",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Gemini API Free tier",
            "summary": "Google AI Studio 的 Gemini API Free tier 允许在未付费项目中按活跃限额调用模型，并在页面实时展示 RPM、TPM 和 RPD。",
            "howTo": "在 Google AI Studio 创建项目和 API Key，按官方 REST 或 SDK 文档调用；超限时等待或降低请求频率和上下文长度。",
            "impact": "适合文献摘要、翻译、问答原型、批量文本处理和小规模图像实验。",
            "free": "有 Free tier，但各模型 RPM、TPM、RPD 与账户资格以当前 AI Studio 限额为准；部分预览模型配额更低，地区官方未统一说明。",
            "category": "API 免费层",
            "source": {
              "name": "Google Gemini API 官方限额文档",
              "published": "官方未说明",
              "url": "https://aistudio.google.com/docs/rate-limits"
            }
          },
          {
            "event": "GitHub Student Developer Pack",
            "summary": "GitHub Education 面向合格学生提供工具、云资源、课程和 GitHub Copilot 等合作权益，需通过在读资格验证。",
            "howTo": "用 GitHub 账号提交在读证明并等待审核，然后逐项领取 Student Developer Pack 中的权益。",
            "impact": "适合课程项目、开源协作、部署练习和开发工具试用；每项服务可能有独立资格、额度和续期规则。",
            "free": "资格面向学生；具体额度、地区、期限、信用卡要求和续期以各合作方及审核结果为准，官方未统一说明。",
            "category": "学生教育福利",
            "source": {
              "name": "GitHub Education 官方页面",
              "published": "官方未说明",
              "url": "https://education.github.com/pack"
            }
          },
          {
            "event": "DeepSeek-V3.2 模型权重",
            "summary": "DeepSeek 官方 Hugging Face 仓库提供 DeepSeek-V3.2 权重与运行代码，并标注 MIT License，可下载用于本地推理或微调。",
            "howTo": "打开官方模型卡阅读许可、依赖和运行说明，再按仓库步骤下载权重或在兼容平台运行。",
            "impact": "适合本地推理、课程原型、模型微调、离线研究和工具调用实验；需自行准备并核算硬件成本。",
            "free": "权重和MIT许可免费可用；账号、地区、下载配额、硬件与推理费用官方未说明。",
            "category": "开源模型权重",
            "source": {
              "name": "Hugging Face DeepSeek 官方模型卡",
              "published": "官方未说明",
              "url": "https://huggingface.co/deepseek-ai/DeepSeek-V3.2"
            }
          },
          {
            "event": "Gemini Notebook",
            "summary": "Google 的 Gemini Notebook 是由来源资料驱动的研究与学习工具，可生成摘要、报告、闪卡、测验、音频和视频概览，并保留现有 NotebookLM 笔记。",
            "howTo": "在 notebook.google.com 上传或连接可信来源，再提问、生成报告、闪卡、测验或 Audio Overview。",
            "impact": "适合拆解论文材料、制作复习卡片、校对论点来源和生成课程讲解；仍需逐条核对答案与原始资料。",
            "free": "官方页面未说明精确免费额度、地区限制、账号要求或付费上限，官方未说明。",
            "category": "长期免费网页/App",
            "source": {
              "name": "Google Gemini Notebook 官方页面",
              "published": "官方未说明",
              "url": "https://notebooklm.google/"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "Trump administration blocked from deporting Somali immigrants admitted as refugees",
            "source": "The Guardian",
            "published": "2026-12-23",
            "url": "https://www.theguardian.com/us-news/2026/dec/23/judge-blocks-somali-refugee-deportations-trump",
            "readingTime": "7分钟",
            "topic": "society and law",
            "summary": "文章报道美国联邦法官暂时阻止政府将超过4400名已获身份但尚未取得永久居留的索马里难民列入可遣返范围。报道先交代法院冻结措施至1月8日，随后说明此前政府要求难民在2月15日前离境或面对遣返，并指出自愿离境者可获3000美元及机票。文章的核心在于法律争议：国土安全部和国务院以国家安全及外交政策为由支持政策，三家维权组织则诉请法院认定该指令违反正当程序和平等保护。报道最后引用难民维权者的立场，强调剥夺保护可能制造先例，并解释难民在入境一年后申请绿卡的难度已提高。整体结构先陈述司法暂缓措施，再呈现行政决定、法律诉求和对公民权利的影响。",
            "reason": [
              "主题属于移民、难民权利与司法审查，贴合考研英语社会治理、法治与人权类议题。",
              "文章采用“法院决定—行政措施—政府理由—诉讼争议—受影响群体”的递进结构，便于练习结构识别。",
              "可练习主旨概括、数字题、法律细节题、态度推断和原因结果题。",
              "词汇涵盖temporarily、deport、refugee、due process、equal protection和precedent等抽象法律词汇。",
              "写作可借鉴“先陈述争议，再列政府理由、反对理由及潜在制度影响”的双边论证。"
            ],
            "vocabulary": [
              {
                "word": "temporarily",
                "phonetic": "/ˈtempərəri/",
                "part": "adv.",
                "translation": "暂时地"
              },
              {
                "word": "deport",
                "phonetic": "/dɪˈpɔːt/",
                "part": "v.",
                "translation": "遣返；驱逐出境"
              },
              {
                "word": "refugee",
                "phonetic": "/ˌrefjuˈdʒiː/",
                "part": "n.",
                "translation": "难民"
              },
              {
                "word": "directive",
                "phonetic": "/dəˈrektɪv/",
                "part": "n.",
                "translation": "指令；命令"
              },
              {
                "word": "due process",
                "phonetic": "/ˌdjuː ˈprəʊses/",
                "part": "n.",
                "translation": "正当程序"
              },
              {
                "word": "equal protection",
                "phonetic": "/ˈiːkwəl prəˈtekʃn/",
                "part": "n.",
                "translation": "平等保护"
              },
              {
                "word": "precedent",
                "phonetic": "/ˈpresɪdənt/",
                "part": "n.",
                "translation": "先例"
              },
              {
                "word": "persecution",
                "phonetic": "/ˌpɜːsɪˈkjuːʃn/",
                "part": "n.",
                "translation": "迫害"
              },
              {
                "word": "advocacy",
                "phonetic": "/ˈædvəkəsi/",
                "part": "n.",
                "translation": "倡导；辩护"
              },
              {
                "word": "immigrant",
                "phonetic": "/ˈɪmɪgrənt/",
                "part": "n.",
                "translation": "移民"
              }
            ],
            "sentences": [
              {
                "original": "A US federal judge has temporarily blocked the Trump administration from making more than 4,400 Somali immigrants who were admitted as refugees subject to deportation.",
                "analysis": [
                  "句子主干是a judge has blocked the administration。",
                  "temporarily修饰blocked，表示司法措施的暂时性。",
                  "from making ... subject to deportation构成make某事受到遣返的被动含义。",
                  "who were admitted as refugees是定语从句限定immigrants。",
                  "可用于表达司法介入、政策暂停和人群规模。"
                ],
                "translation": "一名美国联邦法官已暂时阻止特朗普政府将4400多名以难民身份入境的索马里移民置于可遣返状态。"
              },
              {
                "original": "In an order issued on Wednesday, US district Judge Myong Joun in Boston halted the move until 8 January while he considers a legal challenge.",
                "analysis": [
                  "句子主干是Judge Joun halted the move。",
                  "until引出时间限制，while引导同时进行的审查过程。",
                  "order issued on Wednesday是过去分词短语作前置修饰。",
                  "halted与temporarily blocked形成同义复现。",
                  "可提取“until ... while...”这一法律文本结构。"
                ],
                "translation": "在周三发布的一项命令中，波士顿的美国地方法官米永·朱恩暂停这项措施至1月8日，同时审议法律挑战。"
              },
              {
                "original": "Refugee status is a promise the United States makes to people who have survived persecution.",
                "analysis": [
                  "句子主干是refugee status is a promise。",
                  "the United States makes是省略关系代词that的定语从句。",
                  "people who have survived persecution说明难民的身份背景。",
                  "该句通过隐喻“promise”强化法律承诺和道德责任。",
                  "可用于写作中把政策选择与承诺、信任及合法性联系起来。"
                ],
                "translation": "难民身份是美国向历经迫害的人所作出的承诺。"
              }
            ]
          },
          {
            "title": "Why TV prices are beating inflation",
            "source": "BBC",
            "published": "2026-12-23",
            "url": "https://www.bbc.co.uk/news/articles/cw0740mk59ydo",
            "readingTime": "8分钟",
            "topic": "economics and business",
            "summary": "BBC报道电视为何在通胀上升时反而变得更便宜：2021至2025年间全球电视均价下降18%，同期平均屏幕尺寸增加8%。文章先以零售商和市场数据说明电视价格整体逆势下跌，再分析制造商规模化生产、中国品牌投入、组件提前采购以及电视作为品牌入口的商业逻辑。报道同样指出，电视行业不再主要依靠硬件一次性销售，而是通过广告和用户数据获得长期收入，因此较低硬件售价可能伴随隐私与数据采集代价。文章从价格、成本、技术、市场策略和消费者数据五个层面解释现象，结论是电视价格受供应链和市场结构共同影响，未来未必继续低于通胀。",
            "reason": [
              "主题属于消费品价格、通胀、制造业与商业模式，贴合考研英语经济和商业议题。",
              "文章先提出反常现象，再从数据、成本、供应链和商业模式分层解释，适合考查因果结构。",
              "可练习主旨概括、数字表述、原因排序、商业新模式和隐私代价的态度判断。",
              "词汇涵盖inflation、commodity、margin、streamline、subsidize和data collection等考试常用词。",
              "写作可借鉴“现象—数据—多重原因—隐藏代价—趋势判断”的完整论证结构。"
            ],
            "vocabulary": [
              {
                "word": "inflation",
                "phonetic": "/ɪnˈfleɪʃn/",
                "part": "n.",
                "translation": "通货膨胀"
              },
              {
                "word": "commoditised",
                "phonetic": "/kəˈmɒdɪtaɪzd/",
                "part": "adj.",
                "translation": "商品化的；高度标准化的"
              },
              {
                "word": "margin",
                "phonetic": "/ˈmɑːdʒɪn/",
                "part": "n.",
                "translation": "利润率；余地"
              },
              {
                "word": "streamline",
                "phonetic": "/ˈstriːmlaɪn/",
                "part": "v.",
                "translation": "使流程更高效；精简"
              },
              {
                "word": "component",
                "phonetic": "/kəmˈpəʊnənt/",
                "part": "n.",
                "translation": "组成部分；零部件"
              },
              {
                "word": "anticipate",
                "phonetic": "/ænˈtɪsɪpeɪt/",
                "part": "v.",
                "translation": "预期；预见"
              },
              {
                "word": "targeted advertising",
                "phonetic": "/ˈtɑːgɪtɪd ˈædvətaɪzɪŋ/",
                "part": "n.",
                "translation": "定向广告"
              },
              {
                "word": "data collection",
                "phonetic": "/ˈdeɪtə kəˈlekʃn/",
                "part": "n.",
                "translation": "数据收集"
              },
              {
                "word": "regulation",
                "phonetic": "/ˌregjuˈleɪʃn/",
                "part": "n.",
                "translation": "法规；监管"
              },
              {
                "word": "subsidize",
                "phonetic": "/ˈsʌbsɪdaɪz/",
                "part": "v.",
                "translation": "补贴；资助"
              }
            ],
            "sentences": [
              {
                "original": "Globally, TV prices fell by 18% on average between 2021 and 2025, says Matthew Rubin, research manager for TV Set Research at Omdia.",
                "analysis": [
                  "句子主干是TV prices fell by 18%。",
                  "Globally是范围状语，限定统计区域。",
                  "on average表示平均值，不代表所有型号。",
                  "says后接来源，体现报道中来源标注。",
                  "可用于比较时段内数字变化的正式写作。"
                ],
                "translation": "Omdia电视研究部门的研究经理马修·鲁宾表示，2021至2025年间，全球电视均价平均下降了18%。"
              },
              {
                "original": "The TV business model has changed over time, with companies increasingly making money by gathering data on your viewing habits, rather than solely via the sale of the TV unit.",
                "analysis": [
                  "句子主干是the business model has changed。",
                  "with引导伴随状语，说明收入来源变化。",
                  "increasingly和over time共同强调长期趋势。",
                  "rather than表示对销售模式的替代或补充。",
                  "可用于分析平台经济或数字化商业模式。"
                ],
                "translation": "电视的商业模式随时间发生了变化，企业越来越多地通过收集观众观看习惯的数据赚钱，而不再只靠电视机本身的销售收入。"
              },
              {
                "original": "Nobody actually reads this stuff.",
                "analysis": [
                  "句子主干是Nobody reads this stuff，强调条款阅读人数极少。",
                  "actually增强反讽和对现实的批评。",
                  "this stuff指前文的隐私和条款内容。",
                  "短句在大段说明后形成尖锐结论。",
                  "可用于写作中通过简短口语句强化批判。"
                ],
                "translation": "实际上没人真正会读这些条款。"
              }
            ]
          }
        ]
      }
    }
  ]
};
