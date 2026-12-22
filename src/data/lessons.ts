export interface LessonBeat {
  id: string;
  scene: "intro" | "action" | "table" | "question" | "pause" | "answer" | "knowledge" | "outro";
  chapterLabel: string;
  /** Exact Vietnamese narration spoken by TTS voice */
  narration: string;
  /** Short, clear subtitle displayed below the animation lane (split smoothly across progress) */
  subtitle: string;
  /** Voice style guidance for Gemini TTS */
  style?: string;
  /** Fallback duration in seconds if audio is silent or unavailable (e.g. 3s thinking pause) */
  durationSec: number;
  /** Whether this beat is an intentional silent thinking pause */
  isSilentPause?: boolean;
  /** Whether timeline waits for student answer submission before advancing */
  waitForUser?: boolean;
  /** Optional scene-specific numeric marker */
  stepIndex?: number;
}

export const DIRECT_VIDEO_BEATS: LessonBeat[] = [
  {
    id: "v1_intro",
    scene: "intro",
    chapterLabel: "Cảnh 1: Mở đầu",
    narration:
      "Xin chào các bạn! Hôm nay chúng ta cùng khám phá một điều rất thú vị trong Toán học nhé! Các bạn hãy quan sát chiếc ô tô này. Ô tô đang chuyển động với vận tốc không đổi là 60 ki-lô-mét mỗi giờ.",
    subtitle:
      "Xin chào các bạn! Hôm nay cùng quan sát chiếc ô tô chuyển động với vận tốc không đổi 60 km/h nhé!",
    style:
      "Cheerful, warm, welcoming Vietnamese middle school math teacher greeting 7th grade students. Clear, lively, friendly pace.",
    durationSec: 11,
  },
  {
    id: "v1_move_1",
    scene: "action",
    chapterLabel: "Cảnh 1: Chuyển động",
    narration: "Sau 1 giờ, ô tô đi được 60 ki-lô-mét.",
    subtitle: "Sau 1 giờ, ô tô đi được 60 km.",
    stepIndex: 1,
    durationSec: 3.6,
  },
  {
    id: "v1_move_2",
    scene: "action",
    chapterLabel: "Cảnh 1: Chuyển động",
    narration: "Sau 2 giờ, ô tô đi được 120 ki-lô-mét.",
    subtitle: "Sau 2 giờ, ô tô đi được 120 km.",
    stepIndex: 2,
    durationSec: 3.8,
  },
  {
    id: "v1_move_3",
    scene: "action",
    chapterLabel: "Cảnh 1: Chuyển động",
    narration: "Sau 3 giờ, ô tô đi được 180 ki-lô-mét.",
    subtitle: "Sau 3 giờ, ô tô đi được 180 km.",
    stepIndex: 3,
    durationSec: 3.8,
  },
  {
    id: "v1_move_4",
    scene: "action",
    chapterLabel: "Cảnh 1: Chuyển động",
    narration: "Và sau 4 giờ, ô tô đi được 240 ki-lô-mét.",
    subtitle: "Và sau 4 giờ, ô tô đi được 240 km.",
    stepIndex: 4,
    durationSec: 4.2,
  },
  {
    id: "v1_table_intro",
    scene: "table",
    chapterLabel: "Bảng số liệu",
    narration:
      "Các bạn hãy cùng quan sát bảng số liệu. Khi thời gian tăng từ 1 giờ lên 2 giờ thì quãng đường tăng từ 60 ki-lô-mét lên 120 ki-lô-mét, tức là tăng gấp 2 lần.",
    subtitle:
      "Thời gian tăng từ 1 giờ lên 2 giờ ($\\times 2$) → Quãng đường tăng từ 60 km lên 120 km ($\\times 2$).",
    stepIndex: 1,
    durationSec: 9.5,
  },
  {
    id: "v1_table_x3",
    scene: "table",
    chapterLabel: "Bảng số liệu",
    narration:
      "Khi thời gian tăng gấp 3 lần thì quãng đường cũng tăng gấp 3 lần. Các bạn thấy không, tỉ số giữa quãng đường và thời gian luôn không đổi, bằng 60.",
    subtitle:
      "Thời gian tăng gấp 3 lần → Quãng đường tăng gấp 3 lần. Tỉ số $\\frac{y}{x}$ luôn bằng $60$!",
    stepIndex: 2,
    durationSec: 9.0,
  },
  {
    id: "v1_question",
    scene: "question",
    chapterLabel: "Cảnh 2: Câu hỏi",
    narration:
      "Các bạn hãy dừng lại và suy nghĩ nhé! Nếu thời gian tăng gấp 5 lần thì quãng đường sẽ thay đổi như thế nào?",
    subtitle:
      "Câu hỏi: Nếu thời gian tăng gấp 5 lần thì quãng đường sẽ thay đổi như thế nào?",
    style:
      "Curious, engaging Vietnamese math teacher posing an exciting discovery question to 7th grade students.",
    durationSec: 6.5,
  },
  {
    id: "v1_pause",
    scene: "pause",
    chapterLabel: "Cảnh 2: Trả lời",
    narration: "",
    subtitle: "Em hãy điền đáp án vào ô trả lời bên trên nhé!",
    durationSec: 4,
    isSilentPause: true,
    waitForUser: true,
  },
  {
    id: "v1_answer",
    scene: "answer",
    chapterLabel: "Cảnh 2: Đáp án",
    narration:
      "Quãng đường cũng tăng gấp 5 lần! Các bạn có nhận ra điều đặc biệt không? Thời gian tăng bao nhiêu lần thì quãng đường cũng tăng bấy nhiêu lần!",
    subtitle:
      "Đáp án: Quãng đường cũng tăng gấp 5 lần! Thời gian tăng bao nhiêu lần thì quãng đường tăng bấy nhiêu lần.",
    style:
      "Enthusiastic, encouraging Vietnamese teacher celebrating the right discovery with students.",
    durationSec: 8.5,
  },
  {
    id: "v1_knowledge",
    scene: "knowledge",
    chapterLabel: "Cảnh 3: Kiến thức",
    narration:
      "Qua tình huống vừa rồi, chúng ta có thể kết luận: Hai đại lượng tỉ lệ thuận là hai đại lượng mà khi đại lượng này tăng hoặc giảm bao nhiêu lần thì đại lượng kia cũng tăng hoặc giảm bấy nhiêu lần. Công thức biểu diễn là y bằng a nhân x, với a khác không.",
    subtitle:
      "Hai đại lượng tỉ lệ thuận: $y = ax\\ (a \\neq 0)$. Tỉ số $\\frac{y}{x}$ luôn không đổi; cùng tăng hoặc cùng giảm bấy nhiêu lần.",
    style:
      "Clear, confident, articulate Vietnamese teacher summarizing the key math formula and rule gently and clearly.",
    durationSec: 13.5,
  },
  {
    id: "v1_outro",
    scene: "outro",
    chapterLabel: "Hoàn thành",
    narration:
      "Chúc mừng! Bạn đã khám phá được bí mật của tỉ lệ thuận! Bây giờ hãy cùng làm 5 câu hỏi trắc nghiệm để hiểu rõ hơn nhé!",
    subtitle:
      "Chúc mừng! Bạn đã khám phá được bí mật của tỉ lệ thuận! Hãy làm 5 câu hỏi trắc nghiệm để củng cố kiến thức nhé!",
    style:
      "Joyful, celebratory Vietnamese teacher encouraging students to do the 5 practice questions warmly.",
    durationSec: 6.5,
  },
];

export const INVERSE_VIDEO_BEATS: LessonBeat[] = [
  {
    id: "v2_intro",
    scene: "intro",
    chapterLabel: "Cảnh 1: Mở đầu",
    narration:
      "Các bạn hãy tưởng tượng có một đội công nhân đang xây một bức tường. Nếu chỉ có 2 công nhân cùng làm thì cần 18 ngày để hoàn thành công việc. Vậy nếu có nhiều công nhân hơn thì thời gian hoàn thành sẽ thay đổi như thế nào?",
    subtitle:
      "Nếu có 2 công nhân xây một bức tường thì cần 18 ngày. Khi thêm người, thời gian sẽ thay đổi ra sao?",
    style:
      "Cheerful, curious, warm Vietnamese middle school math teacher introducing a real-life story to 7th graders.",
    durationSec: 12.0,
  },
  {
    id: "v2_work_2",
    scene: "action",
    chapterLabel: "Cảnh 1: Thêm công nhân",
    narration: "Khi có 2 công nhân, công việc hoàn thành trong 18 ngày.",
    subtitle: "2 công nhân → hoàn thành trong 18 ngày.",
    stepIndex: 1,
    durationSec: 4.2,
  },
  {
    id: "v2_work_3",
    scene: "action",
    chapterLabel: "Cảnh 1: Thêm công nhân",
    narration: "Nếu có 3 công nhân, thời gian giảm xuống còn 12 ngày.",
    subtitle: "3 công nhân → thời gian giảm còn 12 ngày.",
    stepIndex: 2,
    durationSec: 4.4,
  },
  {
    id: "v2_work_6",
    scene: "action",
    chapterLabel: "Cảnh 1: Thêm công nhân",
    narration: "Nếu có 6 công nhân, chỉ cần 6 ngày.",
    subtitle: "6 công nhân → chỉ cần 6 ngày!",
    stepIndex: 3,
    durationSec: 3.8,
  },
  {
    id: "v2_work_9",
    scene: "action",
    chapterLabel: "Cảnh 1: Thêm công nhân",
    narration: "Và nếu có 9 công nhân, công việc chỉ cần 4 ngày để hoàn thành.",
    subtitle: "9 công nhân → chỉ cần 4 ngày để hoàn thành!",
    stepIndex: 4,
    durationSec: 4.5,
  },
  {
    id: "v2_table_x3",
    scene: "table",
    chapterLabel: "Bảng số liệu",
    narration:
      "Các bạn hãy quan sát nhé! Khi số công nhân tăng từ 2 lên 6, tức là tăng gấp 3 lần, thì thời gian hoàn thành giảm từ 18 ngày xuống còn 6 ngày, tức là giảm 3 lần.",
    subtitle:
      "Số công nhân tăng từ 2 lên 6 ($\\times 3$) → Thời gian giảm từ 18 ngày xuống 6 ngày ($: 3$).",
    stepIndex: 1,
    durationSec: 10.2,
  },
  {
    id: "v2_table_x15",
    scene: "table",
    chapterLabel: "Bảng số liệu",
    narration:
      "Khi số công nhân tăng từ 2 lên 3, tức là tăng 1 phẩy 5 lần, thì thời gian giảm từ 18 ngày xuống 12 ngày, cũng là giảm 1 phẩy 5 lần. Và tích của số công nhân với thời gian luôn không đổi, bằng 36!",
    subtitle:
      "Số công nhân tăng 1,5 lần ($2 \\to 3$) → Thời gian giảm 1,5 lần ($18 \\to 12$). Tích $x \\cdot y$ luôn bằng $36$!",
    stepIndex: 2,
    durationSec: 11.8,
  },
  {
    id: "v2_question",
    scene: "question",
    chapterLabel: "Cảnh 2: Câu hỏi",
    narration:
      "Các bạn hãy suy nghĩ nhé! Nếu số công nhân tăng gấp 2 lần thì thời gian hoàn thành công việc thay đổi như thế nào?",
    subtitle:
      "Câu hỏi: Nếu số công nhân tăng gấp 2 lần thì thời gian hoàn thành thay đổi như thế nào?",
    style:
      "Curious, encouraging Vietnamese math teacher inviting students to think carefully.",
    durationSec: 6.8,
  },
  {
    id: "v2_pause",
    scene: "pause",
    chapterLabel: "Cảnh 2: Trả lời",
    narration: "",
    subtitle: "Em hãy điền đáp án vào ô trả lời bên trên nhé!",
    durationSec: 4,
    isSilentPause: true,
    waitForUser: true,
  },
  {
    id: "v2_answer",
    scene: "answer",
    chapterLabel: "Cảnh 2: Đáp án",
    narration:
      "Thời gian giảm đi 2 lần! Vậy các bạn đã phát hiện ra quy luật chưa? Khi số công nhân tăng bao nhiêu lần thì thời gian hoàn thành công việc giảm bấy nhiêu lần!",
    subtitle:
      "Đáp án: Thời gian giảm đi 2 lần! Số công nhân tăng bao nhiêu lần thì thời gian giảm bấy nhiêu lần.",
    style:
      "Enthusiastic, cheerful Vietnamese teacher praising students for discovering the rule.",
    durationSec: 9.0,
  },
  {
    id: "v2_knowledge",
    scene: "knowledge",
    chapterLabel: "Cảnh 3: Kiến thức",
    narration:
      "Chúng ta vừa khám phá được bí mật của đại lượng tỉ lệ nghịch. Khi đại lượng này tăng bao nhiêu lần thì đại lượng kia giảm bấy nhiêu lần. Hai đại lượng có mối quan hệ tỉ lệ nghịch được biểu diễn bằng công thức y bằng a chia x, với a khác không.",
    subtitle:
      "Hai đại lượng tỉ lệ nghịch: $y = \\frac{a}{x}\\ (a \\neq 0)$. Tích $xy$ luôn không đổi; tăng – giảm ngược chiều theo số lần.",
    style:
      "Clear, articulate, warm Vietnamese teacher summarizing the formula and recognition signs.",
    durationSec: 13.5,
  },
  {
    id: "v2_outro",
    scene: "outro",
    chapterLabel: "Hoàn thành",
    narration:
      "Chúc mừng! Bạn đã chinh phục được bí mật của tỉ lệ nghịch! Bây giờ hãy trả lời 5 câu hỏi trắc nghiệm để hiểu rõ hơn nhé!",
    subtitle:
      "Chúc mừng! Bạn đã chinh phục được bí mật của tỉ lệ nghịch! Hãy trả lời 5 câu hỏi trắc nghiệm bên dưới nhé!",
    style:
      "Joyful, celebratory Vietnamese teacher encouraging students warmly to complete the 5 practice questions.",
    durationSec: 6.5,
  },
];

export const DIRECT_DATA = [
  { time: 1, distance: 60 },
  { time: 2, distance: 120 },
  { time: 3, distance: 180 },
  { time: 4, distance: 240 },
];

export const INVERSE_DATA = [
  { workers: 2, days: 18 },
  { workers: 3, days: 12 },
  { workers: 6, days: 6 },
  { workers: 9, days: 4 },
];

export const HERO_IMG = "/src/assets/images/hero_ratio_world_1797913606768.jpg";
export const THUMB_DIRECT_IMG = "/src/assets/images/thumb_direct_car_1797913606546.jpg";
export const THUMB_INVERSE_IMG = "/src/assets/images/thumb_inverse_workers_1797913607505.jpg";

export const DIRECT_POST_QUIZ = [
  {
    id: "dpq_1",
    prompt:
      "Khi nói đại lượng $y$ tỉ lệ thuận với đại lượng $x$ theo hệ số tỉ lệ $a\\ (a \\neq 0)$, công thức đúng là:",
    options: [
      { id: "A", label: "$y = ax$" },
      { id: "B", label: "$y = \\frac{a}{x}$" },
      { id: "C", label: "$y = x + a$" },
      { id: "D", label: "$xy = a$" },
    ],
    correctAnswer: "A",
    hint: "Nhớ lại công thức của ô tô: quãng đường = vận tốc $\\times$ thời gian.",
    solution: "Đại lượng $y$ tỉ lệ thuận với $x$ theo hệ số $a\\ (a \\neq 0)$ được viết là $y = ax$.",
  },
  {
    id: "dpq_2",
    prompt:
      "Với chiếc ô tô chạy vận tốc không đổi $60\\text{ km/h}$, tỉ số giữa quãng đường ($y$) và thời gian ($x$) luôn bằng bao nhiêu?",
    options: [
      { id: "A", label: "$30$" },
      { id: "B", label: "$60$" },
      { id: "C", label: "$120$" },
      { id: "D", label: "Thay đổi theo từng giờ" },
    ],
    correctAnswer: "B",
    hint: "Thử tính $\\frac{60}{1},\\ \\frac{120}{2},\\ \\frac{180}{3},\\ \\frac{240}{4}$ trong bảng số liệu nhé!",
    solution: "$\\frac{60}{1} = \\frac{120}{2} = \\frac{180}{3} = \\frac{240}{4} = 60$. Tỉ số $\\frac{y}{x}$ luôn không đổi và bằng đúng vận tốc $60\\text{ km/h}$.",
  },
  {
    id: "dpq_3",
    prompt:
      "Nếu $x$ và $y$ là hai đại lượng tỉ lệ thuận, khi thời gian giảm đi $2$ lần thì quãng đường sẽ:",
    options: [
      { id: "A", label: "Tăng gấp $2$ lần" },
      { id: "B", label: "Không thay đổi" },
      { id: "C", label: "Giảm đi $2$ lần" },
      { id: "D", label: "Giảm đi $2\\text{ km}$" },
    ],
    correctAnswer: "C",
    hint: "Hai đại lượng tỉ lệ thuận biến thiên cùng chiều theo số lần.",
    solution: "Trong tỉ lệ thuận, đại lượng này giảm bao nhiêu lần thì đại lượng kia cũng giảm bấy nhiêu lần.",
  },
  {
    id: "dpq_4",
    prompt:
      "Quan sát bảng số liệu dưới đây. Hệ số tỉ lệ $a$ của $y$ đối với $x$ là bao nhiêu?",
    table: {
      xLabel: "$x$",
      yLabel: "$y$",
      xValues: [1, 2, 3, 5],
      yValues: [4, 8, 12, 20],
    },
    options: [
      { id: "A", label: "$a = 2$" },
      { id: "B", label: "$a = 4$" },
      { id: "C", label: "$a = 8$" },
      { id: "D", label: "$a = 20$" },
    ],
    correctAnswer: "B",
    hint: "Tính tỉ số $\\frac{y}{x}$ ở bất kỳ cột nào trong bảng!",
    solution: "Ta có $\\frac{4}{1} = \\frac{8}{2} = \\frac{12}{3} = \\frac{20}{5} = 4$ nên $y = 4x$, hệ số tỉ lệ $a = 4$.",
  },
  {
    id: "dpq_5",
    prompt:
      "Ô tô giữ nguyên vận tốc $60\\text{ km/h}$. Nếu ô tô đi trong $6$ giờ thì quãng đường đi được là:",
    options: [
      { id: "A", label: "$300\\text{ km}$" },
      { id: "B", label: "$320\\text{ km}$" },
      { id: "C", label: "$360\\text{ km}$" },
      { id: "D", label: "$420\\text{ km}$" },
    ],
    correctAnswer: "C",
    hint: "Áp dụng công thức $y = 60x$ với $x = 6$.",
    solution: "Ta có $y = 60 \\times 6 = 360\\text{ (km)}$. So với $1$ giờ ($60\\text{ km}$), thời gian tăng gấp $6$ lần nên quãng đường cũng tăng gấp $6$ lần.",
  },
];

export const INVERSE_POST_QUIZ = [
  {
    id: "ipq_1",
    prompt:
      "Nếu đại lượng $y$ tỉ lệ nghịch với đại lượng $x$ theo hệ số tỉ lệ $a\\ (a \\neq 0)$, công thức đúng là:",
    options: [
      { id: "A", label: "$y = ax$" },
      { id: "B", label: "$y = \\frac{a}{x}$" },
      { id: "C", label: "$y = x - a$" },
      { id: "D", label: "$\\frac{y}{x} = a$" },
    ],
    correctAnswer: "B",
    hint: "Trong video công trường, số ngày = tổng công việc $:$ số công nhân.",
    solution: "Đại lượng $y$ tỉ lệ nghịch với $x$ theo hệ số tỉ lệ $a\\ (a \\neq 0)$ có công thức $y = \\frac{a}{x}$ (hay $x \\cdot y = a$).",
  },
  {
    id: "ipq_2",
    prompt:
      "Trong bài toán xây bức tường ($2$ người $\\to 18$ ngày, $3$ người $\\to 12$ ngày, $6$ người $\\to 6$ ngày), tích $x \\cdot y$ luôn bằng:",
    options: [
      { id: "A", label: "$18$" },
      { id: "B", label: "$24$" },
      { id: "C", label: "$36$" },
      { id: "D", label: "$48$" },
    ],
    correctAnswer: "C",
    hint: "Thử nhân $2 \\times 18$, $3 \\times 12$ và $6 \\times 6$ nhé!",
    solution: "$2 \\times 18 = 3 \\times 12 = 6 \\times 6 = 9 \\times 4 = 36$. Tích $x \\cdot y$ luôn không đổi bằng $36$ ngày công.",
  },
  {
    id: "ipq_3",
    prompt:
      "Nếu hai đại lượng tỉ lệ nghịch với nhau, khi đại lượng này giảm đi $3$ lần thì đại lượng kia sẽ:",
    options: [
      { id: "A", label: "Giảm đi $3$ lần" },
      { id: "B", label: "Tăng gấp $3$ lần" },
      { id: "C", label: "Không thay đổi" },
      { id: "D", label: "Tăng thêm $3$ đơn vị" },
    ],
    correctAnswer: "B",
    hint: "Tỉ lệ nghịch là hai đại lượng biến thiên ngược chiều theo số lần.",
    solution: "Với hai đại lượng tỉ lệ nghịch, khi số người giảm $3$ lần thì thời gian làm xong tăng gấp $3$ lần.",
  },
  {
    id: "ipq_4",
    prompt:
      "Quan sát bảng số liệu sau. Khi $x = 12$ thì giá trị $y$ tương ứng là bao nhiêu để $x$ và $y$ tỉ lệ nghịch?",
    table: {
      xLabel: "Số công nhân ($x$)",
      yLabel: "Thời gian ($y$, ngày)",
      xValues: [2, 3, 6, 9],
      yValues: [18, 12, 6, 4],
    },
    options: [
      { id: "A", label: "$2$ ngày" },
      { id: "B", label: "$3$ ngày" },
      { id: "C", label: "$4$ ngày" },
      { id: "D", label: "$6$ ngày" },
    ],
    correctAnswer: "B",
    hint: "Tích $x \\cdot y$ luôn bằng $36$. Tính $36 : 12$ nhé!",
    solution: "Vì $x \\cdot y = 36$ nên khi $x = 12$ thì $y = \\frac{36}{12} = 3$ (ngày).",
  },
  {
    id: "ipq_5",
    prompt:
      "Cặp đại lượng nào dưới đây là hai đại lượng tỉ lệ nghịch trong thực tế?",
    options: [
      { id: "A", label: "Số quyển vở mua được và số tiền phải trả" },
      { id: "B", label: "Chu vi hình vuông và độ dài cạnh" },
      { id: "C", label: "Vận tốc và thời gian khi đi cùng một quãng đường" },
      { id: "D", label: "Số sản phẩm làm được và thời gian khi năng suất không đổi" },
    ],
    correctAnswer: "C",
    hint: "Hãy tìm tình huống mà một đại lượng tăng lên thì đại lượng kia giảm xuống theo cùng số lần.",
    solution: "Trên cùng một quãng đường cố định, đi càng nhanh (vận tốc tăng) thì thời gian càng ngắn (thời gian giảm), nên chúng tỉ lệ nghịch.",
  },
];
