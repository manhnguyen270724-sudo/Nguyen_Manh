/* ─── TRANSLATIONS ─── */
const T = {
  vi: {
    page_title:"Portfolio | Fullstack Developer",
    nav_about:"Về tôi", nav_skills:"Kỹ năng",
    nav_projects:"Dự án", nav_contact:"Liên hệ",
    hero_tag:"Fullstack Developer Intern | PN Vietnam",
    hero_desc:"Đam mê xây dựng những sản phẩm web từ frontend đẹp mắt đến backend vững chắc. Luôn học hỏi công nghệ mới và tạo ra giá trị thực sự.",
    btn_projects:"Xem dự án", btn_contact:"Liên hệ",
    btn_cv:"Tải CV",
    stat1:"Dự án", stat2:"Code kinh nghiệm", stat3:"Công nghệ",
    avatar_sub:"Fullstack Dev",
    about_tag:"01 — About", about_title:"Về tôi",
    about_p1:"Xin chào! Mình là <strong>Nguyễn Mạnh</strong>, sinh viên tại <strong>Passerelles Numériques Vietnam</strong> (Đà Nẵng), đang theo đuổi vị trí <strong>Fullstack Developer Intern</strong>.",
    about_p2:"Hiện tại mình đang tập trung học <strong>React</strong> ở phía frontend và <strong>Node.js / Express</strong> ở phía backend, kết hợp với <strong>MySQL & MongoDB</strong>.",
    about_p3:"Ngoài việc học, mình thích tham gia các hackathon, đóng góp vào open source và cải thiện kỹ năng qua các side project.",
    info_school:"Trường", info_major:"Chuyên ngành",
    info_year:"Năm học", info_loc:"Vị trí",
    info_status:"Trạng thái", info_lang:"Ngôn ngữ",
    status_val:"Tìm part-time",
    skills_tag:"02 — Tech Skills", skills_title:"Kỹ năng kỹ thuật",
    fe:"Frontend", be:"Backend",
    soft_tag:"03 — Soft Skills", soft_title:"Kỹ năng mềm",
    sk1_t:"Giao tiếp hiệu quả", sk1_d:"Truyền đạt ý tưởng rõ ràng, lắng nghe tích cực và phản hồi mang tính xây dựng.", sk1_l:"★★★★☆ Tốt",
    sk2_t:"Làm việc nhóm", sk2_d:"Kinh nghiệm làm việc nhóm 4–6 người qua các đồ án môn học và dự án thực tế.", sk2_l:"★★★★★ Xuất sắc",
    sk3_t:"Giải quyết vấn đề", sk3_d:"Phân tích vấn đề có hệ thống, tìm giải pháp sáng tạo và debug hiệu quả.", sk3_l:"★★★★☆ Tốt",
    sk4_t:"Quản lý thời gian", sk4_d:"Sắp xếp công việc theo độ ưu tiên, cân bằng học tập và dự án cá nhân.", sk4_l:"★★★☆☆ Đang cải thiện",
    sk5_t:"Tư duy phản biện", sk5_d:"Đánh giá thông tin khách quan, đặt câu hỏi đúng chỗ và quyết định có cơ sở.", sk5_l:"★★★★☆ Tốt",
    sk6_t:"Học hỏi liên tục", sk6_d:"Luôn cập nhật công nghệ mới qua khóa học online, đọc docs và thực hành mỗi ngày.", sk6_l:"★★★★★ Xuất sắc",
    proj_tag:"04 — Projects", proj_title:"Dự án",
    p1_m:"KTX System", p1_t:"Quản lý Ký túc xá", p1_d:"Hệ thống quản lý KTX toàn diện: đăng ký phòng, quản lý sinh viên, theo dõi vi phạm và thống kê doanh thu theo tháng.",
    p2_t:"Quản lý Khách sạn", p2_d:"Ứng dụng Laravel quản lý phòng khách sạn: đặt phòng online, quản lý check-in/out, phân loại phòng và báo cáo doanh thu.",
    p3_t:"Quản lý Thư viện MVC", p3_d:"Hệ thống quản lý thư viện theo mô hình MVC: mượn/trả sách, quản lý thành viên, tìm kiếm nâng cao và báo cáo thống kê.",
    p4_t:"Quản lý Văn phòng", p4_d:"Phần mềm quản lý văn phòng PHP: quản lý nhân viên, phòng ban, chấm công, tính lương và phân quyền theo vai trò.",
    contact_tag:"06 — Contact", contact_title:"Liên hệ với mình",
    contact_desc:"Mình đang tìm kiếm cơ hội thực tập hoặc làm part-time. Nếu bạn có dự án thú vị, đừng ngần ngại liên hệ!",
    nav_group:"Nhóm",
    gproj_tag:"05 — Team Projects", gproj_title:"Dự án nhóm",
    g1_t:"FoodHUB", g1_d:"Nền tảng đặt đồ ăn trực tuyến: quản lý cửa hàng, thực đơn, đặt món, theo dõi đơn hàng và hệ thống voucher giảm giá.",
    g1_f1:"Xác thực đa vai trò", g1_f2:"Quản lý cửa hàng", g1_f3:"Hệ thống voucher", g1_f4:"Dashboard admin",
    g2_t:"Hệ thống Thư viện MVC", g2_d:"Hệ thống quản lý thư viện toàn diện theo mô hình MVC thuần PHP: mượn/trả sách, quản lý người dùng và thông báo.",
    g2_f1:"Mượn / trả sách", g2_f2:"Quản lý CRUD sách", g2_f3:"Phân quyền user/admin", g2_f4:"Hệ thống thông báo",
    g3_t:"Casio Shop", g3_d:"Website bán đồng hồ Casio: hiển thị sản phẩm, giỏ hàng JavaScript, tìm kiếm và lọc sản phẩm theo loại.",
    g3_f1:"Giỏ hàng JS", g3_f2:"Tìm kiếm sản phẩm", g3_f3:"Lọc theo danh mục", g3_f4:"JSON Server API",
    phone:"Điện thoại", footer_made:"Được xây dựng với ♥ và cà phê",
  },
  en: {
    page_title:"Portfolio | Fullstack Developer",
    nav_about:"About", nav_skills:"Skills",
    nav_projects:"Projects", nav_contact:"Contact",
    hero_tag:"Fullstack Developer Intern | PN Vietnam",
    hero_desc:"Passionate about building web products from beautiful frontends to solid backends. Always learning new tech and creating real value.",
    btn_projects:"View Projects", btn_contact:"Contact Me",
    btn_cv:"Download CV",
    stat1:"Projects", stat2:"Years Coding", stat3:"Technologies",
    avatar_sub:"Fullstack Dev",
    about_tag:"01 — About", about_title:"About Me",
    about_p1:"Hi! I'm <strong>Nguyễn Mạnh</strong>, a student at <strong>Passerelles Numériques Vietnam</strong> (Da Nang), pursuing a <strong>Fullstack Developer Intern</strong> position.",
    about_p2:"Currently focused on <strong>React</strong> for frontend and <strong>Node.js / Express</strong> for backend, combined with <strong>MySQL & MongoDB</strong>.",
    about_p3:"Outside studying, I enjoy hackathons, contributing to open source and continuously improving through side projects.",
    info_school:"School", info_major:"Major",
    info_year:"Year", info_loc:"Location",
    info_status:"Status", info_lang:"Languages",
    status_val:"Open to part-time",
    skills_tag:"02 — Tech Skills", skills_title:"Technical Skills",
    fe:"Frontend", be:"Backend",
    soft_tag:"03 — Soft Skills", soft_title:"Soft Skills",
    sk1_t:"Effective Communication", sk1_d:"Articulate ideas clearly, listen actively and give constructive feedback in any situation.", sk1_l:"★★★★☆ Good",
    sk2_t:"Teamwork", sk2_d:"Experience working in teams of 4–6 through school projects and real-world collaborations.", sk2_l:"★★★★★ Excellent",
    sk3_t:"Problem Solving", sk3_d:"Systematic problem analysis, creative solutions and efficient debugging techniques.", sk3_l:"★★★★☆ Good",
    sk4_t:"Time Management", sk4_d:"Prioritize tasks effectively, balancing academic responsibilities and personal projects.", sk4_l:"★★★☆☆ Improving",
    sk5_t:"Critical Thinking", sk5_d:"Evaluate information objectively, ask the right questions and make informed decisions.", sk5_l:"★★★★☆ Good",
    sk6_t:"Continuous Learning", sk6_d:"Always updating with new technologies through online courses, reading docs and daily practice.", sk6_l:"★★★★★ Excellent",
    proj_tag:"04 — Projects", proj_title:"Projects",
    p1_m:"KTX System", p1_t:"Dormitory Management", p1_d:"Complete dormitory management system: room registration, student management, violation tracking and monthly revenue statistics.",
    p2_t:"Hotel Room Manager", p2_d:"Laravel app for hotel management: online booking, check-in/out management, room categorization and revenue reports.",
    p3_t:"Library MVC System", p3_d:"Library management system using MVC: borrow/return books, member management, advanced search and statistical reports.",
    p4_t:"Office Management", p4_d:"PHP office management software: employee & department management, attendance tracking, payroll calculation and role-based access control.",
    contact_tag:"06 — Contact", contact_title:"Get In Touch",
    contact_desc:"I'm looking for internship or part-time opportunities. If you have an interesting project, don't hesitate to contact me!",
    nav_group:"Team",
    gproj_tag:"05 — Team Projects", gproj_title:"Team Projects",
    g1_t:"FoodHUB", g1_d:"Online food ordering platform: shop management, menus, order placement, order tracking and discount voucher system.",
    g1_f1:"Multi-role auth", g1_f2:"Shop management", g1_f3:"Voucher system", g1_f4:"Admin dashboard",
    g2_t:"MVC Library System", g2_d:"Comprehensive library management system using pure PHP MVC: borrow/return books, user management, role-based permissions and notifications.",
    g2_f1:"Borrow / return books", g2_f2:"Book CRUD", g2_f3:"User/admin roles", g2_f4:"Notification system",
    g3_t:"Casio Shop", g3_d:"Casio watch e-commerce website: product display, JavaScript cart, search and filter products by category.",
    g3_f1:"JS Shopping cart", g3_f2:"Product search", g3_f3:"Category filter", g3_f4:"JSON Server API",
    phone:"Phone", footer_made:"Built with ♥ and coffee",
  }
};

/* ─── TYPEWRITER EFFECT ─── */
const titles = ["Fullstack Developer", "React Enthusiast", "Node.js Lover", "UI/UX Designer"];
let titleIndex = 0, charIndex = 0, isDeleting = false;
const typedEl = document.getElementById('typed');
const cursorEl = document.querySelector('.cursor');

function typeWriter() {
  const currentTitle = titles[titleIndex];
  if (isDeleting) {
    typedEl.textContent = currentTitle.substring(0, charIndex--);
  } else {
    typedEl.textContent = currentTitle.substring(0, charIndex++);
  }

  if (!isDeleting && charIndex === currentTitle.length) {
    isDeleting = true;
    setTimeout(typeWriter, 2000);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    titleIndex = (titleIndex + 1) % titles.length;
    setTimeout(typeWriter, 500);
  } else {
    setTimeout(typeWriter, isDeleting ? 100 : 150);
  }
}

/* ─── PARTICLES ─── */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticles() {
  particles = [];
  const numParticles = Math.floor((canvas.width * canvas.height) / 15000);
  for (let i = 0; i < numParticles; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.2
    });
  }
}

function updateParticles() {
  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
  });
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(57, 211, 83, ${p.opacity})`;
    ctx.fill();
  });
}

function animateParticles() {
  updateParticles();
  drawParticles();
  requestAnimationFrame(animateParticles);
}

/* ─── SCROLL PROGRESS ─── */
function updateProgress() {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  document.getElementById('progress').style.width = progress + '%';
}

/* ─── SCROLL REVEAL ─── */
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('up');
    }
  });
}

/* ─── THEME TOGGLE ─── */
function toggleTheme() {
  const html = document.documentElement;
  const theme = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  document.getElementById('btn-theme').textContent = theme === 'dark' ? '☀️' : '🌙';
}

/* ─── LANGUAGE TOGGLE ─── */
function setLang(lang) {
  document.documentElement.setAttribute('data-lang', lang);
  document.title = T[lang].page_title;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (T[lang][key]) {
      el.innerHTML = T[lang][key];
    }
  });
  document.getElementById('btn-vi').classList.toggle('active', lang === 'vi');
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');
  localStorage.setItem('lang', lang);
}

/* ─── INIT ─── */
document.addEventListener('DOMContentLoaded', () => {
  // Theme
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  document.getElementById('btn-theme').textContent = savedTheme === 'dark' ? '☀️' : '🌙';

  // Language
  const savedLang = localStorage.getItem('lang') || 'vi';
  setLang(savedLang);

  // Typewriter
  setTimeout(typeWriter, 1000);

  // Particles
  resizeCanvas();
  createParticles();
  animateParticles();

  // Scroll events
  window.addEventListener('scroll', () => {
    updateProgress();
    revealOnScroll();
  });
  window.addEventListener('resize', () => {
    resizeCanvas();
    createParticles();
  });
});