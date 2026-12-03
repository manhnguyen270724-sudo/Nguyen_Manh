/**
 * Portfolio JavaScript - Nguyễn Mạnh (Full-Stack & AI Developer)
 * Authentic projects from CV & GitHub, Bilingual VI / EN, Certificates Carousel
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. BILINGUAL DICTIONARY
  const I18N = {
    vi: {
      page_title: "Nguyễn Mạnh — Full-Stack / AI Developer",
      nav_home: "Trang chủ",
      nav_about: "Giới thiệu",
      nav_work: "Dự án",
      nav_certs: "Chứng chỉ",
      nav_services: "Chuyên môn",
      nav_process: "Quy trình",
      nav_blog: "Blog",
      nav_contact: "Liên hệ",
      nav_contact_cta: "Liên hệ ngay",
      testimonial_badge: "Thư Giới Thiệu & Đánh Giá",
      testimonial_quote: "Mạnh luôn làm việc theo tiêu chuẩn chuyên nghiệp trong suốt quá trình thực tập. Em chủ động giao tiếp bằng tiếng Anh với các bên liên quan tại Vương quốc Anh (UK), báo cáo tiến độ hàng ngày mà không cần nhắc nhở, sớm nêu lên các điểm nghẽn kèm giải pháp đề xuất thay vì chỉ báo lỗi, và phối hợp công việc rất tốt với các lập trình viên khác trong nhóm. Kỹ năng debug của em rất có phương pháp — em đã truy tìm lỗi nhận diện ngôn ngữ AI ngắt quãng về tận nguyên nhân gốc rễ trong cấu hình persona và phân biệt rõ ràng giữa bản vá tạm thời với giải pháp xử lý triệt để. Em sẽ là một nhân tố giá trị cho bất kỳ đội ngũ phát triển nào.",
      testimonial_author: "Orlando Adam",
      testimonial_role: "Manager / Reviewer — Hodfords Viet Nam",
      music_play: "Bật nhạc Lo-Fi",
      music_pause: "Tạm dừng nhạc",
      btn_cv: "Tải CV",
      btn_cv_tooltip: "Tải CV Nguyễn Mạnh (PDF)",
      btn_cv_full: "Tải Hồ Sơ CV (PDF)",
      hero_role: "Full-Stack / AI Dev",
      hero_city: "Đà Nẵng · học, xây dựng & tiến bộ mỗi ngày",
      hero_todo_title: "Hôm nay có gì?",
      hero_todo_1: "học công nghệ mới",
      hero_todo_2: "biến ý tưởng thành code",
      hero_todo_3: "debug & tối ưu RAG/AI!",
      hero_quote: "“Biến ý tưởng thành sản phẩm!”",
      hero_quote_by: "— Mạnh — ghi chú giữa giờ coding",
      hero_status: "Full-Stack & AI",
      hero_seeking: "Sẵn sàng nhận cơ hội việc làm",
      hero_anno_1: "RAG, Ollama, NestJS, Python & Qdrant…",
      hero_anno_2: "React.js, Node.js, Express & MongoDB…",
      hero_anno_3: "TypeScript, Three.js & 3D Animation…",
      hero_badge: "FULL-STACK & AI DEVELOPER • 2026 • PNV • ",
      hero_scroll: "Cuộn xuống để khám phá",
      marq1: "tò mò để học, bắt tay để hiểu",
      marq2: "từng dòng code, từng bước tiến",
      marq3: "làm cho chạy, sửa cho tốt",
      marq4: "bug hôm nay, bài học ngày mai",
      about_kicker: "Về mình",
      about_hello: "Xin chào,<br/>mình là <span class=\"JW8zZq_mark\">Nguyễn Mạnh</span>",
      about_photo_cap: "Nguyễn Mạnh — Full-Stack & AI Developer",
      about_p1: "Chào bạn, mình là Mạnh — sinh viên ngành Kỹ thuật Phần mềm tại Passerelles Numériques Vietnam (PNV, Đà Nẵng). Mình đam mê phát triển phần mềm Full-stack và nghiên cứu ứng dụng AI vào các sản phẩm thực tế.",
      about_p2: "Trong kỳ thực tập AI R&D tại Hodfords Viet Nam, mình đã trực tiếp tham gia phát triển nền tảng CAIGent với các quy trình RAG đa repo, phân quyền an toàn, tích hợp luồng đặt lịch Calendly, và đánh giá hiệu năng các mô hình LLM local (Ollama, vLLM, DeepSeek).",
      about_p3: "Mình luôn chú trọng viết code sạch, giải quyết vấn đề có phương pháp, và chủ động giao tiếp tiếng Anh hiệu quả trong môi trường quốc tế. Hiện mình đang tìm kiếm cơ hội thực tập và làm việc chính thức để đóng góp giá trị lâu dài.",
      about_tools_title: "Hệ Sinh Thái Công Nghệ & Kỹ Năng",
      stat1_label: "Tháng thực tập AI R&D tại Hodfords",
      stat2_label: "Dự án mã nguồn mở & thực tế",
      stat3_label: "Năm tốt nghiệp & làm việc toàn thời gian",
      work_kicker: "Tuyển tập dự án 2024 — 2026",
      work_title: "Dự án <span class=\"JW8zZq_mark\">thực tế</span>",
      work_intro: "Các dự án cá nhân, dự án nhóm và sản phẩm nghiên cứu thực tế. Bấm vào từng thẻ để xem chi tiết kiến trúc, công nghệ và kết quả.",
      tab_all: "Tất cả",
      tab_ai: "AI & R&D",
      tab_fullstack: "Full-stack Web",
      tab_php: "PHP & MVC",
      tab_mobile: "Mobile",
      view_case_study: "Xem chi tiết dự án →",
      work_cv_btn: "Tải CV (PDF)",
      work_github_btn: "Xem tất cả trên GitHub",
      cert_kicker: "Chứng chỉ & Chuyên môn",
      cert_title: "Chứng chỉ <span class=\"JW8zZq_mark\">Google & Coursera</span>",
      cert_intro: "Các chứng chỉ chuyên môn quốc tế được Google và Coursera cấp chứng nhận. Di chuột để tạm dừng.",
      cert_ai_desc: "Nắm vững các công cụ AI tạo sinh (GenAI), kỹ thuật Prompt Engineering, tối ưu quy trình làm việc và ứng dụng AI có đạo đức trong lập trình.",
      cert_ux_desc: "Quy trình thiết kế trải nghiệm người dùng: User Research, Wireframing, Figma Prototype, Design System và kiểm thử tính khả dụng (Usability Testing).",
      cert_view_pdf: "Xem PDF gốc →",
      svc_kicker: "Chuyên môn",
      svc_intro: "Những lĩnh vực mình tập trung và có kinh nghiệm thực tế sâu sắc — từ xây dựng kiến trúc web đến nghiên cứu ứng dụng AI.",
      svc1_title: "AI & RAG Engineering",
      svc1_desc: "Tích hợp mô hình ngôn ngữ lớn (LLMs), luồng RAG và vector search vào ứng dụng web doanh nghiệp.",
      svc1_i1: "Hệ thống RAG với Qdrant / Vector DB",
      svc1_i2: "Tích hợp Ollama, vLLM, OpenAI & Claude",
      svc1_i3: "AI Chatbot thông minh cho website",
      svc2_title: "Full-Stack Web Development",
      svc2_desc: "Xây dựng ứng dụng web hiện đại, tối ưu hiệu năng từ giao diện người dùng đến server backend.",
      svc2_i1: "Frontend React.js, TypeScript, Next.js",
      svc2_i2: "Backend NestJS, Express.js, Laravel REST API",
      svc2_i3: "Phân quyền người dùng, bảo mật JWT",
      svc3_title: "Database & UI/UX",
      svc3_desc: "Thiết kế cơ sở dữ liệu quan hệ, tối ưu truy vấn SQL và tạo mẫu giao diện người dùng trực quan.",
      svc3_i1: "MySQL, PostgreSQL, MongoDB, Indexing",
      svc3_i2: "Google UX Design Certificate Certified",
      svc3_i3: "Figma prototyping & Design system",
      view_projects: "Xem dự án",
      proc_kicker: "Quy trình kỹ thuật",
      proc_title: "Quy trình <span class=\"JW8zZq_mark\">4 bước phát triển</span>",
      step1_title: "Phân tích yêu cầu",
      step1_sub: "requirements & research",
      step1_desc: "Lắng nghe bài toán, khảo sát người dùng, phân tích kiến trúc dữ liệu và xác định phạm vi dự án rõ ràng.",
      step2_title: "Thiết kế & Prototype",
      step2_sub: "architecture & UI/UX",
      step2_desc: "Thiết kế cơ sở dữ liệu ERD, chuẩn hóa API RESTful, và tạo prototype Figma trực quan.",
      step3_title: "Lập trình & Tích hợp",
      step3_sub: "coding & AI integration",
      step3_desc: "Xây dựng frontend, phát triển backend, tích hợp AI/RAG models, viết clean code và thực hiện kiểm thử kỹ lưỡng.",
      step4_title: "Kiểm thử & Triển khai",
      step4_sub: "testing & deployment",
      step4_desc: "Kiểm thử chức năng, tối ưu hóa tốc độ tải trang, triển khai cloud và bàn giao tài liệu kỹ thuật đầy đủ.",
      partners_label: "Môi trường & Đối tác học tập",
      contact_kicker: "Liên hệ",
      contact_title: "Hợp tác<br/>cùng tôi<span class=\"JW8zZq_q\">?</span>",
      contact_lead: "Mình luôn sẵn sàng đón nhận các cơ hội thực tập, dự án phần mềm hay trao đổi về công nghệ Full-stack và AI. Mình sẽ phản hồi bạn trong thời gian sớm nhất!",
      contact_mail_title: "Gửi email cho tôi",
      contact_social_label: "Kết nối qua mạng xã hội:",
      form_title: "Gửi lời nhắn nhanh",
      form_name_label: "Tên của bạn",
      form_email_label: "Email",
      form_type_label: "Chủ đề thảo luận",
      form_msg_label: "Lời nhắn",
      form_msg_ph: "Kể mình nghe về dự án hoặc cơ hội hợp tác…",
      form_submit: "Gửi lời nhắn",
      modal_client: "Đơn vị / Dự án",
      modal_year: "Năm",
      modal_role: "Vai trò",
      modal_duration: "Thời gian",
      modal_prev_prefix: "← ",
      modal_next_suffix: " →",
      modal_result_lbl: "Điểm nổi bật & Kết quả: ",
      modal_view_github: "Xem mã nguồn trên GitHub →",
      modal_view_live: "Trải nghiệm trực tiếp ↗",
      toast_copy_email: "✓ Đã sao chép email: ",
      toast_form_sent: "Cảm ơn {name}! Lời nhắn của bạn đã được gửi thành công.",
      footer_rights: "Bảo lưu mọi quyền."
    },
    en: {
      page_title: "Nguyen Manh — Full-Stack / AI Developer",
      nav_home: "Home",
      nav_about: "About",
      nav_work: "Projects",
      nav_certs: "Certificates",
      nav_services: "Services",
      nav_process: "Process",
      nav_blog: "Blog",
      nav_contact: "Contact",
      nav_contact_cta: "Contact Me",
      testimonial_badge: "Recommendation & Testimonial",
      testimonial_quote: "Mạnh worked to a professional standard throughout. He communicated proactively in English with UK-based stakeholders, reported progress daily without prompting, raised blockers early with a proposed solution rather than simply flagging a problem, and coordinated work with the other developers on the team. His debugging was methodical — he traced an intermittent AI language-detection fault to its root cause in the persona configuration and distinguished clearly between a temporary fix and a proper one. He would be a credit to any development team.",
      testimonial_author: "Orlando Adam",
      testimonial_role: "Manager / Reviewer — Hodfords Viet Nam",
      music_play: "Play Lo-Fi Music",
      music_pause: "Pause Lo-Fi Music",
      btn_cv: "Download CV",
      btn_cv_tooltip: "Download Nguyen Manh's CV (PDF)",
      btn_cv_full: "Download Resume CV (PDF)",
      hero_role: "Full-Stack / AI Dev",
      hero_city: "Da Nang · learn, build & grow every day",
      hero_todo_title: "What's on today?",
      hero_todo_1: "learn new tech",
      hero_todo_2: "turn ideas into code",
      hero_todo_3: "debug & optimize RAG/AI!",
      hero_quote: "“Turn ideas into real products!”",
      hero_quote_by: "— Manh — quick notes while coding",
      hero_status: "Full-Stack & AI",
      hero_seeking: "Available for new opportunities",
      hero_anno_1: "RAG, Ollama, NestJS, Python & Qdrant…",
      hero_anno_2: "React.js, Node.js, Express & MongoDB…",
      hero_anno_3: "TypeScript, Three.js & 3D Animation…",
      hero_badge: "FULL-STACK & AI DEVELOPER • 2026 • PNV • ",
      hero_scroll: "Scroll down to explore",
      marq1: "curious to learn, hands-on to understand",
      marq2: "line by line, step by step",
      marq3: "make it work, make it better",
      marq4: "today's bug, tomorrow's lesson",
      about_kicker: "About Me",
      about_hello: "Hello,<br/>I am <span class=\"JW8zZq_mark\">Nguyễn Mạnh</span>",
      about_photo_cap: "Nguyen Manh — Full-Stack & AI Developer",
      about_p1: "Hi there, I'm Manh — a Software Engineering student at Passerelles Numériques Vietnam (PNV, Da Nang). I am passionate about full-stack web development and applied artificial intelligence.",
      about_p2: "During my AI R&D internship at Hodfords Viet Nam, I contributed to the CAIGent AI platform with multi-repository RAG workflows, safe Role & Permission architecture, Calendly scheduling integration, and evaluation of local LLM models (Ollama, vLLM, DeepSeek).",
      about_p3: "I value clean code, methodical debugging, and proactive English communication in global team environments. I am currently seeking internship and full-time opportunities to create long-term impact.",
      about_tools_title: "Tech Stack & Core Engineering Tools",
      stat1_label: "Months AI R&D Internship at Hodfords",
      stat2_label: "Open-source & Practical Projects",
      stat3_label: "Target Graduation & Full-time Year",
      work_kicker: "Selected Projects 2024 — 2026",
      work_title: "Featured <span class=\"JW8zZq_mark\">Projects</span>",
      work_intro: "Personal, collaborative, and industry R&D software projects. Click on each card to view architecture, tech stack, and deliverables.",
      tab_all: "All",
      tab_ai: "AI & R&D",
      tab_fullstack: "Full-stack Web",
      tab_php: "PHP & MVC",
      tab_mobile: "Mobile",
      view_case_study: "View Project Details →",
      work_cv_btn: "Download CV (PDF)",
      work_github_btn: "View All on GitHub",
      cert_kicker: "Certifications & Credentials",
      cert_title: "Certified by <span class=\"JW8zZq_mark\">Google & Coursera</span>",
      cert_intro: "International professional credentials issued by Google and Coursera. Hover to pause the carousel.",
      cert_ai_desc: "Mastering generative AI tools, prompt engineering methodologies, workflow optimizations, and responsible AI deployment.",
      cert_ux_desc: "End-to-end user experience process: user research, wireframing, Figma prototyping, design systems, and usability testing.",
      cert_view_pdf: "View Original PDF →",
      svc_kicker: "Specialization",
      svc_intro: "Core technical domains with hands-on expertise — from frontend web architecture to enterprise AI systems.",
      svc1_title: "AI & RAG Engineering",
      svc1_desc: "Integrating Large Language Models (LLMs), RAG pipelines, and vector databases into production web services.",
      svc1_i1: "RAG pipelines with Qdrant / Vector DB",
      svc1_i2: "Integration of Ollama, vLLM, OpenAI & Claude",
      svc1_i3: "Intelligent domain AI chatbots",
      svc2_title: "Full-Stack Web Development",
      svc2_desc: "Engineering modern, scalable web applications with performant frontend and secure backend APIs.",
      svc2_i1: "Frontend: React.js, TypeScript, Next.js",
      svc2_i2: "Backend: NestJS, Express.js, Laravel REST API",
      svc2_i3: "Role & Permission security, JWT auth",
      svc3_title: "Database & UI/UX",
      svc3_desc: "Relational database schema modeling, SQL query tuning, and intuitive UX prototyping.",
      svc3_i1: "MySQL, PostgreSQL, MongoDB, Indexing",
      svc3_i2: "Google UX Design Certified Professional",
      svc3_i3: "Figma design systems & wireframing",
      view_projects: "View projects",
      proc_kicker: "Engineering Process",
      proc_title: "4-Step <span class=\"JW8zZq_mark\">Development Process</span>",
      step1_title: "Requirements Analysis",
      step1_sub: "requirements & research",
      step1_desc: "Analyze business problems, research user needs, inspect data schemas, and clearly define system scope.",
      step2_title: "Design & Prototype",
      step2_sub: "architecture & UI/UX",
      step2_desc: "Design database ERDs, structure RESTful API endpoints, and prototype interactive Figma interfaces.",
      step3_title: "Coding & AI Integration",
      step3_sub: "coding & AI integration",
      step3_desc: "Implement frontend, engineer backend logic, integrate AI/RAG models, maintain clean code standards, and test thoroughly.",
      step4_title: "Testing & Deployment",
      step4_sub: "testing & deployment",
      step4_desc: "Execute functional testing, optimize web vital performance, deploy to cloud environments, and provide full technical documentation.",
      partners_label: "Education & Collaborative Partners",
      contact_kicker: "Contact",
      contact_title: "Work with<br/>me<span class=\"JW8zZq_q\">?</span>",
      contact_lead: "I am actively seeking internship and full-time opportunities in Full-Stack and AI Engineering. Feel free to reach out anytime!",
      contact_mail_title: "Send me an email",
      contact_social_label: "Connect via Social Media:",
      form_title: "Quick Message",
      form_name_label: "Your name",
      form_email_label: "Email",
      form_type_label: "Topic of Interest",
      form_msg_label: "Message",
      form_msg_ph: "Tell me about your project or opportunity…",
      form_submit: "Send Message",
      modal_client: "Organization / Scope",
      modal_year: "Year",
      modal_role: "Role",
      modal_duration: "Duration",
      modal_prev_prefix: "← ",
      modal_next_suffix: " →",
      modal_result_lbl: "Highlights & Results: ",
      modal_view_github: "View Source on GitHub →",
      modal_view_live: "Live Demo ↗",
      toast_copy_email: "✓ Email copied to clipboard: ",
      toast_form_sent: "Thank you {name}! Your message has been sent successfully.",
      footer_rights: "All rights reserved."
    }
  };

  // 2. REAL PROJECTS DATA (VI & EN)
  const PROJECTS = {
    vi: [
      {
        id: "caigent",
        title: "CAIGent — AI Hosting & RAG Platform",
        category: "AI & R&D",
        catKey: "AI & R&D",
        summary: "Nền tảng trợ lý AI và quy trình RAG doanh nghiệp trên kiến trúc 4 repositories.",
        image: "image/caigent_preview.png",
        client: "Hodfords Viet Nam Co., Ltd (UK Client)",
        year: "2026",
        roleIn: "AI R&D Intern",
        duration: "3 tháng (06/2026 – 08/2026)",
        description: "Tham gia phát triển CAIGent, nền tảng trợ lý AI kết hợp quy trình RAG (Retrieval-Augmented Generation). Xây dựng tính năng phân quyền Role & Permission an toàn giữa frontend và backend, tích hợp đặt lịch Calendly xuyên suốt 4 repos, cải thiện LLM/RAG guardrails, streaming Ollama và đánh giá mô hình local.",
        result: "Nhận đánh giá cao từ Manager Orlando Adam (Hodfords) về tinh thần chủ động giải quyết vấn đề và giao tiếp tiếng Anh trôi chảy với đối tác tại UK.",
        tags: "React, NestJS, Python, Qdrant Vector DB, Ollama, vLLM, RAG, Jira"
      },
      {
        id: "kimlico",
        title: "Kimlico Shop — Website Hoa Tươi & Decor",
        category: "Full-stack Web",
        catKey: "Full-stack Web",
        summary: "Website thương mại điện tử hoa tươi & trang trí cho khách hàng thực tế tại Hodfords.",
        image: "image/kimlico_preview.jpg",
        client: "Kimlico Floral & Decor (Hodfords Client)",
        year: "2026",
        roleIn: "WordPress & Frontend Developer",
        duration: "4 tuần (06/2026 – 07/2026)",
        description: "Xây dựng website bán hoa tươi trực tuyến trên nền tảng WordPress (Theme, Plugins, Page Builder), quản lý hosting cPanel và xử lý lỗi tương thích phiên bản PHP. Trực tiếp họp thu thập yêu cầu từ khách hàng, thiết kế lại giao diện bằng Figma và triển khai bộ khung giao diện hoàn chỉnh.",
        result: "Bàn giao phiên bản nền tảng hoàn chỉnh đúng giao diện Figma mới, giúp khách hàng xem trước và phản hồi trực tiếp.",
        tags: "WordPress, PHP, Figma, cPanel, SVN, Responsive UI",
        liveUrl: "https://www.kimlico.com"
      },
      {
        id: "edupulse",
        title: "EduPulse — Nền tảng học trực tuyến MERN",
        category: "Full-stack Web",
        catKey: "Full-stack Web",
        summary: "Hệ thống e-learning kết nối tương tác trực tiếp giữa giảng viên và học viên.",
        image: "image/edupulse_preview.png",
        client: "Passerelles Numériques Vietnam (Đồ án)",
        year: "2026",
        roleIn: "Full-Stack Developer (Team Leader)",
        duration: "8 tuần",
        description: "Nền tảng học trực tuyến toàn diện theo mô hình MERN Stack. Cho phép giảng viên tạo khóa học, quản lý video bài giảng, tạo bài kiểm tra trắc nghiệm và học viên theo dõi lộ trình học tập trực quan. Tích hợp trao đổi thời gian thực, quản lý giỏ hàng khóa học và phân quyền bảo mật JWT.",
        result: "Đạt điểm xuất sắc trong đồ án tốt nghiệp chuyên ngành Web Full-stack tại PNV.",
        tags: "React.js, Node.js, Express, MongoDB, Socket.io, TailwindCSS, JWT",
        github: "https://github.com/manhnguyen270724-sudo/EduPulse"
      },
      {
        id: "ailenbang",
        title: "Ai Lên Bảng? — 3D Classroom Game",
        category: "AI & R&D",
        catKey: "AI & R&D",
        summary: "Trò chơi tương tác 3D gọi tên sinh viên, chia nhóm ngẫu nhiên và bốc thăm sinh động.",
        image: "image/ailenbang_preview.png",
        client: "Sản phẩm EdTech cá nhân",
        year: "2026",
        roleIn: "Frontend & 3D Interactive Developer",
        duration: "4 tuần",
        description: "Ứng dụng web 3D tương tác phòng học được xây dựng bằng TypeScript và Three.js. Hỗ trợ giáo viên nhập danh sách lớp, tự động chia nhóm ngẫu nhiên theo tiêu chí cân bằng, quay số bốc thăm may mắn với hiệu ứng xúc xắc / vòng quay 3D và âm thanh sống động.",
        result: "Được ứng dụng thực tế trong các buổi học tại PNV với hơn 500+ lượt quay thưởng hào hứng.",
        tags: "TypeScript, Three.js, 3D Web Animation, Web Audio API, Vite",
        github: "https://github.com/manhnguyen270724-sudo/ai-len-bang",
        liveUrl: "https://ai-len-bang.vercel.app/"
      },
      {
        id: "nmsupermarket",
        title: "NMSuperMarket — Siêu thị trực tuyến & AI Chatbot",
        category: "Full-stack Web",
        catKey: "Full-stack Web",
        summary: "Hệ thống thương mại điện tử siêu thị end-to-end với trợ lý AI tư vấn mua sắm 24/7.",
        image: "image/nmsupermarket_preview.png",
        client: "Dự án thương mại điện tử",
        year: "2026",
        roleIn: "Full-Stack Developer",
        duration: "8 tuần (06/2026 – 08/2026)",
        description: "Xây dựng hệ thống siêu thị trực tuyến toàn diện trên kiến trúc 3 repositories. Frontend xây dựng bằng React với trải nghiệm mượt mà, backend RESTful API bằng Laravel và MySQL. Tích hợp AI Chatbot thông minh giúp tự động trả lời thắc mắc, gợi ý sản phẩm và tra cứu tình trạng đơn hàng tức thì.",
        result: "Giảm 40% thời gian xử lý các thắc mắc thông thường của khách hàng nhờ AI chatbot tích hợp.",
        tags: "React, Laravel, MySQL, AI Chatbot, REST API, Git Submodules",
        github: "https://github.com/NMSuperMarket"
      },
      {
        id: "foodhub",
        title: "FoodHUB — Nền tảng đặt món & Voucher",
        category: "Full-stack Web",
        catKey: "Full-stack Web",
        summary: "Website đặt đồ ăn online với tính năng giỏ hàng thông minh và hệ thống voucher ưu đãi.",
        image: "image/foodhub_preview.png",
        client: "Dự án nhóm PNV",
        year: "2025",
        roleIn: "Frontend & API Developer",
        duration: "6 tuần",
        description: "Nền tảng đặt món trực tuyến với giao diện tối ưu: danh mục món ăn đa dạng, giỏ hàng lưu trạng thái theo phiên, bộ lọc theo giá và đánh giá, cùng hệ thống áp mã giảm giá tự động tính toán chi phí.",
        result: "Hoàn thành trước thời hạn cam kết và nhận đánh giá xuất sắc về trải nghiệm người dùng (UX).",
        tags: "JavaScript, HTML5, CSS3, REST API, JSON Server, Responsive",
        github: "https://github.com/manhnguyen270724-sudo"
      },
      {
        id: "library_mvc",
        title: "Library MVC — Hệ thống quản lý thư viện chuẩn MVC",
        category: "PHP & MVC",
        catKey: "PHP & MVC",
        summary: "Hệ thống quản lý thư viện trường học theo mô hình MVC thuần PHP vững chắc.",
        image: "image/library_mvc_preview.png",
        client: "Đồ án kiến trúc phần mềm",
        year: "2025",
        roleIn: "Backend Developer",
        duration: "5 tuần",
        description: "Xây dựng phần mềm quản lý thư viện chuyên nghiệp: quản lý mượn/trả sách, kiểm soát tồn kho, phân quyền bạn đọc và thủ thư, tìm kiếm sách nâng cao và xuất báo cáo thống kê tình trạng mượn theo tháng.",
        result: "Đạt chuẩn cấu trúc MVC sạch (Clean Architecture), mã nguồn dễ bảo trì và mở rộng.",
        tags: "PHP Pure, MVC Architecture, MySQL, OOP, Bootstrap",
        github: "https://github.com/manhnguyen270724-sudo/library_mvc_project"
      },
      {
        id: "office_php",
        title: "Office PHP — Quản lý nhân sự & công việc văn phòng",
        category: "PHP & MVC",
        catKey: "PHP & MVC",
        summary: "Ứng dụng web quản lý nhân viên, phòng ban và nhiệm vụ công việc trực quan.",
        image: "image/office_php_preview.png",
        client: "Dự án nội bộ",
        year: "2025",
        roleIn: "Full-Stack Developer",
        duration: "4 tuần (12/2025)",
        description: "Hệ thống quản lý văn phòng nội bộ: quản lý hồ sơ nhân viên, danh mục phòng ban, phân công nhiệm vụ và theo dõi tiến độ công việc theo thời gian thực với phân quyền quản trị chi tiết.",
        result: "Hoàn thiện trọn vẹn quy trình CRUD bảo mật với giao diện quản trị thân thiện.",
        tags: "PHP, MySQL, JavaScript, CRUD, Bootstrap, Session Security",
        github: "https://github.com/manhnguyen270724-sudo/office_PHP"
      },
      {
        id: "casioshop",
        title: "Casio Shop — Ứng dụng & Web bán đồng hồ Casio",
        category: "Mobile",
        catKey: "Mobile",
        summary: "Ứng dụng bán đồng hồ Casio hiện đại với catalog sản phẩm, giỏ hàng và bộ lọc thông minh.",
        image: "image/casio_shop_preview.png",
        client: "Mobile Programming 2 Project",
        year: "2025",
        roleIn: "Mobile / Frontend Developer",
        duration: "6 tuần",
        description: "Ứng dụng di động và website trưng bày các dòng đồng hồ Casio chính hãng. Xây dựng catalog sản phẩm đẹp mắt, bộ lọc thông minh theo giá và phong cách, tính năng thêm vào giỏ hàng và xem chi tiết sản phẩm.",
        result: "Ứng dụng chạy mượt mà trên cả thiết bị di động và môi trường web, tối ưu tốc độ render.",
        tags: "React Native, TypeScript, JavaScript, REST API, Mobile UI/UX",
        github: "https://github.com/manhnguyen270724-sudo/mobile-casioshop"
      }
    ],
    en: [
      {
        id: "caigent",
        title: "CAIGent — AI Hosting & RAG Platform",
        category: "AI & R&D",
        catKey: "AI & R&D",
        summary: "Enterprise AI assistant platform and multi-repo RAG pipeline engineering.",
        image: "image/caigent_preview.png",
        client: "Hodfords Viet Nam Co., Ltd (UK Client)",
        year: "2026",
        roleIn: "AI R&D Intern",
        duration: "3 months (Jun 2026 – Aug 2026)",
        description: "Contributed to CAIGent, an enterprise AI assistant platform with Retrieval-Augmented Generation (RAG) workflows across four repositories. Engineered safe Role & Permission features across frontend and backend, integrated end-to-end Calendly booking, improved LLM/RAG guardrails, Ollama streaming, and evaluated local models for RAG quality.",
        result: "Commended by Manager Orlando Adam (Hodfords) for methodical debugging skills, proactive attitude, and professional English collaboration with UK-based stakeholders.",
        tags: "React, NestJS, Python, Qdrant Vector DB, Ollama, vLLM, RAG, Jira"
      },
      {
        id: "kimlico",
        title: "Kimlico Shop — Floral & Decor E-Commerce",
        category: "Full-stack Web",
        catKey: "Full-stack Web",
        summary: "Client e-commerce website for fresh flowers & floral decor built during Hodfords internship.",
        image: "image/kimlico_preview.jpg",
        client: "Kimlico Floral & Decor (Hodfords Client)",
        year: "2026",
        roleIn: "WordPress & Frontend Developer",
        duration: "4 weeks (Jun 2026 – Jul 2026)",
        description: "Built an online flower shop on WordPress (custom theme, plugins, page builder), managed cPanel hosting, and resolved server PHP version compatibility issues. Gathered requirements directly from the client, redesigned layouts in Figma, and delivered the complete base website.",
        result: "Delivered the full base website aligned with the redesigned Figma layout for direct client review and feedback.",
        tags: "WordPress, PHP, Figma, cPanel, SVN, Responsive UI",
        liveUrl: "https://www.kimlico.com"
      },
      {
        id: "edupulse",
        title: "EduPulse — MERN Stack E-Learning Platform",
        category: "Full-stack Web",
        catKey: "Full-stack Web",
        summary: "Full-featured online education platform connecting instructors and students.",
        image: "image/edupulse_preview.png",
        client: "Passerelles Numériques Vietnam (Capstone)",
        year: "2026",
        roleIn: "Full-Stack Developer (Team Leader)",
        duration: "8 weeks",
        description: "A comprehensive MERN stack e-learning system allowing instructors to publish courses, upload video lectures, and create quizzes, while enabling students to track learning roadmaps. Integrates real-time discussion, course cart workflows, and secure JWT authentication.",
        result: "Achieved an 'A' grade in the specialized Full-Stack Web Capstone at PNV.",
        tags: "React.js, Node.js, Express, MongoDB, Socket.io, TailwindCSS, JWT",
        github: "https://github.com/manhnguyen270724-sudo/EduPulse"
      },
      {
        id: "ailenbang",
        title: "Ai Lên Bảng? — 3D Classroom Game",
        category: "AI & R&D",
        catKey: "AI & R&D",
        summary: "Interactive 3D web game for student picker, team randomization, and lucky draws.",
        image: "image/ailenbang_preview.png",
        client: "Personal EdTech Product",
        year: "2026",
        roleIn: "Frontend & 3D Interactive Developer",
        duration: "4 weeks",
        description: "An engaging 3D classroom web application built with TypeScript and Three.js. Supports importing student rosters, smart random team generation with balanced criteria, animated 3D lucky wheel / dice roll scenes, and immersive sound effects.",
        result: "Actively adopted in PNV classrooms with over 500+ successful interactive draw sessions.",
        tags: "TypeScript, Three.js, 3D Web Animation, Web Audio API, Vite",
        github: "https://github.com/manhnguyen270724-sudo/ai-len-bang",
        liveUrl: "https://ai-len-bang.vercel.app/"
      },
      {
        id: "nmsupermarket",
        title: "NMSuperMarket — Online Supermarket & AI Chatbot",
        category: "Full-stack Web",
        catKey: "Full-stack Web",
        summary: "End-to-end supermarket e-commerce platform with 24/7 AI shopping assistant.",
        image: "image/nmsupermarket_preview.png",
        client: "E-Commerce Project",
        year: "2026",
        roleIn: "Full-Stack Developer",
        duration: "8 weeks (Jun 2026 – Aug 2026)",
        description: "Engineered an end-to-end supermarket platform across 3 repositories. Developed a responsive React frontend and a performant Laravel REST API backend with MySQL. Integrated an AI Chatbot for 24/7 product recommendations and immediate order tracking.",
        result: "Reduced routine customer inquiry response times by 40% via automated AI assistant.",
        tags: "React, Laravel, MySQL, AI Chatbot, REST API, Git Submodules",
        github: "https://github.com/NMSuperMarket"
      },
      {
        id: "foodhub",
        title: "FoodHUB — Online Food Ordering Platform",
        category: "Full-stack Web",
        catKey: "Full-stack Web",
        summary: "Online food ordering web application with dynamic cart and voucher discount system.",
        image: "image/foodhub_preview.png",
        client: "PNV Team Project",
        year: "2025",
        roleIn: "Frontend & API Developer",
        duration: "6 weeks",
        description: "An online food ordering platform featuring restaurant menu browsing, persistent session-based shopping cart, category filters, and an automated coupon validation engine.",
        result: "Delivered ahead of schedule and praised for responsive design and clean user experience.",
        tags: "JavaScript, HTML5, CSS3, REST API, JSON Server, Responsive",
        github: "https://github.com/manhnguyen270724-sudo"
      },
      {
        id: "library_mvc",
        title: "Library MVC — Clean MVC Library Management",
        category: "PHP & MVC",
        catKey: "PHP & MVC",
        summary: "School library management system built with clean pure PHP MVC architecture.",
        image: "image/library_mvc_preview.png",
        client: "Software Architecture Coursework",
        year: "2025",
        roleIn: "Backend Developer",
        duration: "5 weeks",
        description: "Designed a robust library management solution: book borrow/return cycles, inventory tracking, role-based access for librarians and readers, advanced search filters, and monthly statistical reports.",
        result: "Strictly adheres to Clean MVC Architecture principles with maintainable, extensible code.",
        tags: "PHP Pure, MVC Architecture, MySQL, OOP, Bootstrap",
        github: "https://github.com/manhnguyen270724-sudo/library_mvc_project"
      },
      {
        id: "office_php",
        title: "Office PHP — Employee & Task Administration",
        category: "PHP & MVC",
        catKey: "PHP & MVC",
        summary: "Web administration portal for corporate employees, departments, and tasks.",
        image: "image/office_php_preview.png",
        client: "Internal Application",
        year: "2025",
        roleIn: "Full-Stack Developer",
        duration: "4 weeks (Dec 2025)",
        description: "An internal office management system featuring dynamic CRUD functionality for employee profiles, department hierarchies, task assignments, and granular role permissions.",
        result: "Successfully piloted with secure session management and complete CRUD operations.",
        tags: "PHP, MySQL, JavaScript, CRUD, Bootstrap, Session Security",
        github: "https://github.com/manhnguyen270724-sudo/office_PHP"
      },
      {
        id: "casioshop",
        title: "Casio Shop — Mobile & Web E-Commerce",
        category: "Mobile",
        catKey: "Mobile",
        summary: "Modern Casio timepiece store with mobile shopping cart and smart search filters.",
        image: "image/casio_shop_preview.png",
        client: "Mobile Programming 2 Project",
        year: "2025",
        roleIn: "Mobile / Frontend Developer",
        duration: "6 weeks",
        description: "Mobile and web showcase application for Casio timepieces. Built a sleek product catalog, price/model filtering, local cart caching, and responsive product detail views.",
        result: "Runs smoothly on both mobile devices and desktop browsers with optimized rendering.",
        tags: "React Native, TypeScript, JavaScript, REST API, Mobile UI/UX",
        github: "https://github.com/manhnguyen270724-sudo/mobile-casioshop"
      }
    ]
  };

  let currentLang = localStorage.getItem('portfolio_lang') || 'vi';

  // 3. RENDER PROJECT CARDS
  const projectsGrid = document.getElementById('projects-grid');

  function renderProjectCards() {
    if (!projectsGrid) return;
    const list = PROJECTS[currentLang] || PROJECTS.vi;
    projectsGrid.innerHTML = '';

    list.forEach((p, index) => {
      const pitem = document.createElement('div');
      pitem.className = 'JW8zZq_pitem';
      pitem.style.setProperty('--d', index);
      pitem.setAttribute('data-category', p.catKey);

      // Variations in angle and tape/pin for scrapbook vibe
      const angles = ['--r:-2deg;--tr:-3deg', '--r:1.8deg;--tr:3deg', '--r:-1.2deg;--tr:-2.5deg', '--r:2deg;--tr:2.5deg'];
      const angle = angles[index % angles.length];
      const pinClass = (index % 2 === 0) ? 'JW8zZq_tape' : 'JW8zZq_pin';

      pitem.innerHTML = `
        <article class="JW8zZq_pcard" style="${angle}">
          <span class="${pinClass}" aria-hidden="true"></span>
          <div class="JW8zZq_cover">
            <img src="${p.image}" alt="${p.title}" loading="lazy"/>
            <span class="JW8zZq_peek">${I18N[currentLang].view_case_study}</span>
          </div>
          <div class="JW8zZq_meta">
            <div>
              <h3 class="card-title">${p.title}</h3>
              <p class="card-summary">${p.summary}</p>
            </div>
            <span class="JW8zZq_go" aria-hidden="true">
              <svg viewBox="0 0 18 18"><path d="M2 9h13M10 4l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
            </span>
          </div>
          <button class="JW8zZq_pc-btn" type="button" aria-label="Xem chi tiết: ${p.title}"></button>
        </article>
      `;

      // Click card to open modal
      pitem.querySelector('.JW8zZq_pcard').addEventListener('click', () => {
        openModal(index);
      });

      projectsGrid.appendChild(pitem);
    });
  }

  // 4. LANGUAGE SWITCHER FUNCTION
  function setLanguage(lang) {
    if (!I18N[lang]) lang = 'vi';
    currentLang = lang;
    localStorage.setItem('portfolio_lang', lang);
    document.documentElement.setAttribute('lang', lang);

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    const dict = I18N[lang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('.JW8zZq_cert-desc').forEach(el => {
      const vi = el.getAttribute('data-desc-vi');
      const en = el.getAttribute('data-desc-en');
      if (vi && en) {
        el.textContent = lang === 'en' ? en : vi;
      }
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (dict[key]) {
        el.setAttribute('title', dict[key]);
      }
    });

    if (dict.page_title) {
      document.title = dict.page_title;
    }

    const badgeText = document.getElementById('badge-textpath');
    if (badgeText && dict.hero_badge) {
      badgeText.textContent = dict.hero_badge;
    }

    const msgInput = document.getElementById('sb-f-msg');
    if (msgInput && dict.form_msg_ph) {
      msgInput.setAttribute('placeholder', dict.form_msg_ph);
    }

    // Re-render project cards in current language
    renderProjectCards();

    // Re-apply filter if needed
    const activeTab = document.querySelector('.JW8zZq_tab.JW8zZq_on');
    if (activeTab) {
      filterProjects(activeTab.getAttribute('data-cat') || 'all');
    }

    if (modal && modal.style.display !== 'none') {
      renderModal(currentProjectIndex);
    }
  }

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setLanguage(btn.dataset.lang);
    });
  });

  // 5. FILTER PROJECTS LOGIC
  function filterProjects(cat) {
    const items = document.querySelectorAll('.JW8zZq_pitem');
    items.forEach(item => {
      const itemCat = item.getAttribute('data-category');
      if (cat === 'all' || itemCat === cat) {
        item.classList.remove('hidden');
        item.style.display = 'block';
        item.style.opacity = '1';
        item.style.transform = 'scale(1)';
      } else {
        item.classList.add('hidden');
        item.style.display = 'none';
        item.style.opacity = '0';
        item.style.transform = 'scale(0.95)';
      }
    });
  }

  const tabButtons = document.querySelectorAll('.JW8zZq_tab');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => {
        b.classList.remove('JW8zZq_on');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('JW8zZq_on');
      btn.setAttribute('aria-pressed', 'true');
      const cat = btn.getAttribute('data-cat') || 'all';
      filterProjects(cat);
    });
  });

  // 6. MODAL SYSTEM
  const modal = document.getElementById('case-study-modal');
  const modalBg = document.getElementById('modal-backdrop');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalPrevBtn = document.getElementById('modal-prev-btn');
  const modalNextBtn = document.getElementById('modal-next-btn');

  const modalHeroImg = document.getElementById('modal-hero-img');
  const modalCat = document.getElementById('modal-cat');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalResult = document.getElementById('modal-result');
  const modalTags = document.getElementById('modal-tags');
  const modalClient = document.getElementById('modal-client');
  const modalYear = document.getElementById('modal-year');
  const modalRole = document.getElementById('modal-role');
  const modalDuration = document.getElementById('modal-duration');
  const modalVisitWrap = document.getElementById('modal-visit-wrap');
  const modalGithubLink = document.getElementById('modal-github-link');
  const modalLiveLink = document.getElementById('modal-live-link');

  let currentProjectIndex = 0;

  function renderModal(index) {
    const list = PROJECTS[currentLang] || PROJECTS.vi;
    if (index < 0) index = list.length - 1;
    if (index >= list.length) index = 0;
    currentProjectIndex = index;

    const p = list[index];
    if (!p) return;

    if (modalHeroImg) modalHeroImg.src = p.image || '';
    if (modalCat) modalCat.textContent = p.category || '';
    if (modalTitle) modalTitle.textContent = p.title || '';
    if (modalDesc) modalDesc.textContent = p.description || p.summary || '';
    
    if (modalResult) {
      if (p.result) {
        const lbl = I18N[currentLang].modal_result_lbl || 'Kết quả: ';
        modalResult.textContent = `${lbl}${p.result}`;
        modalResult.style.display = 'block';
      } else {
        modalResult.textContent = '';
        modalResult.style.display = 'none';
      }
    }

    if (modalTags) {
      modalTags.innerHTML = '';
      if (p.tags) {
        p.tags.split(',').forEach(tag => {
          const span = document.createElement('span');
          span.textContent = tag.trim();
          modalTags.appendChild(span);
        });
      }
    }

    if (modalClient) modalClient.textContent = p.client || '—';
    if (modalYear) modalYear.textContent = p.year || '—';
    if (modalRole) modalRole.textContent = p.roleIn || '—';
    if (modalDuration) modalDuration.textContent = p.duration || '—';

    // Live Demo & GitHub links
    if (modalVisitWrap) {
      let hasAnyLink = false;

      if (modalLiveLink) {
        if (p.liveUrl) {
          modalLiveLink.href = p.liveUrl;
          const liveSpan = modalLiveLink.querySelector('span');
          if (liveSpan) liveSpan.textContent = I18N[currentLang].modal_view_live || 'Trải nghiệm trực tiếp ↗';
          modalLiveLink.style.display = 'inline-flex';
          hasAnyLink = true;
        } else {
          modalLiveLink.style.display = 'none';
        }
      }

      if (modalGithubLink) {
        if (p.github) {
          modalGithubLink.href = p.github;
          const btnSpan = modalGithubLink.querySelector('span');
          if (btnSpan) btnSpan.textContent = I18N[currentLang].modal_view_github || 'Xem mã nguồn trên GitHub →';
          modalGithubLink.style.display = 'inline-flex';
          hasAnyLink = true;
        } else {
          modalGithubLink.style.display = 'none';
        }
      }

      modalVisitWrap.style.display = hasAnyLink ? 'flex' : 'none';
    }

    const prevIdx = (currentProjectIndex - 1 + list.length) % list.length;
    const nextIdx = (currentProjectIndex + 1) % list.length;
    const prevPrefix = I18N[currentLang].modal_prev_prefix || '← ';
    const nextSuffix = I18N[currentLang].modal_next_suffix || ' →';
    if (modalPrevBtn) modalPrevBtn.textContent = `${prevPrefix}${list[prevIdx].title}`;
    if (modalNextBtn) modalNextBtn.textContent = `${list[nextIdx].title}${nextSuffix}`;
  }

  function openModal(index) {
    renderModal(index);
    if (modal) {
      modal.style.display = 'grid';
      document.body.style.overflow = 'hidden';
    }
  }

  function closeModal() {
    if (modal) {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }
  }

  if (modalBg) modalBg.addEventListener('click', closeModal);
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalPrevBtn) modalPrevBtn.addEventListener('click', () => renderModal(currentProjectIndex - 1));
  if (modalNextBtn) modalNextBtn.addEventListener('click', () => renderModal(currentProjectIndex + 1));

  document.addEventListener('keydown', (e) => {
    if (modal && modal.style.display !== 'none') {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') renderModal(currentProjectIndex - 1);
      if (e.key === 'ArrowRight') renderModal(currentProjectIndex + 1);
    }
  });

  // 7. SCROLL PROGRESS & SCROLLSPY
  const progressBar = document.querySelector('.JW8zZq_progress');
  const navHeader = document.querySelector('header.JW8zZq_nav');
  const navLinks = document.querySelectorAll('.JW8zZq_nav-links a');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    
    if (progressBar) progressBar.style.width = `${progress}%`;

    if (navHeader) {
      if (scrollTop > 20) {
        navHeader.classList.add('JW8zZq_scrolled');
        document.body.classList.add('JW8zZq_scrolled');
      } else {
        navHeader.classList.remove('JW8zZq_scrolled');
        document.body.classList.remove('JW8zZq_scrolled');
      }
    }

    const scrollPos = scrollTop + 140;
    const allSecs = [
      document.getElementById('sb-contact'),
      document.getElementById('sb-process'),
      document.getElementById('sb-services'),
      document.getElementById('sb-certs'),
      document.getElementById('sb-work'),
      document.getElementById('sb-about'),
      document.getElementById('sb-top')
    ];

    let currentId = '';
    for (const sec of allSecs) {
      if (sec && sec.offsetTop <= scrollPos) {
        currentId = sec.id;
        break;
      }
    }

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#${currentId}`) {
        link.classList.add('JW8zZq_cur');
      } else {
        link.classList.remove('JW8zZq_cur');
      }
    });
  });

  // 8. MOBILE BURGER MENU
  const burgerBtn = document.querySelector('.JW8zZq_burger');
  if (burgerBtn && navHeader) {
    burgerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navHeader.classList.toggle('JW8zZq_open');
      burgerBtn.classList.toggle('JW8zZq_open', isOpen);
      burgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navHeader.classList.remove('JW8zZq_open');
        burgerBtn.classList.remove('JW8zZq_open');
        burgerBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (!navHeader.contains(e.target)) {
        navHeader.classList.remove('JW8zZq_open');
        burgerBtn.classList.remove('JW8zZq_open');
        burgerBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 9. TOAST NOTIFICATION
  const toast = document.getElementById('toast');
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3400);
  }

  // 10. COPY EMAIL
  const mailBtn = document.querySelector('.JW8zZq_mail');
  if (mailBtn) {
    mailBtn.addEventListener('click', () => {
      const email = 'manh.nguyen27@student.passerellesnumeriques.org';
      const dict = I18N[currentLang] || I18N.vi;
      navigator.clipboard.writeText(email).then(() => {
        showToast((dict.toast_copy_email || '✓ Đã sao chép email: ') + email);
      }).catch(() => {
        window.location.href = `mailto:${email}`;
      });
    });
  }

  // 11. CONTACT FORM
  const contactForm = document.querySelector('.JW8zZq_notebook form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('sb-f-name');
      const senderName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : (currentLang === 'en' ? 'friend' : 'bạn');
      const dict = I18N[currentLang] || I18N.vi;
      const msg = (dict.toast_form_sent || 'Cảm ơn {name}! Lời nhắn của bạn đã được gửi.').replace('{name}', senderName);
      showToast(msg);
      contactForm.reset();
    });
  }

  // 12. REVEAL ANIMATIONS
  const revealElements = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'none';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    revealElements.forEach(el => observer.observe(el));
  }

  // INITIALIZE
  setLanguage(currentLang);

  // ══════════════════════════════════════════════════
  // FUN & PLAYFUL INTERACTIVE ANIMATIONS
  // ══════════════════════════════════════════════════

  // 1. CLICK BURST (Doodle Sparkles & Code Doodles)
  const doodleIcons = ['✨', '✦', '★', '</>', '{ }', '⚡', '☕', '💡', '01', 'fn()', '★'];
  const doodleColors = ['#D7261E', '#E3C64A', '#7FA6DA', '#E59AAE', '#161513', '#27c93f'];

  document.addEventListener('click', (e) => {
    // Avoid burst when clicking modal close or inputs
    if (e.target.closest('input, textarea, select')) return;

    const count = 6;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'doodle-sparkle';
      el.textContent = doodleIcons[Math.floor(Math.random() * doodleIcons.length)];
      el.style.color = doodleColors[Math.floor(Math.random() * doodleColors.length)];
      el.style.fontSize = `${Math.floor(Math.random() * 12 + 13)}px`;

      const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.4 - 0.2);
      const dist = Math.random() * 45 + 35;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist;
      const rot = Math.random() * 180 - 90;

      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
      el.style.setProperty('--tx', `${tx}px`);
      el.style.setProperty('--ty', `${ty}px`);
      el.style.setProperty('--rot', `${rot}deg`);

      document.body.appendChild(el);
      setTimeout(() => el.remove(), 750);
    }
  });

  // 2. 3D CARD TILT ON MOUSEMOVE
  function init3DTilt(elements, maxTilt = 10) {
    elements.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -maxTilt;
        const rotateY = ((x - centerX) / centerX) * maxTilt;

        card.style.transform = `perspective(700px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.03, 1.03, 1.03)`;
        card.style.transition = 'transform 0.1s ease-out';
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
      });
    });
  }

  // Tilt polaroid
  const polaroids = document.querySelectorAll('.JW8zZq_polaroid, .JW8zZq_cert-card');
  init3DTilt(polaroids, 8);

  // Tilt project cards dynamically as they are rendered
  const observer = new MutationObserver(() => {
    const pcards = document.querySelectorAll('.JW8zZq_pcard');
    init3DTilt(pcards, 9);
  });
  if (projectsGrid) observer.observe(projectsGrid, { childList: true });
  init3DTilt(document.querySelectorAll('.JW8zZq_pcard'), 9);

  // 3. INTERACTIVE TODO CHECKLIST IN HERO
  const todoItems = document.querySelectorAll('.JW8zZq_n3 ul li');
  todoItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.stopPropagation();
      item.classList.toggle('done');
      
      // Little confetti soundless celebration
      const rect = item.getBoundingClientRect();
      createMiniConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 8);
    });
  });

  // 4. CONFETTI CELEBRATION FUNCTION
  function createMiniConfetti(originX, originY, count = 35) {
    const colors = ['#D7261E', '#E3C64A', '#7FA6DA', '#E59AAE', '#27c93f', '#ff5f56', '#161513'];
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'confetti-piece';
      p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      p.style.left = `${originX}px`;
      p.style.top = `${originY}px`;
      p.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';

      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 140 + 60;
      const cx = Math.cos(angle) * speed;
      const cy = Math.sin(angle) * speed - 40; // upward bias
      const crot = Math.random() * 720 - 360;

      p.style.setProperty('--cx', `${cx}px`);
      p.style.setProperty('--cy', `${cy}px`);
      p.style.setProperty('--crot', `${crot}deg`);

      document.body.appendChild(p);
      setTimeout(() => p.remove(), 2200);
    }
  }

  // Trigger celebration on CV buttons
  const cvButtons = document.querySelectorAll('a[download]');
  cvButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const rect = btn.getBoundingClientRect();
      createMiniConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 40);
    });
  });

  // 5. COFFEE STAIN EASTER EGG
  const coffeeStain = document.querySelector('.JW8zZq_stain');
  if (coffeeStain) {
    coffeeStain.addEventListener('click', (e) => {
      const rect = coffeeStain.getBoundingClientRect();
      createMiniConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 20);
      showToast('☕ Bạn vừa chạm vào vết cà phê của Mạnh!');
    });
  }

  // 6. FLOATING CODE PARTICLES IN BACKGROUND
  const codeSymbols = ['</>', '{ }', '()', '=>', 'import', 'const', 'git push', 'AI RAG', '★', '01'];
  for (let i = 0; i < 7; i++) {
    const particle = document.createElement('div');
    particle.className = 'code-drift-particle';
    particle.textContent = codeSymbols[i % codeSymbols.length];
    particle.style.left = `${Math.random() * 85 + 5}%`;
    particle.style.top = `${Math.random() * 80 + 10}%`;
    document.body.appendChild(particle);

    // Drifting motion on scroll
    window.addEventListener('scroll', () => {
      const scroll = window.scrollY * 0.15 * (i % 2 === 0 ? 1 : -0.7);
      particle.style.transform = `translateY(${scroll}px) rotate(${scroll * 0.08}deg)`;
    });
  }


  // 7. REAL-TIME PALETTE SWITCHER
  const rootElement = document.querySelector('.JW8zZq_root');
  const paletteDots = document.querySelectorAll('.palette-dot');
  const savedPalette = localStorage.getItem('portfolio_palette') || 'crimson';

  function setPalette(pal) {
    if (rootElement) {
      rootElement.setAttribute('data-palette', pal);
      const accentColors = {
        crimson: '#D7261E',
        ocean: '#0284C7',
        matcha: '#15803D',
        coffee: '#C2410C',
        violet: '#7C3AED',
        midnight: '#00F0FF'
      };
      if (accentColors[pal]) {
        rootElement.style.setProperty('--accent', accentColors[pal]);
      }
    }
    paletteDots.forEach(dot => {
      dot.classList.toggle('active', dot.getAttribute('data-theme-color') === pal);
    });
    localStorage.setItem('portfolio_palette', pal);
  }

  paletteDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const pal = dot.getAttribute('data-theme-color');
      setPalette(pal);
      const title = dot.getAttribute('title');
      showToast(`🎨 Bảng màu: ${title}`);
    });
  });

  setPalette(savedPalette);


  // 8. RETRO LO-FI AMBIENT SYNTH ENGINE (Web Audio API)
  class RetroLoFiEngine {
    constructor() {
      this.ctx = null;
      this.isPlaying = false;
      this.timer = null;
      this.step = 0;
      // Lo-Fi chill chord progression in key of C: Cmaj7, Am7, Dm7, G7
      this.chords = [
        [261.63, 329.63, 392.00, 493.88], // Cmaj7
        [220.00, 261.63, 329.63, 392.00], // Am7
        [293.66, 349.23, 440.00, 523.25], // Dm7
        [196.00, 246.94, 293.66, 349.23]  // G7
      ];
    }

    init() {
      if (!this.ctx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioContext();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    }

    playChord(freqs) {
      if (!this.ctx || !this.isPlaying) return;
      const now = this.ctx.currentTime;
      const duration = 2.4;

      // Master warm filter for vintage warmth
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(650, now);
      filter.Q.setValueAtTime(1.2, now);

      const masterGain = this.ctx.createGain();
      masterGain.gain.setValueAtTime(0.06, now);
      masterGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      filter.connect(masterGain);
      masterGain.connect(this.ctx.destination);

      freqs.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();

        // Warm electric piano tone (triangle + soft detune)
        osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, now);

        // Subtle vibrato
        const lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        lfo.frequency.setValueAtTime(4.5, now);
        lfoGain.gain.setValueAtTime(1.5, now);
        lfo.connect(osc.frequency);
        lfo.start(now);
        lfo.stop(now + duration);

        noteGain.gain.setValueAtTime(0.0, now);
        noteGain.gain.linearRampToValueAtTime(0.25, now + 0.08 + idx * 0.03); // Strum feel
        noteGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        osc.connect(noteGain);
        noteGain.connect(filter);

        osc.start(now + idx * 0.03);
        osc.stop(now + duration);
      });
    }

    start() {
      this.init();
      this.isPlaying = true;
      this.step = 0;
      
      const tick = () => {
        if (!this.isPlaying) return;
        this.playChord(this.chords[this.step]);
        this.step = (this.step + 1) % this.chords.length;
        this.timer = setTimeout(tick, 2200);
      };
      tick();
    }

    stop() {
      this.isPlaying = false;
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
    }

    toggle() {
      if (this.isPlaying) {
        this.stop();
        return false;
      } else {
        this.start();
        return true;
      }
    }
  }

  const lofiEngine = new RetroLoFiEngine();
  const lofiBtn = document.getElementById('lofi-player');
  const lofiStatus = document.getElementById('lofi-status');

  if (lofiBtn) {
    lofiBtn.addEventListener('click', () => {
      const isNowPlaying = lofiEngine.toggle();
      lofiBtn.classList.toggle('playing', isNowPlaying);
      if (lofiStatus) {
        const currentLang = localStorage.getItem('portfolio_lang') || 'vi';
        const key = isNowPlaying ? 'music_pause' : 'music_play';
        lofiStatus.textContent = I18N[currentLang][key] || (isNowPlaying ? 'Tạm dừng' : 'Bật nhạc');
      }
      showToast(isNowPlaying ? '🎵 Đang phát Lo-Fi Chill Chords...' : '⏸ Đã tạm dừng nhạc.');
    });
  }

});
