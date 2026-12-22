export interface DataTableSpec {
  xLabel: string;
  yLabel: string;
  xValues: number[];
  yValues: number[];
}

export interface QuizQuestion {
  id: string;
  level: 1 | 2 | 3;
  kind: "choice" | "input";
  prompt: string;
  table?: DataTableSpec;
  options?: { id: string; label: string }[];
  correctAnswer: string;
  /** Optional unit label for numeric input questions */
  unit?: string;
  hint: string;
  solution: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // ===== CẤP ĐỘ 1: NHẬN BIẾT (5 câu) =====
  {
    id: "l1_q1",
    level: 1,
    kind: "choice",
    prompt:
      "Nếu đại lượng $y$ liên hệ với đại lượng $x$ theo công thức nào sau đây thì ta nói $y$ tỉ lệ thuận với $x$ (với $a \\neq 0$)?",
    options: [
      { id: "A", label: "$y = ax$" },
      { id: "B", label: "$y = \\frac{a}{x}$" },
      { id: "C", label: "$y = x + a$" },
      { id: "D", label: "$y = x - a$" },
    ],
    correctAnswer: "A",
    hint: "Hãy nhớ lại video chiếc ô tô: quãng đường = vận tốc $\\times$ thời gian.",
    solution:
      "Hai đại lượng $y$ và $x$ tỉ lệ thuận khi $y$ liên hệ với $x$ theo công thức $y = ax$ (với hệ số tỉ lệ $a \\neq 0$). Đáp án đúng là A.",
  },
  {
    id: "l1_q2",
    level: 1,
    kind: "choice",
    prompt:
      "Công thức biểu diễn đại lượng $y$ tỉ lệ nghịch với đại lượng $x$ theo hệ số tỉ lệ $a\\ (a \\neq 0)$ là:",
    options: [
      { id: "A", label: "$y = ax$" },
      { id: "B", label: "$y = \\frac{x}{a}$" },
      { id: "C", label: "$y = \\frac{a}{x}$" },
      { id: "D", label: "$x + y = a$" },
    ],
    correctAnswer: "C",
    hint: "Trong video công trường xây dựng, số ngày = tổng công việc $:$ số công nhân.",
    solution:
      "Nếu $y$ liên hệ với $x$ theo công thức $y = \\frac{a}{x}$ (hay $x \\cdot y = a$) với $a \\neq 0$ thì $y$ tỉ lệ nghịch với $x$ theo hệ số tỉ lệ $a$. Đáp án đúng là C.",
  },
  {
    id: "l1_q3",
    level: 1,
    kind: "choice",
    prompt:
      "Dấu hiệu nhận biết nào sau đây đúng với hai đại lượng $x$ và $y$ TỈ LỆ THUẬN?",
    options: [
      { id: "A", label: "Tích $x \\cdot y$ luôn không đổi" },
      { id: "B", label: "Tổng $x + y$ luôn không đổi" },
      { id: "C", label: "Tỉ số $\\frac{y}{x}$ luôn không đổi" },
      { id: "D", label: "Hiệu $y - x$ luôn không đổi" },
    ],
    correctAnswer: "C",
    hint: "Trong bảng ô tô ($1 \\to 60,\\ 2 \\to 120,\\ 3 \\to 180$), phép tính nào luôn ra đúng số $60$?",
    solution:
      "Với hai đại lượng tỉ lệ thuận $y = ax$, ta luôn có tỉ số $\\frac{y}{x} = a$ không đổi (với $x \\neq 0$). Đáp án đúng là C.",
  },
  {
    id: "l1_q4",
    level: 1,
    kind: "choice",
    prompt:
      "Nếu hai đại lượng $x$ và $y$ tỉ lệ nghịch với nhau thì khi $x$ tăng gấp $4$ lần, đại lượng $y$ sẽ thay đổi như thế nào?",
    options: [
      { id: "A", label: "Tăng gấp $4$ lần" },
      { id: "B", label: "Giảm đi $4$ lần" },
      { id: "C", label: "Giảm đi $4$ đơn vị" },
      { id: "D", label: "Không thay đổi" },
    ],
    correctAnswer: "B",
    hint: "Tỉ lệ nghịch là hai đại lượng biến thiên ngược chiều theo số lần.",
    solution:
      "Với hai đại lượng tỉ lệ nghịch, đại lượng này tăng bao nhiêu lần thì đại lượng kia giảm bấy nhiêu lần. Khi $x$ tăng gấp $4$ lần thì $y$ giảm đi $4$ lần. Đáp án đúng là B.",
  },
  {
    id: "l1_q5",
    level: 1,
    kind: "choice",
    prompt:
      "Cặp đại lượng nào sau đây KHÔNG phải là tỉ lệ thuận trong thực tế?",
    options: [
      { id: "A", label: "Quãng đường đi được và thời gian khi vận tốc không đổi" },
      { id: "B", label: "Chu vi hình vuông và độ dài cạnh hình vuông" },
      { id: "C", label: "Số tiền phải trả và số quyển vở cùng loại mua được" },
      { id: "D", label: "Vận tốc và thời gian khi đi cùng một quãng đường" },
    ],
    correctAnswer: "D",
    hint: "Nếu đi cùng một quãng đường mà chạy nhanh hơn thì thời gian đi sẽ ít hơn hay nhiều hơn?",
    solution:
      "Khi đi cùng một quãng đường cố định, vận tốc tăng thì thời gian giảm nên vận tốc và thời gian là hai đại lượng tỉ lệ nghịch (không phải tỉ lệ thuận). Đáp án đúng là D.",
  },

  // ===== CẤP ĐỘ 2: THÔNG HIỂU (5 câu bảng số liệu) =====
  {
    id: "l2_q1",
    level: 2,
    kind: "choice",
    prompt:
      "Quan sát bảng số liệu sau. Hỏi $x$ và $y$ có phải là hai đại lượng tỉ lệ thuận không?",
    table: {
      xLabel: "$x$",
      yLabel: "$y$",
      xValues: [2, 4, 6, 8],
      yValues: [6, 12, 18, 24],
    },
    options: [
      { id: "A", label: "Có, $y$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ $3$" },
      { id: "B", label: "Có, $y$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ $12$" },
      { id: "C", label: "Không, đây là hai đại lượng tỉ lệ nghịch" },
      { id: "D", label: "Không phải cả hai loại" },
    ],
    correctAnswer: "A",
    hint: "Thử tính tỉ số $\\frac{y}{x}$ cho từng cột: $\\frac{6}{2},\\ \\frac{12}{4},\\ \\frac{18}{6},\\ \\frac{24}{8}$.",
    solution:
      "Ta có $\\frac{6}{2} = \\frac{12}{4} = \\frac{18}{6} = \\frac{24}{8} = 3$ (không đổi). Do đó $y = 3x$, tức là $y$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ $3$. Đáp án đúng là A.",
  },
  {
    id: "l2_q2",
    level: 2,
    kind: "choice",
    prompt:
      "Quan sát bảng số liệu sau. Hỏi $x$ và $y$ có phải là hai đại lượng tỉ lệ nghịch không?",
    table: {
      xLabel: "$x$",
      yLabel: "$y$",
      xValues: [2, 3, 4, 6],
      yValues: [12, 8, 6, 4],
    },
    options: [
      { id: "A", label: "Không, đây là tỉ lệ thuận" },
      { id: "B", label: "Có, vì tích $x \\cdot y$ luôn bằng $24$" },
      { id: "C", label: "Có, vì tỉ số $\\frac{y}{x}$ luôn bằng $6$" },
      { id: "D", label: "Không phải cả hai loại" },
    ],
    correctAnswer: "B",
    hint: "Thử nhân từng cặp $x \\cdot y$ lại với nhau xem kết quả thế nào nhé!",
    solution:
      "Ta có $2 \\cdot 12 = 3 \\cdot 8 = 4 \\cdot 6 = 6 \\cdot 4 = 24$ (không đổi). Do đó $y = \\frac{24}{x}$, nên $x$ và $y$ là hai đại lượng tỉ lệ nghịch với hệ số tỉ lệ $24$. Đáp án đúng là B.",
  },
  {
    id: "l2_q3",
    level: 2,
    kind: "choice",
    prompt:
      "Mối quan hệ giữa số lượng $x$ và giá tiền $y$ trong bảng dưới đây là gì?",
    table: {
      xLabel: "Số bút ($x$)",
      yLabel: "Giá (nghìn đồng, $y$)",
      xValues: [1, 3, 5, 7],
      yValues: [5, 15, 25, 35],
    },
    options: [
      { id: "A", label: "Tỉ lệ thuận ($\\frac{y}{x} = 5$)" },
      { id: "B", label: "Tỉ lệ nghịch ($x \\cdot y = 35$)" },
      { id: "C", label: "Không tỉ lệ thuận, không tỉ lệ nghịch" },
      { id: "D", label: "Tỉ lệ thuận ($\\frac{y}{x} = 15$)" },
    ],
    correctAnswer: "A",
    hint: "Mỗi chiếc bút giá bao nhiêu nghìn đồng? Giá mỗi chiếc có không đổi không?",
    solution:
      "Ta có $\\frac{5}{1} = \\frac{15}{3} = \\frac{25}{5} = \\frac{35}{7} = 5$. Giá mỗi chiếc bút không đổi là $5$ nghìn đồng nên $y$ tỉ lệ thuận với $x$ theo công thức $y = 5x$. Đáp án đúng là A.",
  },
  {
    id: "l2_q4",
    level: 2,
    kind: "choice",
    prompt:
      "Bảng dưới đây cho biết mối quan hệ giữa chiều dài $x$ và chiều rộng $y$ của các hình chữ nhật. Đây là quan hệ gì?",
    table: {
      xLabel: "$x\\text{ (cm)}$",
      yLabel: "$y\\text{ (cm)}$",
      xValues: [2, 4, 5, 10],
      yValues: [10, 5, 4, 2],
    },
    options: [
      { id: "A", label: "Tỉ lệ thuận" },
      { id: "B", label: "Tỉ lệ nghịch" },
      { id: "C", label: "Không phải tỉ lệ thuận hay tỉ lệ nghịch" },
    ],
    correctAnswer: "B",
    hint: "Tính diện tích $x \\cdot y$ của mỗi hình chữ nhật xem có bằng nhau không nhé!",
    solution:
      "Ta có $2 \\cdot 10 = 4 \\cdot 5 = 5 \\cdot 4 = 10 \\cdot 2 = 20\\text{ (cm}^2\\text{)}$. Vì tích $x \\cdot y$ luôn không đổi bằng $20$ nên $x$ và $y$ là hai đại lượng tỉ lệ nghịch. Đáp án đúng là B.",
  },
  {
    id: "l2_q5",
    level: 2,
    kind: "choice",
    prompt:
      "Bảng số liệu sau mô tả quan hệ giữa $x$ và $y$. Nhận định nào chính xác nhất?",
    table: {
      xLabel: "$x$",
      yLabel: "$y$",
      xValues: [1, 2, 3, 4],
      yValues: [4, 5, 6, 7],
    },
    options: [
      { id: "A", label: "Tỉ lệ thuận vì $x$ tăng thì $y$ tăng" },
      { id: "B", label: "Tỉ lệ nghịch" },
      { id: "C", label: "Không phải tỉ lệ thuận, cũng không phải tỉ lệ nghịch" },
    ],
    correctAnswer: "C",
    hint: "Cẩn thận bẫy nhé! Kiểm tra cả tỉ số $\\frac{y}{x}$ lẫn tích $x \\cdot y$ xem có không đổi không?",
    solution:
      "Tỉ số $\\frac{y}{x}$ lần lượt là $\\frac{4}{1} = 4;\\ \\frac{5}{2} = 2{,}5$ (không bằng nhau), còn tích $x \\cdot y$ lần lượt là $4;\\ 10;\\ 18;\\ 28$ (không bằng nhau). Ở đây $y = x + 3$ nên không phải tỉ lệ thuận hay tỉ lệ nghịch! Đáp án đúng là C.",
  },

  // ===== CẤP ĐỘ 3: VẬN DỤNG (4 bài toán thực tế) =====
  {
    id: "l3_q1",
    level: 3,
    kind: "input",
    prompt:
      "Trên cùng một quãng đường, một người đi xe đạp với vận tốc $12\\text{ km/h}$ thì hết $2$ giờ. Nếu người đó tăng vận tốc lên $16\\text{ km/h}$ thì thời gian đi hết quãng đường đó là bao nhiêu giờ? (Nhập số thập phân, ví dụ $1.5$)",
    correctAnswer: "1.5",
    unit: "giờ",
    hint: "Cùng một quãng đường nên vận tốc và thời gian tỉ lệ nghịch! Tính quãng đường trước: $12 \\times 2 = 24\\text{ km}$.",
    solution:
      "Vì quãng đường không đổi nên vận tốc và thời gian tỉ lệ nghịch. Quãng đường dài: $12 \\times 2 = 24\\text{ (km)}$. Thời gian đi với vận tốc $16\\text{ km/h}$ là: $\\frac{24}{16} = 1{,}5$ (giờ).",
  },
  {
    id: "l3_q2",
    level: 3,
    kind: "input",
    prompt:
      "Biết $4$ công nhân làm xong một công việc trong $15$ ngày (năng suất như nhau). Hỏi cần bao nhiêu ngày nếu có $6$ công nhân cùng làm công việc đó?",
    correctAnswer: "10",
    unit: "ngày",
    hint: "Số công nhân và thời gian tỉ lệ nghịch. Tích (số công nhân $\\times$ số ngày) luôn bằng $4 \\times 15 = 60$.",
    solution:
      "Với cùng một khối lượng công việc và năng suất như nhau, số công nhân và thời gian hoàn thành tỉ lệ nghịch. Ta có $4 \\times 15 = 6 \\times t \\Rightarrow t = \\frac{60}{6} = 10$ (ngày).",
  },
  {
    id: "l3_q3",
    level: 3,
    kind: "input",
    prompt:
      "Một xưởng may có năng suất không đổi: trong $3$ giờ may được $45$ chiếc áo. Hỏi trong $7$ giờ xưởng đó may được bao nhiêu chiếc áo?",
    correctAnswer: "105",
    unit: "chiếc áo",
    hint: "Năng suất không đổi nên số sản phẩm và thời gian tỉ lệ thuận! Tính xem $1$ giờ may được bao nhiêu chiếc áo.",
    solution:
      "Vì năng suất không đổi nên số chiếc áo và thời gian là hai đại lượng tỉ lệ thuận. Trong $1$ giờ xưởng may được: $\\frac{45}{3} = 15$ (chiếc). Trong $7$ giờ xưởng may được: $15 \\times 7 = 105$ (chiếc áo).",
  },
  {
    id: "l3_q4",
    level: 3,
    kind: "choice",
    prompt:
      "Mua $5\\text{ kg}$ cam hết $125\\,000$ đồng. Hỏi nếu mua $8\\text{ kg}$ cam cùng loại thì phải trả bao nhiêu tiền?",
    options: [
      { id: "A", label: "$180\\,000$ đồng" },
      { id: "B", label: "$200\\,000$ đồng" },
      { id: "C", label: "$215\\,000$ đồng" },
      { id: "D", label: "$250\\,000$ đồng" },
    ],
    correctAnswer: "B",
    hint: "Số tiền và số kg cam cùng loại là hai đại lượng tỉ lệ thuận. Tính giá $1\\text{ kg}$ cam trước!",
    solution:
      "Số tiền phải trả và khối lượng cam là hai đại lượng tỉ lệ thuận. Giá $1\\text{ kg}$ cam là: $\\frac{125\\,000}{5} = 25\\,000$ (đồng). Số tiền mua $8\\text{ kg}$ cam là: $25\\,000 \\times 8 = 200\\,000$ (đồng). Đáp án đúng là B.",
  },
];
