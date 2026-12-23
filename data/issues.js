window.BRIEFING_DATA = {
  "updatedAt": "2026-12-23T11:12:43+08:00",
  "issues": [
    {
      "date": "2026-12-23",
      "status": "ready",
      "ai": {
        "intro": "今日更新聚焦 Claude 5.6、GPT-Ada 私有预览和 GPT-Live 全双工视频；所有免费额度、地区与资格仍以官方页面实时口径为准。",
        "updates": [
          {
            "event": "Claude Opus 5.6 与 Sonnet 5.6 在 GitHub Copilot 上线",
            "summary": "Anthropic 的 Claude Opus 5.6 与 Sonnet 5.6 进入 GitHub Copilot 模型选择器；官方定位分别为复杂 Agent 编码、长任务和高频日常工作。",
            "howTo": "在受支持 Copilot 计划的模型选择器中选择 Claude Opus 5.6 或 Sonnet 5.6；可在 VS Code、Copilot CLI、github.com 等支持表面使用，未显示时请检查组织策略和灰度状态。",
            "impact": "学生可用 Sonnet 5.6处理日常代码审查、文档和小型项目，用 Opus 5.6尝试跨文件重构或多步排障；提交前仍需运行测试并复核敏感信息。",
            "free": "官方说明 Opus 5.6面向 Copilot Pro+、Max、Business 和 Enterprise，Sonnet 5.6面向 Pro、Pro+、Max、Business 和 Enterprise；具体额度、地区和计费官方未统一说明。",
            "category": "Claude / GitHub Copilot 更新",
            "source": {
              "name": "GitHub 官方 Changelog",
              "published": "2026-12-21",
              "url": "https://blog.github.com/changelog/2026-12-21-claude-opus-5-6-and-claude-sonnet-5-6-in-github-copilot/"
            }
          },
          {
            "event": "OpenAI GPT-Ada 开启 GitHub Copilot 私有预览",
            "summary": "OpenAI 的 GPT-Ada 向少量 Copilot Business 和 Enterprise组织开放私有预览，目标是处理复杂、长周期编码任务，并协调多个 Agent。",
            "howTo": "仅受邀组织可在 Copilot 模型选择器中选择 GPT-Ada；管理员需启用相应模型策略，组织可通过 GitHub 客户渠道申请评估。",
            "impact": "适合课程或实验室项目中的大型仓库排障、跨文件重构和多步验证；私人预览不保证个人可用，也不应上传未获授权的代码或密钥。",
            "free": "仅面向选定的 Copilot Business 和 Enterprise组织；配额、地区、费用、期限和申请资格官方未说明。",
            "category": "OpenAI / GitHub Copilot 更新",
            "source": {
              "name": "GitHub 官方 Changelog",
              "published": "2026-12-21",
              "url": "https://blog.github.com/changelog/2026-12-21-gpt-ada-is-now-in-private-preview-for-github-copilot/"
            }
          },
          {
            "event": "OpenAI GPT-Live-1.2 支持全双工视频",
            "summary": "OpenAI 将 GPT-Live-1.2 在 ChatGPT 与 API 中扩展为能同时听取语音、观看共享画面并实时回应的全双工视频体验。",
            "howTo": "在提供 GPT-Live-1.2 的 ChatGPT 界面开启语音与共享视频，或按 OpenAI API 文档接入兼容实时会话；开始前确认账号套餐、地区和内容权限。",
            "impact": "学生可实时展示手写推导、编程界面或实验步骤并请模型指出问题；涉及考试资料、个人信息或受版权保护内容时应先检查使用规则。",
            "free": "官方未说明哪些 ChatGPT或API套餐免费、地区是否开放、并发和时长配额，以及超额计费方式。",
            "category": "OpenAI 实时多模态更新",
            "source": {
              "name": "OpenAI 官方公告",
              "published": "2026-12-18",
              "url": "https://openai.com/index/introducing-gpt-live-1-2"
            }
          }
        ],
        "deals": [
          {
            "event": "GitHub Copilot Free 每月 2,000 次补全",
            "summary": "GitHub Copilot Free 提供每月代码补全和基础模型入口，不要求信用卡。",
            "howTo": "注册 GitHub 后在 Copilot 套餐页选择 Free，并在支持的编辑器或 github.com中查看用量。",
            "impact": "适合课程作业、小型项目补全、代码解释和基础调试。",
            "free": "官方明确标注 $0/月、每月 2,000 次补全且无需信用卡；聊天、Agent配额和地区官方未统一说明。",
            "category": "长期免费网页工具",
            "source": {
              "name": "GitHub Copilot 官方定价",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Gemini API Free 层按项目限流",
            "summary": "Google AI Studio提供 Gemini API Free层，项目可按模型查看 RPM、TPM和RPD等实时限额。",
            "howTo": "在 Google AI Studio创建项目和API Key，再按官方 REST 或 SDK 文档调用；遇429时降低并发并遵守重置时间。",
            "impact": "适合文献摘要、翻译、问答原型和小规模图像任务。",
            "free": "提供 Free层；具体 RPM、TPM、RPD、地区和重置规则以 AI Studio实时限额为准，官方未给固定总额度。",
            "category": "API 免费层",
            "source": {
              "name": "Google Gemini API 官方限额文档",
              "published": "官方未说明",
              "url": "https://ai.google.dev/gemini-api/docs/rate-limits"
            }
          },
          {
            "event": "GitHub Student Developer Pack",
            "summary": "GitHub Education面向在读学生提供Student Developer Pack，可领取GitHub和合作伙伴资源。",
            "howTo": "在 GitHub Education提交在读证明并通过审核，随后逐项领取Pack中的权益并阅读合作方条件。",
            "impact": "适合课程项目、部署练习、开源协作和开发工具试用。",
            "free": "资格面向学生；单项额度、地区、期限、信用卡要求和续期官方未统一说明。",
            "category": "学生教育福利",
            "source": {
              "name": "GitHub Education 官方页面",
              "published": "官方未说明",
              "url": "https://education.github.com/pack"
            }
          },
          {
            "event": "DeepSeek-V3.2 模型权重可下载",
            "summary": "DeepSeek官方在Hugging Face发布DeepSeek-V3.2模型仓库，模型卡标注MIT License。",
            "howTo": "打开官方模型卡阅读许可、依赖和运行说明，再按仓库步骤下载权重或在兼容平台运行。",
            "impact": "适合本地推理、课程原型、模型微调实验和离线研究。",
            "free": "权重和MIT License可下载；账号资格、地区、下载配额、硬件成本和推理费用官方未说明。",
            "category": "开源模型权重",
            "source": {
              "name": "Hugging Face DeepSeek 官方模型卡",
              "published": "官方未说明",
              "url": "https://huggingface.co/deepseek-ai/DeepSeek-V3.2"
            }
          },
          {
            "event": "Microsoft Copilot 网页与移动入口",
            "summary": "Microsoft Copilot提供网页、桌面和移动入口，可进行聊天、搜索和内容整理。",
            "howTo": "访问 copilot.microsoft.com或下载官方应用并登录，选择聊天、搜索或创作功能。",
            "impact": "适合中英文提纲、资料归纳、写作练习和日常问答。",
            "free": "官方未说明固定免费额度、账号要求、地区限制、配额和付费功能边界。",
            "category": "长期免费网页工具",
            "source": {
              "name": "Microsoft Copilot 官方应用页",
              "published": "官方未说明",
              "url": "https://copilot.microsoft.com/"
            }
          },
          {
            "event": "OpenAI ChatGPT 金融服务试用与模型页面",
            "summary": "OpenAI 官方页面展示 ChatGPT 金融服务的 GPT-6.3 Astra能力，包括金融推理、搜索和公司筛选工具。",
            "howTo": "访问官方产品页核对是否在所在ChatGPT入口或企业方案中提供，再按页面指引申请或试用。",
            "impact": "适合经济、金融或商业课题的案例资料整理和公司对比；仍需核对实时财务数据和来源。",
            "free": "官方未说明免费使用、个人账号资格、地区、配额、试用期限或企业收费。",
            "category": "限时或地区限定试用",
            "source": {
              "name": "OpenAI 官方产品公告",
              "published": "2026-12-22",
              "url": "https://openai.com/index/chatgpt-financial-services-updates"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "Chile charges Anglo American executives over copper mine river spill",
            "source": "The Guardian",
            "published": "2026-12-23",
            "url": "https://www.theguardian.com/business/2026/dec/23/chile-charges-anglo-american-executives-over-copper-mine-spill",
            "readingTime": "8分钟",
            "topic": "environment and business",
            "summary": "文章报道智利当局对Anglo American Sur及其高管启动环境刑事调查，并以一次矿井排放污染Santiago Mapocho河为核心事件。报道先交代公司面临停产和危机公关，再呈现公司对安第斯积雪与突变融雪的解释；随后说明河流污染、行政停产和高管赴智利谈判构成复杂的责任链。文章并未直接把雪融解释定性为唯一原因，而是把企业解释放在监管调查与居民公共利益的背景中审视，主旨在于企业事故责任既取决于技术排放数据，也取决于透明披露、政府处置和社区赔偿。",
            "reason": [
              "主题属于环境治理、企业责任与跨国商业，贴合考研英语中“经济发展与环境代价”的议题。",
              "文章先陈述指控，再呈现企业解释、行政措施与公关回应，适合考查立场、证据和因果层次。",
              "可练习主旨概括、公司责任推断、企业解释可信度、法律与环境政策等细节题。",
              "词汇涉及spill、executive、discharge、alleged、pollution、comprehensive等，可训练名词化和被动语态。",
              "写作可借鉴“先陈述事件，再平衡双方解释，最后强调透明监管”的论证结构。"
            ],
            "vocabulary": [
              {
                "word": "executive",
                "phonetic": "/ɪgˈzekjətɪv/",
                "part": "n.",
                "translation": "高管；主管"
              },
              {
                "word": "alleged",
                "phonetic": "/əˈledʒd/",
                "part": "adj.",
                "translation": "据称的；被指控的"
              },
              {
                "word": "comprehensive",
                "phonetic": "/ˌkɒmprɪˈhensɪv/",
                "part": "adj.",
                "translation": "全面的；综合的"
              },
              {
                "word": "pollution",
                "phonetic": "/pəˈluːʃn/",
                "part": "n.",
                "translation": "污染"
              },
              {
                "word": "discharge",
                "phonetic": "/ˈdɪstʃɑːdʒ/",
                "part": "n./v.",
                "translation": "排放；排出"
              },
              {
                "word": "crisis",
                "phonetic": "/ˈkraɪsɪs/",
                "part": "n.",
                "translation": "危机"
              },
              {
                "word": "regulation",
                "phonetic": "/ˌregjuˈleɪʃn/",
                "part": "n.",
                "translation": "监管；规章"
              },
              {
                "word": "accountability",
                "phonetic": "/əˌkaʊntəˈbɪləti/",
                "part": "n.",
                "translation": "问责制；责任"
              },
              {
                "word": "transparency",
                "phonetic": "/trænsˈpærənsi/",
                "part": "n.",
                "translation": "透明度"
              },
              {
                "word": "remedy",
                "phonetic": "/ˈremədi/",
                "part": "n./v.",
                "translation": "补救；补救措施"
              }
            ],
            "sentences": [
              {
                "original": "Authorities in Chile say they have launched a comprehensive legal offensive against Anglo American Sur and its executives for alleged environmental crimes.",
                "analysis": [
                  "主干是 authorities say they have launched an offensive。",
                  "comprehensive修饰legal offensive，强调行动范围和强度。",
                  "against引出起诉对象：公司及其高管。",
                  "for alleged environmental crimes表明指控尚需由调查和法律程序确认。",
                  "句子以官方行动为核心，突出新闻的责任争议。"
                ],
                "translation": "智利当局表示，他们已对Anglo American Sur及其高管展开全面的法律行动，指控其涉嫌环境犯罪。"
              },
              {
                "original": "Anglo American has blamed the river pollution on an unusual build-up of snow in the Andes followed by a sudden thaw.",
                "analysis": [
                  "主干是 Anglo American has blamed the river pollution on...。",
                  "on引出公司归因的对象。",
                  "an unusual build-up of snow是环境原因主语成分。",
                  "followed by a sudden thaw是过去分词短语修饰积雪后续过程。",
                  "句子体现企业解释，但未证明该解释具有充分因果性。"
                ],
                "translation": "Anglo American将河流污染归因于安第斯地区异常积雪，随后又突然融化。"
              },
              {
                "original": "The British firm’s head Duncan Wanblad arrived Tuesday in Chile for talks with the government over the crisis.",
                "analysis": [
                  "主干是 Duncan Wanblad arrived in Chile for talks。",
                  "The British firm’s head是人物身份说明。",
                  "for talks with the government明确危机协商对象。",
                  "over the crisis限定商讨事项和语境。",
                  "句子表明企业已从被调查方转为主动参与危机处置。"
                ],
                "translation": "这家英国公司的负责人邓肯·万布拉德星期二抵达智利，与政府就危机展开讨论。"
              }
            ]
          },
          {
            "title": "CDC releases a measles-response plan, but it's short on specifics",
            "source": "NPR",
            "published": "2026-12-22",
            "url": "https://www.npr.org/2026/12/22/nx-s1-6088934/cdc-releases-a-measles-response-plan-but-its-short-on-specifics",
            "readingTime": "9分钟",
            "topic": "health",
            "summary": "NPR报道美国疾控中心公布阻止麻疹持续传播的框架，但没有说明具体实施步骤、资金、负责人、时间表或衡量指标。文章交代美国刚失去消除持续性麻疹传播的状态，并指出麻疹此后已有近两年持续上升；随后介绍计划以准备、社区信任、疫苗接种、监测和境外传播防控为总体方向。专家被引为批评来源，强调“承认问题”与“形成可执行计划”之间存在明显差距。结论并非否定计划框架，而是指出公共卫生政策只有明确责任主体、预算、期限和绩效指标后才能形成可检查的行动。",
            "reason": [
              "主题属于公共健康、疫苗政策与政府执行力，适合考研英语健康及公共治理类阅读。",
              "文章采用政策公布、背景数据、专家评价和执行建议的递进结构。",
              "可考查主旨、政策缺口、专家态度、数据时效及未来实施细节等问题。",
              "词汇涉及outlines、specifics、preparedness、bolster、transmission、accountability等。",
              "写作可借鉴在政策框架与具体执行之间划分界限，避免把口号当作成果。"
            ],
            "vocabulary": [
              {
                "word": "outlines",
                "phonetic": "/ˈaʊtlaɪnz/",
                "part": "n./v.",
                "translation": "概要；概述"
              },
              {
                "word": "continual",
                "phonetic": "/kənˈtɪnjuəl/",
                "part": "adj.",
                "translation": "持续的；频繁的"
              },
              {
                "word": "preparedness",
                "phonetic": "/prɪˈpeədnəs/",
                "part": "n.",
                "translation": "应对准备；防备状态"
              },
              {
                "word": "bolster",
                "phonetic": "/ˈbəʊlstə(r)/",
                "part": "v.",
                "translation": "加强；支撑"
              },
              {
                "word": "transmission",
                "phonetic": "/trænzˈmɪʃn/",
                "part": "n.",
                "translation": "传播；传输"
              },
              {
                "word": "vaccine",
                "phonetic": "/ˈvæksiːn/",
                "part": "n.",
                "translation": "疫苗"
              },
              {
                "word": "elimination",
                "phonetic": "/ɪˌlɪməˈneɪʃn/",
                "part": "n.",
                "translation": "消除；根除"
              },
              {
                "word": "implementation",
                "phonetic": "/ˌɪmplɪmenˈteɪʃn/",
                "part": "n.",
                "translation": "实施；执行"
              },
              {
                "word": "metric",
                "phonetic": "/ˈmetrɪk/",
                "part": "n.",
                "translation": "衡量指标"
              },
              {
                "word": "accountability",
                "phonetic": "/əˌkaʊntəˈbɪləti/",
                "part": "n.",
                "translation": "问责制；责任制"
              }
            ],
            "sentences": [
              {
                "original": "Federal health officials on Tuesday released the outlines of a plan to stop the continual spread of measles in the U.S., but provided little information on specific next steps or whether there will be additional money to fund more work.",
                "analysis": [
                  "主句是 officials released the outlines。",
                  "to stop the continual spread是不定式，说明计划目标。",
                  "but provided little information形成转折，凸显内容缺口。",
                  "specific next steps、additional money是并列对象，说明执行和预算均不清。",
                  "句子同时陈述计划和批评，是标题中on specifics的正文依据。"
                ],
                "translation": "联邦卫生官员于星期二公布了阻止麻疹在美国持续传播的计划概要，但几乎没有说明具体下一步或是否会增加资金。"
              },
              {
                "original": "The CDC's plan comes a month after the country lost its status as a nation that had eliminated ongoing measles transmission.",
                "analysis": [
                  "主干是 the plan comes a month after...。",
                  "a month after引入时间先后关系。",
                  "the country lost...交代政策背景和疫情恶化。",
                  "that had eliminated ongoing measles transmission是定语从句，说明此前状态。",
                  "句子把新计划置于公共卫生地位变化之后，增强紧迫感。"
                ],
                "translation": "疾控中心的计划发布于美国失去其消除持续性麻疹传播国家地位一个月之后。"
              },
              {
                "original": "The information released Tuesday offers an overarching future strategy focused on preparedness and response, winning trust from communities, bolstering vaccination efforts, improving tracking and taking steps to help stop outbreaks outside the U.S.",
                "analysis": [
                  "主干是 the information offers a strategy。",
                  "focused on引出五个并列方向。",
                  "winning trust、bolster、improve、stop分别是语义上不同的行动目标。",
                  "outside the U.S.把防控范围从国内扩展到国际。",
                  "句子是宏观概述，解释为什么标题批评的是具体度而非方向。"
                ],
                "translation": "星期二公布的信息提出了宏观长期策略，重点包括准备和应对、赢得社区信任、加强疫苗接种、改进监测以及采取措施阻止美国境外的疫情。"
              }
            ]
          },
          {
            "title": "PM says smartphones for young children like giving them cigarettes",
            "source": "BBC News",
            "published": "2026-12-22",
            "url": "https://www.bbc.co.uk/news/articles/crkgg98k2j7eo",
            "readingTime": "7分钟",
            "topic": "education and society",
            "summary": "BBC报道英国前首相Andy Burnham提出，向小学阶段儿童提供智能手机近似于“给他们买一包香烟”，并支持政府就禁止或劝阻低龄儿童使用智能手机进行咨询。文章引用Ofcom统计说明部分低龄儿童已拥有手机，并指出接近所有儿童所用手机都是智能手机；作者又引用政客和学校领导的观点，在“借手机定位安全”和“引发校外伤害效应”之间展示争议。报道还指出新指导将仅适用于英格兰，并将与未成年人社交媒体禁令衔接。其结构重点是用类比吸引注意，再用数据、相反理由和政策范围限制来呈现一项教育与家庭议题。",
            "reason": [
              "主题属于青少年教育、家庭治理和数字生活，贴合考研英语常考的社会行为与政策议题。",
              "文章先用争议性类比，再提供数据、反方理由和政策适用范围，是典型新闻论证结构。",
              "可练习主旨概括、数据推断、作者中立性、政策适用范围及政策利弊题。",
              "词汇涉及guidance、developmental、mental health、harmful effects和ban等。",
              "写作可借鉴用数据限定夸张类比，并区分政策建议与已颁布法规。"
            ],
            "vocabulary": [
              {
                "word": "guidance",
                "phonetic": "/ˈgaɪdns/",
                "part": "n.",
                "translation": "指导；引导"
              },
              {
                "word": "primary school-aged",
                "phonetic": "/ˈpraɪməri skuːl eɪdʒd/",
                "part": "adj.",
                "translation": "适龄小学阶段的"
              },
              {
                "word": "developmental",
                "phonetic": "/dɪˌveləpˈmentl/",
                "part": "adj.",
                "translation": "发展的；与发育有关的"
              },
              {
                "word": "harmful",
                "phonetic": "/ˈhɑːmfəl/",
                "part": "adj.",
                "translation": "有害的"
              },
              {
                "word": "ban",
                "phonetic": "/bæn/",
                "part": "n./v.",
                "translation": "禁止；禁令"
              },
              {
                "word": "consult",
                "phonetic": "/kənˈsʌlt/",
                "part": "v.",
                "translation": "咨询；征询意见"
              },
              {
                "word": "acknowledge",
                "phonetic": "/əkˈnɒlɪdʒ/",
                "part": "v.",
                "translation": "承认；认可"
              },
              {
                "word": "track",
                "phonetic": "/træk/",
                "part": "v./n.",
                "translation": "跟踪；追踪"
              },
              {
                "word": "applicable",
                "phonetic": "/əˈplɪkəbl/",
                "part": "adj.",
                "translation": "适用的；可应用的"
              },
              {
                "word": "oversight",
                "phonetic": "/ˈəʊvəsaɪt/",
                "part": "n.",
                "translation": "监督；疏忽（此处为监督）"
              }
            ],
            "sentences": [
              {
                "original": "Giving a primary school-aged child a smartphone is like buying them a pack of cigarettes, Prime Minister Andy Burnham has said.",
                "analysis": [
                  "主干是 Giving a child a smartphone is like buying cigarettes。",
                  "Giving a primary school-aged child a smartphone是动名词主语。",
                  "like引导类比，强调风险和不必要性。",
                  "Prime Minister Andy Burnham has said是被动式插入表明引语来源。",
                  "句子使用强烈修辞，随后应结合数据和反方观点判断其证据强度。"
                ],
                "translation": "首相安迪·伯纳姆表示，把智能手机交给小学年龄的孩子，就像给他们买了一包香烟。"
              },
              {
                "original": "According to Ofcom, 56% of 10-year-olds have a phone, rising to 83% for 11-year-olds.",
                "analysis": [
                  "句子主干是 56% of 10-year-olds have a phone。",
                  "According to Ofcom是出处标记。",
                  "rising to 83%为现在分词短语补充年龄变化。",
                  "两个数字形成对比，说明低龄用户覆盖率随年龄快速提高。",
                  "句子提供定量证据，防止只凭个人印象讨论。"
                ],
                "translation": "据Ofcom统计，56%的10岁儿童拥有一部手机，这一比例在11岁儿童中升至83%。"
              },
              {
                "original": "He acknowledged that some parents gave their children smartphones in order to keep track of where they were.",
                "analysis": [
                  "主干是 He acknowledged that...。",
                  "that引导宾语从句，呈现家长的实际动机。",
                  "in order to keep track of where they were说明定位和安全目的。",
                  "句子承认支持方理由，体现报道的平衡结构。",
                  "主语He指代Burnham，保留人物评价与其立场。"
                ],
                "translation": "他承认，一些家长给孩子智能手机是为了随时知道他们身处何处。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-12-22",
      "status": "ready",
      "ai": {
        "intro": "今日更新聚焦 Claude 与 Gemini 模型进 Copilot，以及 GPT-Ada 的受控试用；英文阅读关注环境治理与古代文化遗产。",
        "updates": [
          {
            "event": "Claude Opus 5.6 与 Sonnet 5.6 在 GitHub Copilot 正式开放",
            "summary": "Anthropic 发布的 Claude Opus 5.6 和 Sonnet 5.6 已进入 GitHub Copilot 模型选择器；两者强调复杂 Agent 编码、长任务、知识工作和视觉工作能力，Sonnet 5.6 面向日常高频任务。",
            "howTo": "在 GitHub Copilot 的模型选择器中查找 Claude Opus 5.6 或 Sonnet 5.6，可用于 VS Code、Visual Studio、Copilot CLI、云端 Agent、github.com、移动端、JetBrains、Xcode 和 Eclipse；若尚未显示，请等待逐步灰度或联系组织管理员确认策略。",
            "impact": "学生可用 Sonnet 5.6 做代码审查和项目迭代，用 Opus 5.6处理跨文件重构或多步骤任务，但应保留人工测试与数据审查。",
            "free": "Opus 5.6仅限 Copilot Pro+、Max、Business 和 Enterprise；Sonnet 5.6限 Pro、Pro+、Max、Business 和 Enterprise。具体额度、按请求计费和地区以官方定价及组织策略为准；官方未说明。",
            "category": "GitHub Copilot / Claude 更新",
            "source": {
              "name": "GitHub 官方 Changelog",
              "published": "2026-12-21",
              "url": "https://blog.github.com/changelog/2026-12-21-claude-opus-5-6-and-claude-sonnet-5-6-in-github-copilot/"
            }
          },
          {
            "event": "GPT-Ada 进入 GitHub Copilot 私有预览",
            "summary": "OpenAI 的 GPT-Ada 已向少量组织开放私有预览，目标是处理复杂、长周期编码工作；它可质疑初始方案、探索替代方案并跨大型代码库协调多个 Agent。",
            "howTo": "仅 Copilot 组织中的受邀用户可在模型选择器中选择 GPT-Ada；管理员需通过 Copilot 模型策略启用。组织可联系 GitHub 客户团队申请评估，是否获得访问取决于容量与用例。",
            "impact": "适合课程或实验室测试大型仓库中的多步排障，但私有预览不保证个人可用，也不应在未获授权时把敏感仓库交给它。",
            "free": "仅面向选定的 Copilot Business 和 Enterprise组织；具体配额、地区、费用和期限官方未说明。",
            "category": "GitHub Copilot / OpenAI 更新",
            "source": {
              "name": "GitHub 官方 Changelog",
              "published": "2026-12-21",
              "url": "https://blog.github.com/changelog/2026-12-21-gpt-ada-is-now-in-private-preview-for-github-copilot/"
            }
          },
          {
            "event": "Gemini Helium 正式进入 GitHub Copilot",
            "summary": "Google 的 Gemini Helium 已一般可用，可通过工具调用完成多步骤开发任务，适合在 Copilot 应用、CLI 和 VS Code 中处理有明确工具交互的工作流。",
            "howTo": "在 Copilot Pro、Pro+、Max、Business 或 Enterprise的模型选择器中选择 Gemini Helium；支持逐步灰度，未看到模型时可稍后再试或让组织管理员核查策略。",
            "impact": "学生可用于生成、运行和修正多步骤编码任务，例如补全测试、调用仓库工具和分解修复路径；仍需审查外部操作和生成结果。",
            "free": "限指定付费或企业计划，并按 provider list pricing 的用量计费；年付 premium request 套餐不包括该模型，地区、配额和 Credit用量官方未说明。",
            "category": "GitHub Copilot / Gemini 更新",
            "source": {
              "name": "GitHub 官方 Changelog",
              "published": "2026-12-18",
              "url": "https://blog.github.com/changelog/2026-12-18-gemini-helium-in-github-copilot/"
            }
          }
        ],
        "deals": [
          {
            "event": "Claude Sonnet 5.6 成为 Free 计划默认模型",
            "summary": "Claude 官方宣布 Sonnet 5.6 成为 claude.ai Free计划的新默认模型，同时2026年12月21日至2026年1月3日向符合资格的付费计划最多提供2倍用量。",
            "howTo": "登录 claude.ai 直接使用；付费用户可在12月21日至1月3日的活动期间核对账户中的用量上限，是否符合“eligible paid plans”以官方页面显示为准。",
            "impact": "学生可在日常阅读、写作和编程任务中直接试用默认模型；活动上限和地区口径需以账户页面与官方说明为准。",
            "free": "Free账号可使用 Sonnet 5.6；付费计划活动期为12月21日至1月3日，最高提升至2倍。地区、准确配额和“eligible paid plans”的资格官方未说明。",
            "category": "长期免费网页工具 / 限时用量提升",
            "source": {
              "name": "Anthropic 官方公告",
              "published": "2026-12-21",
              "url": "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
            }
          },
          {
            "event": "GitHub Copilot Free 每月 2,000次补全",
            "summary": "GitHub Copilot Free提供每月2,000次代码补全和访问基础模型，不要求信用卡；官方定价页另列学生与付费计划差异。",
            "howTo": "在 GitHub 注册 Copilot Free，安装支持的编辑器或通过官网进入Copilot；在 Copilot设置中查看补全用量与计费状态。",
            "impact": "适合课程作业和小型项目的代码补全与基础问答；补全额度之外的 Agent 和高级模型可能按计费或套餐规则处理。",
            "free": "Free：每月2,000次补全；无需信用卡；地区、账号资格、模型可用性和重置细节官方未统一说明。",
            "category": "长期免费 / 开发工具",
            "source": {
              "name": "GitHub Copilot 官方定价",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Gemini API Free层按项目动态限流",
            "summary": "Gemini API的Free层可在AI Studio中生成并调用API Key；官方实时文档按项目、模型、地区和使用层级提供RPM、TPM和RPD等限流。",
            "howTo": "打开 Google AI Studio创建项目并查看当前模型限额；在代码中按官方 REST 或 SDK格式调用，触发429时降低并发并遵守重置时间。",
            "impact": "适合文献摘要、翻译、问答原型和小规模图像任务；项目级配额和地区差异使额度不能仅凭旧表估算。",
            "free": "提供Free层，具体RPM、TPM、RPD及重置以AI Studio当前限额为准；官方未说明固定免费额度。",
            "category": "API免费层",
            "source": {
              "name": "Google Gemini API 官方限额文档",
              "published": "官方未说明",
              "url": "https://ai.google.dev/gemini-api/docs/rate-limits"
            }
          },
          {
            "event": "GitHub Student Developer Pack",
            "summary": "GitHub Education面向在读学生提供Student Developer Pack，可领取GitHub及合作伙伴资源；具体合作权益由当前Experiences和合作方页面决定。",
            "howTo": "在GitHub Education提交在读证明并通过审核，然后访问Student Developer Pack逐项领取；每项仍需阅读合作方资格、期限和使用说明。",
            "impact": "适合课程项目、部署练习、开源协作和学习开发工具，但不能假设所有合作方权益都长期有效或覆盖所有地区。",
            "free": "资格面向学生；单项额度、地区、期限、信用卡要求和续期官方未统一说明。",
            "category": "学生教育福利",
            "source": {
              "name": "GitHub Education 官方页面",
              "published": "官方未说明",
              "url": "https://education.github.com/pack"
            }
          },
          {
            "event": "DeepSeek-V3.2 模型权重可下载",
            "summary": "DeepSeek官方在Hugging Face发布DeepSeek-V3.2模型仓库；模型卡标注MIT License，文件包括权重、配置和运行说明，可用于合规的研究与再开发。",
            "howTo": "在Hugging Face打开DeepSeek-V3.2模型卡并阅读License与依赖；按仓库说明下载或在兼容平台运行，商业或再分发使用仍需核对MIT条款及第三方依赖。",
            "impact": "适合本地推理、课程原型、模型微调实验和离线研究；硬件、托管、推理配额和下载流量由运行环境决定。",
            "free": "模型权重与MIT License可下载；账号资格、地区、下载配额、硬件成本和推理费用官方未说明。",
            "category": "开源模型权重",
            "source": {
              "name": "Hugging Face DeepSeek官方模型卡",
              "published": "官方未说明",
              "url": "https://huggingface.co/deepseek-ai/DeepSeek-V3.2"
            }
          },
          {
            "event": "Microsoft Copilot 网页与移动入口",
            "summary": "Microsoft Copilot提供网页、桌面和移动入口，可进行聊天、搜索、资料整理和内容创作；官方页面也提供Windows、Mac及移动应用入口。",
            "howTo": "访问copilot.com并登录或按页面提示开始；选择Chat、Search或Create，或在支持设备上下载官方应用；不在聊天中上传未获授权的课程或个人资料。",
            "impact": "适合中英文提纲、资料归纳和日常写作练习；生成内容仍需核对来源、事实和隐私设置。",
            "free": "官方未说明固定免费额度、地区限制、账号要求、配额或付费功能边界。",
            "category": "长期免费网页工具",
            "source": {
              "name": "Microsoft Copilot 官方应用页",
              "published": "官方未说明",
              "url": "https://copilot.microsoft.com/"
            }
          }
        ]
      },
      "english": {
        "articles": [
          {
            "title": "Oil dislodged from 1953 shipwreck prompts big rescue effort of seabirds",
            "source": "The Guardian",
            "published": "2026-12-21",
            "url": "https://www.theguardian.com/environment/2026/dec/21/storms-northern-california-shipwreck-oil-seabirds",
            "readingTime": "8分钟",
            "topic": "environment",
            "summary": "文章报道沉没于1953年的SS Jacob Luckenbach轮船因近期风暴和潮汐再次泄漏燃油，近500只海鸟在加州蒙特雷至索诺马海岸被救起。作者先交代沉船、漏油和救援规模，再引用野生动物专家说明羽毛失去防水与隔热能力后，鸟类会丧失飞行、游泳、觅食和保持体温的能力。报道接着追溯沉船长期渗漏、2002年部分燃油清除和封闭措施，说明即使封堵后，强潮和船体移动仍会释放残油。结论强调环境事故不是一次性事件：救援速度、跨机构调查和对老旧沉船的长期监测应同时推进。",
            "reason": [
              "主题属于环境突发事故与公共治理，适合考查人类活动、自然灾害和生态恢复的关系。",
              "文章按事故规模、救援行动、污染机制、历史原因和防控建议递进，是典型说明与议论混合结构。",
              "可练习主旨概括、数字细节、原因推断、专家引用作用和作者态度题，需区分事实与专家评价。",
              "词汇集中在wreck、seepage、compromise、insulating、periodic等抽象表达，可练习名词化、被动语态和因果衔接。",
              "可用于写自然灾害与基础设施维护的作文，论证可包含预防投入、长期监测、快速救援和机构协作。"
            ],
            "vocabulary": [
              {
                "word": "discharge",
                "phonetic": "/dɪsˈtʃɑːdʒ/",
                "part": "v./n.",
                "translation": "排出；释放；泄漏"
              },
              {
                "word": "seabird",
                "phonetic": "/ˈsiːbɜːd/",
                "part": "n.",
                "translation": "海鸟"
              },
              {
                "word": "freighter",
                "phonetic": "/ˈfreɪtə/",
                "part": "n.",
                "translation": "货船；货轮"
              },
              {
                "word": "compromise",
                "phonetic": "/ˈkɒmprəmaɪz/",
                "part": "v.",
                "translation": "损害；削弱；妥协"
              },
              {
                "word": "waterproofing",
                "phonetic": "/ˈwɔːtəpruːfɪŋ/",
                "part": "n.",
                "translation": "防水能力"
              },
              {
                "word": "insulating",
                "phonetic": "/ˈɪnsjuleɪtɪŋ/",
                "part": "adj.",
                "translation": "隔热的；绝缘的"
              },
              {
                "word": "forage",
                "phonetic": "/ˈfɒrɪdʒ/",
                "part": "v.",
                "translation": "觅食"
              },
              {
                "word": "seepage",
                "phonetic": "/ˈsiːpɪdʒ/",
                "part": "n.",
                "translation": "渗漏；渗流"
              },
              {
                "word": "residual",
                "phonetic": "/rɪˈzɪdjuəl/",
                "part": "adj.",
                "translation": "残余的；剩余的"
              },
              {
                "word": "coordination",
                "phonetic": "/kəʊˌɔːdɪˈneɪʃən/",
                "part": "n.",
                "translation": "协调；协作"
              }
            ],
            "sentences": [
              {
                "original": "Recent storms in California have triggered the SS Jacob Luckenbach, which was loaded with 457,000 gallons of fuel when it sank following a collision, to discharge large amounts of oil.",
                "analysis": [
                  "句子主干是 storms have triggered the ship to discharge oil。",
                  "which引导非限制性定语从句，补充沉船载油量和沉没原因。",
                  "triggered ... to是使役结构，强调外部天气因素激发污染。",
                  "457,000 gallons是具体量化证据，增强事故严重程度。",
                  "逻辑上把自然事件、历史沉船和当下泄漏连接起来。"
                ],
                "translation": "加州近期的风暴促使SS Jacob Luckenbach号释放大量燃油；该船沉没时载有457,000加仑燃油，沉没原因是碰撞。"
              },
              {
                "original": "Oil can be particularly harmful to seabirds because it compromises the waterproofing and insulating properties of their feathers.",
                "analysis": [
                  "主干是 Oil can be harmful to seabirds。",
                  "because引导直接原因，解释污染危害的生物学机制。",
                  "compromises是核心谓语，表达羽毛功能被削弱。",
                  "the waterproofing and insulating properties并列，突出防水和保温两个作用。",
                  "逻辑上由原因到结果：羽毛失效会影响生存。"
                ],
                "translation": "油对海鸟尤其有害，因为它会损害羽毛的防水与隔热特性。"
              },
              {
                "original": "Periodic storms and movements of the vessel will release residual oil from the wreckage of the vessel.",
                "analysis": [
                  "主干是 storms and movements will release oil。",
                  "Periodic修饰storms，强调未来仍可能重复发生。",
                  "residual oil限定释放物为沉船中残余燃油。",
                  "from the wreckage of the vessel说明污染来源和空间关系。",
                  "句子由个案上升到长期风险，预示持续监测需求。"
                ],
                "translation": "周期性的风暴和船体移动会从沉船残骸中释放残余燃油。"
              }
            ]
          },
          {
            "title": "Large mosaic unearthed at school where Aristotle taught Alexander the Great",
            "source": "BBC News",
            "published": "2026-12-22",
            "url": "https://www.bbc.com/news/articles/c9j3356xl2rno",
            "readingTime": "7分钟",
            "topic": "culture",
            "summary": "BBC报道希腊米埃扎皇家体育馆遗址出土一幅可追溯至公元前4世纪的150平方米马赛克，考古地点被认为是亚里士多德教授亚历山大大王的古代学校。文章先由文物发现和文化部长评价展开，再介绍作品中的花卉、天使形生物及几何布局，同时说明土壤和硬壳的清理仍在进行。报道还通过百科资料补充亚里士多德受腓力二世委托担任王子教师，以及亚历山大帝国的历史规模。结论显示，出土文物既提供古代教育与审美的物证，也让公共理解能够把哲学、建筑和帝国史联系起来。",
            "reason": [
              "主题涉及文化遗产、古代教育与历史记忆，适合考查文化传承和公共教育议题。",
              "文章采用发现、设计描述、考古进展、历史背景和意义评价的递进结构。",
              "可练习主旨概括、证据支持、人物关系、数字细节及“widely believed”的可信度问题。",
              "词汇涉及archaeology、excavation、Classical、elaborate、empire等，可用于古典文化和学术写作。",
              "可用于写“遗址发掘如何丰富历史理解”的英语作文，论证可包含证据、教育、旅游和保护。"
            ],
            "vocabulary": [
              {
                "word": "mosaic",
                "phonetic": "/məˈzeɪɪk/",
                "part": "n.",
                "translation": "马赛克；镶嵌画"
              },
              {
                "word": "excavation",
                "phonetic": "/ˌekskəˈveɪʃən/",
                "part": "n.",
                "translation": "挖掘；发掘现场"
              },
              {
                "word": "elaborate",
                "phonetic": "/ɪˈlæbərət/",
                "part": "adj.",
                "translation": "精心制作的；复杂的"
              },
              {
                "word": "Classical era",
                "phonetic": "/ˈklæsɪkəl ˈɪərə/",
                "part": "phrase",
                "translation": "古典时代"
              },
              {
                "word": "tutelage",
                "phonetic": "/ˈtuːtəlɪdʒ/",
                "part": "n.",
                "translation": "指导；师从"
              },
              {
                "word": "enrich",
                "phonetic": "/ɪnˈrɪtʃ/",
                "part": "v.",
                "translation": "丰富；充实"
              },
              {
                "word": "aesthetic",
                "phonetic": "/iːsˈθetɪk/",
                "part": "n./adj.",
                "translation": "审美；美学的"
              },
              {
                "word": "empire",
                "phonetic": "/ˈempaɪə/",
                "part": "n.",
                "translation": "帝国"
              },
              {
                "word": "archaeology",
                "phonetic": "/ˌɑːkiˈɒlədʒi/",
                "part": "n.",
                "translation": "考古学"
              },
              {
                "word": "preserve",
                "phonetic": "/prɪˈzɜːv/",
                "part": "v.",
                "translation": "保存；保护"
              }
            ],
            "sentences": [
              {
                "original": "A mosaic dating back to the 4th Century BC has been discovered at the site of an ancient school in northern Greece.",
                "analysis": [
                  "主干是 A mosaic has been discovered。",
                  "dating back to the 4th Century BC是分词后置定语，说明文物年代。",
                  "at the site of an ancient school在地点上限定发现位置。",
                  "in northern Greece进一步限定地域范围。",
                  "句子以被动语态引入发现事件，突出文物而非发掘者。"
                ],
                "translation": "希腊北部一座古代学校遗址发现了一幅可追溯至公元前4世纪的马赛克。"
              },
              {
                "original": "The mosaic features an entire paradise garden with everything subject to the laws and harmonies of sacred geometry.",
                "analysis": [
                  "主干是 The mosaic features an entire paradise garden。",
                  "with引导伴随状语，补充花园图案中的秩序。",
                  "subject to表示受制于、遵循特定规则。",
                  "laws and harmonies并列强调几何美学原则。",
                  "逻辑上从作品主题过渡到对图案结构的解释。"
                ],
                "translation": "这幅马赛克呈现了一个完整的天堂花园，所有元素都服从神圣几何的规律与和谐。"
              },
              {
                "original": "The mosaic is an extremely important find that enriches our knowledge of the art, architecture and educational function of the building.",
                "analysis": [
                  "主干是 The mosaic is an extremely important find。",
                  "that引导定语从句，说明发现的价值。",
                  "enriches our knowledge是核心谓语，表达认知增益。",
                  "art, architecture and educational function并列三方面价值。",
                  "逻辑上把文物上升为建筑、教育和审美史的综合证据。"
                ],
                "translation": "这幅马赛克是一项极其重要的发现，丰富了人们对该建筑的艺术、建筑和教育功能的认识。"
              }
            ]
          }
        ]
      }
    },
    {
      "date": "2026-12-21",
      "status": "ready",
      "ai": {
        "intro": "今日更新聚焦 GitHub Copilot 的代码质量、指标和云端自定义能力；英文阅读关注原住民知识保护与跨境毒品技术。",
        "updates": [
          {
            "event": "GitHub Copilot 在云端支持 dotfiles 同步",
            "summary": "GitHub 更新了 Copilot 在云端的自定义能力，可将开发环境偏好通过 dotfiles 同步到 Copilot 工作环境。",
            "howTo": "在 GitHub Copilot 支持的云端环境中配置你的 dotfiles 仓库，并在官方说明中确认同步方式；连接 GitHub 后检查编辑器、Shell 和其他开发偏好是否按预期载入。",
            "impact": "学生在 Codespaces、云端代理或不同设备间做项目时可减少重复配置，也更容易复现课程和竞赛环境。",
            "free": "官方未说明免费套餐、地区限制、配额或可用期限；官方未说明。",
            "category": "GitHub Copilot 开发者更新",
            "source": {
              "name": "GitHub 官方 Changelog",
              "published": "2026-12-17",
              "url": "https://github.blog/changelog/2026-12-17-sync-your-copilot-customizations-to-the-cloud-with-dotfiles/"
            }
          },
          {
            "event": "GitHub MCP Server 新增代码质量发现工具",
            "summary": "GitHub MCP Server 增加 list_code_quality_findings 工具，可让 AI agent 直接读取并分流仓库中的代码质量发现，减少手工查找告警的步骤。",
            "howTo": "在支持 MCP 的客户端中接入 GitHub MCP Server，调用 list_code_quality_findings 读取仓库发现，再用 agent 帮助归类、复现或生成修复建议。",
            "impact": "学生可把复杂作业仓库中的告警整理成任务清单；仍需人工核对修复建议，避免 agent 擅自修改依赖或测试逻辑。",
            "free": "官方未说明免费额度、账号套餐、地区限制或配额；官方未说明。",
            "category": "GitHub Copilot / MCP 更新",
            "source": {
              "name": "GitHub 官方 Changelog",
              "published": "2026-12-17",
              "url": "https://github.blog/changelog/2026-12-17-list-github-code-quality-findings-with-the-github-mcp-server/"
            }
          },
          {
            "event": "Copilot 使用指标 API 可查看应用版本",
            "summary": "GitHub 为每位用户的 Copilot 使用指标报告新增最新应用版本字段，组织可看到 Copilot 客户端的版本分布。",
            "howTo": "对已获授权的 Copilot 使用指标报告或其 API 响应进行检查，按用户和应用版本筛选数据，并与支持、兼容性或排障记录关联。",
            "impact": "学生组织或实验室管理员可分析不同编辑器版本是否影响体验，但个人信息和指标使用应遵守组织数据政策。",
            "free": "官方未说明报告或 API 的免费资格、地区限制或配额；官方未说明。",
            "category": "GitHub Copilot 管理更新",
            "source": {
              "name": "GitHub 官方 Changelog",
              "published": "2026-12-17",
              "url": "https://github.blog/changelog/2026-12-17-copilot-app-versions-now-available-in-the-usage-metrics-api-ga/"
            }
          }
        ],
        "deals": [
          {
            "event": "GitHub Copilot Free 每月 2,000 次补全",
            "summary": "GitHub 官方提供 Copilot Free套餐，包含每月 2,000 次代码补全和入门级模型；补全与下一个编辑建议不消耗 AI Credits。",
            "howTo": "登录 GitHub，在 Copilot 定价页选择 Free并按向导安装支持的编辑器扩展；在设置中查看月度重置与配额。",
            "impact": "适合先做小型课程作业、代码补全和入门项目；若超过月度补全额度或使用 agent、云端功能，官方说明需等待重置或支付额外用量。",
            "free": "2,000 次代码补全/月；入门级模型；地区、账号资格和是否需信用卡官方未说明。",
            "category": "长期免费 / 开发工具",
            "source": {
              "name": "GitHub Copilot 官方定价",
              "published": "官方未说明",
              "url": "https://github.com/features/copilot/plans"
            }
          },
          {
            "event": "Gemini API 免费层按模型和项目限流",
            "summary": "Google AI for Developers 为 Gemini API 免费层提供可查询的请求、令牌和工具限额；配额按项目、模型、地区和使用层级变化。",
            "howTo": "在 AI Studio创建项目并生成 API Key，在官方限额页查看当前模型的 RPM、TPM 或 RPD；配额重置时间以页面记录为准。",
            "impact": "适合论文检索整理、资料问答和小型原型，建议先设置低并发并监控 429 限流，不要把免费配额当作生产量。",
            "free": "提供 Free层，但具体 RPM、TPM、RPD、地区和每日重置以 AI Studio 当前配额为准；官方未统一说明固定额度。",
            "category": "新用户 API 免费额度",
            "source": {
              "name": "Google Gemini API 官方文档",
              "published": "官方未说明",
              "url": "https://ai.google.dev/gemini-api/docs/rate-limits"
            }
          },
          {
            "event": "Hugging Face 免费账号每月包含推理额度",
            "summary": "Hugging Face 官网列出免费账号每月可获得 2 美元的 Inference Providers额度，并提供免费 CPU运行空间等资源。",
            "howTo": "注册 Hugging Face账号，在 Inference Providers或 Spaces中选择支持免费额度的模型或应用；用量在账单或额度页面确认。",
            "impact": "学生可无本地显卡运行小规模文本、图像或模型演示；额度耗尽后是否继续或降速以官方实时状态为准。",
            "free": "Free：每月 2 美元 Inference Providers额度；地区、兑换条件和重置细节官方未说明。",
            "category": "免费推理与模型平台",
            "source": {
              "name": "Hugging Face 官方定价",
              "published": "官方未说明",
              "url": "https://huggingface.co/pricing"
            }
          },
          {
            "event": "GitHub Student Developer Pack 免费工具集",
            "summary": "经认证的学生可申请 GitHub Student Developer Pack，获得合作伙伴开发工具、GitHub工具和学习资源；具体权益随合作方页面更新。",
            "howTo": "在 GitHub Education页面提交在读证明并等待审核，通过后在 Student Developer Pack中逐项领取；每项仍需核对合作方资格和期限。",
            "impact": "适合课程项目、部署练习和开源贡献，可减少域名、云资源、软件或认证成本，但每项条款都应单独核查。",
            "free": "官方面向学生；单项额度、地区、期限和资格以各合作方页面及当前 Pack为准。",
            "category": "学生教育福利",
            "source": {
              "name": "GitHub Education 官方页面",
              "published": "官方未说明",
              "url": "https://education.github.com/pack"
            }
          },
          {
            "event": "Microsoft Copilot 网页可直接免费使用",
            "summary": "Microsoft 官方提供 Copilot 网页入口，可登录或在支持地区直接进行聊天、搜索和生成任务。",
            "howTo": "访问 copilot.microsoft.com，登录 Microsoft账号或直接开始聊天；在可用国家和地区选择对应语言，并在设置中核验对话和隐私选项。",
            "impact": "学生可用于中英文提纲、资料归纳和日常写作练习；不应替代一手文献核查，也应避免上传敏感课程数据。",
            "free": "官方未说明固定免费额度、地区限制、账号要求或每日配额；官方未说明。",
            "category": "长期免费网页工具",
            "source": {
              "name": "Microsoft Copilot 官方页面",
              "published": "官方未说明",
              "url": "https://copilot.microsoft.com/"
            }
          },
          {
            "event": "DeepSeek-V3.2 模型权重采用 MIT License",
            "summary": "DeepSeek 官方在 Hugging Face 发布 DeepSeek-V3.2模型权重及仓库说明，并标明 MIT License，可下载用于学习和兼容许可的再开发。",
            "howTo": "打开 Hugging Face模型卡，阅读模型用途、许可证和运行说明；若本地显存不足，可先在兼容推理平台测试，再按许可证部署。",
            "impact": "适合本地文本生成、代码实验和课程论文原型；部署硬件、推理成本和第三方托管收费由具体环境决定，官方未统一说明。",
            "free": "模型权重和MIT License可下载；硬件、托管、地区和推理配额官方未说明。",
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
            "title": "Kenya's Ogiek people accuse scientists of 'robbery' over study on self-medicating elephants",
            "source": "The Guardian",
            "published": "2026-12-20",
            "url": "https://www.theguardian.com/environment/2026/dec/20/indigenous-ogiek-minority-kenya-selfmedicating-elephants-research",
            "readingTime": "8分钟",
            "topic": "environment",
            "summary": "本文报道肯尼亚奥吉克族指责科研人员在未充分征得当地社区同意的情况下，公开了关于埃尔贡山大象利用药用植物自愈的传统知识。文章先交代一项2026年9月发表的研究如何记录大象啃食或搜索植物、土壤及盐分的行为；随后呈现奥吉克人认为科研成果把公开的传统知识商业化和去脉络化的反对意见。报道还提到社区对免费优先被采用以及利益分配、物种保护和原住民研究治理的争论。结论并非否定动物行为研究，而是指出科学发表、知识产权和地方知情权之间需要建立更透明、更公平的协作机制。",
            "reason": [
              "主题涉及环境保护、原住民权利和科学伦理，适合考查社会治理与可持续发展类议题。",
              "文章采用现象导入、研究证据、社区反应、科学解释和政策问题的递进结构，适合练习议论文主旨与因果推断。",
              "可能考查主旨概括、作者态度、证据支持、人物立场及指代关系；作者把社区异议置于科学发现之外，易形成对立观点题。",
              "重点词汇集中在consent、traditional knowledge、biopiracy、accountability等抽象表达，可用于研读抽象名词和被动语态。",
              "可用于写“科研是否应尊重原住民数据主权”的英语作文，论证可包含知情同意、利益共享、共同发表和保护利用相结合。"
            ],
            "vocabulary": [
              {
                "word": "Indigenous",
                "phonetic": "/ɪnˈdɪdʒənəs/",
                "part": "adj.",
                "translation": "原住的；土著的"
              },
              {
                "word": "traditional knowledge",
                "phonetic": "/trəˈdɪʃənəl ˈnɒlɪdʒ/",
                "part": "phrase",
                "translation": "传统知识"
              },
              {
                "word": "consent",
                "phonetic": "/kənˈsent/",
                "part": "n.",
                "translation": "同意；知情同意"
              },
              {
                "word": "allegation",
                "phonetic": "/ˌælɪˈgeɪʃən/",
                "part": "n.",
                "translation": "指控；说法"
              },
              {
                "word": "biopiracy",
                "phonetic": "/ˌbaɪoʊˈpaɪrəsi/",
                "part": "n.",
                "translation": "生物剽窃；未经授权利用生物资源或知识"
              },
              {
                "word": "accountability",
                "phonetic": "/əˌkaʊntəˈbɪləti/",
                "part": "n.",
                "translation": "问责；责任机制"
              },
              {
                "word": "commercialisation",
                "phonetic": "/kəˌmɜːʃəlaɪˈzeɪʃən/",
                "part": "n.",
                "translation": "商业化"
              },
              {
                "word": "governance",
                "phonetic": "/ˈgʌvənəns/",
                "part": "n.",
                "translation": "治理；管理机制"
              },
              {
                "word": "safeguard",
                "phonetic": "/ˈseɪfgɑːd/",
                "part": "n./v.",
                "translation": "保护措施；保障"
              },
              {
                "word": "publication",
                "phonetic": "/ˌpʌblɪˈkeɪʃən/",
                "part": "n.",
                "translation": "发表；出版物"
              }
            ],
            "sentences": [
              {
                "original": "A study documented how elephants on Mount Elgon, Kenya, were thought to use medicinal plants to treat ailments.",
                "analysis": [
                  "句子主干是 A study documented how elephants ... were thought to use medicinal plants。",
                  "how引导宾语从句，说明研究所记录的行为方式。",
                  "were thought to use是被动加不定式，弱化作者对机制的绝对判断。",
                  "on Mount Elgon和to treat ailments分别限定地点和目的。",
                  "逻辑上先建立科学发现，再引出后续社区权益争议。"
                ],
                "translation": "一项研究记录了肯尼亚埃尔贡山上的大象被认为如何使用药用植物治疗病症。"
              },
              {
                "original": "The Indigenous Ogiek people say it involves the publication of traditional knowledge without consent.",
                "analysis": [
                  "主干是 The Indigenous Ogiek people say。",
                  "it指向前文提到的科研成果公开或利用方式。",
                  "involves the publication of ... 是核心宾语内容。",
                  "without consent是条件缺失，强调知情同意问题。",
                  "逻辑上把科学行为转化为社区可识别的权利和治理争议。"
                ],
                "translation": "奥吉克原住民表示，这涉及未经同意便发表传统知识。"
              },
              {
                "original": "The dispute raises questions about accountability and fair benefit-sharing.",
                "analysis": [
                  "主干是 The dispute raises questions。",
                  "about accountability and fair benefit-sharing并列说明争议的两个核心维度。",
                  "raises questions rather than provides answers体现报道的开放结论。",
                  "fair benefit-sharing是政策和研究治理中的复合术语。",
                  "逻辑上由个案上升为制度性问题：谁负责、谁获益。"
                ],
                "translation": "这场争端提出了问责制和公平利益共享的问题。"
              }
            ]
          },
          {
            "title": "Drug-carrying drones leave India's Punjab gripped by fear and addiction",
            "source": "BBC News",
            "published": "2026-12-21",
            "url": "https://www.bbc.co.uk/news/articles/c6pw4grlzepvo",
            "readingTime": "9分钟",
            "topic": "health",
            "summary": "BBC报道印度旁遮普邦的毒品走私正从地面方式转向无人机投送，跨境包裹可绕过传统地形拦截，并加重长期存在的海洛因成瘾危机。文章以边境村庄的现场取证为切入，引用执法机构和专家数据说明无人机拦截量、毒品缴获量及技术成本的变化。报道进一步展示青少年过量死亡、家庭恐惧和执法资源不足，把技术便利与社会代价并置。结论不是简单归咎于一种工具，而是强调跨境治理、边境执法、毒品治疗和社区支持必须同时推进。",
            "reason": [
              "主题融合公共卫生、跨境犯罪和新技术社会影响，符合考研英语社会与健康议题。",
              "文章从现场案例进入，再以数字、专家意见、历史和政策分析展开，适合练习举例、对比和因果结构。",
              "可能考查主旨、细节、态度、数字含义及作者为何采用现场叙事等常见题型。",
              "词汇涉及drug trafficking、interception、recovery、degradation等，可练习名词化和被动句式。",
              "可用于写科技在边境管理中的双重作用，论点可围绕技术升级、执法能力、社会治疗和国际合作展开。"
            ],
            "vocabulary": [
              {
                "word": "consignment",
                "phonetic": "/kənˈsaɪnmənt/",
                "part": "n.",
                "translation": "一批货物；运送物"
              },
              {
                "word": "interception",
                "phonetic": "/ˌɪntəˈsepʃən/",
                "part": "n.",
                "translation": "拦截；截获"
              },
              {
                "word": "smugglers",
                "phonetic": "/ˈsmʌgləz/",
                "part": "n.",
                "translation": "走私者"
              },
              {
                "word": "narcotics",
                "phonetic": "/nɑːˈkɒtɪks/",
                "part": "n.",
                "translation": "麻醉药；违禁药物"
              },
              {
                "word": "trafficking",
                "phonetic": "/ˈtræfɪkɪŋ/",
                "part": "n.",
                "translation": "非法贩运"
              },
              {
                "word": "transit point",
                "phonetic": "/ˈtrænzɪt pɔɪnt/",
                "part": "n.",
                "translation": "中转地"
              },
              {
                "word": "surge",
                "phonetic": "/sɜːdʒ/",
                "part": "v./n.",
                "translation": "激增；高涨"
              },
              {
                "word": "intercept",
                "phonetic": "/ˌɪntəˈsept/",
                "part": "v.",
                "translation": "拦截；截住"
              },
              {
                "word": "escalating",
                "phonetic": "/ˈeskəleɪtɪŋ/",
                "part": "adj.",
                "translation": "不断升级的"
              },
              {
                "word": "crisis",
                "phonetic": "/ˈkraɪsɪs/",
                "part": "n.",
                "translation": "危机"
              }
            ],
            "sentences": [
              {
                "original": "Smugglers in Pakistan had flown a drone over the border fence, dropping a package into an Indian field.",
                "analysis": [
                  "主干是 Smugglers had flown a drone。",
                  "in Pakistan是地点状语，限定操控者所在范围。",
                  "over the border fence是由介词短语构成的方式与地点修饰。",
                  "dropping a package into an Indian field是现在分词独立结构，补充随后的动作。",
                  "逻辑上呈现无人机投送毒品的具体过程。"
                ],
                "translation": "巴基斯坦的走私者让无人机飞越边境围栏，并将包裹投放到印度的一块田地里。"
              },
              {
                "original": "The rise of drone smuggling across the India-Pakistan border is deepening it.",
                "analysis": [
                  "主干是 The rise is deepening it。",
                  "drone smuggling是名词化表达，概括跨境走私方式。",
                  "across the India-Pakistan border限定走私发生的地理范围。",
                  "it指代前文的旁遮普邦长期毒品危机。",
                  "逻辑关系是新型运输方式放大既有公共健康问题。"
                ],
                "translation": "印度—巴基斯坦边境无人机走私的增加正在加深这场危机。"
              },
              {
                "original": "Drones have become cheaper, easier to operate, more user-friendly, more autonomous.",
                "analysis": [
                  "主干是 Drones have become。",
                  "cheaper、easier、more user-friendly和more autonomous构成四项并列表语。",
                  "四项形容词递进刻画无人机普及和技术门槛下降。",
                  "时态为现在完成时，强调变化持续到当前。",
                  "逻辑上解释为什么无人机走私难以遏制并持续存在。"
                ],
                "translation": "无人机变得更便宜、更易操作、更友好、也更具自主性。"
              }
            ]
          }
        ]
      }
    },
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
    }
  ]
};
