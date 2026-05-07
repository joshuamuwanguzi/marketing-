export interface QuestionOption {
  value: string;
  text: string;
}

export type QuestionType = 'mcq' | 'tf' | 'short' | 'calculation';

export interface Question {
  id: number;
  type: QuestionType;
  section: 'A' | 'B' | 'C' | 'D';
  qNumText: string;
  marks: number;
  questionText: string;
  options?: QuestionOption[]; // For MCQs
  correctAnswer?: string; // For MCQ (e.g. 'b') or T/F (e.g. 'true' / 'false')
  correctAnswerText?: string; // Descriptive explanation
  showAnswerByDefault?: boolean;
  sampleAnswer?: string; // For written questions
  tableData?: {
    headers: string[];
    rows: string[][];
  };
}

export const examSections = [
  { id: 'A', name: 'Section A — Multiple Choice Questions', marksInfo: '30 Marks (1 mark each)' },
  { id: 'B', name: 'Section B — True or False', marksInfo: '20 Marks (2 marks each)' },
  { id: 'C', name: 'Section C — Short Answer Questions', marksInfo: '30 Marks' },
  { id: 'D', name: 'Section D — Case Studies & Applied Problems', marksInfo: '40 Marks' }
];

export const examQuestions: Question[] = [
  // SECTION A — MCQs (Q1 - Q30)
  {
    id: 1,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 1',
    marks: 1,
    questionText: 'Which of the following is defined as a social and managerial process by which individuals and groups obtain what they want and need through creating, offering, and exchanging products of value with others?',
    options: [
      { value: 'a', text: 'a) Accounting' },
      { value: 'b', text: 'b) Marketing' },
      { value: 'c', text: 'c) Human Resource Management' },
      { value: 'd', text: 'd) Systems Analysis' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Marketing. This is the classic social and managerial definition of marketing focusing on value exchanges.'
  },
  {
    id: 2,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 2',
    marks: 1,
    questionText: 'An organization\'s efforts to communicate its values and benefits to customers, partners, and other parties is known as:',
    options: [
      { value: 'a', text: 'a) Strategic sourcing' },
      { value: 'b', text: 'b) Content management' },
      { value: 'c', text: 'c) Marketing' },
      { value: 'd', text: 'd) Inward processing' }
    ],
    correctAnswer: 'c',
    correctAnswerText: 'c) Marketing is a set of efforts to communicate an organization\'s core values and benefits to stakeholders.'
  },
  {
    id: 3,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 3',
    marks: 1,
    questionText: 'What represents the core mechanism crucial to modern marketing activities?',
    options: [
      { value: 'a', text: 'a) Minimizing internal corporate costs' },
      { value: 'b', text: 'b) Value generation and exchanges between the organization and the customers' },
      { value: 'c', text: 'c) Mass producing print materials regardless of demand' },
      { value: 'd', text: 'd) Excluding third-party affiliates' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Value generation and exchanges. Modern marketing focuses heavily on mutually beneficial value exchanges.'
  },
  {
    id: 4,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 4',
    marks: 1,
    questionText: 'Why is a marketing campaign often critical as a first touchpoint?',
    options: [
      { value: 'a', text: 'a) It replaces the customer support system' },
      { value: 'b', text: 'b) It may be the first time a customer interacts with or is exposed to a product' },
      { value: 'c', text: 'c) It is always cheap to execute' },
      { value: 'd', text: 'd) It eliminates the need for product development' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) It is often the first interaction, offering the perfect opportunity to educate, promote, and encourage buyers.'
  },
  {
    id: 5,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 5',
    marks: 1,
    questionText: 'An outdoor camping gear company launching rugged, raw marketing campaigns is an example of:',
    options: [
      { value: 'a', text: 'a) Eliminating competition' },
      { value: 'b', text: 'b) Shaping the specific brand image the company wants to convey' },
      { value: 'c', text: 'c) Direct printing operations' },
      { value: 'd', text: 'd) Affiliate cost reduction' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Shaping brand image. Specific themed campaigns allow companies to cultivate desired emotional reactions in customers.'
  },
  {
    id: 6,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 6',
    marks: 1,
    questionText: 'What is the underlying continuous research question asked by marketing departments?',
    options: [
      { value: 'a', text: "a) 'Where, when, and how does our consumer want to communicate with our business?'" },
      { value: 'b', text: "b) 'How can we reduce our tax liability?'" },
      { value: 'c', text: "c) 'What is the fastest way to write software code?'" },
      { value: 'd', text: "d) 'How do we replace print media entirely?'" }
    ],
    correctAnswer: 'a',
    correctAnswerText: "a) 'Where, when, and how does our consumer want to communicate with our business?' is the fundamental underlying consumer inquiry."
  },
  {
    id: 7,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 7',
    marks: 1,
    questionText: 'Propelling corporate growth by attracting and retaining new customers is a main:',
    options: [
      { value: 'a', text: 'a) Technical limitation of database tables' },
      { value: 'b', text: 'b) Goal and purpose of marketing' },
      { value: 'c', text: 'c) Step in software compiling' },
      { value: 'd', text: 'd) Component of budget allocation' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Propelling a company\'s growth through customer acquisition and retention is a primary marketing goal.'
  },
  {
    id: 8,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 8',
    marks: 1,
    questionText: 'In matching products with customer needs, marketing strategies rely heavily on personalization, prediction, and essentially:',
    options: [
      { value: 'a', text: 'a) Knowing the right problem to solve' },
      { value: 'b', text: 'b) Charging the maximum possible price' },
      { value: 'c', text: 'c) Ignoring focus groups' },
      { value: 'd', text: 'd) Operating offline only' }
    ],
    correctAnswer: 'a',
    correctAnswerText: 'a) Knowing the right problem to solve. Matching product offerings to consumer pain points ensures product-market fit.'
  },
  {
    id: 9,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 9',
    marks: 1,
    questionText: 'How is customer experience (CX) leveraged as a marketing strategy?',
    options: [
      { value: 'a', text: 'a) By maximizing checkout difficulties to filter out non-serious buyers' },
      { value: 'b', text: 'b) By elevating satisfaction and removing difficulties with the product/service' },
      { value: 'c', text: 'c) By outsourcing all promotion to third-party affiliates without oversight' },
      { value: 'd', text: 'd) By using only outdoor transit wrap billboards' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Creating value through CX is shown by elevating customer satisfaction and smoothing out friction points.'
  },
  {
    id: 10,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 10',
    marks: 1,
    questionText: 'When did modern marketing begin, driven by TV and later internet entering households?',
    options: [
      { value: 'a', text: 'a) 1890s' },
      { value: 'b', text: 'b) 1920s' },
      { value: 'c', text: 'c) 1950s' },
      { value: 'd', text: 'd) 1990s' }
    ],
    correctAnswer: 'c',
    correctAnswerText: 'c) The 1950s marked the transition to modern multi-platform marketing as television set the stage for visual mass campaigns.'
  },
  {
    id: 11,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 11',
    marks: 1,
    questionText: 'Ideally, helpful and educational brand messaging aims to convert consumers into:',
    options: [
      { value: 'a', text: 'a) Competitors' },
      { value: 'b', text: 'b) Affiliates only' },
      { value: 'c', text: 'c) Leads' },
      { value: 'd', text: 'd) Outliers' }
    ],
    correctAnswer: 'c',
    correctAnswerText: 'c) Conversion into leads is a primary objective of content-driven educational messaging.'
  },
  {
    id: 12,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 12',
    marks: 1,
    questionText: 'Which traditional marketing strategy involves public displays of advertising external to a consumer\'s house, such as vehicle wraps or billboards?',
    options: [
      { value: 'a', text: 'a) Print Marketing' },
      { value: 'b', text: 'b) Event Marketing' },
      { value: 'c', text: 'c) Outdoor Marketing' },
      { value: 'd', text: 'd) Affiliate Marketing' }
    ],
    correctAnswer: 'c',
    correctAnswerText: 'c) Outdoor Marketing. This entails public displays of advertising external to a consumer\'s house.'
  },
  {
    id: 13,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 13',
    marks: 1,
    questionText: 'Small, easily printed content that is easy to replicate and mass-produce represents:',
    options: [
      { value: 'a', text: 'a) Electronic Marketing' },
      { value: 'b', text: 'b) Print Marketing' },
      { value: 'c', text: 'c) Direct Marketing' },
      { value: 'd', text: 'd) Outdoor Marketing' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Print Marketing.'
  },
  {
    id: 14,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 14',
    marks: 1,
    questionText: 'Coupons, vouchers for free goods, or mailed pamphlets are core examples of:',
    options: [
      { value: 'a', text: 'a) Event Marketing' },
      { value: 'b', text: 'b) Direct Marketing' },
      { value: 'c', text: 'c) Blog Marketing' },
      { value: 'd', text: 'd) SEO Marketing' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Direct Marketing involves delivering specific high-incentive content (like vouchers) to potential customers.'
  },
  {
    id: 15,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 15',
    marks: 1,
    questionText: 'Electronic marketing traditionally utilizes which two media to grab customer attention through visual or auditory channels?',
    options: [
      { value: 'a', text: 'a) Letters and Billboards' },
      { value: 'b', text: 'b) TV and Radio' },
      { value: 'c', text: 'c) Trade shows and Conferences' },
      { value: 'd', text: 'd) Ebooks and Infographics' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) TV and Radio represent traditional electronic marketing platforms.'
  },
  {
    id: 16,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 16',
    marks: 1,
    questionText: 'Gathering potential customers at physical venues like conferences, trade shows, and roadshows to demonstrate products is known as:',
    options: [
      { value: 'a', text: 'a) Direct Marketing' },
      { value: 'b', text: 'b) Event Marketing' },
      { value: 'c', text: 'c) Affiliate Marketing' },
      { value: 'd', text: 'd) Outdoor Marketing' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Event Marketing focuses on physical customer gathering for direct interaction or product demonstrations.'
  },
  {
    id: 17,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 17',
    marks: 1,
    questionText: 'The process of optimizing content on a website so that it appears higher in organic search engine results is abbreviated as:',
    options: [
      { value: 'a', text: 'a) CRM' },
      { value: 'b', text: 'b) PPC' },
      { value: 'c', text: 'c) SEO' },
      { value: 'd', text: 'd) SMM' }
    ],
    correctAnswer: 'c',
    correctAnswerText: 'c) SEO stands for Search Engine Optimization.'
  },
  {
    id: 18,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 18',
    marks: 1,
    questionText: 'How do corporate brands currently utilize Blog Marketing?',
    options: [
      { value: 'a', text: 'a) By keeping it exclusive to individual creative writers' },
      { value: 'b', text: 'b) By publishing blogs to discuss their industry and nurture potential customer interest' },
      { value: 'c', text: 'c) By charging readers a subscription fee before allowing access' },
      { value: 'd', text: 'd) By posting only code repositories' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Corporate blogging nurtures interest by addressing common industry queries and topics.'
  },
  {
    id: 19,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 19',
    marks: 1,
    questionText: 'Which digital marketing type leverages Facebook, Instagram, Twitter, and LinkedIn to create impressions over time?',
    options: [
      { value: 'a', text: 'a) Social Media Marketing' },
      { value: 'b', text: 'b) Affiliate Marketing' },
      { value: 'c', text: 'c) Search Engine Marketing' },
      { value: 'd', text: 'd) Outward Education' }
    ],
    correctAnswer: 'a',
    correctAnswerText: 'a) Social Media Marketing.'
  },
  {
    id: 20,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 20',
    marks: 1,
    questionText: 'How is Search Engine Marketing (SEM) fundamentally different from SEO?',
    options: [
      { value: 'a', text: 'a) SEM focuses entirely on printed material' },
      { value: 'b', text: 'b) SEM involves paying a search engine to place high-exposure links (pay-per-click) on pages' },
      { value: 'c', text: 'c) SEM only operates on internal corporate database structures' },
      { value: 'd', text: 'd) SEO requires paying search engines directly for index rankings' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) SEM involves paid placements (like pay-per-click) whereas SEO targets organic, free rankings.'
  },
  {
    id: 21,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 21',
    marks: 1,
    questionText: 'Modern Video Marketing aims primarily to do what for core customers?',
    options: [
      { value: 'a', text: 'a) Replicate audio-only radio ads' },
      { value: 'b', text: 'b) Entertain and educate' },
      { value: 'c', text: 'c) Hide company pricing details' },
      { value: 'd', text: 'd) Increase customer support complaints' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Modern video marketing moves beyond static commercials to provide entertainment and education.'
  },
  {
    id: 22,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 22',
    marks: 1,
    questionText: 'Affiliate Marketing is best described as driving customer interest through:',
    options: [
      { value: 'a', text: 'a) Inward training programs' },
      { value: 'b', text: 'b) Third-party advertising in exchange for a commission on sales' },
      { value: 'c', text: 'c) TV and radio print advertisements' },
      { value: 'd', text: 'd) Benches and vehicle sticker wraps' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Third-party advertising driven by commission incentives is called Affiliate Marketing.'
  },
  {
    id: 23,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 23',
    marks: 1,
    questionText: 'Creating informational downloadable items (like eBooks or infographics) to gain customer contact details is called:',
    options: [
      { value: 'a', text: 'a) Event Marketing' },
      { value: 'b', text: 'b) Content Marketing' },
      { value: 'c', text: 'c) Electronic Marketing' },
      { value: 'd', text: 'd) Print wrapping' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Content Marketing. Its goal is sharing valuable free info to build customer relationships.'
  },
  {
    id: 24,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 24',
    marks: 1,
    questionText: 'The concept of having a baseline online corporate presence for business reasons is categorized as:',
    options: [
      { value: 'a', text: 'a) Outdoor displays' },
      { value: 'b', text: 'b) Internet marketing' },
      { value: 'c', text: 'c) CRM tools' },
      { value: 'd', text: 'd) Content management' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Internet marketing. The baseline presence online is itself a foundational marketing effort.'
  },
  {
    id: 25,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 25',
    marks: 1,
    questionText: 'Which traditional media is getting better at targeting advertisements based on subscriber demographics?',
    options: [
      { value: 'a', text: 'a) Radio broadcasts' },
      { value: 'b', text: 'b) Transit benches' },
      { value: 'c', text: 'c) Newspapers and magazines (Print Marketing)' },
      { value: 'd', text: 'd) Billboard wraps' }
    ],
    correctAnswer: 'c',
    correctAnswerText: 'c) Printed newspapers and magazines are increasingly offering targeted sponsorships for reader segments.'
  },
  {
    id: 26,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 26',
    marks: 1,
    questionText: 'Traditional marketing strategies were the primary marketing methods used:',
    options: [
      { value: 'a', text: 'a) Before technology and the internet' },
      { value: 'b', text: 'b) Only in the 1990s' },
      { value: 'c', text: 'c) Specifically for IT products' },
      { value: 'd', text: 'd) Only for social networks' }
    ],
    correctAnswer: 'a',
    correctAnswerText: 'a) Before technology and the internet, traditional offline methods were the primary way of marketing.'
  },
  {
    id: 27,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 27',
    marks: 1,
    questionText: 'Which is NOT listed as a traditional marketing category in the lecture notes?',
    options: [
      { value: 'a', text: 'a) Outdoor Marketing' },
      { value: 'b', text: 'b) Electronic Marketing' },
      { value: 'c', text: 'c) Social Media Marketing' },
      { value: 'd', text: 'd) Print Marketing' }
    ],
    correctAnswer: 'c',
    correctAnswerText: 'c) Social Media Marketing is a modern digital marketing strategy, not a traditional one.'
  },
  {
    id: 28,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 28',
    marks: 1,
    questionText: 'Catchy phrases, slogans, and memorable graphic designs are tools primarily used to:',
    options: [
      { value: 'a', text: 'a) Reduce tax liabilities' },
      { value: 'b', text: 'b) Get the attention of key potential audiences' },
      { value: 'c', text: 'c) Replace product testing' },
      { value: 'd', text: 'd) Limit affiliate commissions' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Catchy slogans and memorable designs get audiences\' attention and build top-of-mind brand recall.'
  },
  {
    id: 29,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 29',
    marks: 1,
    questionText: 'Marketing aims to deliver standalone value for prospects and consumers through content with the long-term goal of:',
    options: [
      { value: 'a', text: 'a) Minimizing print costs' },
      { value: 'b', text: 'b) Strengthening brand loyalty and increasing sales' },
      { value: 'c', text: 'c) Excluding direct mail options' },
      { value: 'd', text: 'd) Lowering customer experience standards' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Strengthening brand loyalty, demonstrating product value, and ultimately increasing sales are long-term goals.'
  },
  {
    id: 30,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 30',
    marks: 1,
    questionText: 'A Rugged Camping Gear brand uses rugged themed campaigns. This is because marketing can shape:',
    options: [
      { value: 'a', text: 'a) Price variations only' },
      { value: 'b', text: 'b) The brand image a company wants to convey' },
      { value: 'c', text: 'c) Server processing speeds' },
      { value: 'd', text: 'd) Search engine indexes' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Marketing campaigns shape corporate and product brand images.'
  },

  // SECTION B — True or False (Q31 - Q40)
  {
    id: 31,
    type: 'tf',
    section: 'B',
    qNumText: 'Question 31',
    marks: 2,
    questionText: 'Marketing refers only to activities that take place after a product has been fully developed and priced.',
    correctAnswer: 'false',
    correctAnswerText: 'False. Marketing pertains to ALL aspects of a business, including product development, distribution methods, sales, and advertising.'
  },
  {
    id: 32,
    type: 'tf',
    section: 'B',
    qNumText: 'Question 32',
    marks: 2,
    questionText: 'Before the internet, traditional marketing strategies like outdoor and print were the primary channels for marketing goods.',
    correctAnswer: 'true',
    correctAnswerText: 'True. Outdoor, print, direct mail, and offline electronic marketing were the primary strategies before the digital era.'
  },
  {
    id: 33,
    type: 'tf',
    section: 'B',
    qNumText: 'Question 33',
    marks: 2,
    questionText: 'The fundamental purpose of marketing is to attract consumers to your brand through messaging.',
    correctAnswer: 'true',
    correctAnswerText: 'True. Helpful and educational messaging attracts target consumers and converts them into leads.'
  },
  {
    id: 34,
    type: 'tf',
    section: 'B',
    qNumText: 'Question 34',
    marks: 2,
    questionText: 'Search Engine Optimization (SEO) and Search Engine Marketing (SEM) represent the exact same organic process.',
    correctAnswer: 'false',
    correctAnswerText: 'False. SEO is the process of optimizing content organically, while SEM is paid search placement (Pay-Per-Click).'
  },
  {
    id: 35,
    type: 'tf',
    section: 'B',
    qNumText: 'Question 35',
    marks: 2,
    questionText: 'Outdoor marketing entails public display advertising placed inside a consumer\'s house.',
    correctAnswer: 'false',
    correctAnswerText: 'False. Outdoor marketing entails public displays of advertising external to a consumer\'s house.'
  },
  {
    id: 36,
    type: 'tf',
    section: 'B',
    qNumText: 'Question 36',
    marks: 2,
    questionText: 'In Affiliate Marketing, the third-party marketer is incentivized to drive sales because they receive a commission.',
    correctAnswer: 'true',
    correctAnswerText: 'True. Affiliates are incentivized through performance commissions on sales of products that are not their own.'
  },
  {
    id: 37,
    type: 'tf',
    section: 'B',
    qNumText: 'Question 37',
    marks: 2,
    questionText: 'Print marketing is no longer utilized by newspapers or magazines in modern marketing campaigns.',
    correctAnswer: 'false',
    correctAnswerText: 'False. Businesses continue to sponsor articles, photography, and content in print publications that their target customers read.'
  },
  {
    id: 38,
    type: 'tf',
    section: 'B',
    qNumText: 'Question 38',
    marks: 2,
    questionText: 'Content marketing aims to share valuable information (such as free eBooks) to encourage customer engagement.',
    correctAnswer: 'true',
    correctAnswerText: 'True. Its core goal is delivering educational content to build loyalty and convert users into prospects.'
  },
  {
    id: 39,
    type: 'tf',
    section: 'B',
    qNumText: 'Question 39',
    marks: 2,
    questionText: 'Marketing campaigns may represent a customer\'s very first interaction or exposure to a company\'s product.',
    correctAnswer: 'true',
    correctAnswerText: 'True. This is why campaign messaging and brand alignment are so critical.'
  },
  {
    id: 40,
    type: 'tf',
    section: 'B',
    qNumText: 'Question 40',
    marks: 2,
    questionText: 'Promotional efforts can involve celebrity endorsements, catchy slogans, and graphic designs.',
    correctAnswer: 'true',
    correctAnswerText: 'True. These tools are used to grab attention and elevate media exposure.'
  },

  // SECTION C — Short Answer (Q41 - Q48)
  {
    id: 41,
    type: 'short',
    section: 'C',
    qNumText: 'Question 41',
    marks: 3,
    questionText: 'Define marketing using three different definitions from the lecture notes.',
    sampleAnswer: '1. Marketing is a social and managerial process by which individuals and groups obtain what they want and need through creating, offering, and exchanging products of value with others.\n2. Marketing is an organization\'s efforts to communicate its values and benefits to customers, partners, and other parties involved.\n3. Marketing refers to actions a company takes to attract an audience to the company\'s products or services through high-quality messaging.'
  },
  {
    id: 42,
    type: 'short',
    section: 'C',
    qNumText: 'Question 42',
    marks: 4,
    questionText: 'State the two reasons why marketing is so important for a business as outlined in the notes.',
    sampleAnswer: '1. First, marketing campaigns may be the first time a customer interacts with or is exposed to a company\'s product, providing the opportunity to educate, promote, and encourage buyers.\n2. Second, marketing helps shape the specific brand image a company wants to convey (e.g., tough camping gear brand).'
  },
  {
    id: 43,
    type: 'short',
    section: 'C',
    qNumText: 'Question 43',
    marks: 4,
    questionText: 'Distinguish between Search Engine Optimization (SEO) and Search Engine Marketing (SEM).',
    sampleAnswer: '- Search Engine Optimization (SEO) is the organic process of optimizing content on a website so that it appears in search engine results naturally without paying.\n- Search Engine Marketing (SEM) is different as businesses pay the search engine directly to place links on highly-exposed pages of its index (typically pay-per-click).'
  },
  {
    id: 44,
    type: 'short',
    section: 'C',
    qNumText: 'Question 44',
    marks: 3,
    questionText: 'List and explain the five categories of Traditional Marketing Strategies.',
    sampleAnswer: '1. Outdoor Marketing: Public display advertising external to a consumer\'s house (billboards, vehicle wraps, transit ads).\n2. Print Marketing: Small, easily printed content that is easy to replicate (mass-produced print materials).\n3. Direct Marketing: Specific printed content delivered directly to customers (coupons, free vouchers, pamphlets).\n4. Electronic Marketing: Use of TV and radio for advertising through short visual/auditory bursts.\n5. Event Marketing: Gathering customers physically to talk about or demonstrate products (conferences, trade shows, roadshows).'
  },
  {
    id: 45,
    type: 'short',
    section: 'C',
    qNumText: 'Question 45',
    marks: 4,
    questionText: 'Explain the core purpose and objective of Content Marketing.',
    sampleAnswer: 'Content Marketing entails creating valuable, often free resources (like eBooks, infographics, video seminars) to share helpful information with customers, obtain customer contact details, and encourage them to build a long-term relationship with the brand.'
  },
  {
    id: 46,
    type: 'short',
    section: 'C',
    qNumText: 'Question 46',
    marks: 4,
    questionText: 'Why do brands publish corporate blogs according to modern marketing practices?',
    sampleAnswer: 'Brands publish blogs to write about their industry topics, answer common customer questions, and nurture the interest of potential customers who browse the internet searching for information.'
  },
  {
    id: 47,
    type: 'short',
    section: 'C',
    qNumText: 'Question 47',
    marks: 4,
    questionText: 'Describe the continuous research questions a marketing team must study to understand their ideal consumer.',
    sampleAnswer: "A marketing team must research and analyze consumer shopping habits, run focus groups, send surveys, and answer one underlying question: 'Where, when, and how does our consumer want to communicate with our business?'"
  },
  {
    id: 48,
    type: 'short',
    section: 'C',
    qNumText: 'Question 48',
    marks: 4,
    questionText: 'What are the main components of Event Marketing, and what are some examples of platforms used?',
    sampleAnswer: 'Event marketing is a traditional strategy that gathers potential customers at a specific location to demonstrate and discuss products. Platform examples include conferences, trade shows, seminars, roadshows, or private events.'
  },

  // SECTION D — Calculations & Problems (Q49 - Q54)
  {
    id: 49,
    type: 'calculation',
    section: 'D',
    qNumText: 'Question 49',
    marks: 8,
    questionText: 'An IT firm allocates a marketing budget of $50,000 for a campaign. They want to split this budget across three channels:\n- 40% on Search Engine Marketing (SEM)\n- 35% on Content Marketing (Ebooks/Videos)\n- 25% on Social Media campaigns.\n\n(a) Calculate the budget allocated to each channel. [3 Marks]\n(b) If the SEM campaign costs $2.50 per click (pay-per-click), how many visitor clicks can the SEM budget buy? [3 Marks]\n(c) The team expects a 2% conversion rate from SEM clicks to leads. How many leads are projected? [2 Marks]',
    sampleAnswer: '(a) Budget Allocations:\n- SEM budget = $50,000 * 40% = $20,000\n- Content marketing = $50,000 * 35% = $17,500\n- Social Media = $50,000 * 25% = $12,500\n\n(b) SEM Clicks:\n- SEM Budget = $20,000\n- Cost per click = $2.50\n- Total clicks = $20,000 / $2.50 = 8,000 clicks\n\n(c) Projected Leads:\n- Total clicks = 8,000\n- Conversion rate = 2%\n- Projected leads = 8,000 * 0.02 = 160 leads'
  },
  {
    id: 50,
    type: 'calculation',
    section: 'D',
    qNumText: 'Question 50',
    marks: 6,
    questionText: 'A SaaS start-up runs an Event Marketing seminar that incurs $12,000 in expenses (booth setup, travel, material print). They gathered 300 prospective customer sign-ups at the conference:\n- 15% of the sign-ups turned into qualified leads.\n- 5% of the total qualified leads purchased a software subscription worth $2,000 each within 30 days.\n\nCalculate:\n(a) The number of qualified leads. [2 Marks]\n(b) The number of actual customers who purchased subscriptions. [2 Marks]\n(c) The Total Revenue generated and the Net Return on Investment (ROI) for this event. [2 Marks]',
    sampleAnswer: '(a) Qualified Leads:\n- Total sign-ups = 300\n- Qualification rate = 15%\n- Qualified leads = 300 * 0.15 = 45 leads\n\n(b) Actual Customers:\n- Out of 45 qualified leads, 5% purchased subscriptions.\n- Customers = 45 * 0.05 = 2.25 → 2 actual customers (or 45 * 5% = 2.25 customers. If calculating 5% of the original 300 signups, it is 15 customers. Let\'s check the prompt: "5% of the total qualified leads purchased...". 45 * 5% = 2.25 customers. Let\'s round to 2 customers).\n\n(c) Revenue & ROI:\n- Total Revenue = 2 customers * $2,000 = $4,000 (If treating 2.25 mathematically, revenue = $4,500).\n- Event Cost = $12,000\n- Net ROI = (Revenue - Cost) / Cost = ($4,500 - $12,000) / $12,000 = -62.5% (The event generated a negative ROI, which is common in early-stage offline brand exposures).'
  },
  {
    id: 51,
    type: 'calculation',
    section: 'D',
    qNumText: 'Question 51',
    marks: 8,
    questionText: 'An IT company launches an Affiliate Marketing campaign where affiliates are paid a 10% commission on every digital product sold. The digital product is priced at $150.\n- In Month 1, the affiliate network drove 1,200 clicks to the product page.\n- Out of those, 60 clicks resulted in purchases.\n\nFind:\n(a) The Conversion Rate of the clicks. [2 Marks]\n(b) The Total Sales Revenue generated. [2 Marks]\n(c) The total commission paid to the affiliates. [2 Marks]\n(d) The net revenue kept by the IT company from these affiliate sales. [2 Marks]',
    sampleAnswer: '(a) Conversion Rate:\n- Conversion Rate = (Conversions / Clicks) * 100 = (60 / 1200) * 100 = 5% conversion rate.\n\n(b) Total Sales Revenue:\n- 60 purchases * $150 = $9,000 sales revenue.\n\n(c) Total Affiliate Commission:\n- Commission rate = 10% of $150 = $15 per sale.\n- Total commission paid = 60 * $15 = $900.\n\n(d) Net Revenue Kept:\n- Net Revenue = Total Sales - Commission paid = $9,000 - $900 = $8,100.'
  },
  {
    id: 52,
    type: 'calculation',
    section: 'D',
    qNumText: 'Question 52',
    marks: 6,
    questionText: 'A content marketing team creates an educational eBook. They track the following metrics over a 15-day period:\n- Total Landing Page visits: 2,500\n- Landing Page form submissions (downloads): 500\n- Follow-up email click-through rate (CTR) to product demo: 10%\n\nCalculate:\n(a) The landing page download conversion rate. [2 Marks]\n(b) The number of prospects who clicked through to view the product demo. [2 Marks]\n(c) If each product demo has a 5% purchase conversion rate for a $500 product, what is the projected final revenue? [2 Marks]',
    sampleAnswer: '(a) Download Conversion Rate:\n- Conversion Rate = (Downloads / Page Visits) * 100 = (500 / 2500) * 100 = 20% conversion rate.\n\n(b) Clicks to view demo:\n- Form downloads = 500\n- Click-through rate (CTR) = 10%\n- Demo viewers = 500 * 0.10 = 50 prospects.\n\n(c) Projected Revenue:\n- Demo viewers = 50\n- Purchase rate = 5%\n- Actual buyers = 50 * 0.05 = 2.5 → 2 to 3 buyers.\n- Projected Revenue = 2.5 * $500 = $1,250.'
  },
  {
    id: 53,
    type: 'calculation',
    section: 'D',
    qNumText: 'Question 53',
    marks: 6,
    questionText: 'A traditional print advertisement was run in a premium local IT magazine for $8,000.\n- Circulation (total copies distributed): 40,000 readers.\n- Estimated ad recall rate (percentage of readers who remember seeing the ad): 15%.\n- Estimated purchase conversion rate of those who recalled the ad: 0.1%.\n\nCalculate:\n(a) The Cost Per Thousand (CPM) copies distributed. [2 Marks]\n(b) The estimated number of readers who recalled seeing the ad. [2 Marks]\n(c) The estimated number of final buyers and the resulting revenue if each buyer purchases a $3,000 server solution. [2 Marks]',
    sampleAnswer: '(a) Cost Per Thousand (CPM):\n- CPM = (Ad Cost / Circulation) * 1,000 = ($8,000 / 40,000) * 1,000 = $200.\n\n(b) Readers who recalled ad:\n- Total Circulation = 40,000\n- Recall rate = 15%\n- Recalled readers = 40,000 * 0.15 = 6,000 readers.\n\n(c) Final Buyers & Revenue:\n- Recalled readers = 6,000\n- Purchase conversion = 0.1% = 0.001\n- Final Buyers = 6,000 * 0.001 = 6 buyers.\n- Revenue generated = 6 buyers * $3,000 = $18,000.'
  },
  {
    id: 54,
    type: 'calculation',
    section: 'D',
    qNumText: 'Question 54',
    marks: 6,
    questionText: 'Match each of the following digital campaigns with its core objective based on the digital marketing notes. Give a brief reason for each match:\n(a) Redesigning website structure and URLs.\n(b) Sponsoring a technical column on an industry publication.\n(c) Setting up a retargeting program on Facebook and Instagram.\n(d) Commissioning an affiliate platform with click coupon links.',
    sampleAnswer: '(a) Redesigning website structure matches Search Engine Optimization (SEO). Reason: Optimizes the organic reach of the website on search result indexes.\n(b) Sponsoring a column matches Print/Sponsorship Marketing. Reason: Captures subscribers who are highly targeted and reading that publication.\n(c) Retargeting matches Social Media Marketing (SMM). Reason: Builds recurring emotional connection and impressions on networks like Facebook/Instagram over time.\n(d) Affiliate click links match Affiliate Marketing. Reason: Incentivizes third-party channels to drive sales for a performance-based commission fee.'
  }
];
