import { Question } from './questions';

export const measuresSections = [
  { id: 'A', name: 'Section A — Multiple Choice Questions', marksInfo: '30 Marks (1 mark each)' },
  { id: 'B', name: 'Section B — True or False', marksInfo: '20 Marks (2 marks each)' },
  { id: 'C', name: 'Section C — Short Answer Questions', marksInfo: '30 Marks' },
  { id: 'D', name: 'Section D — Case Studies & Applied Problems', marksInfo: '40 Marks' }
];

export const measuresQuestions: Question[] = [
  // SECTION A — MCQs (Q1 - Q30)
  {
    id: 101,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 1',
    marks: 1,
    questionText: 'What are the 5 Ps of marketing as described in the lecture notes?',
    options: [
      { value: 'a', text: 'a) Plan, Process, Performance, Public, Purpose' },
      { value: 'b', text: 'b) Product, Price, Place, Promotion, People' },
      { value: 'c', text: 'c) Platform, Positioning, Publicity, PPC, Production' },
      { value: 'd', text: 'd) Primary, Print, Promotion, Population, Purchase' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Product, Price, Place, Promotion, People are the core 5 Ps of marketing explaining how it interacts with the business.'
  },
  {
    id: 102,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 2',
    marks: 1,
    questionText: 'Which P of marketing involves asking focus groups about hesitations, finding target audience fit, and modifying design features to increase the likelihood of success?',
    options: [
      { value: 'a', text: 'a) Pricing' },
      { value: 'b', text: 'b) Place' },
      { value: 'c', text: 'c) Product' },
      { value: 'd', text: 'd) Promotion' }
    ],
    correctAnswer: 'c',
    correctAnswerText: 'c) Product. Marketers conduct research on product fit, modifications, and target audience needs before launch.'
  },
  {
    id: 103,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 3',
    marks: 1,
    questionText: 'Pricing a product too high or too low can damage sales or profits. Fortunately, marketers can gauge a good price range using:',
    options: [
      { value: 'a', text: 'a) Standard deviations only' },
      { value: 'b', text: 'b) Industry research and consumer analysis' },
      { value: 'c', text: 'c) Code optimization tools' },
      { value: 'd', text: 'd) Server latency averages' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Marketers utilize competitive industry research and consumer willingness-to-pay analysis to identify the optimal price range.'
  },
  {
    id: 104,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 4',
    marks: 1,
    questionText: 'The "Place" P of marketing is primarily concerned with helping a business decide:',
    options: [
      { value: 'a', text: 'a) What colors to use in digital graphics' },
      { value: 'b', text: 'b) How and where to sell the product, such as e-commerce vs physical retail' },
      { value: 'c', text: 'c) Which software languages to compile on servers' },
      { value: 'd', text: 'd) The exact layout of direct mail coupons' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Place involves selecting optimal distribution systems, like e-commerce channels or physical retail systems.'
  },
  {
    id: 105,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 5',
    marks: 1,
    questionText: 'Any advertisement, public relations campaign, discount, or social media promotion created by the marketing team is categorized under:',
    options: [
      { value: 'a', text: 'a) Product' },
      { value: 'b', text: 'b) Place' },
      { value: 'c', text: 'c) Promotion' },
      { value: 'd', text: 'd) People' }
    ],
    correctAnswer: 'c',
    correctAnswerText: 'c) Promotion focuses on building awareness and interest to drive sales.'
  },
  {
    id: 6,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 6',
    marks: 1,
    questionText: 'Which of the following is NOT required for a marketing campaign to be considered fully successful?',
    options: [
      { value: 'a', text: 'a) Effectively engaging the customer' },
      { value: 'b', text: 'b) Understanding customer needs' },
      { value: 'c', text: 'c) Developing superior customer value-generating products' },
      { value: 'd', text: 'd) Ignoring competitor pricing strategies' }
    ],
    correctAnswer: 'd',
    correctAnswerText: 'd) Successful campaigns require appropriate pricing, effective distribution, and customer engagement, not ignoring competitors.'
  },
  {
    id: 107,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 7',
    marks: 1,
    questionText: 'How many steps are involved in the process of generating customer value according to the notes?',
    options: [
      { value: 'a', text: 'a) Three steps' },
      { value: 'b', text: 'b) Four steps' },
      { value: 'c', text: 'c) Five steps' },
      { value: 'd', text: 'd) Ten steps' }
    ],
    correctAnswer: 'c',
    correctAnswerText: 'c) Marketing is a five-step process that enables a business to generate customer value.'
  },
  {
    id: 108,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 8',
    marks: 1,
    questionText: 'What is the very first step in the five-step marketing process?',
    options: [
      { value: 'a', text: 'a) Building profitable relationships with customers' },
      { value: 'b', text: 'b) Designing a customer-driven marketing strategy' },
      { value: 'c', text: 'c) Understanding the marketplace and the customer\'s wants and needs' },
      { value: 'd', text: 'd) Creating profits and capturing value' }
    ],
    correctAnswer: 'c',
    correctAnswerText: 'c) The first step is always understanding the marketplace and customer wants/needs.'
  },
  {
    id: 109,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 9',
    marks: 1,
    questionText: 'The software and hardware tools that let marketers develop strategies and advertise products represent:',
    options: [
      { value: 'a', text: 'a) Statistical variance' },
      { value: 'b', text: 'b) Marketing Technology (MarTech)' },
      { value: 'c', text: 'c) Inward education indexes' },
      { value: 'd', text: 'd) Traditional billboards' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Marketing technology (MarTech) represents the software and hardware tools used to execute strategies.'
  },
  {
    id: 110,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 10',
    marks: 1,
    questionText: 'What are the five primary categories of marketing technology?',
    options: [
      { value: 'a', text: 'a) Print, Television, Radio, Mail, Transit' },
      { value: 'b', text: 'b) Advertising, Analytics, Content management, CRM, Social media' },
      { value: 'c', text: 'c) Product, Price, Place, Promotion, People' },
      { value: 'd', text: 'd) Sourcing, Pricing, Wrapping, Coding, Shipping' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) The five primary marketing technologies are Advertising, Analytics, Content management, CRM, and Social media.'
  },
  {
    id: 111,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 11',
    marks: 1,
    questionText: 'Customer Relation Management (CRM) technology involves internet and phone tools used for handling:',
    options: [
      { value: 'a', text: 'a) Physical paper printing distributions' },
      { value: 'b', text: 'b) Customer questions, complaints, and suggestions' },
      { value: 'c', text: 'c) Product developer salaries' },
      { value: 'd', text: 'd) Search engine indexing parameters' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) CRM tools are used specifically to handle and manage customer questions, complaints, and suggestions.'
  },
  {
    id: 112,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 12',
    marks: 1,
    questionText: 'Connecting with a specific cohort of people who fit the exact demographic a company aims to serve is a benefit of marketing called:',
    options: [
      { value: 'a', text: 'a) Audience Generation' },
      { value: 'b', text: 'b) Inward Education' },
      { value: 'c', text: 'c) Devaluation' },
      { value: 'd', text: 'd) Cost inflation' }
    ],
    correctAnswer: 'a',
    correctAnswerText: 'a) Audience Generation allows targeting and connecting with the right target cohort.'
  },
  {
    id: 113,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 13',
    marks: 1,
    questionText: 'When a marketing research study discovers that a product is primarily purchased by women aged 18-34, this information is processed as:',
    options: [
      { value: 'a', text: 'a) Outward Education' },
      { value: 'b', text: 'b) Inward Education' },
      { value: 'c', text: 'c) Audience Oversaturation' },
      { value: 'd', text: 'd) Price devaluation' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Inward Education involves collecting market information to feed back into internal company success and development.'
  },
  {
    id: 114,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 14',
    marks: 1,
    questionText: 'Communicating with the world about what your company does and how it can enrich their lives is called:',
    options: [
      { value: 'a', text: 'a) Inward Education' },
      { value: 'b', text: 'b) Outward Education' },
      { value: 'c', text: 'c) Customer Bias' },
      { value: 'd', text: 'd) Oversaturation' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Outward Education informs those outside why they need and would benefit from your product.'
  },
  {
    id: 115,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 15',
    marks: 1,
    questionText: 'Preemptively engaging customers with content to drive specific emotions and shape company image before interaction represents:',
    options: [
      { value: 'a', text: 'a) Brand Creation' },
      { value: 'b', text: 'b) Price discount devaluation' },
      { value: 'c', text: 'c) Cost reduction planning' },
      { value: 'd', text: 'd) Inward education systems' }
    ],
    correctAnswer: 'a',
    correctAnswerText: 'a) Brand Creation allows an offensive approach to shaping company image rather than letting customers shape it Reactively.'
  },
  {
    id: 116,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 16',
    marks: 1,
    questionText: 'What is the ultimate financial benefit of marketing when relationships are strong and positive?',
    options: [
      { value: 'a', text: 'a) Increasing labor expense' },
      { value: 'b', text: 'b) Driving sales and gaining a competitive advantage' },
      { value: 'c', text: 'c) Eliminating product features' },
      { value: 'd', text: 'd) Sponsoring Super Bowl ads only' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Gaining sales and achieving a competitive advantage represents the core financial performance of marketing.'
  },
  {
    id: 117,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 17',
    marks: 1,
    questionText: 'When too many companies compete inside the same channels, a customer\'s attention is diluted and ads become ineffective. This limitation is called:',
    options: [
      { value: 'a', text: 'a) Devaluation' },
      { value: 'b', text: 'b) Oversaturation' },
      { value: 'c', text: 'c) Customer Bias' },
      { value: 'd', text: 'd) Economic Recession' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Oversaturation occurs when intense multi-company competition dilutes customer attention.'
  },
  {
    id: 118,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 18',
    marks: 1,
    questionText: 'How can running persistent price discounts limit or harm a brand\'s product?',
    options: [
      { value: 'a', text: 'a) It increases marketing oversaturation' },
      { value: 'b', text: 'b) It devalues the product, and customers hold off purchasing to wait for future sales' },
      { value: 'c', text: 'c) It increases customer bias' },
      { value: 'd', text: 'd) It makes advertising completely free' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Devaluation. Run discounts too frequently, and customers value the product less and wait for future sales (like Black Friday).'
  },
  {
    id: 119,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 19',
    marks: 1,
    questionText: 'Pouring upfront capital, time, and resources into market studies that yield no usable results is an example of:',
    options: [
      { value: 'a', text: 'a) No Guaranteed Success' },
      { value: 'b', text: 'b) Inward Education success' },
      { value: 'c', text: 'c) Social media optimization' },
      { value: 'd', text: 'd) Customer relationship creation' }
    ],
    correctAnswer: 'a',
    correctAnswerText: 'a) No Guaranteed Success. Marketing research and campaigns carry upfront risk with no promise of return.'
  },
  {
    id: 120,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 20',
    marks: 1,
    questionText: 'Why is marketing naturally criticized for having "Customer Bias"?',
    options: [
      { value: 'a', text: 'a) It is biased towards software engineers' },
      { value: 'b', text: 'b) It is biased towards non-loyal patrons, when loyal patrons would benefit more from product improvement investment' },
      { value: 'c', text: 'c) It ignores all digital social networks' },
      { value: 'd', text: 'd) It prioritizes print billboards over all TV ads' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Customer Bias. Loyal customers need no entice, so marketing campaigns target newer, uninitiated, non-loyal audiences.'
  },
  {
    id: 121,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 21',
    marks: 1,
    questionText: 'How is marketing success dependent on macroeconomic factors?',
    options: [
      { value: 'a', text: 'a) It only works on digital servers' },
      { value: 'b', text: 'b) It is economy-dependent, meaning during recessions or high unemployment, consumers are less likely to spend' },
      { value: 'c', text: 'c) It relies entirely on Super Bowl ads' },
      { value: 'd', text: 'd) It is unaffected by standard inflation' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Economy-Dependent. Under unfavorable conditions, consumer spending drops no matter how great the marketing campaign is.'
  },
  {
    id: 122,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 22',
    marks: 1,
    questionText: 'Which P of marketing determines focus group feedback, product modifications, and alignment with target audience needs?',
    options: [
      { value: 'a', text: 'a) Place' },
      { value: 'b', text: 'b) Product' },
      { value: 'c', text: 'c) Pricing' },
      { value: 'd', text: 'd) People' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Product.'
  },
  {
    id: 123,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 23',
    marks: 1,
    questionText: 'Digital marketing campaigns are often described as high-cost because they are:',
    options: [
      { value: 'a', text: 'a) Extremely fast to compile' },
      { value: 'b', text: 'b) Labor-intensive to set up and costly to maintain scheduling and implementation' },
      { value: 'c', text: 'c) Silent on audience analytics' },
      { value: 'd', text: 'd) Independent of local print media' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Digital marketing campaigns require continuous maintenance, labor, and budget, which can represent high overall costs.'
  },
  {
    id: 124,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 24',
    marks: 1,
    questionText: 'The process of designing a customer-driven marketing strategy is which step in generating customer value?',
    options: [
      { value: 'a', text: 'a) Step 1' },
      { value: 'b', text: 'b) Step 2' },
      { value: 'c', text: 'c) Step 3' },
      { value: 'd', text: 'd) Step 4' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Step 2 in the five-step marketing process.'
  },
  {
    id: 125,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 25',
    marks: 1,
    questionText: 'What represents the fifth and final step of the five-step marketing process?',
    options: [
      { value: 'a', text: 'a) Understanding the marketplace' },
      { value: 'b', text: 'b) Developing a marketing program' },
      { value: 'c', text: 'c) Creating profits and customer equity by capturing value from customers' },
      { value: 'd', text: 'd) Sponsoring trade shows' }
    ],
    correctAnswer: 'c',
    correctAnswerText: 'c) Step 5 captures value to generate profits and customer equity.'
  },
  {
    id: 126,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 26',
    marks: 1,
    questionText: 'Marketing campaigns done right can have a:',
    options: [
      { value: 'a', text: 'a) Quick, short-lived impact' },
      { value: 'b', text: 'b) Long-lasting impact on customers' },
      { value: 'c', text: 'c) Cost-free execution' },
      { value: 'd', text: 'd) Negative customer relationship' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Long-lasting. Successful campaigns establish long-term brand recall.'
  },
  {
    id: 127,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 27',
    marks: 1,
    questionText: 'Which marketing technology involves software used for scheduling posts and managing brand impressions across online networks?',
    options: [
      { value: 'a', text: 'a) Content management systems' },
      { value: 'b', text: 'b) Social media tools' },
      { value: 'c', text: 'c) CRM tools' },
      { value: 'd', text: 'd) Analytics' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Social media technology handles scheduled posts, impressions, and engagement.'
  },
  {
    id: 128,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 28',
    marks: 1,
    questionText: 'Using focus groups and competitor analysis to gauge how much customers are willing to pay defines:',
    options: [
      { value: 'a', text: 'a) Product design' },
      { value: 'b', text: 'b) Pricing strategy' },
      { value: 'c', text: 'c) Promotional logistics' },
      { value: 'd', text: 'd) Place distribution' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Price is established by analyzing customer willingness-to-pay and competitor prices.'
  },
  {
    id: 129,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 29',
    marks: 1,
    questionText: 'Which MarTech type is used to track campaign performance, website visitors, and shopping behavior?',
    options: [
      { value: 'a', text: 'a) Advertising software' },
      { value: 'b', text: 'b) Analytics' },
      { value: 'c', text: 'c) Content management' },
      { value: 'd', text: 'd) Social networks' }
    ],
    correctAnswer: 'b',
    correctAnswerText: 'b) Analytics technology tracks visitors, behavior, and performance metrics.'
  },
  {
    id: 130,
    type: 'mcq',
    section: 'A',
    qNumText: 'Question 30',
    marks: 1,
    questionText: 'Public relations campaigns, advertising, and discounts represent:',
    options: [
      { value: 'a', text: 'a) Product development' },
      { value: 'b', text: 'b) Place system updates' },
      { value: 'c', text: 'c) Promotion methods' },
      { value: 'd', text: 'd) Inward education' }
    ],
    correctAnswer: 'c',
    correctAnswerText: 'c) Promotional stages involve public relations, social media ads, and price discounts.'
  },

  // SECTION B — True or False (Q31 - Q40)
  {
    id: 131,
    type: 'tf',
    section: 'B',
    qNumText: 'Question 31',
    marks: 2,
    questionText: 'Product developers should work in isolation from the marketing team to prevent commercial bias.',
    correctAnswer: 'false',
    correctAnswerText: 'False. Product developers should work closely with marketers, utilizing survey and focus group data to increase likelihood of success.'
  },
  {
    id: 132,
    type: 'tf',
    section: 'B',
    qNumText: 'Question 32',
    marks: 2,
    questionText: 'Pricing a product too low is always the best strategy to maximize long-term corporate profits.',
    correctAnswer: 'false',
    correctAnswerText: 'False. Pricing a product too low might cause you to lose more money than you gain.'
  },
  {
    id: 133,
    type: 'tf',
    section: 'B',
    qNumText: 'Question 133',
    marks: 2,
    questionText: 'The "Place" P of marketing offers insights into which distribution locations are most viable, either nationally or internationally.',
    correctAnswer: 'true',
    correctAnswerText: 'True. Place analysis helps decide distribution viability and locations.'
  },
  {
    id: 134,
    type: 'tf',
    section: 'B',
    qNumText: 'Question 134',
    marks: 2,
    questionText: 'Modern marketing campaigns can only be considered successful if they effectively engage the customer and appropriately price, distribute, and promote products.',
    correctAnswer: 'true',
    correctAnswerText: 'True. A campaign is successful when it coordinates customer engagement, needs, pricing, distribution, and promotion.'
  },
  {
    id: 135,
    type: 'tf',
    section: 'B',
    qNumText: 'Question 135',
    marks: 2,
    questionText: 'Inward Education refers to communicating with the world about what products your company sells.',
    correctAnswer: 'false',
    correctAnswerText: 'False. Inward Education is gathering information to process internally. Communicating what products you sell is Outward Education.'
  },
  {
    id: 136,
    type: 'tf',
    section: 'B',
    qNumText: 'Question 136',
    marks: 2,
    questionText: 'Oversaturation occurs when too many competing companies dilute customer attention, rendering advertisements ineffective.',
    correctAnswer: 'true',
    correctAnswerText: 'True.'
  },
  {
    id: 137,
    type: 'tf',
    section: 'B',
    qNumText: 'Question 137',
    marks: 2,
    questionText: 'Loyal, long-time customers require the highest amount of promotional incentives and enticement to purchase.',
    correctAnswer: 'false',
    correctAnswerText: 'False. Loyal, long-time customers need no enticing to buy a company\'s brand or product; promotion focuses on newer patrons.'
  },
  {
    id: 138,
    type: 'tf',
    section: 'B',
    qNumText: 'Question 138',
    marks: 2,
    questionText: 'Marketing Technology (MarTech) includes the hardware and software tools that let marketers develop strategies and advertise products.',
    correctAnswer: 'true',
    correctAnswerText: 'True.'
  },
  {
    id: 139,
    type: 'tf',
    section: 'B',
    qNumText: 'Question 139',
    marks: 2,
    questionText: 'Super Bowl commercials are cited as examples of low-cost, low-effort traditional electronic promotions.',
    correctAnswer: 'false',
    correctAnswerText: 'False. Super Bowl commercials are famous for cost exposures running in the millions of dollars.'
  },
  {
    id: 140,
    type: 'tf',
    section: 'B',
    qNumText: 'Question 140',
    marks: 2,
    questionText: 'During economic recessions or elevated unemployment, consumer spending may drop regardless of how great a marketing campaign is.',
    correctAnswer: 'true',
    correctAnswerText: 'True. Marketing is highly economy-dependent.'
  },

  // SECTION C — Short Answer (Q141 - Q148)
  {
    id: 141,
    type: 'short',
    section: 'C',
    qNumText: 'Question 41',
    marks: 3,
    questionText: 'List the 5 Ps of Marketing in their core sequence.',
    sampleAnswer: '1. Product\n2. Price\n3. Place\n4. Promotion\n5. People'
  },
  {
    id: 142,
    type: 'short',
    section: 'C',
    qNumText: 'Question 42',
    marks: 4,
    questionText: 'State the six criteria that must occur for a marketing campaign to be considered fully successful.',
    sampleAnswer: '1. Effectively engages the customer\n2. Understands customer needs\n3. Develops superior customer value-generating products\n4. Appropriately prices the products\n5. Effectively distributes the products\n6. Appropriately promotes the products'
  },
  {
    id: 143,
    type: 'short',
    section: 'C',
    qNumText: 'Question 43',
    marks: 4,
    questionText: 'Outline the five steps involved in the core marketing process that enables a business to generate customer value.',
    sampleAnswer: '1. Understanding the marketplace and the customer\'s wants and needs.\n2. Designing a marketing strategy that is customer-driven.\n3. Developing a marketing program that will deliver superior customer value.\n4. Building profitable relationships with customers.\n5. Creating profits and customer equity by capturing value from customers.'
  },
  {
    id: 144,
    type: 'short',
    section: 'C',
    qNumText: 'Question 44',
    marks: 3,
    questionText: 'Define Marketing Technology (MarTech) and list the five primary marketing technology types.',
    sampleAnswer: 'Marketing technology includes the software and hardware tools that let marketers develop strategies and advertise products (e.g., paper, radio, TV, internet ads).\nFive primary types:\n1. Advertising\n2. Analytics\n3. Content management\n4. Customer Relation Management (CRM)\n5. Social media'
  },
  {
    id: 145,
    type: 'short',
    section: 'C',
    qNumText: 'Question 45',
    marks: 4,
    questionText: 'Explain the benefits of "Inward Education" and "Outward Education" in marketing.',
    sampleAnswer: '- Inward Education: Gathering market and consumer research to process internally (e.g., discovering product demographic age groups) to drive product and company success.\n- Outward Education: Communicating with the world about what your company does, what products you sell, and how your products enrich customer lives.'
  },
  {
    id: 146,
    type: 'short',
    section: 'C',
    qNumText: 'Question 46',
    marks: 4,
    questionText: 'Describe how frequent promotional discounts can lead to "Devaluation" of a product.',
    sampleAnswer: 'When a company runs frequent sales, the public may psychologically see the product as worth less in the future. Additionally, customers will hold off buying goods because they remember the lower sale prices and choose to wait for future discounts (e.g., Black Friday).'
  },
  {
    id: 147,
    type: 'short',
    section: 'C',
    qNumText: 'Question 47',
    marks: 4,
    questionText: 'Define Customer Relationship Management (CRM) technology, and explain its primary function in modern businesses.',
    sampleAnswer: 'CRM technology involves internet and phone software/hardware tools used to handle and organize customer questions, complaints, and suggestions. Its function is to build profitable, organized customer relationships.'
  },
  {
    id: 148,
    type: 'short',
    section: 'C',
    qNumText: 'Question 48',
    marks: 4,
    questionText: 'What does "Oversaturation" mean as a marketing limitation, and how does it affect campaign effectiveness?',
    sampleAnswer: 'Oversaturation occurs when too many competing companies try to capture attention on the same marketing channels. This dilutes customer attention, making any form of advertising heavily diluted and highly ineffective.'
  },

  // SECTION D — Calculations & Problems (Q149 - Q154)
  {
    id: 149,
    type: 'calculation',
    section: 'D',
    qNumText: 'Question 49',
    marks: 8,
    questionText: 'An IT company designs its product based on survey feedback. Focus groups identified 3 critical design issues to fix:\n- Form checkout speed (Current checkout takes 45 seconds, goal is to reduce by 60%)\n- Load latency (Current latency is 2.5 seconds, goal is to reduce by 40%)\n- Error rate during checkout (Current error rate is 8%, goal is to reduce by 75%).\n\nCalculate:\n(a) The target checkout speed in seconds. [3 Marks]\n(b) The target load latency in seconds. [3 Marks]\n(c) The target error rate during checkout. [2 Marks]',
    sampleAnswer: '(a) Target Checkout Speed:\n- Reduction goal = 60% of 45 seconds = 27 seconds.\n- Target speed = 45 - 27 = 18 seconds (or 45 * (1 - 0.60) = 18 seconds).\n\n(b) Target Load Latency:\n- Reduction goal = 40% of 2.5 seconds = 1.0 second.\n- Target latency = 2.5 - 1.0 = 1.5 seconds (or 2.5 * (1 - 0.40) = 1.5 seconds).\n\n(c) Target Error Rate:\n- Reduction goal = 75% of 8% = 6% error rate reduction.\n- Target error rate = 8% - 6% = 2% error rate (or 8% * (1 - 0.75) = 2%).'
  },
  {
    id: 150,
    type: 'calculation',
    section: 'D',
    qNumText: 'Question 50',
    marks: 6,
    questionText: 'A MarTech analytics team processes monthly traffic for an e-commerce website. Last month, they logged:\n- Total unique visitors: 80,000\n- Checkout abandoned rate: 85% of visitors who added items to cart\n- 20% of the total unique visitors added items to cart.\n\nCalculate:\n(a) The number of visitors who added items to the cart. [2 Marks]\n(b) The number of visitors who abandoned checkout. [2 Marks]\n(c) The number of completed purchases, and the purchase conversion rate out of total unique visitors. [2 Marks]',
    sampleAnswer: '(a) Cart Additions:\n- Total visitors = 80,000\n- Cart addition rate = 20%\n- Cart additions = 80,000 * 0.20 = 16,000 visitors.\n\n(b) Checkout Abandonment:\n- Cart additions = 16,000\n- Abandoned rate = 85%\n- Abandoned checkouts = 16,000 * 0.85 = 13,600 visitors.\n\n(c) Purchases & Conversion:\n- Purchases = Cart additions - Abandoned checkouts = 16,000 - 13,600 = 2,400 completed purchases.\n- Purchase Conversion Rate = (Purchases / Total Visitors) * 100 = (2,400 / 80,000) * 100 = 3% conversion rate.'
  },
  {
    id: 151,
    type: 'calculation',
    section: 'D',
    qNumText: 'Question 51',
    marks: 8,
    questionText: 'An IT consultancy is deciding on product pricing. Market research surveys show willing customers per price tier:\n- Tier 1 ($500/month): 120 potential clients\n- Tier 2 ($1,000/month): 70 potential clients\n- Tier 3 ($2,000/month): 30 potential clients\n- Tier 4 ($3,000/month): 10 potential clients\n\nCalculate:\n(a) The projected monthly revenue for Tier 1 and Tier 2. [2 Marks]\n(b) The projected monthly revenue for Tier 3 and Tier 4. [2 Marks]\n(c) Which Tier yields the absolute maximum total monthly revenue, and what is that value? [2 Marks]\n(d) If product development costs are $15,000/month, calculate the net profit for the highest-yielding tier. [2 Marks]',
    sampleAnswer: '(a) Projected Tier 1 & 2 Revenue:\n- Tier 1 = 120 * $500 = $60,000\n- Tier 2 = 70 * $1,000 = $70,000\n\n(b) Projected Tier 3 & 4 Revenue:\n- Tier 3 = 30 * $2,000 = $60,000\n- Tier 4 = 10 * $3,000 = $30,000\n\n(c) Max Revenue Tier:\n- Tier 2 yields the maximum revenue at $70,000/month.\n\n(d) Net Profit:\n- Max revenue = $70,000\n- Cost = $15,000\n- Net Profit = $70,000 - $15,000 = $55,000/month.'
  },
  {
    id: 152,
    type: 'calculation',
    section: 'D',
    qNumText: 'Question 152',
    marks: 6,
    questionText: 'A digital advertising budget of $10,000 was deployed across two Ad networks:\n- Google Search (Cost = $6,000, generated 150 conversions)\n- Meta Networks (Cost = $4,000, generated 80 conversions)\n\nCalculate:\n(a) The Cost Per Acquisition (CPA) for Google Search. [2 Marks]\n(b) The Cost Per Acquisition (CPA) for Meta Networks. [2 Marks]\n(c) Identify which ad network is more cost-efficient and give a reason based on CPA. [2 Marks]',
    sampleAnswer: '(a) Google Search CPA:\n- CPA = Ad Cost / Conversions = $6,000 / 150 = $40.00 per acquisition.\n\n(b) Meta Networks CPA:\n- CPA = Ad Cost / Conversions = $4,000 / 80 = $50.00 per acquisition.\n\n(c) Efficiency Comparison:\n- Google Search is more cost-efficient because it has a lower Cost Per Acquisition ($40.00 vs $50.00), meaning the firm spends less to acquire each customer.'
  },
  {
    id: 153,
    type: 'calculation',
    section: 'D',
    qNumText: 'Question 153',
    marks: 6,
    questionText: 'An IT firm deploys a content management MarTech tool costing $400/month. \n- In Month 1, they created 15 product landing pages using the tool, which generated 60 qualified leads.\n- By Month 3, they expanded to 40 landing pages, generating 200 qualified leads.\n\nCalculate:\n(a) The average Cost Per Lead in Month 1. [2 Marks]\n(b) The average Cost Per Lead in Month 3. [2 Marks]\n(c) The percentage decrease in Cost Per Lead from Month 1 to Month 3, demonstrating technological scaling efficiency. [2 Marks]',
    sampleAnswer: '(a) Month 1 Cost Per Lead:\n- Cost = $400\n- Leads = 60\n- CPL = $400 / 60 = $6.67 per lead.\n\n(b) Month 3 Cost Per Lead:\n- Cost = $400\n- Leads = 200\n- CPL = $400 / 200 = $2.00 per lead.\n\n(c) Percentage Decrease:\n- Decrease = (($6.67 - $2.00) / $6.67) * 100 = ($4.67 / $6.67) * 100 = 70% decrease in cost per lead, proving scaling efficiency.'
  },
  {
    id: 154,
    type: 'calculation',
    section: 'D',
    qNumText: 'Question 154',
    marks: 6,
    questionText: 'During a severe economic recession, an IT firm with a $15,000 marketing campaign suffers a 40% drop in overall sales conversions. Normally, their campaign produces 1,000 sales a month worth $80 each.\n\nCalculate:\n(a) The normal monthly campaign sales revenue and Net Profit (Revenue minus $15,000 campaign cost). [2 Marks]\n(b) The recession monthly sales volume and resulting revenue. [2 Marks]\n(c) The recession Net Profit. Comment on why this shows marketing is economy-dependent. [2 Marks]',
    sampleAnswer: '(a) Normal performance:\n- Normal Revenue = 1,000 * $80 = $80,000\n- Normal Net Profit = $80,000 - $15,000 = $65,000.\n\n(b) Recession performance:\n- Recession sales = 1,000 * (1 - 0.40) = 600 sales\n- Recession Revenue = 600 * $80 = $48,000.\n\n(c) Recession Net Profit & Comment:\n- Recession Net Profit = $48,000 - $15,000 = $33,000.\n- Comment: Even though marketing campaign cost ($15,000) and product value ($80) remained constant, net profit plummeted by nearly 50% ($33k vs $65k) due to the macroeconomic spending crunch, proving marketing is highly economy-dependent.'
  }
];
