export type QuestionType = 'multiple_choice' | 'true_false' | 'short_answer';

export interface BaseQuestion {
  id: string;
  type: QuestionType;
  topic: string;
  content: string;
  svg?: string;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple_choice';
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface TrueFalseStatement {
  text: string;
  isTrue: boolean;
  explanation: string;
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'true_false';
  statements: TrueFalseStatement[];
}

export interface ShortAnswerQuestion extends BaseQuestion {
  type: 'short_answer';
  correctAnswer: string;
  explanation: string;
}

export type Question = MultipleChoiceQuestion | TrueFalseQuestion | ShortAnswerQuestion;

export const questions: Question[] = [
  // Multiple Choice (12 questions)
  {
    id: 'mc1',
    type: 'multiple_choice',
    topic: 'Tỉ lệ thức - Dãy tỉ số bằng nhau',
    content: 'Cặp tỉ số nào sau đây lập thành một tỉ lệ thức?',
    options: [
      '$\\frac{15}{21}$ và $\\frac{10}{14}$',
      '$\\frac{2}{3}$ và $\\frac{4}{5}$',
      '$\\frac{1}{2}$ và $\\frac{3}{4}$',
      '$\\frac{5}{6}$ và $\\frac{10}{13}$'
    ],
    correctAnswer: 0,
    explanation: 'Ta có $\\frac{15}{21} = \\frac{15 : 3}{21 : 3} = \\frac{5}{7}$ và $\\frac{10}{14} = \\frac{10 : 2}{14 : 2} = \\frac{5}{7}$. Vì $\\frac{15}{21} = \\frac{10}{14}$ nên hai tỉ số này lập thành một tỉ lệ thức.'
  },
  {
    id: 'mc2',
    type: 'multiple_choice',
    topic: 'Tỉ lệ thức - Dãy tỉ số bằng nhau',
    content: 'Cho dãy tỉ số bằng nhau $\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{4}$. Khẳng định nào sau đây đúng?',
    options: [
      '$\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{4} = \\frac{x+y+z}{2+3+4}$',
      '$\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{4} = \\frac{x+y-z}{2+3+4}$',
      '$\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{4} = \\frac{x-y+z}{2-3-4}$',
      '$\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{4} = \\frac{x+y+z}{2 \\cdot 3 \\cdot 4}$'
    ],
    correctAnswer: 0,
    explanation: 'Theo tính chất của dãy tỉ số bằng nhau, ta có $\\frac{x}{a} = \\frac{y}{b} = \\frac{z}{c} = \\frac{x+y+z}{a+b+c}$.'
  },
  {
    id: 'mc3',
    type: 'multiple_choice',
    topic: 'Tỉ lệ thức - Dãy tỉ số bằng nhau',
    content: 'Tìm $x$ trong tỉ lệ thức $\\frac{x}{6} = \\frac{2}{3}$.',
    options: [
      '$x = 4$',
      '$x = 9$',
      '$x = 1$',
      '$x = 12$'
    ],
    correctAnswer: 0,
    explanation: '$\\frac{x}{6} = \\frac{2}{3} \\Rightarrow x = \\frac{6 \\cdot 2}{3} = \\frac{12}{3} = 4$.'
  },
  {
    id: 'mc4',
    type: 'multiple_choice',
    topic: 'Đại lượng tỉ lệ thuận',
    content: 'Biết đại lượng $y$ tỉ lệ thuận với đại lượng $x$ theo hệ số tỉ lệ $k = -2$. Khi $x = 3$ thì giá trị của $y$ là:',
    options: [
      '$y = -6$',
      '$y = 6$',
      '$y = -\\frac{3}{2}$',
      '$y = -\\frac{2}{3}$'
    ],
    correctAnswer: 0,
    explanation: 'Vì $y$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ $k = -2$ nên ta có công thức $y = -2x$. Khi $x = 3$, $y = -2 \\cdot 3 = -6$.'
  },
  {
    id: 'mc5',
    type: 'multiple_choice',
    topic: 'Đại lượng tỉ lệ nghịch',
    content: 'Biết đại lượng $y$ tỉ lệ nghịch với đại lượng $x$ theo hệ số tỉ lệ $a = 12$. Công thức biểu diễn $y$ theo $x$ là:',
    options: [
      '$y = \\frac{12}{x}$',
      '$y = 12x$',
      '$y = \\frac{x}{12}$',
      '$x = 12y$'
    ],
    correctAnswer: 0,
    explanation: 'Vì $y$ tỉ lệ nghịch với $x$ theo hệ số tỉ lệ $a = 12$ nên ta có công thức $y = \\frac{a}{x} = \\frac{12}{x}$.'
  },
  {
    id: 'mc6',
    type: 'multiple_choice',
    topic: 'Tam giác cân',
    content: 'Cho tam giác $ABC$ cân tại $A$, biết góc ở đáy $\\widehat{B} = 50^\\circ$. Số đo góc ở đỉnh $\\widehat{A}$ là:',
    options: [
      '$80^\\circ$',
      '$50^\\circ$',
      '$100^\\circ$',
      '$130^\\circ$'
    ],
    correctAnswer: 0,
    explanation: 'Vì $\\Delta ABC$ cân tại $A$ nên hai góc ở đáy bằng nhau: $\\widehat{B} = \\widehat{C} = 50^\\circ$. Áp dụng định lí tổng ba góc trong tam giác, ta có: $\\widehat{A} = 180^\\circ - (\\widehat{B} + \\widehat{C}) = 180^\\circ - (50^\\circ + 50^\\circ) = 80^\\circ$.',
    svg: `<svg viewBox="0 0 200 180" xmlns="http://www.w3.org/2000/svg" class="w-full h-40">
      <polygon points="50,160 150,160 100,20" fill="none" stroke="currentColor" stroke-width="2" />
      <text x="35" y="170" fill="currentColor" font-size="14">B</text>
      <text x="155" y="170" fill="currentColor" font-size="14">C</text>
      <text x="95" y="15" fill="currentColor" font-size="14">A</text>
      <path d="M70,160 A20,20 0 0,0 60,140" fill="none" stroke="currentColor" />
      <text x="75" y="150" fill="currentColor" font-size="12">50°</text>
      <path d="M130,160 A20,20 0 0,1 140,140" fill="none" stroke="currentColor" />
    </svg>`
  },
  {
    id: 'mc7',
    type: 'multiple_choice',
    topic: 'Góc và cạnh của một tam giác',
    content: 'Trong một tam giác, độ dài một cạnh luôn:',
    options: [
      'Nhỏ hơn tổng độ dài hai cạnh còn lại.',
      'Lớn hơn tổng độ dài hai cạnh còn lại.',
      'Bằng tổng độ dài hai cạnh còn lại.',
      'Bằng nửa tổng độ dài hai cạnh còn lại.'
    ],
    correctAnswer: 0,
    explanation: 'Theo bất đẳng thức tam giác, trong một tam giác, độ dài một cạnh luôn nhỏ hơn tổng độ dài hai cạnh còn lại và lớn hơn hiệu độ dài hai cạnh còn lại.'
  },
  {
    id: 'mc8',
    type: 'multiple_choice',
    topic: 'Góc và cạnh của một tam giác',
    content: 'Cho tam giác $ABC$ có $\\widehat{A} = 50^\\circ$, $\\widehat{B} = 70^\\circ$. Số đo của $\\widehat{C}$ là:',
    options: [
      '$60^\\circ$',
      '$50^\\circ$',
      '$70^\\circ$',
      '$80^\\circ$'
    ],
    correctAnswer: 0,
    explanation: 'Xét $\\Delta ABC$ có $\\widehat{A} + \\widehat{B} + \\widehat{C} = 180^\\circ$ (định lí tổng ba góc). Suy ra $\\widehat{C} = 180^\\circ - (50^\\circ + 70^\\circ) = 60^\\circ$.',
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" class="w-full h-40">
      <polygon points="20,130 180,130 100,20" fill="none" stroke="currentColor" stroke-width="2" />
      <text x="10" y="140" fill="currentColor" font-size="14">B</text>
      <text x="185" y="140" fill="currentColor" font-size="14">C</text>
      <text x="95" y="15" fill="currentColor" font-size="14">A</text>
      <path d="M40,130 A20,20 0 0,0 35,110" fill="none" stroke="currentColor" />
      <text x="45" y="125" fill="currentColor" font-size="12">70°</text>
      <path d="M90,35 A20,20 0 0,0 110,35" fill="none" stroke="currentColor" />
      <text x="90" y="55" fill="currentColor" font-size="12">50°</text>
    </svg>`
  },
  {
    id: 'mc9',
    type: 'multiple_choice',
    topic: 'Tam giác bằng nhau',
    content: 'Cho $\\Delta ABC = \\Delta DEF$. Biết $AB = 5\\text{cm}, BC = 6\\text{cm}, DF = 7\\text{cm}$. Chu vi tam giác $DEF$ là:',
    options: [
      '$18\\text{cm}$',
      '$17\\text{cm}$',
      '$19\\text{cm}$',
      '$20\\text{cm}$'
    ],
    correctAnswer: 0,
    explanation: 'Vì $\\Delta ABC = \\Delta DEF$ nên các cạnh tương ứng bằng nhau: $DE = AB = 5\\text{cm}$, $EF = BC = 6\\text{cm}$. Chu vi $\\Delta DEF$ là $DE + EF + DF = 5 + 6 + 7 = 18\\text{cm}$.',
    svg: `<svg viewBox="0 0 300 120" xmlns="http://www.w3.org/2000/svg" class="w-full h-32">
      <g transform="translate(10, 10)">
        <polygon points="0,100 80,100 40,0" fill="none" stroke="currentColor" stroke-width="2" />
        <text x="-10" y="110" fill="currentColor" font-size="14">B</text>
        <text x="85" y="110" fill="currentColor" font-size="14">C</text>
        <text x="35" y="-5" fill="currentColor" font-size="14">A</text>
        <text x="10" y="50" fill="currentColor" font-size="12">5</text>
        <text x="40" y="115" fill="currentColor" font-size="12">6</text>
      </g>
      <g transform="translate(150, 10)">
        <polygon points="0,100 80,100 40,0" fill="none" stroke="currentColor" stroke-width="2" />
        <text x="-10" y="110" fill="currentColor" font-size="14">E</text>
        <text x="85" y="110" fill="currentColor" font-size="14">F</text>
        <text x="35" y="-5" fill="currentColor" font-size="14">D</text>
        <text x="65" y="50" fill="currentColor" font-size="12">7</text>
      </g>
    </svg>`
  },
  {
    id: 'mc10',
    type: 'multiple_choice',
    topic: 'Tam giác bằng nhau',
    content: 'Cho $\\Delta MNP$ và $\\Delta HIK$ có $MN = HI, \\widehat{M} = \\widehat{H}, MP = HK$. Khẳng định nào sau đây đúng?',
    options: [
      '$\\Delta MNP = \\Delta HIK$ (c.g.c)',
      '$\\Delta MNP = \\Delta HIK$ (g.c.g)',
      '$\\Delta MNP = \\Delta HIK$ (c.c.c)',
      'Hai tam giác không bằng nhau.'
    ],
    correctAnswer: 0,
    explanation: 'Hai tam giác có hai cạnh và góc xen giữa bằng nhau thì bằng nhau theo trường hợp cạnh - góc - cạnh (c.g.c).',
    svg: `<svg viewBox="0 0 300 120" xmlns="http://www.w3.org/2000/svg" class="w-full h-32">
      <g transform="translate(10, 10)">
        <polygon points="0,100 80,100 40,0" fill="none" stroke="currentColor" stroke-width="2" />
        <text x="-10" y="110" fill="currentColor" font-size="14">N</text>
        <text x="85" y="110" fill="currentColor" font-size="14">P</text>
        <text x="35" y="-5" fill="currentColor" font-size="14">M</text>
        <path d="M15,50 L25,50" stroke="currentColor" stroke-width="2" />
        <path d="M55,50 L65,50" stroke="currentColor" stroke-width="2" />
        <path d="M52,48 L62,48" stroke="currentColor" stroke-width="2" />
        <path d="M35,15 A20,20 0 0,0 25,35" fill="none" stroke="currentColor" />
      </g>
      <g transform="translate(150, 10)">
        <polygon points="0,100 80,100 40,0" fill="none" stroke="currentColor" stroke-width="2" />
        <text x="-10" y="110" fill="currentColor" font-size="14">I</text>
        <text x="85" y="110" fill="currentColor" font-size="14">K</text>
        <text x="35" y="-5" fill="currentColor" font-size="14">H</text>
        <path d="M15,50 L25,50" stroke="currentColor" stroke-width="2" />
        <path d="M55,50 L65,50" stroke="currentColor" stroke-width="2" />
        <path d="M52,48 L62,48" stroke="currentColor" stroke-width="2" />
        <path d="M35,15 A20,20 0 0,0 25,35" fill="none" stroke="currentColor" />
      </g>
    </svg>`
  },
  {
    id: 'mc11',
    type: 'multiple_choice',
    topic: 'Tam giác cân',
    content: 'Cho tam giác $ABC$ cân tại $A$. Khẳng định nào sau đây là đúng?',
    options: [
      '$\\widehat{B} = \\widehat{C}$',
      '$\\widehat{A} = \\widehat{B}$',
      '$\\widehat{A} = \\widehat{C}$',
      '$\\widehat{A} = \\widehat{B} = \\widehat{C}$'
    ],
    correctAnswer: 0,
    explanation: 'Trong một tam giác cân, hai góc ở đáy bằng nhau. Vì tam giác $ABC$ cân tại $A$ nên $\\widehat{B} = \\widehat{C}$.'
  },
  {
    id: 'mc12',
    type: 'multiple_choice',
    topic: 'Tam giác cân',
    content: 'Cho tam giác $ABC$ cân tại $A$, biết $\\widehat{A} = 40^\\circ$. Số đo của $\\widehat{B}$ là:',
    options: [
      '$70^\\circ$',
      '$40^\\circ$',
      '$100^\\circ$',
      '$140^\\circ$'
    ],
    correctAnswer: 0,
    explanation: 'Vì $\\Delta ABC$ cân tại $A$ nên hai góc ở đáy bằng nhau: $\\widehat{B} = \\widehat{C} = \\frac{180^\\circ - \\widehat{A}}{2} = \\frac{180^\\circ - 40^\\circ}{2} = 70^\\circ$.',
    svg: `<svg viewBox="0 0 200 180" xmlns="http://www.w3.org/2000/svg" class="w-full h-40">
      <polygon points="50,160 150,160 100,20" fill="none" stroke="currentColor" stroke-width="2" />
      <text x="35" y="170" fill="currentColor" font-size="14">B</text>
      <text x="155" y="170" fill="currentColor" font-size="14">C</text>
      <text x="95" y="15" fill="currentColor" font-size="14">A</text>
      <path d="M70,90 L80,90" stroke="currentColor" stroke-width="2" />
      <path d="M120,90 L130,90" stroke="currentColor" stroke-width="2" />
      <path d="M90,45 A20,20 0 0,0 110,45" fill="none" stroke="currentColor" />
      <text x="90" y="65" fill="currentColor" font-size="12">40°</text>
    </svg>`
  },
  // True/False (2 questions)
  {
    id: 'tf1',
    type: 'true_false',
    topic: 'Đại lượng tỉ lệ thuận',
    content: 'Cho biết $x$ và $y$ là hai đại lượng tỉ lệ thuận với nhau. Khi $x = 2$ thì $y = 6$. Các phát biểu sau đúng hay sai?',
    statements: [
      {
        text: 'Hệ số tỉ lệ của $y$ đối với $x$ là $k = 3$.',
        isTrue: true,
        explanation: 'Vì $y$ tỉ lệ thuận với $x$ nên $y = kx \\Rightarrow k = \\frac{y}{x} = \\frac{6}{2} = 3$.'
      },
      {
        text: 'Công thức biểu diễn $y$ theo $x$ là $y = \\frac{3}{x}$.',
        isTrue: false,
        explanation: 'Công thức tỉ lệ thuận là $y = kx$, do đó công thức đúng là $y = 3x$. Công thức $y = \\frac{3}{x}$ là của tỉ lệ nghịch.'
      },
      {
        text: 'Khi $x = -4$ thì $y = -12$.',
        isTrue: true,
        explanation: 'Thay $x = -4$ vào công thức $y = 3x$, ta được $y = 3 \\cdot (-4) = -12$.'
      },
      {
        text: 'Khi $y = 15$ thì $x = 6$.',
        isTrue: false,
        explanation: 'Thay $y = 15$ vào công thức $y = 3x$, ta được $15 = 3x \\Rightarrow x = 5$ (chứ không phải $6$).'
      }
    ]
  },
  {
    id: 'tf2',
    type: 'true_false',
    topic: 'Tam giác bằng nhau',
    content: 'Cho $\\Delta ABC$ và $\\Delta MNP$ có $AB = MN, \\widehat{A} = \\widehat{M}$. Các phát biểu sau đúng hay sai?',
    svg: `<svg viewBox="0 0 300 120" xmlns="http://www.w3.org/2000/svg" class="w-full h-32">
      <g transform="translate(10, 10)">
        <polygon points="0,100 80,100 40,0" fill="none" stroke="currentColor" stroke-width="2" />
        <text x="-10" y="110" fill="currentColor" font-size="14">B</text>
        <text x="85" y="110" fill="currentColor" font-size="14">C</text>
        <text x="35" y="-5" fill="currentColor" font-size="14">A</text>
        <path d="M15,50 L25,50" stroke="currentColor" stroke-width="2" />
        <path d="M35,15 A20,20 0 0,0 25,35" fill="none" stroke="currentColor" />
      </g>
      <g transform="translate(150, 10)">
        <polygon points="0,100 80,100 40,0" fill="none" stroke="currentColor" stroke-width="2" />
        <text x="-10" y="110" fill="currentColor" font-size="14">N</text>
        <text x="85" y="110" fill="currentColor" font-size="14">P</text>
        <text x="35" y="-5" fill="currentColor" font-size="14">M</text>
        <path d="M15,50 L25,50" stroke="currentColor" stroke-width="2" />
        <path d="M35,15 A20,20 0 0,0 25,35" fill="none" stroke="currentColor" />
      </g>
    </svg>`,
    statements: [
      {
        text: 'Cần thêm điều kiện $AC = MP$ để $\\Delta ABC = \\Delta MNP$ theo trường hợp cạnh - góc - cạnh.',
        isTrue: true,
        explanation: 'Đã có $AB = MN, \\widehat{A} = \\widehat{M}$, cần thêm cạnh kề góc $\\widehat{A}$ và $\\widehat{M}$ là $AC = MP$ để bằng nhau theo c.g.c.'
      },
      {
        text: 'Cần thêm điều kiện $\\widehat{B} = \\widehat{N}$ để $\\Delta ABC = \\Delta MNP$ theo trường hợp góc - cạnh - góc.',
        isTrue: true,
        explanation: 'Đã có $AB = MN, \\widehat{A} = \\widehat{M}$, cần thêm góc kề cạnh $AB$ và $MN$ là $\\widehat{B} = \\widehat{N}$ để bằng nhau theo g.c.g.'
      },
      {
        text: 'Nếu thêm điều kiện $BC = NP$ thì $\\Delta ABC = \\Delta MNP$ theo trường hợp cạnh - góc - cạnh.',
        isTrue: false,
        explanation: 'Điều kiện $BC = NP$ không tạo thành góc xen giữa $\\widehat{A}$ và $\\widehat{M}$ nên không thể kết luận hai tam giác bằng nhau theo c.g.c.'
      },
      {
        text: 'Nếu $\\Delta ABC = \\Delta MNP$ thì chu vi hai tam giác bằng nhau.',
        isTrue: true,
        explanation: 'Hai tam giác bằng nhau thì các cạnh tương ứng bằng nhau, do đó tổng độ dài 3 cạnh (chu vi) của chúng bằng nhau.'
      }
    ]
  },
  // Short Answer (4 questions)
  {
    id: 'sa1',
    type: 'short_answer',
    topic: 'Tỉ lệ thức - Dãy tỉ số bằng nhau',
    content: 'Tìm hai số $x, y$ biết $\\frac{x}{3} = \\frac{y}{5}$ và $x + y = 32$. Giá trị của $x$ là bao nhiêu?',
    correctAnswer: '12',
    explanation: 'Áp dụng tính chất dãy tỉ số bằng nhau: $\\frac{x}{3} = \\frac{y}{5} = \\frac{x+y}{3+5} = \\frac{32}{8} = 4$. Suy ra $x = 3 \\cdot 4 = 12$.'
  },
  {
    id: 'sa2',
    type: 'short_answer',
    topic: 'Đại lượng tỉ lệ nghịch',
    content: 'Một người đi xe đạp từ A đến B với vận tốc $12\\text{km/h}$ mất $2\\text{ giờ}$. Nếu người đó đi với vận tốc $8\\text{km/h}$ thì mất bao nhiêu giờ?',
    correctAnswer: '3',
    explanation: 'Vận tốc và thời gian là hai đại lượng tỉ lệ nghịch. Ta có $v_1 \\cdot t_1 = v_2 \\cdot t_2 \\Rightarrow 12 \\cdot 2 = 8 \\cdot t_2 \\Rightarrow t_2 = \\frac{24}{8} = 3$ (giờ).'
  },
  {
    id: 'sa3',
    type: 'short_answer',
    topic: 'Đại lượng tỉ lệ thuận',
    content: 'Một công nhân làm được 15 sản phẩm trong 3 giờ. Hỏi trong 8 giờ người đó làm được bao nhiêu sản phẩm (giả sử năng suất làm việc không đổi)?',
    correctAnswer: '40',
    explanation: 'Số sản phẩm và thời gian làm việc là hai đại lượng tỉ lệ thuận. Gọi $x$ là số sản phẩm làm được trong 8 giờ. Ta có tỉ lệ thức: $\\frac{15}{3} = \\frac{x}{8} \\Rightarrow x = \\frac{15 \\cdot 8}{3} = 40$ (sản phẩm).'
  },
  {
    id: 'sa4',
    type: 'short_answer',
    topic: 'Đại lượng tỉ lệ thuận',
    content: 'Ba lớp 7A, 7B, 7C tham gia trồng cây. Số cây trồng được của ba lớp tỉ lệ với các số 3; 4; 5. Biết tổng số cây trồng được của ba lớp là 120 cây. Tính số cây lớp 7C trồng được.',
    correctAnswer: '50',
    explanation: 'Gọi số cây trồng được của ba lớp 7A, 7B, 7C lần lượt là $a, b, c$. Ta có $\\frac{a}{3} = \\frac{b}{4} = \\frac{c}{5}$ và $a + b + c = 120$. Áp dụng tính chất dãy tỉ số bằng nhau: $\\frac{a}{3} = \\frac{b}{4} = \\frac{c}{5} = \\frac{a+b+c}{3+4+5} = \\frac{120}{12} = 10$. Số cây lớp 7C trồng được là $c = 5 \\cdot 10 = 50$ (cây).'
  }
];
