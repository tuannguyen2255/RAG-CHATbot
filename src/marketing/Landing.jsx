import React, { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  Check,
  ChevronDown,
  FileText,
  FolderOpen,
  History,
  Languages,
  Layers,
  LockKeyhole,
  Menu,
  MessageSquare,
  Palette,
  Pause,
  Play,
  Search,
  ShieldCheck,
  Send,
  Upload,
  UserRound,
  X,
} from "lucide-react";
import { THEMES, getTheme, themeStyle } from "../../shared/themes.mjs";
import "./marketing.css";

const pages = [
  { id: "home", path: "/", name: "Tổng quan" },
  { id: "features", path: "/features", name: "Tính năng" },
  { id: "how", path: "/how-it-works", name: "Cách hoạt động" },
  { id: "personalization", path: "/personalization", name: "Cá nhân hóa" },
  { id: "privacy", path: "/privacy", name: "Không gian riêng" },
];
function currentPage() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const legacy = {
    "#how": "how",
    "#features": "features",
    "#privacy": "privacy",
  };
  return (
    pages.find(
      (p) => p.id === (path === "/" ? legacy[window.location.hash] : null),
    ) ||
    pages.find((p) => p.path === path) ||
    pages[0]
  );
}
const features = [
  {
    id: "library",
    icon: FolderOpen,
    name: "Thư viện PDF",
    title: "Phân loại PDF gọn theo từng chủ đề",
    body: "Tải nhiều file PDF cùng lúc vào từng thư viện riêng. Tự động OCR với trang scan hoặc slide dạng ảnh.",
    tags: ["Tải nhiều PDF cùng lúc", "OCR nội bộ cho trang scan"],
    color: "green",
  },
  {
    id: "ask",
    icon: MessageSquare,
    name: "Hỏi đáp có nguồn",
    title: "Câu trả lời gắn tên file và số trang",
    body: "Đặt câu hỏi trực tiếp trên tài liệu của bạn, bấm xem đoạn trích nguyên văn hoặc mở file PDF gốc để đối chiếu.",
    tags: ["Trích dẫn theo từng trang", "Nhớ ngữ cảnh hội thoại"],
    color: "blue",
  },
  {
    id: "translate",
    icon: Languages,
    name: "Dịch & duyệt",
    title: "Đọc song ngữ và chỉnh sửa trước khi lưu",
    body: "Xem bản gốc và bản dịch cạnh nhau theo từng trang, sửa thuật ngữ chuyên ngành trước khi đưa vào chỉ mục.",
    tags: ["19 ngôn ngữ", "So sánh bản gốc và bản dịch"],
    color: "purple",
  },
  {
    id: "history",
    icon: History,
    name: "Lịch sử chat",
    title: "Tìm lại và tiếp tục cuộc trò chuyện cũ",
    body: "Hội thoại được nhóm theo ngày và lưu theo từng thư viện. Dễ tìm kiếm, đổi tên hoặc xuất file văn bản.",
    tags: ["Tìm kiếm & đổi tên", "Xuất lịch sử .txt"],
    color: "peach",
  },
  {
    id: "style",
    icon: Palette,
    name: "Cá nhân hóa",
    title: "Tùy chỉnh giao diện cho từng thư viện",
    body: "Chọn bảng màu dịu mắt, đổi tên và ảnh đại diện trợ lý riêng cho mỗi chủ đề làm việc.",
    tags: ["7 bảng màu sáng/tối", "Tên & avatar theo thư viện"],
    color: "pink",
  },
];
function Background() {
  return <div className="mk-background" aria-hidden="true" />;
}
function Lead({ eyebrow, title, body }) {
  return (
    <header className="mk-lead">
      <span className="eyebrow">
        <span />
        {eyebrow}
      </span>
      <h1>{title}</h1>
      <p>{body}</p>
    </header>
  );
}
function CTA({ open, title = "Sẵn sàng tra cứu tài liệu PDF của bạn?" }) {
  return (
    <section className="mk-cta">
      <div>
        <span className="eyebrow">BẮT ĐẦU SỬ DỤNG</span>
        <h2>{title}</h2>
      </div>
      <button className="light-button large" onClick={() => open("register")}>
        Tạo tài khoản miễn phí <ArrowUpRight size={18} />
      </button>
    </section>
  );
}
function Demo({ motion }) {
  const [scene, setScene] = useState(0);
  useEffect(() => {
    if (!motion) return;
    const timer = setInterval(() => setScene((n) => (n + 1) % 3), 5200);
    return () => clearInterval(timer);
  }, [motion]);
  const labels = ["Thư viện", "Hỏi đáp", "Bản dịch"];
  return (
    <div className="mk-demo-scene">
      <div className="mk-person-orbit mk-person-one">
        <img
          src="/images/learner-one.png"
          alt="Người dùng đặt câu hỏi"
          width="70"
          height="70"
        />
        <span>
          <MessageSquare size={11} /> Đặt câu hỏi
        </span>
      </div>
      <div className="mk-person-orbit mk-person-two">
        <img
          src="/images/learner-two.png"
          alt="Người dùng đối chiếu tài liệu"
          width="70"
          height="82"
        />
        <span>
          <BookOpen size={11} /> Đối chiếu nguồn
        </span>
      </div>
      <div className="mk-robot-portrait">
        <img
          src="/images/robot-assistant.png"
          alt="Trợ lý tài liệu BIGRAG"
          width="160"
          height="245"
        />
        <span>Trợ lý đọc PDF</span>
      </div>
      <div className="mk-demo-window">
        <div className="mk-window-top">
          <span className="mk-window-dots">
            <i />
            <i />
            <i />
          </span>
          <span>Workspace · Machine Learning</span>
          <span className="mk-online">● Sẵn sàng</span>
        </div>
        <div className="mk-demo-tabs">
          {labels.map((l, i) => (
            <button
              key={l}
              onClick={() => setScene(i)}
              aria-pressed={scene === i}
            >
              {l}
            </button>
          ))}
        </div>
        <div key={scene} className="mk-demo-body">
          {scene === 0 ? (
            <>
              <div className="mk-demo-heading">
                <BookOpen size={16} />
                <b>Machine Learning</b>
                <span>3 file PDF</span>
              </div>
              {[
                "Chuong-1-Tong-quan.pdf",
                "Chuong-2-Hoc-co-giam-sat.pdf",
                "Chuong-3-Hoc-khong-giam-sat.pdf",
              ].map((f) => (
                <div className="mk-mini-file" key={f}>
                  <span>
                    <FileText size={17} />
                  </span>
                  <div>
                    <b>{f}</b>
                    <small>Đã lập chỉ mục · Sẵn sàng hỏi đáp</small>
                  </div>
                  <Check size={14} />
                </div>
              ))}
              <div className="mk-processing">
                <Check size={14} /> Đã xử lý xong toàn bộ trang{" "}
                <span>
                  <i />
                </span>
              </div>
            </>
          ) : scene === 1 ? (
            <>
              <div className="mk-demo-heading">
                <Bot size={16} />
                <b>BIGRAG · Trợ lý thư viện</b>
              </div>
              <div className="mk-demo-chat-user">Học có giám sát khác gì học không giám sát?</div>
              <div className="mk-demo-chat-bot">
                <b>Tóm tắt từ tài liệu:</b>
                <p>
                  Học có giám sát dùng dữ liệu đã gán nhãn để dự đoán đầu ra, còn học không giám sát tìm cấu trúc hoặc gom cụm từ dữ liệu chưa có nhãn.
                </p>
                <span className="source-chip">
                  <FileText size={12} /> Chuong-2.pdf · Trang 14
                </span>
              </div>
              <div className="mk-demo-composer">
                Đặt câu hỏi tiếp theo…
                <ArrowRight size={15} />
              </div>
            </>
          ) : (
            <>
              <div className="mk-demo-heading">
                <Languages size={16} />
                <b>Xem trước &amp; duyệt bản dịch</b>
              </div>
              <div className="mk-mini-translation">
                <div>
                  <small>ENGLISH</small>
                  <p>Learning from labeled examples.</p>
                </div>
                <span>
                  <ArrowRight size={16} />
                </span>
                <div>
                  <small>TIẾNG VIỆT</small>
                  <p>Học từ các ví dụ đã gán nhãn.</p>
                </div>
              </div>
              <div className="mk-edit-note">
                <PencilIcon /> Sửa trực tiếp thuật ngữ trước khi lưu vào thư viện.
              </div>
              <div className="mk-demo-composer">
                So sánh bản gốc và bản dịch theo từng trang
                <Check size={15} />
              </div>
            </>
          )}
        </div>
        <div className="mk-demo-caption">MINH HỌA GIAO DIỆN · {scene + 1}/3</div>
      </div>
      <div className="mk-floating-label">
        <ShieldCheck size={16} />
        <div>
          <b>Tách biệt theo tài khoản</b>
          <small>PDF và lịch sử chat chỉ thuộc về bạn</small>
        </div>
      </div>
    </div>
  );
}
function PencilIcon() {
  return <span aria-hidden="true">✎</span>;
}
function Home({ open, Link, motion }) {
  return (
    <>
      <section className="mk-hero">
        <div className="mk-hero-copy">
          <span className="eyebrow">
            <span /> TRA CỨU &amp; HỎI ĐÁP PDF
          </span>
          <h1>
            Hỏi đáp trực tiếp trên
            <br />
            <em>tài liệu PDF của bạn.</em>
          </h1>
          <p>
            Tải lên giáo trình, báo cáo hoặc slide scan. Đặt câu hỏi bằng tiếng Việt và đối chiếu ngay tới đúng trang gốc.
          </p>
          <div className="mk-hero-actions">
            <button className="primary large" onClick={() => open("register")}>
              Bắt đầu sử dụng <ArrowUpRight size={18} />
            </button>
            <Link page="features" className="secondary large">
              Xem tính năng <ArrowRight size={17} />
            </Link>
          </div>
          <div className="mk-hero-checks">
            <span>
              <Check size={14} /> Trích dẫn rõ tên file &amp; số trang
            </span>
            <span>
              <Check size={14} /> Hỗ trợ OCR trang scan
            </span>
            <span>
              <Check size={14} /> Lưu lịch sử theo từng thư viện
            </span>
          </div>
        </div>
        <Demo motion={motion} />
      </section>
      <div className="mk-facts">
        <div>
          <b>05</b>
          <span>Nhóm công cụ</span>
        </div>
        <div>
          <b>19</b>
          <span>Ngôn ngữ dịch &amp; trả lời</span>
        </div>
        <div>
          <b>07</b>
          <span>Bảng màu giao diện</span>
        </div>
      </div>
      <section className="mk-section">
        <div className="mk-section-title">
          <div>
            <span className="eyebrow">TỔNG QUAN</span>
            <h2>Xem nhanh các phần chính.</h2>
          </div>
        </div>
        <div className="mk-explore-grid">
          {[
            [
              FileText,
              "features",
              "Tính năng chính",
              "Quản lý PDF, OCR, hỏi đáp có trích dẫn và dịch tài liệu.",
            ],
            [Layers, "how", "Quy trình sử dụng", "5 bước từ lúc tải PDF đến khi tra cứu và đối chiếu nguồn."],
            [
              Palette,
              "personalization",
              "Tùy chỉnh giao diện",
              "Thử 7 bảng màu và đặt tên riêng cho trợ lý từng thư viện.",
            ],
            [
              ShieldCheck,
              "privacy",
              "Dữ liệu & quyền riêng tư",
              "Cách lưu trữ tài liệu, mật khẩu và luồng xử lý câu hỏi.",
            ],
          ].map(([Icon, page, title, body]) => (
            <Link key={page} page={page} className="mk-explore-card">
              <Icon size={22} />
              <h3>{title}</h3>
              <p>{body}</p>
              <span>
                Xem chi tiết <ArrowUpRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <CTA open={open} />
    </>
  );
}
function Illustration({ kind }) {
  return (
    <div
      className={"mk-illustration mk-illustration-" + kind}
      role="img"
      aria-label={
        {
          account: "Minh họa tạo tài khoản với tên riêng",
          library: "Minh họa PDF được gom vào một thư viện",
          ask: "Minh họa trò chuyện và nguồn trích dẫn từ PDF",
          translate: "Minh họa bản gốc tiếng Anh và bản dịch tiếng Việt",
          history: "Minh họa các cuộc trò chuyện được lưu để mở lại",
          style: "Minh họa màu sắc và biệt danh riêng cho trợ lý",
        }[kind]
      }
    >
      {kind === "account" ? (
        <>
          <div className="mk-art-account mk-art-card">
            <span className="mk-art-avatar">
              <UserRound size={32} />
            </span>
            <b>Minh Anh</b>
            <span className="mk-art-line" />
            <span className="mk-art-line short" />
            <span className="mk-art-account-ready">
              <Check size={14} /> Tài khoản đã sẵn sàng
            </span>
          </div>
        </>
      ) : kind === "library" ? (
        <>
          <div className="mk-art-papers">
            {["Bài giảng", "Ghi chú", "Tham khảo"].map((title, i) => (
              <div
                className="mk-art-paper mk-art-card"
                key={title}
                style={{ "--paper": i }}
              >
                <FileText size={27} />
                <b>{title}</b>
                <span className="mk-art-line" />
                <span className="mk-art-line short" />
                <small>PDF</small>
              </div>
            ))}
          </div>
          <div className="mk-art-folder">
            <FolderOpen size={36} />
            <b>Machine Learning</b>
            <span>3 tài liệu · 1 nơi</span>
          </div>
          <span className="mk-art-sticker mk-sticker-top">
            <Upload size={23} />
          </span>
          <span className="mk-art-pill">
            <Search size={14} /> OCR <Check size={14} />
          </span>
        </>
      ) : kind === "ask" ? (
        <>
          <div className="mk-art-conversation">
            <div className="mk-art-message mk-art-user">
              Học có giám sát là gì? <MessageSquare size={15} />
            </div>
            <div className="mk-art-message mk-art-bot">
              <Bot size={21} />
              <div>
                <b>Học từ ví dụ đã có nhãn.</b>
                <span className="mk-art-line" />
                <span className="mk-art-line short" />
              </div>
            </div>
            <div className="mk-art-source mk-art-card">
              <FileText size={23} />
              <div>
                <b>Chương 2.pdf</b>
                <small>Nguồn · Trang minh họa</small>
              </div>
              <ArrowUpRight size={17} />
            </div>
          </div>
          <span className="mk-art-sticker mk-sticker-bottom">
            <Send size={24} />
          </span>
        </>
      ) : kind === "translate" ? (
        <>
          <div className="mk-art-language mk-art-card mk-language-original">
            <small>ENGLISH</small>
            <b>Aa</b>
            <span>Learning</span>
            <span className="mk-art-line" />
            <span className="mk-art-line short" />
          </div>
          <div className="mk-art-language mk-art-card mk-language-translated">
            <small>TIẾNG VIỆT</small>
            <b>Âă</b>
            <span>Học tập</span>
            <span className="mk-art-line" />
            <span className="mk-art-line short" />
          </div>
          <span className="mk-art-sticker mk-sticker-middle">
            <Languages size={25} />
          </span>
          <span className="mk-art-pill">
            <Check size={14} /> Đọc · Chỉnh · Duyệt
          </span>
        </>
      ) : kind === "history" ? (
        <>
          <div className="mk-art-timeline">
            {["Ôn tập K-means", "Ghi chú chương 2", "Câu hỏi hôm nay"].map(
              (title, i) => (
                <div className="mk-art-history mk-art-card" key={title}>
                  <MessageSquare size={21} />
                  <div>
                    <small>{["HÔM QUA", "SÁNG NAY", "TIẾP TỤC"][i]}</small>
                    <b>{title}</b>
                  </div>
                  {i === 2 ? <ArrowRight size={17} /> : <Check size={15} />}
                </div>
              ),
            )}
          </div>
          <span className="mk-art-sticker mk-sticker-top">
            <History size={26} />
          </span>
        </>
      ) : (
        <>
          <div className="mk-art-style mk-art-card">
            <div>
              <span className="mk-art-avatar">
                <Bot size={25} />
              </span>
              <b>
                Mây <small>Trợ lý thư viện</small>
              </b>
            </div>
            <p>Đã sẵn sàng tra cứu 3 tài liệu trong thư viện này.</p>
            <div className="mk-art-swatches">
              {THEMES.map((t) => (
                <i key={t.id} style={{ background: t.user }} />
              ))}
            </div>
          </div>
          <span className="mk-art-sticker mk-sticker-top">
            <Palette size={24} />
          </span>
          <span className="mk-art-pill">
            <Check size={14} /> Lưu riêng từng thư viện
          </span>
        </>
      )}
      <small className="mk-art-caption">MINH HỌA TÍNH NĂNG</small>
    </div>
  );
}
function Features({ open, Link }) {
  const [active, setActive] = useState(0);
  const feature = features[active];
  return (
    <>
      <Lead
        eyebrow="05 NHÓM TÍNH NĂNG"
        title={
          <>
            Tập trung vào đọc,
            <br />
            <em>tra cứu và đối chiếu.</em>
          </>
        }
        body="Chọn từng mục bên trái để xem cách BIGRAG hỗ trợ xử lý tài liệu PDF."
      />
      <section className="mk-showcase" aria-label="Khám phá 5 tính năng">
        <div className="mk-feature-selector">
          {features.map((f, i) => (
            <button
              key={f.id}
              className={"mk-feature-choice mk-color-" + f.color}
              aria-pressed={active === i}
              onClick={() => setActive(i)}
            >
              <span className="mk-choice-icon">
                <f.icon size={23} />
              </span>
              <span>
                {f.name}
                <small>0{i + 1} / 05</small>
              </span>
              <ArrowUpRight size={16} />
            </button>
          ))}
        </div>
        <article
          className={"mk-showcase-stage mk-color-" + feature.color}
          aria-label={feature.name}
        >
          <Illustration key={feature.id} kind={feature.id} />
          <div className="mk-showcase-copy">
            <h2>{feature.title}</h2>
            <p>{feature.body}</p>
            <div className="mk-benefit-pills">
              {feature.tags.map((tag) => (
                <span key={tag}>
                  <Check size={13} />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </article>
      </section>
      <div className="mk-next-link">
        <Link page="how">
          Xem cách bắt đầu <ArrowRight size={17} />
        </Link>
      </div>
      <CTA open={open} />
    </>
  );
}
function How({ open, Link }) {
  const [active, setActive] = useState(0);
  const steps = [
    {
      kind: "account",
      icon: UserRound,
      name: "Tạo tài khoản",
      title: "Tạo tài khoản cá nhân",
      body: "Đăng ký bằng tên, email và mật khẩu để lưu thư viện và lịch sử hội thoại riêng.",
    },
    {
      kind: "library",
      icon: FolderOpen,
      name: "Tải PDF lên",
      title: "Gom PDF theo từng chủ đề",
      body: "Tạo thư viện mới và tải file PDF lên. Hệ thống tự trích xuất văn bản, chạy OCR cho trang ảnh và lập chỉ mục.",
    },
    {
      kind: "translate",
      icon: Languages,
      name: "Dịch nếu cần",
      title: "Dịch & chỉnh sửa trước khi nhập",
      body: "Tùy chọn xem trước bản dịch từng trang, sửa thuật ngữ rồi mới lưu. Bạn cũng có thể giữ nguyên bản gốc.",
    },
    {
      kind: "ask",
      icon: MessageSquare,
      name: "Hỏi & đối chiếu",
      title: "Đặt câu hỏi và kiểm tra nguồn",
      body: "Nhập câu hỏi bằng ngôn ngữ bạn chọn, xem câu trả lời kèm đoạn trích và số trang PDF tương ứng.",
    },
    {
      kind: "history",
      icon: History,
      name: "Lưu & tra cứu lại",
      title: "Quay lại cuộc trò chuyện bất cứ lúc nào",
      body: "Tìm lại hội thoại cũ theo từ khóa, đổi tên, xuất file text hoặc tùy chỉnh giao diện cho từng thư viện.",
    },
  ];
  const step = steps[active];
  return (
    <>
      <Lead
        eyebrow="QUY TRÌNH 5 BƯỚC"
        title={
          <>
            Từ file PDF đến
            <br />
            <em>câu trả lời có nguồn.</em>
          </>
        }
        body="Chọn từng bước bên dưới để xem luồng xử lý. Bước dịch tài liệu là tùy chọn."
      />
      <section className="mk-walkthrough" aria-label="Các bước sử dụng">
        <div className="mk-step-selector">
          {steps.map((s, i) => (
            <button
              key={s.kind}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              <span>{i === active ? <s.icon size={21} /> : i + 1}</span>
              {s.name}
            </button>
          ))}
        </div>
        <article className="mk-walkthrough-stage">
          <Illustration key={step.kind} kind={step.kind} />
          <div className="mk-walkthrough-copy">
            <span className="eyebrow">BƯỚC 0{active + 1}</span>
            <h2>{step.title}</h2>
            <p>{step.body}</p>
            <button
              className="secondary"
              onClick={() => setActive((active + 1) % steps.length)}
            >
              {active === 4 ? "Xem lại từ đầu" : "Bước tiếp theo"}
              <ArrowRight size={16} />
            </button>
          </div>
        </article>
      </section>
      <section className="mk-faq">
        <h2>Cần biết thêm?</h2>
        {[
          [
            "PDF scan có dùng được không?",
            "Có, BIGRAG dùng OCR để nhận diện chữ. Scan rõ sẽ cho nội dung tốt hơn.",
          ],
          [
            "Cần dịch PDF tiếng Anh trước không?",
            "Không. Bạn có thể giữ bản gốc và hỏi bằng tiếng Việt.",
          ],
          [
            "Tạo chat mới có mất lịch sử không?",
            "Không. Chat cũ vẫn ở sidebar để mở lại.",
          ],
          [
            "Đổi tên bot và theme ở đâu?",
            "Chọn thư viện, bấm Cá nhân hóa trong khung chat rồi lưu.",
          ],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <ChevronDown size={17} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
      <div className="mk-next-link">
        <Link page="personalization">
          Thử phong cách của bạn <ArrowRight size={17} />
        </Link>
      </div>
      <CTA open={open} />
    </>
  );
}
function Personalization({ open }) {
  const [themeId, setThemeId] = useState("mint"),
    [name, setName] = useState("BIGRAG");
  const theme = getTheme(themeId);
  return (
    <>
      <Lead
        eyebrow="TÙY CHỈNH GIAO DIỆN"
        title={
          <>
            Bảng màu dễ đọc.
            <br />
            <em>Riêng cho từng thư viện.</em>
          </>
        }
        body="Thử đổi tên trợ lý và chọn một trong 7 bảng màu bên dưới trước khi đăng nhập."
      />
      <section className="mk-personalizer">
        <div className="mk-personalizer-controls">
          <span className="eyebrow">XEM TRƯỚC TRỰC TIẾP</span>
          <h2>Chọn giao diện phù hợp với mắt bạn</h2>
          <p>Đây là bản xem trước. Đăng nhập để lưu thiết lập riêng cho từng thư viện.</p>
          <label>
            Tên trợ lý (xem trước)
            <input
              value={name}
              maxLength={80}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ví dụ: Trợ lý ML, Nova, Mây…"
            />
          </label>
          <div className="mk-theme-picker">
            {THEMES.map((t) => (
              <button
                key={t.id}
                className={themeId === t.id ? "chosen" : ""}
                aria-label={"Thử theme " + t.name}
                aria-pressed={themeId === t.id}
                onClick={() => setThemeId(t.id)}
              >
                <i style={{ background: t.user }} />
                {t.name}
                {themeId === t.id && <Check size={13} />}
              </button>
            ))}
          </div>
        </div>
        <div className="mk-preview-chat" style={themeStyle(theme)}>
          <div className="mk-preview-header">
            <span>
              <Bot size={18} />
            </span>
            <div>
              <b>{name.trim() || "Trợ lý thư viện"}</b>
              <small>Thư viện · Machine Learning</small>
            </div>
            <span className="mk-preview-badge">Xem trước</span>
          </div>
          <div className="mk-preview-messages">
            <div className="mk-public-user">
              <small>Minh Anh</small>
              <p>K-means hoạt động như thế nào?</p>
            </div>
            <div className="mk-public-bot">
              <small>{name.trim() || "Trợ lý thư viện"}</small>
              <p>
                Thuật toán gán từng điểm dữ liệu vào cụm có tâm gần nhất, sau đó cập nhật lại vị trí tâm cụm cho đến khi hội tụ.
              </p>
              <span>
                <FileText size={12} /> Chuong-3.pdf · Trang 11
              </span>
            </div>
            <div className="mk-public-user">
              <small>Minh Anh</small>
              <p>Cho mình xem thêm cách chọn số cụm k trong tài liệu.</p>
            </div>
          </div>
          <div className="mk-preview-input">
            Hỏi {name.trim() || "trợ lý"} về tài liệu…<ArrowRight size={16} />
          </div>
        </div>
      </section>
      <section className="mk-section mk-personal-benefits">
        <div className="mk-section-title">
          <div>
            <h2>Lưu độc lập theo từng thư viện.</h2>
          </div>
        </div>
        <div className="mk-personal-perks mk-benefit-pills">
          <span>
            <UserRound size={14} />
            Ảnh đại diện tài khoản riêng
          </span>
          <span>
            <Bot size={14} />
            Tên và avatar bot theo thư viện
          </span>
          <span>
            <Check size={14} />
            Đồng bộ giao diện đã chọn
          </span>
        </div>
      </section>
      <CTA open={open} title="Tạo thư viện đầu tiên và tùy chỉnh theo cách của bạn." />
    </>
  );
}
function Privacy({ open }) {
  return (
    <>
      <Lead
        eyebrow="QUYỀN RIÊNG TƯ & DỮ LIỆU"
        title={
          <>
            Tài liệu và hội thoại
            <br />
            <em>tách biệt theo tài khoản.</em>
          </>
        }
        body="Mỗi tài khoản có thư viện PDF, chỉ mục tìm kiếm và lịch sử trò chuyện riêng biệt."
      />
      <section className="mk-privacy-layout">
        <div className="mk-vault">
          <span className="mk-vault-icon">
            <ShieldCheck size={44} />
          </span>
          <div className="mk-vault-label">
            <LockKeyhole size={15} /> Dữ liệu theo tài khoản
          </div>
          <div className="mk-vault-doc">
            <FileText size={18} /> Tài liệu PDF <Check size={14} />
          </div>
          <div className="mk-vault-chat">
            <MessageSquare size={18} /> Lịch sử chat <Check size={14} />
          </div>
          <small>Kiểm tra quyền sở hữu ở mọi yêu cầu</small>
        </div>
        <div className="mk-privacy-points">
          {[
            [
              BookOpen,
              "Cô lập theo tài khoản",
              "PDF gốc, chỉ mục tìm kiếm và bản dịch đều gắn với tài khoản sở hữu.",
            ],
            [
              History,
              "Chủ động quản lý lịch sử",
              "Bạn có thể tìm kiếm, đổi tên, xuất file văn bản hoặc xóa hẳn hội thoại và thư viện bất cứ lúc nào.",
            ],
            [
              LockKeyhole,
              "Xác thực và phiên đăng nhập",
              "Mật khẩu được băm bằng bcrypt; phiên đăng nhập dùng cookie HttpOnly và có kiểm tra chống CSRF.",
            ],
          ].map(([Icon, title, body]) => (
            <article key={title}>
              <span>
                <Icon size={20} />
              </span>
              <div>
                <h2>{title}</h2>
                <p>{body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="mk-data-notes mk-disclosure">
        <details>
          <summary>
            <span>
              <ShieldCheck size={18} /> Dữ liệu được gửi đi đâu khi hỏi đáp và dịch?
            </span>
            <ChevronDown size={17} />
          </summary>
          <div>
            <p>
              <b>OCR và lập chỉ mục chạy nội bộ:</b> Quá trình đọc PDF, nhận diện chữ OCR và tạo vector tìm kiếm chạy trực tiếp trên máy chủ của ứng dụng.
            </p>
            <p>
              <b>Khi đặt câu hỏi hoặc dịch:</b> Chỉ các đoạn nội dung liên quan được gửi tới Groq API (hoặc Google Cloud Translation nếu bạn chọn bộ dịch này).
            </p>
            <p>
              <b>Nguồn đối chiếu trực tiếp:</b> Mọi câu trả lời đều kèm đoạn trích và số trang để bạn kiểm tra lại với file PDF gốc.
            </p>
          </div>
        </details>
      </section>
      <CTA
        open={open}
        title="Bắt đầu xây dựng thư viện tài liệu của riêng bạn."
      />
    </>
  );
}

export default function Landing({ open, Brand }) {
  const [page, setPage] = useState(currentPage),
    [menuOpen, setMenuOpen] = useState(false),
    [motion, setMotion] = useState(
      () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  useEffect(() => {
    if (
      window.location.hash &&
      pages.some((p) => p.id === page.id) &&
      window.location.pathname === "/"
    )
      window.history.replaceState(null, "", page.path);
    const pop = () => {
      setPage(currentPage());
      setMenuOpen(false);
    };
    const escape = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("popstate", pop);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("popstate", pop);
      window.removeEventListener("keydown", escape);
    };
  }, []);
  useEffect(() => {
    document.title = `${page.name} · BIGRAG`;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [page.id]);
  function navigate(e, target) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
      return;
    e.preventDefault();
    if (window.location.pathname !== target.path)
      window.history.pushState(null, "", target.path);
    setPage(target);
    setMenuOpen(false);
  }
  const Link = useCallback(function Link({
    page: identity,
    children,
    ...props
  }) {
    const target = pages.find((p) => p.id === identity);
    return (
      <a {...props} href={target.path} onClick={(e) => navigate(e, target)}>
        {children}
      </a>
    );
  }, []);
  return (
    <div
      className={
        "mk-site " + (motion ? "mk-motion-enabled" : "mk-motion-paused")
      }
    >
      <Background />
      <a className="mk-skip" href="#marketing-content">
        Đến nội dung chính
      </a>
      <header className="mk-fixed-header">
        <nav className="mk-nav" aria-label="Điều hướng giới thiệu">
          <Link
            page="home"
            className="mk-brand-link"
            aria-label="BIGRAG · Tổng quan"
          >
            <Brand />
          </Link>
          <div
            id="marketing-menu"
            className={"mk-nav-pages " + (menuOpen ? "is-open" : "")}
          >
            {pages.map((p) => (
              <Link
                key={p.id}
                page={p.id}
                aria-current={page.id === p.id ? "page" : undefined}
              >
                {p.name}
              </Link>
            ))}
            <button
              className="mk-menu-login"
              onClick={() => {
                setMenuOpen(false);
                open("login");
              }}
            >
              Đăng nhập <ArrowRight size={16} />
            </button>
          </div>
          <div className="mk-nav-auth">
            <button
              className="text-button"
              onClick={() => {
                setMenuOpen(false);
                open("login");
              }}
            >
              Đăng nhập
            </button>
            <button
              className="primary"
              onClick={() => {
                setMenuOpen(false);
                open("register");
              }}
            >
              Bắt đầu ngay <ArrowUpRight size={15} />
            </button>
          </div>
          <button
            className="mk-menu-toggle"
            aria-label={
              menuOpen ? "Đóng menu giới thiệu" : "Mở menu giới thiệu"
            }
            aria-expanded={menuOpen}
            aria-controls="marketing-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>
      <main id="marketing-content" className="mk-content" key={page.id}>
        {page.id === "home" ? (
          <Home open={open} Link={Link} motion={motion} />
        ) : page.id === "features" ? (
          <Features open={open} Link={Link} />
        ) : page.id === "how" ? (
          <How open={open} Link={Link} />
        ) : page.id === "personalization" ? (
          <Personalization open={open} />
        ) : (
          <Privacy open={open} />
        )}
      </main>
      <footer className="mk-footer">
        <Link page="home">
          <Brand />
        </Link>
        <div>
          {pages.slice(1).map((p) => (
            <Link key={p.id} page={p.id}>
              {p.name}
            </Link>
          ))}
        </div>
        <small>
          © {new Date().getFullYear()} BIGRAG · Tra cứu và hỏi đáp tài liệu PDF.
        </small>
      </footer>
      <button
        className="mk-motion-toggle"
        aria-pressed={!motion}
        onClick={() => setMotion((v) => !v)}
      >
        {motion ? <Pause size={13} /> : <Play size={13} />}{" "}
        {motion ? "Tắt chuyển động" : "Bật chuyển động"}
      </button>
    </div>
  );
}
