import { DRAFT_COURSE_DETAILS } from './draftCourseDetails'

/**
 * Course descriptions, learning outcomes and durations supplied in
 * "Course Details 3.docx". Keyed by lower-cased course title.
 */

const DOCX_COURSE_DETAILS = {
  "ai for software engineers": {
    "overview": "This course equips software engineering learners with practical skills to integrate Artificial Intelligence, Machine Learning, and Generative AI into modern software development workflows. Learners explore foundational AI/ML concepts, transformer architectures, prompt engineering, AI-assisted coding, and responsible AI deployment practices. Through guided labs and simulations, learners apply AI tools across the software development lifecycle to improve code quality, automation, and application intelligence.",
    "outcomes": [
      "Distinguish between Artificial Intelligence, Machine Learning, and Generative AI paradigms and their roles in software engineering.",
      "Explain the mechanics of Large Language Models (LLMs), transformer architectures, and attention mechanisms.",
      "Design and refine structured prompts using zero-shot, few-shot, classification, extraction, and reasoning techniques.",
      "Apply Generative AI tools to accelerate code generation, refactoring, documentation, and unit test creation.",
      "Integrate LLM APIs and foundational ML models (regression, classification, clustering) into software applications.",
      "Evaluate model outputs, identify hallucinations, and debug AI-augmented software components.",
      "Mitigate security, copyright, data-privacy, and ethical risks when building AI-enabled software systems."
    ],
    "duration": "40 hours"
  },
  "ai in the healthcare industry: transforming care delivery": {
    "overview": "This course introduces learners to how Artificial Intelligence is revolutionizing clinical care delivery, diagnostics, and healthcare operations. Learners examine core AI methodologies, healthcare data ecosystems, medical imaging workflows, predictive patient risk modeling, and precision medicine. The course combines Skillsoft conceptual modules with healthcare case analyses and applied workflow labs to prepare learners for responsible AI implementation in clinical and administrative settings.",
    "outcomes": [
      "Outline core AI methods and healthcare data sources and explain their role in improving care delivery.",
      "Describe how AI tools enhance radiology, pathology, and diagnostic workflows for faster, more accurate disease detection.",
      "Identify how predictive analytics models anticipate patient risks, monitor chronic conditions, and optimize hospital resource allocation.",
      "Explain how AI analyzes genomic and clinical data to support individualized, precision treatment planning.",
      "Outline AI-driven automation for claims processing, clinical documentation, and healthcare operational efficiency.",
      "Evaluate real-world clinical decision support and healthcare AI deployment case studies.",
      "Recognize ethical issues, patient-privacy mandates, regulatory standards, and governance practices for responsible AI adoption in healthcare."
    ],
    "duration": "40 hours"
  },
  "introduction to generative ai in healthcare": {
    "overview": "This course explores the foundations, capabilities, and clinical-operational applications of Generative AI and Large Language Models within the healthcare sector. Learners examine how generative models synthesize clinical notes, summarize electronic health records (EHRs), support patient engagement, and assist biomedical research. Through structured prompt-engineering labs and healthcare workflow simulations, learners design safe, grounded Generative AI solutions tailored to healthcare environments.",
    "outcomes": [
      "Explain the core concepts of Generative AI, foundation models, and LLMs in a healthcare context.",
      "Identify high-impact Generative AI use cases across clinical documentation, patient triage, medical education, and administrative workflows.",
      "Apply prompt engineering techniques to summarize clinical notes, extract medical entities, and structure unstructured health records.",
      "Evaluate the role of Retrieval-Augmented Generation (RAG) and clinical knowledge grounding in reducing model hallucinations.",
      "Analyze challenges related to clinical accuracy, model validation, and human-in-the-loop oversight.",
      "Apply data-deidentification, privacy protection, and regulatory compliance practices when working with healthcare Generative AI tools.",
      "Design a prototype Generative AI workflow for a healthcare communication or administrative support scenario."
    ],
    "duration": "40 hours"
  },
  "ai ethics in healthcare": {
    "overview": "This course examines the ethical, legal, social, and governance frameworks required for trustworthy Artificial Intelligence in healthcare. Learners explore algorithmic bias in clinical datasets, health equity, explainability, patient consent, data privacy, and regulatory oversight. Through scenario-based ethics simulations and algorithmic audit exercises, learners develop practical frameworks to assess and mitigate risks in healthcare AI systems.",
    "outcomes": [
      "Identify key ethical principles—beneficence, non-maleficence, autonomy, justice, and transparency—as applied to healthcare AI.",
      "Analyze sources of demographic, socioeconomic, and clinical data bias and their impact on diagnostic and treatment disparities.",
      "Evaluate the importance of model explainability and interpretability in clinician decision-making and patient trust.",
      "Outline patient privacy, informed consent, and data-governance requirements under healthcare regulations.",
      "Assess accountability, liability, and human-in-the-loop governance models for clinical AI failures.",
      "Conduct ethical risk assessments and bias audits on healthcare AI use cases using responsible AI simulators.",
      "Formulate organizational governance guidelines for equitable, safe, and compliant healthcare AI deployment."
    ],
    "duration": "40 hours"
  },
  "ai for teachers": {
    "overview": "This course empowers educators and academic practitioners to integrate Artificial Intelligence and Generative AI responsibly into teaching, curriculum design, assessment, and student engagement. Learners explore AI literacy fundamentals, prompt engineering for pedagogy, personalized learning pathways, automated rubric and quiz generation, and academic integrity strategies. Practical workshops guide educators in building AI-enhanced lesson plans and classroom workflows.",
    "outcomes": [
      "Understand foundational AI and Generative AI concepts and their evolving role in education.",
      "Craft effective pedagogical prompts to generate lesson plans, differentiated learning materials, case studies, and formative assessments.",
      "Design personalized learning support and adaptive feedback mechanisms for diverse student needs.",
      "Streamline academic administrative tasks, rubric creation, and instructional content preparation using AI productivity tools.",
      "Evaluate AI-generated educational content for factual accuracy, age/level appropriateness, and pedagogical alignment.",
      "Establish classroom policies addressing academic integrity, plagiarism, citation, and ethical student use of AI.",
      "Foster critical AI literacy among learners while safeguarding student data privacy and mitigating algorithmic bias."
    ],
    "duration": "40 hours"
  },
  "javascript novice to professional": {
    "overview": "This Aspire Journey pathway takes learners from core JavaScript syntax to professional-grade web application development and automated unit testing. Across three progressive tracks—JavaScript Fundamentals, Intermediate JavaScript, and JavaScript Unit Testing—learners master data structures, DOM manipulation, asynchronous programming, modular architecture, and Test-Driven Development (TDD) through extensive hands-on coding labs.",
    "outcomes": [
      "Apply core JavaScript programming constructs including variables, data types, operators, conditionals, loops, arrays, and functions.",
      "Manipulate the Document Object Model (DOM), handle browser events, and implement client-side form validation.",
      "Implement advanced JavaScript concepts including scope, closures, currying, ES6+ classes, and modular code organization.",
      "Write non-blocking asynchronous code using callbacks, Promises, and async/await.",
      "Structure scalable web applications using object-oriented and functional programming patterns.",
      "Write and execute automated unit tests using Mocha and assertion libraries following Test-Driven Development (TDD) practices.",
      "Debug, test, and deploy interactive, maintainable JavaScript applications."
    ],
    "duration": "40 hours"
  },
  "learn java": {
    "overview": "This comprehensive Java programming pathway introduces learners to object-oriented software development using Java. Learners progress from Java development environment setup, syntax, control flow, and OOP principles to recursion, sorting and searching algorithms, core data structures, multithreading, I/O operations, and database connectivity. Extensive hands-on labs reinforce algorithmic problem-solving and enterprise-ready coding practices.",
    "outcomes": [
      "Configure the Java Development Kit (JDK), Java Runtime Environment (JRE), and IDE tools to compile, debug, and execute Java applications.",
      "Apply Java syntax fundamentals including variables, data types, operators, conditionals, loops, arrays, and string manipulation.",
      "Design modular programs using Object-Oriented Programming (OOP) principles: classes, objects, encapsulation, inheritance, and polymorphism.",
      "Analyze algorithm complexity and implement recursion alongside searching and sorting algorithms.",
      "Implement and utilize linear and non-linear data structures including Linked Lists, Stacks, Queues, Hash Maps, Trees, and Graphs.",
      "Develop intermediate and advanced Java features including exception handling, file I/O, generics, collections, multithreading, JUnit testing, and JDBC database connectivity.",
      "Follow Java coding conventions, Javadoc documentation standards, and debugging best practices."
    ],
    "duration": "45 hours"
  },
  "python novice to python apprentice": {
    "overview": "This two-track Aspire Journey builds a complete foundation in Python programming, moving learners from introductory scripting to object-oriented design and algorithmic problem-solving. In the Novice track, learners master complex data types, control flow, and functions. In the Apprentice track, learners advance to file handling, exception management, virtual environments, classes and inheritance, and core data structures and algorithms through guided labs and exams.",
    "outcomes": [
      "Write and execute Python programs using core syntax, variables, operators, and built-in data types.",
      "Manipulate complex data structures including lists, tuples, dictionaries, and sets, and manage shallow versus deep copies.",
      "Control program execution using conditional statements, for loops, while loops, and loop comprehension patterns.",
      "Design reusable, modular code using Python functions, arguments, scope rules, and advanced function features.",
      "Perform file I/O operations, handle runtime exceptions, process command-line arguments, and manage modules and virtual environments.",
      "Apply Object-Oriented Programming (OOP) principles in Python by creating classes, methods, and inheritance hierarchies.",
      "Implement fundamental data structures (stacks, queues, trees, graphs) and sorting algorithms in Python."
    ],
    "duration": "40 hours"
  },
  "artificial intelligence": {
    "overview": "This comprehensive course provides a structured end-to-end foundation in Artificial Intelligence, Machine Learning, Deep Learning, and Generative AI. Learners explore the AI project lifecycle, data preparation, classical machine learning algorithms, neural networks, computer vision, natural language processing, and prompt engineering. Practical labs and ethical simulators equip learners to design, evaluate, and govern real-world AI solutions.",
    "outcomes": [
      "Define Artificial Intelligence, Machine Learning, Deep Learning, and Generative AI, and trace key milestones in AI evolution.",
      "Outline the end-to-end AI and data science lifecycle, from problem framing and data acquisition to model validation and deployment.",
      "Compare supervised, unsupervised, and reinforcement learning paradigms and their industry applications.",
      "Explain and evaluate classical machine learning models including linear/logistic regression, decision trees, clustering, and ensemble methods.",
      "Describe the architecture and applications of neural networks, deep learning, computer vision, and Natural Language Processing (NLP).",
      "Apply Generative AI and prompt engineering techniques to solve practical text, data, and workflow automation tasks.",
      "Evaluate AI systems for bias, explainability, privacy, security, and responsible governance across organizational settings."
    ],
    "duration": "45 hours"
  }
}

/**
 * Draft content (draftCourseDetails.js) fills the courses that have no supplied
 * content yet; the docx-supplied entries always take precedence.
 */
export const COURSE_DETAILS = { ...DRAFT_COURSE_DETAILS, ...DOCX_COURSE_DETAILS }

const TITLE_ALIASES = {
  'ai for data analytics and business intelligence': 'ai for data analytics & bi',
  'ai for data analytics & business intelligence': 'ai for data analytics & bi',
  'introduction to machine learning': 'machine learning',
  'introduction to cybersecurity': 'cyber security',
  'cybersecurity': 'cyber security',
  'full-stack development': 'full stack development',
  'nlp and llms': 'nlp & llms',
  'c programming': 'c programming proficiency'
}

function normalizeDetailKey(title = '') {
  return title
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
}

function lookupCourseDetails(title = '') {
  const key = normalizeDetailKey(title)
  if (COURSE_DETAILS[key]) return COURSE_DETAILS[key]
  const aliased = TITLE_ALIASES[key]
  if (aliased && COURSE_DETAILS[aliased]) return COURSE_DETAILS[aliased]

  // Soft match: ignore punctuation differences (& vs and, hyphens, etc.).
  const soft = key.replace(/&/g, 'and').replace(/[^a-z0-9]+/g, ' ').trim()
  for (const [detailKey, detail] of Object.entries(COURSE_DETAILS)) {
    const candidate = detailKey.replace(/&/g, 'and').replace(/[^a-z0-9]+/g, ' ').trim()
    if (candidate === soft) return detail
  }
  return null
}

function isPlaceholderOverview(overview = '') {
  const text = String(overview || '').trim()
  if (!text) return true
  return /AI Microcredential\.?$/i.test(text)
}

/**
 * Applies the supplied description and learning outcomes to a course with a
 * matching title. Placeholder / blank overviews are always replaced. Existing
 * durations are kept; a blank one is filled in.
 */
export function withCourseDetails(course) {
  const detail = lookupCourseDetails(course.title)
  if (!detail) return course

  const shouldReplaceOverview = isPlaceholderOverview(course.overview)
  const shouldReplaceOutcomes = !Array.isArray(course.outcomes) || course.outcomes.length === 0

  return {
    ...course,
    duration: course.duration || detail.duration || course.duration,
    overview: shouldReplaceOverview ? detail.overview : course.overview,
    outcomes: shouldReplaceOutcomes ? detail.outcomes : course.outcomes
  }
}
