// Scenario topics only. Shared terms follow Iris's confirmed single-session process.
import { consultationPolicy } from "./consultation-policy";

const scenarios = [
  {
    "slug": "competitive-analysis-consulting",
    "publishedAt": "2026-12-06",
    "zh": {
      "label": "竞品分析与增长决策",
      "title": "竞品分析咨询｜把研究变成下一步决策 · Gingiris",
      "heading": "看过很多竞品，还是不知道下一步做什么？",
      "description": "预约Iris单次咨询，讨论竞品分析与增长决策中的具体问题。30分钟800元，60分钟1500元；口头建议、录屏与自动纪要，不默认包含调研或额外书面报告。",
      "intro": "你可以带着竞品分析与增长决策中的具体卡点来聊。先浏览相关公开内容，整理3～5个核心问题；我们在约定时间内逐项讨论，不需要一开始就购买完整项目服务。",
      "answer": "这是单次咨询的一个场景入口。基于你提交的核心问题和会中提供的信息，进行口头诊断、分析与建议。下面是可讨论的话题，不是保证全部覆盖或制作成文档的交付清单。",
      "fit": "已有具体问题，希望在一次线上对话中讨论判断依据、取舍和下一步的创始人或团队。",
      "notFit": "完整项目诊断、会前系统材料审阅、团队战略或代执行不适合此形式。可以先说明需求，再另行沟通深度诊断的范围与费用。",
      "deliverables": [
        [
          "比较对象",
          "讨论哪些竞品与当前阶段真正相关。"
        ],
        [
          "判断依据",
          "讨论你提供的信息支持什么，还有哪些未知。"
        ],
        [
          "下一步取舍",
          "讨论优先验证什么，后续由你与团队执行。"
        ]
      ],
      "example": "对手有很多场景页面，是否意味着你也该做？我们可以根据你提供的客群与现状讨论，而不是会前替你调研所有竞品。",
      "evidence": "你可以先看我公开的竞品模板与访谈方法，判断这种工作方式是否适合你。它们来自第一方实践与分享材料，不是对所有团队都有效的实验结论；公开方法不代表已替你的项目做过研究。",
      "resources": [
        [
          "competitive-analysis-template-startups",
          "先用竞品分析模板整理问题"
        ],
        [
          "customer-interview-template-startups",
          "用访谈证据检验竞争假设"
        ],
        [
          "competitor-review-evidence-cards",
          "把差评变成可核查的证据卡"
        ]
      ]
    },
    "en": {
      "label": "Competitive analysis advisory",
      "title": "Competitive Analysis Consulting for Startups | Gingiris",
      "heading": "You have the competitor research. What should you do with it?",
      "description": "Book a single session with Iris to discuss competitive analysis advisory. RMB 800 for 30 minutes or RMB 1,500 for 60; verbal advice, recording and automated notes, not research or extra reports.",
      "intro": "Bring a specific question about competitive analysis advisory. Browse the relevant public work, prepare 3–5 core questions, and we can work through them within the agreed session time. You do not need to start with a full project engagement.",
      "answer": "This is a topic for a single consultation. I offer verbal diagnosis, analysis, and advice based on your submitted questions and the information shared during the call. The topics below are possibilities, not a promise to cover everything or produce a document for each.",
      "fit": "Founders or teams with specific questions who want to discuss reasoning, trade-offs, and next steps in one online conversation.",
      "notFit": "Complete project diagnosis, systematic advance document review, team strategy, or execution is outside this format. Describe the need first so we can discuss a separate scope and fee if appropriate.",
      "deliverables": [
        [
          "Comparison choices",
          "Discuss which competitors are relevant to your stage."
        ],
        [
          "Evidence limits",
          "Consider what the information you bring supports and what remains unknown."
        ],
        [
          "Next decisions",
          "Discuss what to validate first; execution stays with your team."
        ]
      ],
      "example": "A competitor has many use-case pages. Should you build them too? We can discuss the decision using your context, without implying advance competitor research.",
      "evidence": "Read my public research template and interview methods before deciding whether this approach fits. They draw on first-party practice and workshop material, not controlled proof that every team will get the same result. They are not research already completed for your project.",
      "resources": [
        [
          "competitive-analysis-template-startups",
          "Start with the competitive analysis template"
        ],
        [
          "customer-interview-template-startups",
          "Test assumptions with customer evidence"
        ],
        [
          "competitor-review-evidence-cards",
          "Turn reviews into traceable evidence cards"
        ]
      ]
    }
  },
  {
    "slug": "ai-saas-go-to-market-consulting",
    "publishedAt": "2026-12-06",
    "zh": {
      "label": "AI / SaaS 出海与冷启动",
      "title": "AI / SaaS 出海 GTM 咨询｜定位、冷启动与渠道实验 · Gingiris",
      "heading": "产品做出来了，第一批用户从哪里开始找？",
      "description": "预约Iris单次咨询，讨论AI / SaaS 出海与冷启动中的具体问题。30分钟800元，60分钟1500元；口头建议、录屏与自动纪要，不默认包含调研或额外书面报告。",
      "intro": "你可以带着AI / SaaS 出海与冷启动中的具体卡点来聊。先浏览相关公开内容，整理3～5个核心问题；我们在约定时间内逐项讨论，不需要一开始就购买完整项目服务。",
      "answer": "这是单次咨询的一个场景入口。基于你提交的核心问题和会中提供的信息，进行口头诊断、分析与建议。下面是可讨论的话题，不是保证全部覆盖或制作成文档的交付清单。",
      "fit": "已有具体问题，希望在一次线上对话中讨论判断依据、取舍和下一步的创始人或团队。",
      "notFit": "完整项目诊断、会前系统材料审阅、团队战略或代执行不适合此形式。可以先说明需求，再另行沟通深度诊断的范围与费用。",
      "deliverables": [
        [
          "首批客户",
          "讨论先服务谁，以及价值表达是否清楚。"
        ],
        [
          "渠道顺序",
          "根据你提供的情况，讨论先尝试哪个入口。"
        ],
        [
          "验证信号",
          "讨论下一步观察什么，不承诺用户数或实验结果。"
        ]
      ],
      "example": "发布后有人访问却少有人使用，可以会中共享一个具体页面或现象，讨论可能的原因；不意味着会前登录后台或完整体验产品。",
      "evidence": "可以先读我的前100用户、用户访谈与发布预算文章。它们展示的是如何拆问题、记录证据和安排实验。具体项目仍要根据产品、市场和团队条件重新判断，不能照搬会议里的样本数字。",
      "resources": [
        [
          "first-100-users-without-paid-ads",
          "前100用户：从手动验证开始"
        ],
        [
          "customer-interview-template-startups",
          "用户访谈：识别真实试点信号"
        ],
        [
          "launch-budget-planning",
          "发布预算：先约定投入边界"
        ]
      ]
    },
    "en": {
      "label": "AI / SaaS go-to-market advisory",
      "title": "AI & SaaS Go-to-Market Consulting | Gingiris",
      "heading": "The product is ready to show. Where do you find the first users?",
      "description": "Book a single session with Iris to discuss ai / saas go-to-market advisory. RMB 800 for 30 minutes or RMB 1,500 for 60; verbal advice, recording and automated notes, not research or extra reports.",
      "intro": "Bring a specific question about ai / saas go-to-market advisory. Browse the relevant public work, prepare 3–5 core questions, and we can work through them within the agreed session time. You do not need to start with a full project engagement.",
      "answer": "This is a topic for a single consultation. I offer verbal diagnosis, analysis, and advice based on your submitted questions and the information shared during the call. The topics below are possibilities, not a promise to cover everything or produce a document for each.",
      "fit": "Founders or teams with specific questions who want to discuss reasoning, trade-offs, and next steps in one online conversation.",
      "notFit": "Complete project diagnosis, systematic advance document review, team strategy, or execution is outside this format. Describe the need first so we can discuss a separate scope and fee if appropriate.",
      "deliverables": [
        [
          "First customers",
          "Discuss whom to serve first and whether the message is clear."
        ],
        [
          "Channel choices",
          "Consider an initial channel using the context you provide."
        ],
        [
          "Validation signals",
          "Discuss what to observe next, without promising a user count or result."
        ]
      ],
      "example": "Visitors arrive after a launch but few use the product. You can screen-share a page or describe the issue; this does not imply advance dashboard analysis or a complete product trial.",
      "evidence": "The first-user, customer-interview, and launch-budget guides show how I structure questions, evidence, and experiments. They are first-party methods, not a substitute for assessing your product and market. Workshop sample numbers should not become your forecast.",
      "resources": [
        [
          "first-100-users-without-paid-ads",
          "Start with a manual first-user experiment"
        ],
        [
          "customer-interview-template-startups",
          "Look for real pilot signals in interviews"
        ],
        [
          "launch-budget-planning",
          "Set launch budget boundaries"
        ]
      ]
    }
  },
  {
    "slug": "open-source-growth-consulting",
    "publishedAt": "2026-12-06",
    "zh": {
      "label": "开源增长与社区运营",
      "title": "开源增长咨询｜从 README 到真实采用 · Gingiris",
      "heading": "有人点了 Star，然后呢？",
      "description": "预约Iris单次咨询，讨论开源增长与社区运营中的具体问题。30分钟800元，60分钟1500元；口头建议、录屏与自动纪要，不默认包含调研或额外书面报告。",
      "intro": "你可以带着开源增长与社区运营中的具体卡点来聊。先浏览相关公开内容，整理3～5个核心问题；我们在约定时间内逐项讨论，不需要一开始就购买完整项目服务。",
      "answer": "这是单次咨询的一个场景入口。基于你提交的核心问题和会中提供的信息，进行口头诊断、分析与建议。下面是可讨论的话题，不是保证全部覆盖或制作成文档的交付清单。",
      "fit": "已有具体问题，希望在一次线上对话中讨论判断依据、取舍和下一步的创始人或团队。",
      "notFit": "完整项目诊断、会前系统材料审阅、团队战略或代执行不适合此形式。可以先说明需求，再另行沟通深度诊断的范围与费用。",
      "deliverables": [
        [
          "项目表达",
          "讨论README能否让读者理解项目适合谁。"
        ],
        [
          "采用阻塞",
          "根据会中展示的片段或现象，讨论可能的改进方向。"
        ],
        [
          "发布与反馈",
          "讨论渠道、社区响应边界和使用信号。"
        ]
      ],
      "example": "安装说明某一步让用户困惑，可以会中共享这段说明讨论表达；不是承诺会前复现安装或会后提交README补丁。",
      "evidence": "我的开源发布首周复盘保留了AFFiNE时期的具体经历，数字属于第一方自述（self-reported），不是这项咨询的效果承诺。你可以先读复盘，判断我的工作方式是否适合自己的项目。",
      "resources": [
        [
          "open-source-launch-first-week",
          "开源发布首周：我的实际复盘"
        ],
        [
          "first-100-users-without-paid-ads",
          "先找到愿意完成核心任务的用户"
        ],
        [
          "customer-support-knowledge-base",
          "把重复问题整理成可用的支持知识库"
        ]
      ]
    },
    "en": {
      "label": "Open-source growth advisory",
      "title": "Open-Source Growth Consulting | Gingiris",
      "heading": "Someone starred the repo. What happens next?",
      "description": "Book a single session with Iris to discuss open-source growth advisory. RMB 800 for 30 minutes or RMB 1,500 for 60; verbal advice, recording and automated notes, not research or extra reports.",
      "intro": "Bring a specific question about open-source growth advisory. Browse the relevant public work, prepare 3–5 core questions, and we can work through them within the agreed session time. You do not need to start with a full project engagement.",
      "answer": "This is a topic for a single consultation. I offer verbal diagnosis, analysis, and advice based on your submitted questions and the information shared during the call. The topics below are possibilities, not a promise to cover everything or produce a document for each.",
      "fit": "Founders or teams with specific questions who want to discuss reasoning, trade-offs, and next steps in one online conversation.",
      "notFit": "Complete project diagnosis, systematic advance document review, team strategy, or execution is outside this format. Describe the need first so we can discuss a separate scope and fee if appropriate.",
      "deliverables": [
        [
          "Project messaging",
          "Discuss whether the README explains who the project is for."
        ],
        [
          "Adoption obstacles",
          "Discuss possible improvements using excerpts or issues shown during the call."
        ],
        [
          "Launch and feedback",
          "Consider channels, response boundaries, and meaningful usage signals."
        ]
      ],
      "example": "A setup instruction is confusing. We can discuss that excerpt on screen, without promising advance installation testing or a README patch afterwards.",
      "evidence": "My open-source launch-week retrospective describes my AFFiNE experience. Its numbers are first-party and self-reported, not an outcome promise for this service. Read the account to assess the approach before deciding whether it fits your project.",
      "resources": [
        [
          "open-source-launch-first-week",
          "Read my open-source launch-week retrospective"
        ],
        [
          "first-100-users-without-paid-ads",
          "Find people who will complete the core task"
        ],
        [
          "customer-support-knowledge-base",
          "Turn recurring questions into a usable knowledge base"
        ]
      ]
    }
  },
  {
    "slug": "ai-brand-voice-system",
    "publishedAt": "2026-12-06",
    "zh": {
      "label": "创始人文风与AI内容系统",
      "title": "AI 品牌文风与内容系统咨询｜保留你的表达 · Gingiris",
      "heading": "AI写了很多，为什么还是不像你？",
      "description": "预约Iris单次咨询，讨论创始人文风与AI内容系统中的具体问题。30分钟800元，60分钟1500元；口头建议、录屏与自动纪要，不默认包含调研或额外书面报告。",
      "intro": "你可以带着创始人文风与AI内容系统中的具体卡点来聊。先浏览相关公开内容，整理3～5个核心问题；我们在约定时间内逐项讨论，不需要一开始就购买完整项目服务。",
      "answer": "这是单次咨询的一个场景入口。基于你提交的核心问题和会中提供的信息，进行口头诊断、分析与建议。下面是可讨论的话题，不是保证全部覆盖或制作成文档的交付清单。",
      "fit": "已有具体问题，希望在一次线上对话中讨论判断依据、取舍和下一步的创始人或团队。",
      "notFit": "完整项目诊断、会前系统材料审阅、团队战略或代执行不适合此形式。可以先说明需求，再另行沟通深度诊断的范围与费用。",
      "deliverables": [
        [
          "文风问题",
          "围绕会中展示的片段，讨论哪里偏离了原本表达。"
        ],
        [
          "材料边界",
          "讨论素材来源、使用权限与事实核验。"
        ],
        [
          "审校方法",
          "讨论可以继续尝试的检查方法，不交付完整工作流。"
        ]
      ],
      "example": "会中对照一小段原文与AI稿，讨论叙事和语气哪里变了；不承诺会前通读文章库，或会后交付改稿、文风指南与系统。",
      "evidence": "你可以先读我的AI文风指南和一人内容系统文章，看到材料、规则、测试和人工判断如何配合。这些是第一方方法与实践总结，不是减少固定比例工时、增加流量或提高模型引用率的保证。",
      "resources": [
        [
          "train-ai-brand-voice",
          "如何让AI写得更像你"
        ],
        [
          "solo-founder-ai-content-system",
          "一人团队如何组织内容系统"
        ],
        [
          "b2b-content-marketing-strategy",
          "内容如何接到真实客户问题"
        ]
      ]
    },
    "en": {
      "label": "Founder voice & AI content systems",
      "title": "AI Brand Voice & Content System Consulting | Gingiris",
      "heading": "AI wrote plenty. Why does none of it sound like you?",
      "description": "Book a single session with Iris to discuss founder voice & ai content systems. RMB 800 for 30 minutes or RMB 1,500 for 60; verbal advice, recording and automated notes, not research or extra reports.",
      "intro": "Bring a specific question about founder voice & ai content systems. Browse the relevant public work, prepare 3–5 core questions, and we can work through them within the agreed session time. You do not need to start with a full project engagement.",
      "answer": "This is a topic for a single consultation. I offer verbal diagnosis, analysis, and advice based on your submitted questions and the information shared during the call. The topics below are possibilities, not a promise to cover everything or produce a document for each.",
      "fit": "Founders or teams with specific questions who want to discuss reasoning, trade-offs, and next steps in one online conversation.",
      "notFit": "Complete project diagnosis, systematic advance document review, team strategy, or execution is outside this format. Describe the need first so we can discuss a separate scope and fee if appropriate.",
      "deliverables": [
        [
          "Voice questions",
          "Discuss how an excerpt shown during the call differs from your original expression."
        ],
        [
          "Source boundaries",
          "Consider permissions, provenance, and factual checks."
        ],
        [
          "Review methods",
          "Discuss checks you can try next, rather than deliver a complete workflow."
        ]
      ],
      "example": "Compare a short original passage and an AI draft during the call. This does not promise advance archive review, a rewritten draft, a voice guide, or an implemented system.",
      "evidence": "My public brand-voice and solo-founder content guides show how sources, rules, testing, and human judgment fit together. They are first-party methods, not a promise of a fixed time saving, traffic increase, or AI-citation rate.",
      "resources": [
        [
          "train-ai-brand-voice",
          "Read the AI brand voice guide"
        ],
        [
          "solo-founder-ai-content-system",
          "Organize a solo-founder content system"
        ],
        [
          "b2b-content-marketing-strategy",
          "Connect content to real customer questions"
        ]
      ]
    }
  }
];

export const servicePages = scenarios.map((page) => ({
  ...page,
  zh: { ...consultationPolicy.zh, ...page.zh },
  en: { ...consultationPolicy.en, ...page.en },
}));
