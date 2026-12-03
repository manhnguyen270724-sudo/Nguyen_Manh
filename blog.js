/**
 * Official Dev Journal & Blog Logic - Nguyễn Mạnh
 * Bilingual VI/EN, Category Filter, Search, URL Hash Deep-linking, Reader Progress, Bookmarks
 */
document.addEventListener('DOMContentLoaded', () => {
  const BLOG_I18N = {
    vi: {
      page_title: "Blog & Nhật Ký Kỹ Sư — Nguyễn Mạnh",
      nav_home: "Trang chủ",
      nav_about: "Giới thiệu",
      nav_work: "Dự án",
      nav_blog: "Blog",
      nav_contact: "Liên hệ",
      btn_cv: "Tải CV",
      hero_kicker: "// SỔ TAY KỸ SƯ & NHẬT KÝ THỰC TẬP · 2024 — 2026",
      hero_title: "Chuyện <span class=\"JW8zZq_mark\">Học Tập</span>, Đi Thực Tập &amp; Góc Nhìn <span class=\"JW8zZq_mark\">Thị Trường IT</span>",
      hero_desc: "Nơi mình ghi chép lại hành trình từ sinh viên năm nhất tại PNV Đà Nẵng, những bài học thực chiến ở kỳ thực tập AI R&D tại Hodfords, đến cảm nhận thật trước làn sóng thay đổi của ngành phần mềm hiện nay.",
      note_title: "📌 Mục lục sổ tay:",
      note_1: "🎓 Chuyện học ở PNV: từ MVC thuần đến 3D &amp; AI",
      note_2: "🤖 Thực tập AI R&amp;D: RAG, Qdrant &amp; đối tác UK",
      note_3: "📈 Thị trường IT 2026: AI nâng chuẩn dev ra sao?",
      note_4: "🐛 Kỹ năng Debug: sửa tạm vs sửa tận gốc",
      cat_all: "Tất cả",
      cat_intern: "Thực tập AI R&D",
      cat_market: "Thị trường IT & AI",
      cat_study: "Hành trình học tập",
      cat_debug: "Kỹ năng & Debug",
      search_ph: "Tìm bài viết (vd: RAG, PNV, thị trường)...",
      featured_stamp: "★ BÀI VIẾT NỔI BẬT",
      read_now: "Đọc bài viết →",
      copy_link: "Sao chép link",
      copied_toast: "✓ Đã sao chép đường dẫn bài viết!",
      prev_post: "← Bài trước",
      next_post: "Bài tiếp theo →",
      author_role: "Sinh viên Kỹ thuật Phần mềm (PNV) · Cựu AI R&D Intern (Hodfords)",
      back_portfolio: "← Về Portfolio chính",
      empty_msg: "Không tìm thấy bài viết phù hợp với từ khóa: ",
      footer_rights: "Bảo lưu mọi quyền."
    },
    en: {
      page_title: "Dev Journal & Blog — Nguyen Manh",
      nav_home: "Home",
      nav_about: "About",
      nav_work: "Projects",
      nav_blog: "Blog",
      nav_contact: "Contact",
      btn_cv: "Download CV",
      hero_kicker: "// ENGINEERING NOTES & FIELD JOURNAL · 2024 — 2026",
      hero_title: "Learning Journey, <span class=\"JW8zZq_mark\">Internship</span> &amp; <span class=\"JW8zZq_mark\">IT Market</span> Reflections",
      hero_desc: "Field notes documenting my growth from a Software Engineering student at PNV Da Nang, through my AI R&D internship at Hodfords Viet Nam, to honest reflections on how AI is reshaping software engineering today.",
      note_title: "📌 Inside this notebook:",
      note_1: "🎓 Studying at PNV: pure MVC to 3D &amp; AI",
      note_2: "🤖 AI R&amp;D Intern: RAG, Qdrant &amp; UK team",
      note_3: "📈 IT Market 2026: raising the bar for devs",
      note_4: "🐛 Debugging: temporary patch vs proper fix",
      cat_all: "All Posts",
      cat_intern: "AI R&D Internship",
      cat_market: "IT Market & AI",
      cat_study: "Learning Journey",
      cat_debug: "Debugging & Craft",
      search_ph: "Search articles (e.g. RAG, PNV, market)...",
      featured_stamp: "★ FEATURED STORY",
      read_now: "Read article →",
      copy_link: "Copy link",
      copied_toast: "✓ Article link copied to clipboard!",
      prev_post: "← Previous",
      next_post: "Next Article →",
      author_role: "Software Engineering Student (PNV) · Former AI R&D Intern (Hodfords)",
      back_portfolio: "← Back to Portfolio",
      empty_msg: "No articles matched your search: ",
      footer_rights: "All rights reserved."
    }
  };

  const POSTS = {
    vi: [
      {
        id: "ai-rd-internship",
        cat: "intern",
        catLabel: "Thực tập AI R&D",
        date: "08/2026",
        readTime: "5 phút đọc",
        cover: "image/caigent_preview.png",
        title: "Từ sinh viên PNV đến kỳ thực tập AI R&D: Những điều trường lớp chưa kịp dạy",
        summary: "Khoảng cách từ đồ án sinh viên đến sản phẩm AI thật, cách giao tiếp tiếng Anh với stakeholder tại UK và thói quen báo cáo chủ động mỗi ngày.",
        tags: ["Hodfords", "CAIGent", "RAG", "Communication"],
        content: `
          <p>Trước khi bước vào kỳ thực tập tại <strong>Hodfords Viet Nam</strong>, mình từng nghĩ chỉ cần code chạy đúng tính năng là đã hoàn thành tốt công việc. Nhưng khi tham gia phát triển nền tảng <strong>CAIGent</strong> với vai trò AI R&amp;D Intern, mình mới nhận ra khoảng cách rất lớn giữa đồ án trên lớp và môi trường sản phẩm thực tế.</p>
          <h4>1. Giao tiếp chủ động với đối tác quốc tế (UK Stakeholders)</h4>
          <p>Trong team, mình làm việc và trao đổi trực tiếp bằng tiếng Anh với các bên liên quan tại Vương quốc Anh (UK). Điều giúp mình trụ vững không phải là nói tiếng Anh hoàn hảo, mà là <strong>sự minh bạch và chủ động</strong>: báo cáo tiến độ hàng ngày mà không đợi nhắc, và chia sẻ rõ những gì đã kiểm chứng.</p>
          <div class="blog-quote">“Đừng bao giờ chỉ nhắn 'em bị kẹt chỗ này'. Hãy báo sớm điểm nghẽn (blocker) kèm theo nguyên nhân đã khoanh vùng và ít nhất 1 giải pháp đề xuất.”</div>
          <h4>2. Tăng tốc học kiến trúc AI thực chiến</h4>
          <p>Từ nền tảng web ở trường, mình phải nhanh chóng làm chủ luồng <strong>RAG đa repo</strong>, lưu trữ và truy vấn vector với <strong>Qdrant</strong>, tích hợp luồng đặt lịch Calendly và đánh giá hiệu năng các mô hình LLM chạy local (<strong>Ollama, vLLM, DeepSeek</strong>). Đây là bước đệm quý giá nhất của mình trước khi tốt nghiệp.</p>
        `
      },
      {
        id: "it-market-shift",
        cat: "market",
        catLabel: "Thị trường IT & AI",
        date: "11/2026",
        readTime: "6 phút đọc",
        cover: "image/edupulse_preview.png",
        title: "Thị trường IT đang thay đổi ra sao dưới làn sóng AI? Cảm nhận từ một sinh viên sắp ra trường",
        summary: "AI không xóa sổ lập trình viên, nhưng đang nâng chuẩn đầu vào: ai chỉ biết code CRUD máy móc sẽ bị đào thải, người hiểu hệ thống sẽ có nhiều cơ hội hơn.",
        tags: ["Thị trường IT", "AI Era", "Career"],
        content: `
          <p>Theo dõi thị trường tuyển dụng từ 2024 đến cuối 2026, điều dễ thấy nhất là số lượng job Fresher/Intern thuần viết giao diện hay CRUD đơn giản giảm đi rất nhiều. Nhưng điều đó không có nghĩa ngành IT hết cơ hội — mà là <strong>luật chơi đã thay đổi</strong>.</p>
          <h4>1. Code nhanh không còn là lợi thế độc quyền</h4>
          <p>Công cụ AI có thể viết ra một component React hay controller API chỉ trong vài giây. Vì vậy, doanh nghiệp không còn cần những bạn chỉ biết gõ lại những mẫu có sẵn. Thứ họ tìm kiếm là người biết:</p>
          <ul class="blog-list">
            <li>Hiểu luồng dữ liệu từ Frontend → API → Database → Vector DB.</li>
            <li>Đọc log, tìm nguyên nhân gốc rễ khi code AI sinh ra chạy sai hoặc rò rỉ bảo mật.</li>
            <li>Giao tiếp rõ ràng với team và khách hàng để giải đúng bài toán nghiệp vụ.</li>
          </ul>
          <div class="blog-quote">“AI giống như một chiếc máy xúc: nó không thay thế người kỹ sư xây dựng, nhưng kỹ sư nào không biết lái máy xúc — hoặc không biết đọc bản vẽ — sẽ bị bỏ lại phía sau.”</div>
          <h4>2. Lời khuyên mình tự nhắc bản thân</h4>
          <p>Thay vì chạy theo từng framework mới nổi mỗi tuần, hãy đào sâu nền tảng (kiến trúc MVC, HTTP, SQL, Git, tư duy debug) kết hợp thực hành đưa AI vào sản phẩm thật.</p>
        `
      },
      {
        id: "pnv-learning-journey",
        cat: "study",
        catLabel: "Hành trình học tập",
        date: "10/2026",
        readTime: "4 phút đọc",
        cover: "image/ailenbang_preview.png",
        title: "Hành trình từ PHP thuần MVC đến React, NestJS và vũ trụ 3D Three.js",
        summary: "Chuyện học ở Passerelles Numériques Vietnam (PNV): vì sao nền tảng MVC vững chắc giúp mình chuyển sang các công nghệ hiện đại và làm sản phẩm thật nhanh hơn.",
        tags: ["PNV27A", "Three.js", "Full-Stack"],
        content: `
          <p>Tại <strong>Passerelles Numériques Vietnam (PNV, Đà Nẵng)</strong>, tụi mình được rèn luyện rất kỹ từ những nền tảng cốt lõi như OOP, cơ sở dữ liệu quan hệ, và xây dựng hệ thống <strong>PHP thuần theo mô hình MVC</strong> (như dự án Library MVC) trước khi chạm vào React hay NestJS.</p>
          <h4>1. Hiểu bản chất giúp học công nghệ mới cực nhanh</h4>
          <p>Nhờ tự tay tách từng lớp Router – Controller – Model – View không qua framework, lúc chuyển sang <strong>Laravel, Node.js/Express và NestJS</strong> mình gần như hiểu ngay cách mọi thứ vận hành phía sau.</p>
          <h4>2. Niềm vui khi sản phẩm mình code được mọi người dùng thật</h4>
          <p>Dự án mình tâm đắc nhất ở lớp là <strong>Ai Lên Bảng?</strong> — một ứng dụng 3D viết bằng <strong>TypeScript &amp; Three.js</strong> để gọi tên ngẫu nhiên sinh viên lớp PNV27A. Khi thấy cả lớp hào hứng nhìn đĩa bay 3D xuống "bắt" tên bạn mình trên màn hình máy chiếu, mình nhận ra giá trị thật của việc học lập trình: <em>biến ý tưởng nhỏ thành niềm vui thật.</em></p>
        `
      },
      {
        id: "methodical-debugging",
        cat: "debug",
        catLabel: "Kỹ năng & Debug",
        date: "09/2026",
        readTime: "4 phút đọc",
        cover: "image/nmsupermarket_preview.png",
        title: "Bài học debug: Phân biệt rạch ròi giữa 'Bản vá tạm thời' và 'Giải pháp triệt để'",
        summary: "Kỷ niệm truy tìm lỗi nhận diện ngôn ngữ AI chập chờn về tận gốc rễ trong cấu hình Persona và bài học về tư duy kỹ sư phần mềm.",
        tags: ["Debugging", "Root Cause", "Persona Config"],
        content: `
          <p>Một trong những ca bug đáng nhớ nhất của mình trong kỳ thực tập là lỗi <strong>hệ thống AI nhận diện sai ngôn ngữ một cách ngắt quãng</strong> (intermittent fault). Lỗi lúc xuất hiện lúc không, khiến việc tái hiện trở nên rất khó khăn.</p>
          <h4>Vì sao không nên hài lòng với một bản vá vội?</h4>
          <p>Lúc mới tìm cách xử lý, hoàn toàn có thể chèn một luật ép ngôn ngữ cứng ở tầng prompt. Nhưng đó chỉ là <strong>temporary fix (bản vá tạm thời)</strong> — nó che đi triệu chứng bên ngoài và có thể gây tác dụng phụ cho các luồng hội thoại khác.</p>
          <pre class="blog-code"><code>// Thay vì ép cứng ở output:
// [x] Truy vết ngược: Input -> Session State -> Persona Configuration
// => Phát hiện cấu hình persona ghi đè ngữ cảnh ngôn ngữ khi đổi phiên!</code></pre>
          <p>Khi kiên nhẫn cô lập từng bước và đọc kỹ lại cấu hình <strong>persona configuration</strong>, mình đã tìm ra nguyên nhân gốc rễ. Việc trình bày rõ cho team đâu là giải pháp tạm để demo kịp tiến độ và đâu là bản sửa triệt để về kiến trúc đã giúp mình học được cách làm việc của một kỹ sư thực thụ.</p>
        `
      }
    ],
    en: [
      {
        id: "ai-rd-internship",
        cat: "intern",
        catLabel: "AI R&D Internship",
        date: "08/2026",
        readTime: "5 min read",
        cover: "image/caigent_preview.png",
        title: "From PNV Student to AI R&D Intern: Real-World Lessons Beyond the Classroom",
        summary: "Bridging the gap between school assignments and production AI platforms, daily progress reporting, and proactive communication with UK stakeholders.",
        tags: ["Hodfords", "CAIGent", "RAG", "Communication"],
        content: `
          <p>Before joining <strong>Hodfords Viet Nam</strong>, I used to think writing code that passes happy-path tests was 90% of the job. Working on the <strong>CAIGent</strong> platform as an AI R&amp;D Intern completely reshaped how I view software engineering.</p>
          <h4>1. Proactive communication matters as much as code</h4>
          <p>Collaborating in English with UK-based stakeholders taught me that clarity beats perfection. Reporting progress daily without waiting to be prompted builds immediate trust across remote teams.</p>
          <div class="blog-quote">“Never just say 'I am blocked.' Raise blockers early with what you have already isolated and at least one proposed solution.”</div>
          <h4>2. Rapid ramp-up in Applied AI</h4>
          <p>Transitioning from MERN/PHP coursework to multi-repo <strong>RAG pipelines</strong>, <strong>Qdrant Vector DB</strong>, Calendly scheduling integration, and benchmarking local LLMs (<strong>Ollama, vLLM, DeepSeek</strong>) gave me real production confidence ahead of graduation.</p>
        `
      },
      {
        id: "it-market-shift",
        cat: "market",
        catLabel: "IT Market & AI",
        date: "11/2026",
        readTime: "6 min read",
        cover: "image/edupulse_preview.png",
        title: "How the AI Wave Is Reshaping the IT Job Market: An Honest Student Perspective",
        summary: "AI isn't eliminating software engineers, but it is raising the entry bar: mechanical CRUD coding is fading while system thinkers thrive.",
        tags: ["IT Market", "AI Era", "Career"],
        content: `
          <p>Watching the tech hiring landscape from 2024 to late 2026, one shift is unmistakable: entry-level roles focused purely on static UI or boilerplate CRUD are shrinking rapidly. Yet opportunities haven't vanished — <strong>the bar has moved upward</strong>.</p>
          <h4>1. Typing speed is no longer a moat</h4>
          <p>AI assistants can scaffold a React form or REST endpoint in seconds. Teams now look for junior engineers who understand:</p>
          <ul class="blog-list">
            <li>End-to-end data flow from Frontend → API → SQL/NoSQL → Vector DB.</li>
            <li>Reading logs, tracing root causes, and catching subtle security flaws in AI-generated code.</li>
            <li>Communicating trade-offs clearly with teammates and clients.</li>
          </ul>
          <div class="blog-quote">“Companies don't need people who merely generate code faster; they need engineers who can verify, debug, and architect reliable systems.”</div>
        `
      },
      {
        id: "pnv-learning-journey",
        cat: "study",
        catLabel: "Learning Journey",
        date: "10/2026",
        readTime: "4 min read",
        cover: "image/ailenbang_preview.png",
        title: "From Pure PHP MVC to React, NestJS, and 3D Three.js Classrooms",
        summary: "My journey at Passerelles Numériques Vietnam (PNV): why mastering MVC fundamentals accelerated my jump into modern TypeScript and 3D web.",
        tags: ["PNV27A", "Three.js", "Full-Stack"],
        content: `
          <p>At <strong>Passerelles Numériques Vietnam (PNV, Da Nang)</strong>, we spent our early semesters building pure <strong>PHP MVC</strong> systems (like Library MVC) and Java Web apps before touching modern frameworks.</p>
          <h4>1. Strong fundamentals pay compound interest</h4>
          <p>Once you understand request lifecycles, OOP, and clean separation of concerns by hand, picking up <strong>Laravel, Express, and NestJS</strong> takes days instead of months.</p>
          <h4>2. Building software people actually enjoy using</h4>
          <p>My favorite side project is <strong>Ai Lên Bảng?</strong> — a 3D classroom picker built with <strong>TypeScript &amp; Three.js</strong> for our PNV27A class. Watching classmates cheer as a 3D UFO abducts their name on the projector screen reminded me why I love coding.</p>
        `
      },
      {
        id: "methodical-debugging",
        cat: "debug",
        catLabel: "Debugging & Craft",
        date: "09/2026",
        readTime: "4 min read",
        cover: "image/nmsupermarket_preview.png",
        title: "Debugging Craft: Distinguishing a Temporary Fix from a Proper Root-Cause Fix",
        summary: "Tracing an intermittent AI language-detection bug back to persona configuration — and why methodical debugging sets engineers apart.",
        tags: ["Debugging", "Root Cause", "Persona Config"],
        content: `
          <p>One of the most memorable technical challenges during my internship was tracking down an <strong>intermittent AI language-detection fault</strong>. Because it didn't happen on every request, guessing wouldn't solve it.</p>
          <h4>Resisting the urge to slap on a band-aid</h4>
          <p>It would have been easy to hardcode a language reminder at the prompt layer — a classic <strong>temporary fix</strong> that masks symptoms while risking side effects elsewhere.</p>
          <pre class="blog-code"><code>// Instead of patching the symptom:
// [x] Trace: Input -> Session State -> Persona Configuration
// => Found conflicting language context inside persona configuration!</code></pre>
          <p>By isolating each layer methodically, I traced the fault to the <strong>persona configuration</strong> and clearly separated the short-term mitigation from the proper architectural fix.</p>
        `
      }
    ]
  };

  let currentLang = localStorage.getItem('portfolio_lang') || 'vi';
  let activeCat = 'all';
  let currentModalIdx = 0;

  // Palette initialization (synced with main portfolio)
  const rootEl = document.querySelector('.JW8zZq_root');
  const savedPalette = localStorage.getItem('portfolio_palette') || 'crimson';
  const accentColors = {
    crimson: '#D7261E', ocean: '#0284C7', matcha: '#15803D',
    coffee: '#C2410C', violet: '#7C3AED', midnight: '#00F0FF'
  };
  if (rootEl) {
    rootEl.setAttribute('data-palette', savedPalette);
    if (accentColors[savedPalette]) rootEl.style.setProperty('--accent', accentColors[savedPalette]);
  }

  // Toast helper
  const toastEl = document.getElementById('blog-toast');
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  // Render Posts & Filters
  const grid = document.getElementById('blog-grid');
  const featuredEl = document.getElementById('featured-post');
  const searchIn = document.getElementById('blog-search');
  const catBtns = document.querySelectorAll('.blog-cat-btn');

  function getFilteredPosts() {
    const list = POSTS[currentLang] || POSTS.vi;
    const q = (searchIn ? searchIn.value : '').trim().toLowerCase();
    return list.filter(p => {
      const okCat = activeCat === 'all' || p.cat === activeCat;
      const okQ = !q || p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q) || p.tags.join(' ').toLowerCase().includes(q);
      return okCat && okQ;
    });
  }

  function renderBlog() {
    const list = POSTS[currentLang] || POSTS.vi;
    const filtered = getFilteredPosts();
    const q = (searchIn ? searchIn.value : '').trim();
    const dict = BLOG_I18N[currentLang];

    // Featured post (first item when showing all & no search)
    const showFeatured = activeCat === 'all' && !q;
    if (featuredEl) {
      featuredEl.style.display = showFeatured ? 'grid' : 'none';
      if (showFeatured && list[0]) {
        const f = list[0];
        document.getElementById('feat-img').src = f.cover;
        document.getElementById('feat-cat').textContent = f.catLabel;
        document.getElementById('feat-date').textContent = `📅 ${f.date}`;
        document.getElementById('feat-time').textContent = `⏱ ${f.readTime}`;
        document.getElementById('feat-title').textContent = f.title;
        document.getElementById('feat-summary').textContent = f.summary;
        document.getElementById('feat-cta').textContent = dict.read_now;
      }
    }

    const cards = showFeatured ? filtered.filter(p => p.id !== list[0].id) : filtered;
    if (!grid) return;

    if (cards.length === 0) {
      grid.innerHTML = `<div class="blog-empty">${dict.empty_msg}<strong>"${q}"</strong></div>`;
      return;
    }

    const bookmarks = JSON.parse(localStorage.getItem('blog_bookmarks') || '[]');
    grid.innerHTML = cards.map(p => {
      const isSaved = bookmarks.includes(p.id);
      return `
        <article class="blog-card JW8zZq_paper-sh" data-post-id="${p.id}">
          <span class="JW8zZq_pin" aria-hidden="true"></span>
          <div>
            <div class="blog-card-img-wrap">
              <img src="${p.cover}" alt="${p.title}" loading="lazy"/>
            </div>
            <div class="blog-meta mono">
              <span class="blog-pill">${p.catLabel}</span>
              <span>${p.date}</span>
            </div>
            <h3 class="blog-card-title">${p.title}</h3>
            <p class="blog-card-sum">${p.summary}</p>
          </div>
          <div class="blog-card-foot mono">
            <span>⏱ ${p.readTime}</span>
            <div style="display:flex; align-items:center; gap:8px;">
              <button type="button" class="blog-save-btn ${isSaved ? 'saved' : ''}" data-save-id="${p.id}" title="Lưu bài viết">${isSaved ? '★' : '☆'}</button>
              <span class="blog-read-link">${dict.read_now}</span>
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('.blog-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.blog-save-btn')) return;
        openArticle(card.getAttribute('data-post-id'));
      });
    });

    grid.querySelectorAll('.blog-save-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-save-id');
        let bms = JSON.parse(localStorage.getItem('blog_bookmarks') || '[]');
        if (bms.includes(id)) bms = bms.filter(x => x !== id);
        else bms.push(id);
        localStorage.setItem('blog_bookmarks', JSON.stringify(bms));
        renderBlog();
      });
    });
  }

  // Modal Reader
  const modal = document.getElementById('reader-modal');
  const modalPaper = document.getElementById('modal-paper');
  const readerProgress = document.getElementById('reader-progress');

  function openArticle(postId) {
    const list = POSTS[currentLang] || POSTS.vi;
    const idx = list.findIndex(p => p.id === postId);
    if (idx === -1) return;
    currentModalIdx = idx;
    const p = list[idx];
    const dict = BLOG_I18N[currentLang];

    document.getElementById('m-meta').innerHTML = `<span class="blog-pill">${p.catLabel}</span> <span>📅 ${p.date}</span> <span>⏱ ${p.readTime}</span>`;
    document.getElementById('m-title').textContent = p.title;
    document.getElementById('m-cover').src = p.cover;
    document.getElementById('m-body').innerHTML = p.content + `<div class="blog-tags">${p.tags.map(t => `<span class="blog-tag mono">#${t}</span>`).join('')}</div>`;
    document.getElementById('m-author-role').textContent = dict.author_role;
    document.getElementById('m-copy-btn').textContent = `🔗 ${dict.copy_link}`;
    document.getElementById('m-prev-btn').textContent = dict.prev_post;
    document.getElementById('m-next-btn').textContent = dict.next_post;

    if (modalPaper) modalPaper.scrollTop = 0;
    if (readerProgress) readerProgress.style.width = '0%';
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    history.replaceState(null, '', `#${p.id}`);
  }

  function closeArticle() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    history.replaceState(null, '', window.location.pathname);
  }

  if (modalPaper) {
    modalPaper.addEventListener('scroll', () => {
      const h = modalPaper.scrollHeight - modalPaper.clientHeight;
      const pct = h > 0 ? (modalPaper.scrollTop / h) * 100 : 0;
      if (readerProgress) readerProgress.style.width = `${pct}%`;
    });
  }

  if (featuredEl) featuredEl.addEventListener('click', () => openArticle(POSTS[currentLang][0].id));
  document.getElementById('modal-close')?.addEventListener('click', closeArticle);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeArticle(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal?.classList.contains('open')) closeArticle(); });

  document.getElementById('m-prev-btn')?.addEventListener('click', () => {
    const list = POSTS[currentLang];
    openArticle(list[(currentModalIdx - 1 + list.length) % list.length].id);
  });
  document.getElementById('m-next-btn')?.addEventListener('click', () => {
    const list = POSTS[currentLang];
    openArticle(list[(currentModalIdx + 1) % list.length].id);
  });
  document.getElementById('m-copy-btn')?.addEventListener('click', () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      showToast(BLOG_I18N[currentLang].copied_toast);
    });
  });

  // Language Switcher
  function setLanguage(lang) {
    if (!BLOG_I18N[lang]) lang = 'vi';
    currentLang = lang;
    localStorage.setItem('portfolio_lang', lang);
    document.documentElement.setAttribute('lang', lang);
    document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    const dict = BLOG_I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.innerHTML = dict[k];
    });
    if (searchIn) searchIn.placeholder = dict.search_ph;
    renderBlog();
    if (modal?.classList.contains('open')) {
      const list = POSTS[currentLang];
      if (list[currentModalIdx]) openArticle(list[currentModalIdx].id);
    }
  }

  document.querySelectorAll('.lang-btn').forEach(b => b.addEventListener('click', () => setLanguage(b.dataset.lang)));
  catBtns.forEach(b => b.addEventListener('click', () => {
    catBtns.forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    activeCat = b.dataset.cat;
    renderBlog();
  }));
  searchIn?.addEventListener('input', renderBlog);

  // Mobile burger menu
  const burger = document.querySelector('.JW8zZq_burger');
  const navHeader = document.querySelector('.JW8zZq_nav');
  burger?.addEventListener('click', () => {
    navHeader?.classList.toggle('JW8zZq_open');
  });

  setLanguage(currentLang);

  // Deep link from URL hash (#post-id)
  if (window.location.hash) {
    const targetId = window.location.hash.replace('#', '');
    if (POSTS[currentLang].some(p => p.id === targetId)) {
      openArticle(targetId);
    }
  }
});
