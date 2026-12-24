export interface Resource {
  id: string;
  title: string;
  description: string;
  subject: string;
  level: 'School' | 'College' | 'All levels';
  type: 'Notes' | 'Video' | 'Article' | 'Practice' | 'Book' | 'Interactive';
  readMinutes: number;
  topics: string[];
}

export interface Opportunity {
  id: string;
  title: string;
  organization: string;
  category: 'Scholarship' | 'Free course' | 'Competition' | 'Programme';
  level: 'School' | 'College' | 'All levels';
  location: string;
  deadline: string;
  description: string;
}

export interface SkillPath {
  id: string;
  title: string;
  blurb: string;
  icon: 'code' | 'sigma' | 'message' | 'palette' | 'flask';
  stages: { name: string; topics: string[] }[];
}

export interface Post {
  id: string;
  author: string;
  avatarColor: string;
  timeLabel: string;
  tag: 'Question' | 'Resource' | 'Discussion';
  title: string;
  body: string;
  likes: number;
  replies: { author: string; text: string }[];
  isSample?: boolean;
}

const RESOURCES: Resource[] = [
  { id: 'r1', title: 'Calculus from First Principles', description: 'A gentle, visual walkthrough of limits and derivatives built from intuitive examples before formal notation.', subject: 'Mathematics', level: 'College', type: 'Notes', readMinutes: 35, topics: ['Limits', 'Derivatives'] },
  { id: 'r2', title: 'Introduction to Programming with Python', description: 'Variables, loops and functions explained through small, fun projects you can finish in one sitting.', subject: 'Computer Science', level: 'School', type: 'Interactive', readMinutes: 60, topics: ['Python', 'Loops'] },
  { id: 'r3', title: 'The Cell: A Guided Tour', description: 'An illustrated article touring every major organelle, with memory aids for exams.', subject: 'Biology', level: 'School', type: 'Article', readMinutes: 20, topics: ['Cells', 'Organelles'] },
  { id: 'r4', title: 'Essay Structure Masterclass', description: 'Learn the classic five-move structure used in top-mark essays, with annotated examples.', subject: 'English', level: 'All levels', type: 'Video', readMinutes: 28, topics: ['Essays', 'Writing'] },
  { id: 'r5', title: 'World War II: Causes and Consequences', description: 'A balanced set of revision notes tracing the political and economic threads of the era.', subject: 'History', level: 'School', type: 'Notes', readMinutes: 45, topics: ['WWII', 'Modern history'] },
  { id: 'r6', title: 'Organic Chemistry Reaction Maps', description: 'Printable reaction maps connecting alkanes, alcohols and acids, with practice prompts.', subject: 'Chemistry', level: 'College', type: 'Practice', readMinutes: 30, topics: ['Organic', 'Reactions'] },
  { id: 'r7', title: 'Linear Algebra Done Slowly', description: 'Vectors, matrices and transformations introduced geometrically before the algebra.', subject: 'Mathematics', level: 'College', type: 'Book', readMinutes: 120, topics: ['Vectors', 'Matrices'] },
  { id: 'r8', title: 'Physics of Everyday Machines', description: 'How levers, pulleys and gears around your house demonstrate core mechanics.', subject: 'Physics', level: 'School', type: 'Video', readMinutes: 22, topics: ['Mechanics', 'Forces'] },
  { id: 'r9', title: 'Public Speaking Without Fear', description: 'A practice-based guide to structuring and delivering a talk, with graded exercises.', subject: 'Communication', level: 'All levels', type: 'Practice', readMinutes: 40, topics: ['Speaking', 'Confidence'] },
  { id: 'r10', title: 'Data Visualisation Basics', description: 'Choosing the right chart, decluttering axes, and telling a story with numbers.', subject: 'Computer Science', level: 'College', type: 'Article', readMinutes: 18, topics: ['Charts', 'Data'] },
  { id: 'r11', title: 'Poetry Close-Reading Toolkit', description: 'Nine questions to ask of any poem, applied line by line to famous works.', subject: 'English', level: 'All levels', type: 'Notes', readMinutes: 25, topics: ['Poetry', 'Analysis'] },
  { id: 'r12', title: 'Genetics Problem Set with Solutions', description: 'Thirty graded genetics problems from Punnett squares to pedigree analysis.', subject: 'Biology', level: 'College', type: 'Practice', readMinutes: 50, topics: ['Genetics', 'Inheritance'] },
];

const OPPORTUNITIES: Opportunity[] = [
  { id: 'o1', title: 'Horizon STEM Scholarship', organization: 'Horizon Education Trust', category: 'Scholarship', level: 'College', location: 'Remote + on-campus', deadline: '2027-02-15', description: 'Full tuition support for students pursuing undergraduate science, technology, engineering or mathematics degrees.' },
  { id: 'o2', title: 'Young Writers Prize', organization: 'The Penfold Foundation', category: 'Competition', level: 'School', location: 'Online submission', deadline: '2027-01-20', description: 'Submit a short story or essay of up to 1,500 words. Winners attend a free writing residency.' },
  { id: 'o3', title: 'Foundations of Data Science', organization: 'OpenLearn Collective', category: 'Free course', level: 'All levels', location: 'Online, self-paced', deadline: 'Rolling admission', description: 'A 6-week introduction to statistics and data thinking, with a shareable certificate on completion.' },
  { id: 'o4', title: 'Summer Research Programme', organization: 'Meridian Institute', category: 'Programme', level: 'College', location: 'On-site, two cities', deadline: '2027-03-01', description: 'Pair with a working researcher for eight weeks over the summer and co-author a short paper.' },
  { id: 'o5', title: 'Access to Learning Bursary', organization: 'OpenPath Demo Fund', category: 'Scholarship', level: 'School', location: 'National', deadline: '2027-04-10', description: 'Demonstration listing: a bursary covering exam fees and study materials for senior school students.' },
  { id: 'o6', title: 'Maths Olympiad Open Round', organization: 'United Maths Circuit', category: 'Competition', level: 'School', location: 'Schools nationwide', deadline: '2027-01-30', description: 'Individual problem-solving contest across four papers. Practice sets provided free to all entrants.' },
  { id: 'o7', title: 'Introduction to Web Development', organization: 'CodeBridge Academy', category: 'Free course', level: 'All levels', location: 'Online, cohort-based', deadline: '2027-02-01', description: 'Build and publish your first website in four weeks. No prior experience required.' },
  { id: 'o8', title: 'Future Leaders Fellowship', organization: 'Civic Youth Assembly', category: 'Programme', level: 'School', location: 'Hybrid', deadline: '2027-03-15', description: 'A six-month fellowship combining mentorship, public speaking training and a community project.' },
  { id: 'o9', title: 'Green Futures Grant', organization: 'Terra Education Fund', category: 'Scholarship', level: 'College', location: 'National', deadline: '2027-05-05', description: 'Demonstration listing: project funding for students researching environmental or sustainability topics.' },
  { id: 'o10', title: 'Design Thinking Bootcamp', organization: 'Studio Common', category: 'Free course', level: 'All levels', location: 'Online', deadline: 'Rolling admission', description: 'Weekend intensives on user-centred design, run by volunteer industry mentors.' },
  { id: 'o11', title: 'National Science Photo Challenge', organization: 'Curiosity Lens', category: 'Competition', level: 'All levels', location: 'Online submission', deadline: '2027-02-28', description: 'Photograph a scientific phenomenon from daily life and explain the physics or chemistry behind it.' },
  { id: 'o12', title: 'Debate & Discourse Programme', organization: 'The Agora Society', category: 'Programme', level: 'School', location: 'Hybrid', deadline: '2027-04-01', description: 'Termly debate training with regional rounds and a national showcase. Open to all schools.' },
];

const SKILL_PATHS: SkillPath[] = [
  {
    id: 'programming', title: 'Programming', icon: 'code',
    blurb: 'From your first line of code to building small applications.',
    stages: [
      { name: 'Foundations', topics: ['What is a program?', 'Variables & types', 'Conditionals', 'Loops'] },
      { name: 'Core skills', topics: ['Functions', 'Lists & dictionaries', 'Reading errors', 'Small projects'] },
      { name: 'Building', topics: ['Working with files', 'Simple websites', 'Debugging methodically', 'Version control basics'] },
    ],
  },
  {
    id: 'mathematics', title: 'Mathematics', icon: 'sigma',
    blurb: 'Build deep understanding from algebra to calculus.',
    stages: [
      { name: 'Foundations', topics: ['Number sense', 'Fractions & ratios', 'Linear equations', 'Geometry basics'] },
      { name: 'Core skills', topics: ['Quadratics', 'Trigonometry', 'Functions & graphs', 'Probability'] },
      { name: 'Advanced', topics: ['Differentiation', 'Integration', 'Series & sequences', 'Proof techniques'] },
    ],
  },
  {
    id: 'communication', title: 'Communication', icon: 'message',
    blurb: 'Write, speak and present with clarity and confidence.',
    stages: [
      { name: 'Foundations', topics: ['Grammar essentials', 'Paragraph structure', 'Active listening', 'Note-taking'] },
      { name: 'Core skills', topics: ['Persuasive writing', 'Presentation structure', 'Storytelling', 'Visual aids'] },
      { name: 'Mastery', topics: ['Debate technique', 'Interview skills', 'Editorial writing', 'Feedback & revision'] },
    ],
  },
  {
    id: 'graphic-design', title: 'Graphic Design', icon: 'palette',
    blurb: 'Learn visual fundamentals and communicate with design.',
    stages: [
      { name: 'Foundations', topics: ['Elements of design', 'Colour theory', 'Typography basics', 'Layout & grids'] },
      { name: 'Core skills', topics: ['Poster design', 'Brand basics', 'Image editing', 'Design critique'] },
      { name: 'Portfolio', topics: ['Logo design', 'Web layouts', 'Case studies', 'Personal portfolio'] },
    ],
  },
  {
    id: 'science', title: 'Science', icon: 'flask',
    blurb: 'Think like a scientist across biology, chemistry and physics.',
    stages: [
      { name: 'Foundations', topics: ['Scientific method', 'Measuring & units', 'Matter & energy', 'Cells & organisms'] },
      { name: 'Core skills', topics: ['Lab technique', 'Reading papers', 'Data analysis', 'Report writing'] },
      { name: 'Advanced', topics: ['Experimental design', 'Statistics for science', 'Interdisciplinary projects', 'Science communication'] },
    ],
  },
];

const POSTS: Post[] = [
  { id: 'p1', author: 'Maya R.', avatarColor: 'bg-sand', timeLabel: '2 hours ago', tag: 'Question', title: 'How do you actually revise for maths exams?', body: 'I re-read my notes but nothing sticks. People say "do practice problems" — but which ones, and how many? Would love a concrete routine that worked for you.', likes: 14, replies: [{ author: 'Tom H.', text: 'Past papers under timed conditions, then re-do every question you got wrong a week later. The re-doing is the important part.' }, { author: 'Priya S.', text: 'I keep an "error notebook" — one page per topic with the mistake and the fix. Reading it before the exam beats re-reading notes.' }] },
  { id: 'p2', author: 'Daniel K.', avatarColor: 'bg-sage', timeLabel: '5 hours ago', tag: 'Resource', title: 'Free interactive Python course for absolute beginners', body: 'Sharing a course I finished last month — no installs needed, runs in the browser, and the exercises are genuinely fun. Link in the resources tab under "Introduction to Programming with Python".', likes: 32, replies: [{ author: 'Aisha B.', text: 'Started this yesterday, the loop exercises are great. Thank you for sharing!' }] },
  { id: 'p3', author: 'Priya S.', avatarColor: 'bg-ink', timeLabel: '1 day ago', tag: 'Discussion', title: 'Balancing coursework and competitions?', body: 'I signed up for the Maths Olympiad open round and now I am panicking about the workload. How do people train without letting regular homework slide?', likes: 9, replies: [{ author: 'Ms. Alvarez', text: 'Fifteen focused minutes a day on one hard problem beats a three-hour Sunday cram. Consistency wins.' }] },
  { id: 'p4', author: 'Tom H.', avatarColor: 'bg-sand-dark', timeLabel: '2 days ago', tag: 'Question', title: 'Best way to structure a history essay?', body: 'My teacher says my facts are right but my structure is "all over the place". Any frameworks or resources that helped you write clearly?', likes: 21, replies: [{ author: 'Maya R.', text: 'The Essay Structure Masterclass on OpenPath completely fixed this for me. Five moves, easy to remember.' }, { author: 'Daniel K.', text: 'Write your topic sentences first as a mini-outline. If they read like a summary of the argument, the essay will hold together.' }] },
  { id: 'p5', author: 'Aisha B.', avatarColor: 'bg-sage-dark', timeLabel: '3 days ago', tag: 'Resource', title: 'Note-taking method that survived my first year of college', body: 'I switched to the "question-evidence-summary" layout: each page has one question at the top, evidence in the middle, a three-line summary at the bottom. Sharing the template idea here since it works for any subject.', likes: 47, replies: [] },
];

export const DEMO_DATA = { RESOURCES, OPPORTUNITIES, SKILL_PATHS, POSTS };

export const SUBJECTS = [...new Set(RESOURCES.map((r) => r.subject))];
export const LEVELS = ['School', 'College', 'All levels'];
export const RESOURCE_TYPES = [...new Set(RESOURCES.map((r) => r.type))];
export const OPPORTUNITY_CATEGORIES = ['Scholarship', 'Free course', 'Competition', 'Programme'] as const;

export interface LessonSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
  example?: { label: string; text: string };
}

export interface Lesson {
  intro: string;
  sections: LessonSection[];
  takeaways: string[];
}

export const LESSONS: Record<string, Lesson> = {
  r1: {
    intro: 'Calculus answers a deceptively simple question: how fast is something changing right now? This lesson builds the derivative from that intuition before touching any notation.',
    sections: [
      {
        heading: 'The slope of a moving target',
        paragraphs: [
          'You already know how to find the slope of a straight line: rise over run, computed from two points. But a curve has a different slope at every point, so any two points you pick give only an average. The trick of calculus is to slide the second point closer and closer to the first until the gap vanishes — and the average slope becomes the instantaneous one.',
          'That "sliding closer" process is called taking a limit. A limit does not ask what happens at the gap of exactly zero (that would be dividing by zero); it asks what value the slopes approach as the gap shrinks. When a value settles toward a single number like this, we say the limit exists.',
        ],
      },
      {
        heading: 'From secant to tangent',
        paragraphs: [
          'A line through two points on a curve is a secant line. As the two points merge, the secant rotates into a new position: the tangent line, which just kisses the curve at one point. The slope of that tangent line is the derivative at that point.',
          'Formally, we write the derivative of f at x as f\u2032(x), the limit of (f(x+h) \u2212 f(x)) / h as h approaches zero. The notation looks intimidating, but it is only recording the sliding process: h is the gap, and we watch what happens as h goes to zero.',
        ],
        example: {
          label: 'Worked example',
          text: 'Let f(x) = x\u00B2. Then f(x+h) = (x+h)\u00B2 = x\u00B2 + 2xh + h\u00B2, so the difference quotient is (2xh + h\u00B2)/h = 2x + h. As h \u2192 0, this approaches 2x. So the derivative of x\u00B2 is 2x: at x = 3 the curve climbs at slope 6, at x = 0 it is momentarily flat.',
        },
      },
      {
        heading: 'Why derivatives matter',
        paragraphs: [
          'Derivatives turn "how much" into "how fast". If s(t) is your distance from home, s\u2032(t) is your speed. If P(t) is a population, P\u2032(t) is its growth rate. This is why calculus appears everywhere change is measured.',
          'A few power rules follow from the limit definition and save you the algebra every time: the derivative of x\u207F is n\u00B7x\u207F\u207B\u00B9, constants differentiate to zero, and derivatives add term by term.',
        ],
        list: [
          'Power rule: d/dx[x\u207F] = n\u00B7x\u207F\u207B\u00B9',
          'Constant rule: the derivative of a constant is 0',
          'Sum rule: differentiate each term separately and add',
        ],
      },
    ],
    takeaways: [
      'A derivative is the limit of average slopes: rise over run with a shrinking run.',
      'The tangent line touches a curve at one point; its slope is the instantaneous rate of change.',
      'For f(x) = x\u00B2, the derivative is 2x \u2014 the slope grows steadily as you move right.',
      'The power, constant, and sum rules handle most polynomial derivatives without any limit algebra.',
    ],
  },
  r2: {
    intro: 'This lesson walks your very first programs in Python: storing values, making decisions, and repeating work. Everything below runs in any Python environment with no setup.',
    sections: [
      {
        heading: 'Variables: labelled boxes for values',
        paragraphs: [
          'A variable is a name that refers to a value. You create one with a single equals sign, and Python figures out the type on its own \u2014 whole numbers, decimals, text, and True/False values are the types you will use first.',
          'Names should describe what they hold. A variable called score tells a reader far more than one called s. Python is case-sensitive, so Score and score are different variables.',
        ],
        example: {
          label: 'Try it',
          text: 'name = "Maya"\nage = 16\nprint("Hi", name, "- next year you will be", age + 1)\n\n# Hi Maya - next year you will be 17',
        },
      },
      {
        heading: 'Conditionals: programs that decide',
        paragraphs: [
          'An if statement runs code only when a condition is true. Paired elif ("else if") and else branches cover the other cases. Indentation \u2014 the spaces at the start of a line \u2014 is how Python knows which code belongs to which branch, so it is not decorative: it is the grammar.',
        ],
        list: [
          'if temp > 25: print("Warm day")',
          'elif temp > 10: print("Mild day")',
          'else: print("Bring a jacket")',
        ],
      },
      {
        heading: 'Loops: repeating without repeating yourself',
        paragraphs: [
          'A for loop repeats an action for every item in a sequence \u2014 for number in range(10) runs a block ten times. A while loop keeps repeating as long as a condition holds, which suits cases where you cannot know in advance how many rounds you need, such as asking a user until they type "quit".',
          'A classic beginner exercise is the guessing game: pick a secret number, let the user guess, and print "higher" or "lower" until they find it. It uses variables, conditionals, and a loop together \u2014 and once you can write it, you are genuinely programming.',
        ],
        example: {
          label: 'Try it',
          text: 'secret = 7\nguess = int(input("Guess: "))\nwhile guess != secret:\n    if guess < secret:\n        print("Higher!")\n    else:\n        print("Lower!")\n    guess = int(input("Guess: "))\nprint("Got it \u2014 it was", secret)',
        },
      },
    ],
    takeaways: [
      'Variables are named values; descriptive names make programs readable.',
      'if / elif / else give programs their decision-making, and indentation defines the branches.',
      'for loops repeat over a known sequence; while loops repeat until a condition changes.',
      'The guessing-game exercise combines all three ideas and is a perfect first project.',
    ],
  },
  r3: {
    intro: 'Every living thing is built from cells. This tour covers the major organelles you need for exams, each with a memory aid to keep the vocabulary stuck.',
    sections: [
      {
        heading: 'The nucleus: the archive room',
        paragraphs: [
          'The nucleus holds the cell\u2019s DNA \u2014 the full instruction manual for every protein the organism can build. It is enclosed in a double membrane punctuated by pores that control what enters and leaves, and inside sits the nucleolus, a dense region where ribosome parts are assembled.',
          'Memory aid: think of the nucleus as a locked archive with a reading desk (the nucleolus) where copies get made.',
        ],
      },
      {
        heading: 'Mitochondria and chloroplasts: the power plants',
        paragraphs: [
          'Mitochondria carry out cellular respiration, transferring energy from glucose into ATP, the cell\u2019s usable currency. Muscle cells are packed with them; this is where "powerhouse of the cell" earns its fame. Chloroplasts in plant cells run photosynthesis in the reverse direction, storing sunlight as sugar.',
          'Both organelles have their own DNA and double membranes \u2014 strong evidence they began as free-living bacteria absorbed by ancestral cells.',
        ],
      },
      {
        heading: 'Ribosomes, ER, and Golgi: the production line',
        paragraphs: [
          'Ribosomes build proteins from genetic instructions. Rough endoplasmic reticulum (studded with ribosomes) folds and checks those proteins; smooth ER handles lipids and detoxification. The Golgi apparatus is the dispatch depot: it modifies, packages, and labels proteins into vesicles bound for their destinations.',
          'Memory aid: ribosome \u2192 factory, rough ER \u2192 quality control, Golgi \u2192 post office.',
        ],
        list: [
          'Nucleus \u2014 stores DNA, site of transcription',
          'Mitochondrion \u2014 respiration, produces ATP',
          'Ribosome \u2014 assembles proteins',
          'Golgi apparatus \u2014 packages and ships molecules',
          'Cell membrane \u2014 controls what enters and leaves',
        ],
      },
    ],
    takeaways: [
      'The nucleus archives DNA and assembles ribosome parts in the nucleolus.',
      'Mitochondria release energy from glucose; chloroplasts store energy from light.',
      'Ribosomes, ER and Golgi form a production line from instructions to shipped protein.',
      'Organelles with their own DNA (mitochondria, chloroplasts) point to an ancient bacterial origin.',
    ],
  },
  r4: {
    intro: 'Top-marking essays share one skeleton. This masterclass breaks it into five moves you can apply to any question, with an annotated example running through each.',
    sections: [
      {
        heading: 'Move 1 \u2014 Answer in the first sentence',
        paragraphs: [
          'Your opening sentence must state a position, not announce a topic. "This essay will discuss war causes" commits to nothing. "The war was driven less by ideals than by debt" is an argument someone could disagree with \u2014 and that is the point. Examiners reward a claim that can be defended and attacked.',
        ],
      },
      {
        heading: 'Move 2 \u2014 Make each paragraph a mini-essay',
        paragraphs: [
          'Every body paragraph runs the same circuit: claim, evidence, explanation, link. The claim is your point in one line. The evidence is a fact, quotation, or figure. The explanation is where marks live \u2014 say why the evidence supports the claim. The link hands the reader to the next paragraph.',
        ],
        example: {
          label: 'Annotated paragraph',
          text: 'CLAIM: Reparations destabilised the new republic. EVIDENCE: By 1923 the mark had collapsed and France occupied the Ruhr. EXPLANATION: Because the government printed money to pay what it owed, savings vanished and middle-class support swung to extremists promising order. LINK: Economic grievance, however, only became fatal once it found a political channel.',
        },
      },
      {
        heading: 'Moves 3\u20135 \u2014 Counter-argument, concession, landing',
        paragraphs: [
          'Strong essays invite the strongest opposing view, concede what is true in it, and show why their own claim still stands. This is not a detour \u2014 it is where top-band analysis happens. Finally, the conclusion restates the argument in fresh words and, ideally, widens the lens: what does this answer teach us beyond the question?',
        ],
        list: [
          'Move 1: open with a defensible claim',
          'Move 2: claim \u2192 evidence \u2192 explanation \u2192 link, every paragraph',
          'Move 3: present the strongest counter-view',
          'Move 4: concede what is true, then re-assert',
          'Move 5: land the conclusion without repeating the introduction',
        ],
      },
    ],
    takeaways: [
      'A thesis is only a thesis if a reasonable reader could disagree with it.',
      'Marks concentrate in the explanation step, not the evidence itself.',
      'A counter-argument you handle well strengthens your essay; one you ignore weakens it.',
      'Conclusions should restate in new words and widen the significance \u2014 never copy the introduction.',
    ],
  },
  r5: {
    intro: 'No single event caused the Second World War. These revision notes trace the chain: an unfinished peace, economic collapse, and the rise of regimes willing to break the system that remained.',
    sections: [
      {
        heading: 'An unstable settlement, 1919\u20131929',
        paragraphs: [
          'The Treaty of Versailles stripped Germany of territory, industry, and pride, while the new League of Nations lacked the membership and muscle to enforce it. Italy and Japan, on the winning side, felt under-rewarded \u2014 a grievance each later acted on. The 1920s brought brief stabilisation, but the settlement was never accepted by those it constrained.',
        ],
      },
      {
        heading: 'Depression as accelerant, 1929\u20131933',
        paragraphs: [
          'The Wall Street Crash halted American loans that had been papering over European reconstruction. German unemployment passed six million, and radical parties promising national revival grew from the margins into government. By January 1933 Hitler was Chancellor; within eighteen months the last restraints on rearmament were gone.',
        ],
      },
      {
        heading: 'Appeasement, alliance, and attack',
        paragraphs: [
          'Britain and France, haunted by 1914\u201318, allowed a sequence of breaches \u2014 remilitarisation of the Rhineland, Anschluss with Austria, Munich\u2019s dismemberment of Czechoslovakia \u2014 hoping to avoid another war. The Nazi-Soviet Pact of August 1939 removed the last deterrent. Germany invaded Poland on 1 September; Britain and France declared war two days later. The war\u2019s endgame \u2014 Hiroshima, the United Nations, a divided Europe \u2014 shaped the second half of the century as deeply as the fighting itself.',
        ],
        list: [
          'Versailles left grievances and a weak enforcement mechanism',
          'The Depression converted grievance into radicalisation',
          'Appeasement bought time but strengthened the aggressors',
          'The Nazi-Soviet Pact made invasion of Poland strategically safe',
        ],
      },
    ],
    takeaways: [
      'The war is best explained as a chain \u2014 settlement, depression, radicalisation \u2014 not one cause.',
      'The League failed because its strongest members were absent or unwilling to act.',
      'Appeasement is judged differently with hindsight than it appeared to contemporaries in the 1930s.',
      'Consequences included the UN, decolonisation pressures, and a divided Europe.',
    ],
  },
  r6: {
    intro: 'Organic chemistry is easier to remember as a map than a list. This lesson connects the main functional groups through the reactions that link them, then drills the practice prompts.',
    sections: [
      {
        heading: 'The central hubs: alkenes and alcohols',
        paragraphs: [
          'Alkenes are the reactive crossroads of the map. Their double bond adds across with hydrogen (making alkanes), with steam over a catalyst (making alcohols), and with halogens (making haloalkanes). Alcohols are the other hub \u2014 oxidise a primary alcohol gently and you get an aldehyde, further to a carboxylic acid.',
        ],
        example: {
          label: 'Worked example',
          text: 'Ethene + H\u2082O \u2192 ethanol (steam, phosphoric acid catalyst). Ethanol + [O] \u2192 ethanal (distil) \u2192 ethanoic acid (reflux). Each arrow on your map is a one-step transformation worth memorising as a pair.',
        },
      },
      {
        heading: 'Esters: the finishing move',
        paragraphs: [
          'A carboxylic acid warmed with an alcohol in acid catalyst gives an ester plus water. Esters carry the fruity smells of ripening fruit \u2014 the classic exam question asks you to name the acid and alcohol that formed a given ester: the alcohol supplies the first name, the acid the second.',
        ],
      },
      {
        heading: 'Using the map under exam pressure',
        paragraphs: [
          'Practice by drawing the map from memory once per revision session: alkanes, alkenes, alcohols, haloalkanes, aldehydes, carboxylic acids, esters, then fill in every arrow with its reagents. The prompts below cover the full map; each includes the answer with reasoning.',
        ],
        list: [
          'Ethanol \u2192 ethene: concentrated acid, heat (elimination)',
          'Ethene \u2192 ethanol: steam, catalyst (hydration)',
          'Ethanol \u2192 ethanoic acid: oxidising agent, reflux',
          'Ethanoic acid + ethanol \u2192 ethyl ethanoate: acid catalyst, warm',
        ],
      },
    ],
    takeaways: [
      'Alkenes add across the double bond; alcohols oxidise stepwise to acids.',
      'Esterification pairs an acid with an alcohol \u2014 name esters alcohol-first, acid-second.',
      'Draw the reaction map from memory; every arrow is a one-mark exam answer.',
      'Reagents matter as much as products: distil to stop at the aldehyde, reflux to reach the acid.',
    ],
  },
  r7: {
    intro: 'Matrices and vectors often arrive as pure symbol-pushing. This lesson goes the other way: every idea is met first as a picture \u2014 arrows, stretches, and rotations \u2014 before the algebra that encodes it.',
    sections: [
      {
        heading: 'Vectors: arrows with rules',
        paragraphs: [
          'A vector is a displacement: how far, and in which direction. Adding vectors is walking one then the other \u2014 head to tail. Scaling stretches or flips the arrow. The dot product answers "how much do these two arrows agree in direction?", which is why it is large for parallel vectors and zero for perpendicular ones.',
        ],
        example: {
          label: 'Worked example',
          text: 'a = (2, 1), b = (1, 3). Sum: (3, 4) \u2014 walk a, then b. Dot product: 2\u00B71 + 1\u00B23 = 5. Since it is positive but not maximal, the arrows lean in the same general direction.',
        },
      },
      {
        heading: 'Matrices as machines',
        paragraphs: [
          'A matrix takes a vector in and hands a new vector back: it is a function for space. Some matrices stretch, some rotate, some squash everything onto a line. The determinant measures how the machine scales area \u2014 determinant 2 doubles areas, determinant 0 flattens the plane entirely, which is exactly when no inverse exists.',
        ],
        list: [
          'Identity matrix: leaves every vector unchanged',
          'Rotation matrix: turns the plane about the origin',
          'Determinant: area-scaling factor; zero means collapse to a line',
        ],
      },
      {
        heading: 'Solving equations the geometric way',
        paragraphs: [
          'A system like 2x + y = 5, x \u2212 y = 1 asks where two line-constraints intersect. Written in matrix form Ax = b, the solution is x = A\u207B\u00B9b \u2014 you are un-doing the machine A. If A squashes the plane (det = 0), the machine cannot be undone and the system has no unique solution: the two constraints are parallel or identical.',
        ],
      },
    ],
    takeaways: [
      'Vector addition is walking one displacement then another; the dot product measures directional agreement.',
      'A matrix is a function on space \u2014 stretching, rotating, or squashing.',
      'The determinant is the area-scaling factor; zero means information is lost and no inverse exists.',
      'Matrix equation Ax = b is a geometry problem: find the intersection, then undo the transformation.',
    ],
  },
  r8: {
    intro: 'Your home is a physics laboratory. This lesson reads the mechanics hidden in door handles, taps, and bicycles \u2014 no equipment beyond a screwdriver and curiosity.',
    sections: [
      {
        heading: 'Levers: trading distance for force',
        paragraphs: [
          'A lever is a rigid bar pivoting on a fulcrum. Pushing far from the pivot moves a load near it with little effort \u2014 the crowbar principle. Bottle openers, wheelbarrows, and your own forearm are all levers; a scissor is two sharing a pivot.',
          'The rule is moment balance: force \u00D7 distance on one side equals force \u00D7 distance on the other. That is why door handles sit at the edge \u2014 maximum distance, minimum push.',
        ],
        example: {
          label: 'Worked example',
          text: 'A nut needs 60 N at 4 cm from a pivot. Pushing a spanner 20 cm from the nut: 60 \u00D7 4 = F \u00D7 20, so F = 12 N. Five times the distance, one-fifth the force.',
        },
      },
      {
        heading: 'Pulleys: force in, distance out',
        paragraphs: [
          'Each supporting rope section of a pulley system carries part of the load. Two sections halve the force but double the rope you must pull \u2014 you never get free work, only a friendlier exchange rate. Crane and flagpole systems are just this idea, stacked.',
        ],
      },
      {
        heading: 'Gears: the bicycle compromise',
        paragraphs: [
          'A bicycle trades force for speed through gears. A small front chainring to a large rear sprocket multiplies pedalling force for hills; the reverse multiplies speed. The chain transfers rotation; the ratio of sprocket sizes sets the trade-off \u2014 the same conservation that governs levers and pulleys.',
        ],
        list: [
          'Moment = force \u00D7 perpendicular distance from pivot',
          'Pulleys: more supporting ropes, less force, more rope pulled',
          'Gears: size ratio sets the force-for-speed exchange',
        ],
      },
    ],
    takeaways: [
      'Levers obey moment balance \u2014 distance from the pivot is buying power.',
      'Pulleys never reduce total work; they redistribute force and distance.',
      'Bicycle gears are a continuous lever: small-to-large multiplies force, large-to-small multiplies speed.',
      'Every machine in this lesson is a version of one rule: work in equals work out.',
    ],
  },
  r9: {
    intro: 'Fear of speaking shrinks when the structure is solid. This lesson gives you a repeatable talk structure, then drills delivery through graded exercises you can do alone.',
    sections: [
      {
        heading: 'Structure: what, why, how',
        paragraphs: [
          'Open by stating what you will argue and why the audience should care \u2014 in two sentences, before any greeting. Build the middle around at most three points, each anchored to one concrete image or story. Close by returning to your opening claim and naming the single thing you want the audience to do or remember.',
        ],
        example: {
          label: 'Two-sentence opener',
          text: 'Weak: "Hello, today I want to talk a bit about sleep." Strong: "Teenagers in this school average six hours of sleep \u2014 two short of what memory formation requires. Tonight I will show you what those two hours are costing you, and how to get them back."',
        },
      },
      {
        heading: 'Nerves are chemistry, not character',
        paragraphs: [
          'A racing heart and dry mouth are adrenaline doing its job; the goal is not to eliminate the response but to channel it. Slow your speaking pace deliberately \u2014 nerves push you to rush, and rushing compounds the fear. Pause after each point instead of filling the silence with "um": silence reads as confidence.',
        ],
      },
      {
        heading: 'Graded practice exercises',
        paragraphs: [
          'Work through these in order; each builds on the last. Record yourself on the final one and count the fillers \u2014 awareness alone halves them within a week.',
        ],
        list: [
          'Level 1: explain your morning routine aloud in 60 seconds, no notes',
          'Level 2: recount the plot of a film you love, with a beginning, middle and end',
          'Level 3: argue your position on a topic you care about, using the what-why-how structure',
          'Level 4: deliver Level 3 to one listener, then take two questions',
        ],
      },
    ],
    takeaways: [
      'State your claim and its stakes in the first two sentences.',
      'Three points with concrete anchors beat seven points with none.',
      'Deliberate pausing replaces filler and signals composure.',
      'Nerves are adrenaline, not a verdict \u2014 graded practice converts them into energy.',
    ],
  },
  r10: {
    intro: 'A chart is an argument made of ink. This lesson covers the three decisions behind every good visualisation: which chart, what to delete, and what story the numbers tell.',
    sections: [
      {
        heading: 'Choosing the right chart',
        paragraphs: [
          'Match the chart to the question. Comparing categories? Bars \u2014 humans compare lengths accurately. Tracking change through time? Lines. Showing parts of a whole? Stacked bars work; pies become unreadable beyond three or four slices. Showing the relationship between two quantities? A scatter plot \u2014 and if correlation appears, resist claiming cause.',
        ],
        example: {
          label: 'Chart choice in practice',
          text: 'Question: "Do more study hours mean better results?" That is a relationship between two quantities \u2192 scatter plot with hours on the x-axis. A bar chart of average score per grade would hide exactly the pattern you are asking about.',
        },
      },
      {
        heading: 'Decluttering: subtract until it hurts',
        paragraphs: [
          'Every element on a chart competes for attention. Remove gridlines you can state in words, drop legends by labelling lines directly, start bar axes at zero (truncated bars exaggerate differences \u2014 the most common misleading chart in student work), and use colour for meaning only, never decoration.',
        ],
      },
      {
        heading: 'The sentence test',
        paragraphs: [
          'Before drawing anything, write the finding as one sentence with a number in it: "Attendance rose 12% after the reform." The chart\u2019s job is to make that sentence visible \u2014 the reader should be able to see the 12% rise within five seconds. If the chart supports a different sentence, change the sentence or the chart; never let them disagree quietly.',
        ],
        list: [
          'Bars for comparison, lines for time, scatters for relationships',
          'Label directly; delete what you can say in words',
          'Bar axes start at zero \u2014 always',
          'One chart, one finding, one sentence',
        ],
      },
    ],
    takeaways: [
      'Chart type follows the question: comparison, change, or relationship.',
      'Truncated bar axes mislead by exaggerating small differences.',
      'Colour and ink should carry meaning or be removed.',
      'Write the one-sentence finding first; build the chart to prove it.',
    ],
  },
  r11: {
    intro: 'A poem rewards the same nine questions every time. This toolkit lists them, then applies each to the opening of a famous poem so you can see the questions working.',
    sections: [
      {
        heading: 'The nine questions',
        paragraphs: [
          'Approach any poem with these, in any order curiosity strikes: Who speaks, and to whom? What happens in the poem \u2014 literally? What is the situation beneath the literal one? Where does the pattern of rhyme or rhythm break? Which images carry the feeling? What is the tone, and does it shift? Which single word is doing the most work? What is the structure doing to the meaning? What is the poem arguing \u2014 or refusing to argue?',
        ],
        example: {
          label: 'Applied: Frost, "Stopping by Woods\u2026"',
          text: 'Speaker: a traveller who cannot linger \u2014 "whose woods these are I think I know" admits trespass politely. Pattern break: the recurring final couplet ("And miles to go before I sleep") shifts from literal distance to a metaphor for obligations before rest or death. Word doing the most work: "sleep" \u2014 ordinary and enormous at once. Argument: the pull of stillness against the pull of duty, resolved in favour of duty.',
        },
      },
      {
        heading: 'Turning answers into analysis',
        paragraphs: [
          'An observation becomes analysis when you connect it to effect: not "the rhyme scheme is ABAB" but "the ABAB scheme gives each stanza a settled quality that the ending then breaks". Examiners reward the second half of that sentence \u2014 pattern, then consequence.',
        ],
        list: [
          'Quote precisely \u2014 the exact word, not the line around it',
          'Name the device only when you can also name its effect',
          'Tone shifts mark the poem\u2019s hinge; hunt for them',
          'End on what the poem does, not what it is about',
        ],
      },
    ],
    takeaways: [
      'Nine reliable questions work on any poem; ask them in the order curiosity suggests.',
      'The most productive single question: which word is doing the most work?',
      'Pattern plus consequence equals analysis \u2014 device alone is just labelling.',
      'Refrains and tonal shifts usually carry a poem\u2019s central turn.',
    ],
  },
  r12: {
    intro: 'Genetics problems become mechanical once you can write a cross correctly. This problem set climbs from single-gene squares to pedigree charts, with full solutions and reasoning.',
    sections: [
      {
        heading: 'Monohybrid crosses',
        paragraphs: [
          'Start with one gene, two alleles. Write the parental genotypes, list possible gametes, fill the Punnett square, and read ratios off the grid. Heterozygote \u00D7 heterozygote gives the classic 3:1 phenotype ratio; heterozygote \u00D7 homozygous recessive gives 1:1 \u2014 a test cross that reveals hidden carriers.',
        ],
        example: {
          label: 'Problem 1 (with solution)',
          text: 'Two heterozygous tall pea plants (Tt \u00D7 Tt) are crossed. Gametes: T or t from each. Square: TT, Tt, Tt, tt. Phenotypes: 3 tall : 1 short. If short plants are lethal before maturity, the adult ratio instead becomes 2 tall : 1 short \u2014 always re-read what the question actually asks.',
        },
      },
      {
        heading: 'Dihybrid crosses and independent assortment',
        paragraphs: [
          'Two genes on different chromosomes assort independently: heterozygote \u00D7 heterozygote gives the 9:3:3:1 ratio. But genes on the same chromosome travel together \u2014 deviation from 9:3:3:1 is the evidence for linkage, and the recombination frequency estimates the distance between them.',
        ],
      },
      {
        heading: 'Pedigree analysis',
        paragraphs: [
          'Read pedigrees with three questions: Is the trait in every generation (dominant) or skipping (recessive)? Are affected fathers passing it to daughters only (X-linked dominant hints) or to sons (autosomal)? Does an unaffected mother have affected sons (classic X-linked recessive \u2014 haemophilia\u2019s pattern)?',
        ],
        list: [
          'Tt \u00D7 Tt \u2192 3:1 phenotypes; Tt \u00D7 tt \u2192 1:1',
          'Two independent genes: 9:3:3:1; deviation suggests linkage',
          'Skipping generations points to recessive; affected mother with unaffected son rules out X-linked dominant',
          'State probabilities as fractions before converting \u2014 examiners mark the reasoning',
        ],
      },
    ],
    takeaways: [
      'Every square problem starts the same way: parental genotypes, then gametes, then the grid.',
      'Test crosses (heterozygote \u00D7 recessive) expose hidden carriers.',
      'Independent assortment gives 9:3:3:1; linkage distorts it measurably.',
      'Pedigree deductions rest on three checks \u2014 dominance, sex linkage, and generation-skipping.',
    ],
  },
};
