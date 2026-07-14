import cover1 from "@/assets/cover-bai1.jpg";
import cover2 from "@/assets/cover-bai2.jpg";
import cover3 from "@/assets/cover-bai3.jpg";
import cover4 from "@/assets/cover-bai4.jpg";
import cover5 from "@/assets/cover-bai5.jpg";
import cover6 from "@/assets/cover-bai6.jpg";

import bai1Doc from "@/assets/bai1.docx.asset.json";
import bai2Doc from "@/assets/bai2.docx.asset.json";
import bai3Doc from "@/assets/bai3.docx.asset.json";
import bai4Doc from "@/assets/bai4.docx.asset.json";
import bai5Doc from "@/assets/bai5.docx.asset.json";
import bai6Doc from "@/assets/bai6.docx.asset.json";

export const previewByNum: Record<number, string> = {
  1: "/previews/bai1.html",
  2: "/previews/bai2.html",
  3: "/previews/bai3.html",
  4: "/previews/bai4.html",
  5: "/previews/bai5.html",
  6: "/previews/bai6.html",
};

/**
 * Chapter theme — six visually distinct palettes derived from the home ID-card
 * gradient (teal → coral → yellow) plus complementary rose / plum / emerald.
 * Used consistently across list covers, detail hero, and pixel-art icons so
 * each bài tập has its own identity while still belonging to the same family.
 */
export type ChapterTheme = {
  /** Tailwind class fragments used in list card gradients. */
  gradient: string;
  /** Hex-ish token for pixel-art fill (falls back to hard-coded hex to keep SVG crisp). */
  ink: string;
  accent: string;
  soft: string;
  /** Emoji-ish glyph shown on the list cover as a lightweight motif. */
  glyph: string;
  label: string;
};

export const chapterThemes: Record<number, ChapterTheme> = {
  1: { gradient: "from-[#CDE7FF] via-[#E4F1FF] to-[#7FB5F0]", ink: "#1F5C99", accent: "#4E9BE0", soft: "#E4F1FF", glyph: "📁", label: "Ocean Blue" },
  2: { gradient: "from-[#D3F5E6] via-[#E9FBF2] to-[#66C79A]", ink: "#1F6E4A", accent: "#3FAF78", soft: "#E9FBF2", glyph: "🔎", label: "Fresh Mint" },
  3: { gradient: "from-[#FFE5B4] via-[#FFF3D6] to-[#F5B454]", ink: "#8A5714", accent: "#F0A030", soft: "#FFF3D6", glyph: "🧠", label: "Sunset Amber" },
  4: { gradient: "from-[#FFD9E1] via-[#FFEAF0] to-[#F582A0]", ink: "#A02555", accent: "#EC5C86", soft: "#FFEAF0", glyph: "🤝", label: "Coral Rose" },
  5: { gradient: "from-[#E8DCFB] via-[#F3ECFD] to-[#B693F0]", ink: "#5B2FA8", accent: "#8E63DC", soft: "#F3ECFD", glyph: "🎬", label: "Lavender Plum" },
  6: { gradient: "from-[#FFE0D0] via-[#FFEEE4] to-[#F58A5B]", ink: "#B4441A", accent: "#EE6A38", soft: "#FFEEE4", glyph: "🛡️", label: "Warm Coral" },
};

export type Project = {
  slug: string;
  num: number;
  chapter: string;
  title: string;
  short: string;
  tags: string[];
  file?: string;
  hasFile: boolean;
  cover: string;
};

export const profile = {
  name: "Nguyễn Minh Hoà",
  studentId: "25050914",
  role: "Sinh viên ngành Kinh tế quốc tế",
  school: "Trường Đại học Kinh Tế - ĐHQG",
  email: "25050914@vnu.edu.vn",
  tagline:
    "Portfolio Kỹ thuật số — Nhập môn Công nghệ số và Ứng dụng Trí tuệ Nhân tạo",
  about:
    "Em là sinh viên ngành Kinh tế quốc tế, yêu thích thương mại toàn cầu, tài chính quốc tế và cách công nghệ số đang định hình lại nền kinh tế. Trang Portfolio này tổng hợp toàn bộ bài tập cuối kì môn Nhập môn Công nghệ số và Ứng dụng Trí tuệ Nhân tạo — em trình bày theo phong cách trẻ trung, năng động với tông màu pastel làm chủ đạo.",
  goals: [
    "Thành thạo công cụ số phục vụ học tập và nghiên cứu kinh tế.",
    "Ứng dụng AI tạo sinh một cách có trách nhiệm trong học thuật.",
    "Xây dựng nền tảng số vững chắc cho định hướng Kinh tế quốc tế.",
  ],
  portfolioGoals: [
    "Trình bày các kỹ năng số đã học một cách trực quan, năng động.",
    "Lưu trữ sản phẩm cá nhân để dễ dàng truy cập và chia sẻ.",
    "Phản ánh quá trình học tập và phát triển bản thân của em.",
  ],
};

export const projects: Project[] = [
  {
    slug: "bai-1",
    num: 1,
    chapter: "Chương 1 — Máy tính và thiết bị ngoại vi",
    title: "Thao tác cơ bản với tệp tin và thư mục",
    short:
      "12 bước thực hành trên File Explorer: tạo cây thư mục ThucHanh_NguyenMinhHoa, đổi tên, sao chép, di chuyển, xoá và khôi phục từ Recycle Bin.",
    tags: ["File Explorer", "Windows", "Recycle Bin"],
    file: bai1Doc.url,
    hasFile: true,
    cover: cover1,
  },
  {
    slug: "bai-2",
    num: 2,
    chapter: "Chương 2 — Khai thác dữ liệu và thông tin",
    title: "Tìm kiếm và đánh giá thông tin học thuật",
    short:
      "Báo cáo về tác động của toàn cầu hoá thương mại đến tăng trưởng kinh tế: 12 nguồn học thuật được đánh giá độ tin cậy theo 6 tiêu chí.",
    tags: ["World Bank", "IMF", "Google Scholar"],
    file: bai2Doc.url,
    hasFile: true,
    cover: cover2,
  },
  {
    slug: "bai-3",
    num: 3,
    chapter: "Chương 3 — Tổng quan về Trí tuệ nhân tạo",
    title: "Viết Prompt hiệu quả cho các tác vụ học tập",
    short:
      "3 tác vụ (tóm tắt · giải thích khái niệm · tạo câu hỏi ôn tập) × 3 mức Cơ bản → Cải tiến → Nâng cao, ứng dụng role prompting.",
    tags: ["Prompt engineering", "Role prompting", "LLM"],
    file: bai3Doc.url,
    hasFile: true,
    cover: cover3,
  },
  {
    slug: "bai-4",
    num: 4,
    chapter: "Chương 4 — Giao tiếp và hợp tác trong môi trường số",
    title: "Công cụ hợp tác trực tuyến cho dự án nhóm",
    short:
      "Dự án bình nước giữ nhiệt đa ngăn TriSip — vận hành đồng bộ Trello, Google Docs, Google Drive và Discord cho nhóm marketing.",
    tags: ["Trello", "Google Workspace", "Discord"],
    file: bai4Doc.url,
    hasFile: true,
    cover: cover4,
  },
  {
    slug: "bai-5",
    num: 5,
    chapter: "Chương 5 — Sáng tạo nội dung số",
    title: "Sử dụng AI tạo sinh hỗ trợ sáng tạo nội dung",
    short:
      "Cẩm nang số “Bí kíp chinh phục Nghiên cứu Khoa học” — Gemini viết nội dung, Stable Diffusion sinh icon, Canva dàn trang.",
    tags: ["Gemini", "Stable Diffusion", "Canva"],
    file: bai5Doc.url,
    hasFile: true,
    cover: cover5,
  },
  {
    slug: "bai-6",
    num: 6,
    chapter: "Chương 6 — An toàn và liêm chính học thuật trong môi trường số",
    title: "Sử dụng AI có trách nhiệm trong học tập và nghiên cứu",
    short:
      "Phân tích chính sách AI của UEB, đối chiếu với RMIT & NEU, và đề xuất bộ 6 nguyên tắc cá nhân về liêm chính học thuật.",
    tags: ["VNU-UEB", "Turnitin", "Liêm chính học thuật"],
    file: bai6Doc.url,
    hasFile: true,
    cover: cover6,
  },
];

export const principles = [
  "Khởi tạo độc lập — luôn tự suy nghĩ và phác thảo đề cương trước khi mở ứng dụng AI.",
  "Kiểm chứng đa chiều — mọi kiến thức từ AI phải đối chiếu với sách giáo trình và nguồn gốc.",
  "Tuyệt đối không copy-paste — mọi ý tưởng từ AI phải được diễn đạt lại bằng ngôn ngữ của em.",
  "Minh bạch thông tin — chủ động khai báo danh mục prompt ở phụ lục bài tập.",
  "Bảo mật dữ liệu — không tải đề thi, tài liệu nội bộ hay bài làm của bạn bè lên AI công cộng.",
  "Học sâu, không làm tắt — dùng AI để hiểu lý thuyết khó, không dùng AI để làm hộ bài.",
];

