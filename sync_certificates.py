import os
import re
import json
import fitz  # PyMuPDF

PROJECT_ROOT = os.path.dirname(os.path.abspath(__file__))
CERT_DIR = os.path.join(PROJECT_ROOT, "certificate")
IMAGE_DIR = os.path.join(PROJECT_ROOT, "image")
INDEX_PATH = os.path.join(PROJECT_ROOT, "index.html")
JSON_PATH = os.path.join(PROJECT_ROOT, "certificates.json")

def sanitize_filename(name):
    clean = re.sub(r'[^a-zA-Z0-9_-]', '_', name.lower())
    clean = re.sub(r'_+', '_', clean).strip('_')
    return clean

def extract_pdf_info(pdf_path):
    filename = os.path.basename(pdf_path)
    doc = fitz.open(pdf_path)
    page = doc[0]
    text = page.get_text()
    
    # Generate high-res preview image
    base_name = os.path.splitext(filename)[0]
    safe_slug = sanitize_filename(base_name)
    img_filename = f"cert_{safe_slug}.png"
    img_path = os.path.join(IMAGE_DIR, img_filename)
    
    # 2x zoom for high-res crispness
    mat = fitz.Matrix(2.0, 2.0)
    pix = page.get_pixmap(matrix=mat, alpha=False)
    pix.save(img_path)
    
    # Extract Verification Link
    verify_match = re.search(r'https?://(?:www\.)?coursera\.org/verify/[A-Z0-9]+', text, re.I)
    verify_url = verify_match.group(0) if verify_match else ""
    
    # Extract Date
    date_match = re.search(r'([A-Za-z]{3}\s+\d{1,2},\s+\d{4})', text)
    date_str = date_match.group(1) if date_match else "2026"
    
    # Determine Title
    title = base_name.replace("Coursera", "").strip()
    if "AI for Brainstorming and Planning" in text or "AI for Brainstorming and Planning" in base_name:
        title = "AI for Brainstorming & Planning"
        desc_vi = "Kỹ thuật ứng dụng AI để Brainstorming, lập kế hoạch chiến lược, tối ưu hóa ý tưởng và giải quyết bài toán nghiệp vụ."
        desc_en = "Applying generative AI for structured brainstorming, strategic project planning, idea synthesis, and business problem-solving."
        badge = "Google · Coursera"
        issuer = "Google Career Certificates"
    elif "AI Fundamentals" in text or "AI Fundamentals" in base_name:
        title = "Google AI Fundamentals"
        desc_vi = "Nguyên lý cốt lõi của Trí tuệ Nhân tạo, Machine Learning, mạng neural, xử lý dữ liệu và ứng dụng AI trong quy trình phát triển phần mềm."
        desc_en = "Core principles of Artificial Intelligence, Machine Learning foundations, neural representations, and applied AI in development workflows."
        badge = "Google · Coursera"
        issuer = "Google Career Certificates"
    elif "AI Essentials" in text or "AI Essentials" in base_name:
        title = "Google AI Essentials"
        desc_vi = "Nắm vững các công cụ AI tạo sinh (GenAI), kỹ thuật Prompt Engineering, tối ưu quy trình làm việc và ứng dụng AI có đạo đức trong lập trình."
        desc_en = "Mastering Generative AI tools, advanced prompt engineering, workflow automation, and ethical AI integration in modern software engineering."
        badge = "Google · Coursera"
        issuer = "Google Career Certificates"
    elif "UX" in text or "UX" in base_name:
        title = "Google UX Design Professional"
        desc_vi = "Chuyên môn thiết kế trải nghiệm người dùng toàn diện: User Research, Wireframing, Figma Prototype, Design System và kiểm thử Usability."
        desc_en = "End-to-end UX design specialization: user research, wireframing, high-fidelity Figma prototyping, design systems, and usability testing."
        badge = "Google · Coursera"
        issuer = "Google Career Certificates"
    else:
        # Fallback for arbitrary certificates
        desc_vi = f"Chứng chỉ chuyên môn {title} được cấp bởi các tổ chức giáo dục công nghệ hàng đầu."
        desc_en = f"Professional credential in {title} issued by premier industry technology organizations."
        badge = "Verified Credential"
        issuer = "Certified Program"

    return {
        "filename": filename,
        "title": title,
        "issuer": issuer,
        "badge": badge,
        "date": date_str,
        "verify_url": verify_url,
        "preview_img": f"image/{img_filename}",
        "pdf_url": f"certificate/{filename}",
        "desc_vi": desc_vi,
        "desc_en": desc_en
    }

def process_all_certificates():
    print(f"[SYNC] Scanning certificate folder: {CERT_DIR}")
    if not os.path.exists(CERT_DIR):
        os.makedirs(CERT_DIR, exist_ok=True)
    if not os.path.exists(IMAGE_DIR):
        os.makedirs(IMAGE_DIR, exist_ok=True)

    allowed_exts = {'.pdf', '.png', '.jpg', '.jpeg', '.webp'}
    cert_files = [f for f in os.listdir(CERT_DIR) if os.path.splitext(f)[1].lower() in allowed_exts]
    
    certs = []
    for f in cert_files:
        file_path = os.path.join(CERT_DIR, f)
        ext = os.path.splitext(f)[1].lower()
        if ext == '.pdf':
            info = extract_pdf_info(file_path)
            certs.append(info)
        else:
            # Handle image-based certificate
            base_name = os.path.splitext(f)[0]
            title = base_name.replace('_', ' ').title()
            certs.append({
                "filename": f,
                "title": title,
                "issuer": "Verified Credential",
                "badge": "Certified",
                "date": "2026",
                "verify_url": "",
                "preview_img": f"certificate/{f}",
                "pdf_url": f"certificate/{f}",
                "desc_vi": f"Chứng chỉ chuyên môn {title}.",
                "desc_en": f"Professional certification in {title}."
            })

    # Sort certificates (Google UX and AI on top)
    certs.sort(key=lambda x: x["title"])
    print(f"[SYNC] Found {len(certs)} certificates.")

    # Save certificates.json
    with open(JSON_PATH, "w", encoding="utf-8") as f:
        json.dump(certs, f, ensure_ascii=False, indent=2)
    print(f"[SYNC] Saved {JSON_PATH}")

    # Generate HTML cards for index.html
    def build_card(c, idx):
        tape_style = 'style="transform: rotate(2deg); left: auto; right: 30px;"' if idx % 2 != 0 else ''
        badge_style = 'style="background:#1b4d3e"' if 'UX' in c['title'] else ''
        verify_btn = f'''<a class="JW8zZq_btn-sketch JW8zZq_cert-btn" href="{c['pdf_url']}" target="_blank" rel="noopener" data-i18n="cert_view_pdf">Xem PDF gốc →</a>'''
        if c.get('verify_url'):
            verify_btn += f''' <a class="JW8zZq_btn-sketch JW8zZq_cert-btn" href="{c['verify_url']}" target="_blank" rel="noopener" style="margin-left:6px;" title="Xác minh trực tuyến Coursera">Online Verify ↗</a>'''

        return f"""            <!-- Cert: {c['title']} -->
            <div class="JW8zZq_cert-card">
              <span class="JW8zZq_cert-tape" {tape_style}></span>
              <div class="JW8zZq_cert-img-wrap">
                <img src="{c['preview_img']}" alt="{c['title']}" loading="lazy"/>
                <span class="JW8zZq_cert-badge" {badge_style}>{c['badge']}</span>
              </div>
              <div class="JW8zZq_cert-info">
                <div>
                  <span class="JW8zZq_cert-issuer">{c['issuer']} · {c['date']}</span>
                  <h3 class="JW8zZq_cert-title">{c['title']}</h3>
                  <p class="JW8zZq_cert-desc" data-desc-vi="{c['desc_vi']}" data-desc-en="{c['desc_en']}">{c['desc_vi']}</p>
                </div>
                <div class="JW8zZq_cert-footer">
                  <span style="font-weight: 700; font-size: 13px; color: var(--accent, #D7261E);">✓ Verified</span>
                  <div style="display:flex; flex-wrap:wrap; gap:6px;">
                    {verify_btn}
                  </div>
                </div>
              </div>
            </div>"""

    # Build loop: original + duplicate for seamless marquee scrolling
    cards_html = []
    for i, c in enumerate(certs):
        cards_html.append(build_card(c, i))
    
    # Duplicate if 2 or more cards
    duplicate_cards = []
    for i, c in enumerate(certs):
        duplicate_cards.append(build_card(c, i + len(certs)))
        
    all_cards_str = "\n\n".join(cards_html + duplicate_cards)

    # Inject into index.html
    if os.path.exists(INDEX_PATH):
        with open(INDEX_PATH, "r", encoding="utf-8") as f:
            html = f.read()

        track_regex = r'(<div class="JW8zZq_cert-track">)([\s\S]*?)(</div>\s*</div>\s*</div>\s*</section>)'
        m = re.search(track_regex, html)
        if m:
            new_track = f'\\1\n{all_cards_str}\n          \\3'
            html = re.sub(track_regex, new_track, html)
            with open(INDEX_PATH, "w", encoding="utf-8") as f:
                f.write(html)
            print(f"[SYNC] Successfully updated {INDEX_PATH} with {len(certs)} certificates (duplicated for infinite marquee)!")
        else:
            print("[WARN] Could not find .JW8zZq_cert-track in index.html")

    print("[SUCCESS] Certificates synchronization complete!\n")

if __name__ == "__main__":
    process_all_certificates()
