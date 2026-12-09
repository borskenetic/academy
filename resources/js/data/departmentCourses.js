/**
 * Area 51 department microcredentials (titles only for now).
 * Shown in the Available courses catalog with department filter chips.
 */

import { withCourseDetails } from './courseDetails'

export const DEPARTMENT_COURSES = [
  // Criminology → Cybersecurity
  {
    slug: 'introduction-to-criminology',
    title: 'Introduction to Criminology',
    category: 'Cybersecurity',
    duration: '',
    detailsReady: true,
    overview: 'This course introduces learners to the scientific study of crime, criminal behavior, and society\'s response to it. Learners examine major criminological theories, patterns of crime, victimology, and the structure of the criminal justice system. Case-based discussions help learners connect theory to contemporary crime prevention and public safety practice.',
    outcomes: [
      'Define criminology and explain its scope, history, and relationship to other social sciences.',
      'Compare classical, biological, psychological, and sociological theories of crime causation.',
      'Describe the components and functions of the criminal justice system.',
      'Analyze crime patterns, trends, and statistics using reliable data sources.',
      'Explain the role of victimology and the impact of crime on victims and communities.',
      'Evaluate crime prevention, rehabilitation, and restorative justice approaches.',
      'Apply criminological concepts to real-world case scenarios with ethical awareness.'
    ],
    image: '/course-images/IMG1.jpg'
  },
  {
    slug: 'cybercrime',
    title: 'Cybercrime',
    category: 'Cybersecurity',
    duration: '',
    detailsReady: true,
    overview: 'This course examines the nature, methods, and impact of crimes committed through computers, networks, and digital platforms. Learners explore common cyber threats, offender behavior, victim impact, and the laws and investigative practices used to respond. Scenario-based activities build practical awareness of prevention, reporting, and response.',
    outcomes: [
      'Define cybercrime and classify its major types, including fraud, hacking, identity theft, and online exploitation.',
      'Explain how attackers use malware, phishing, social engineering, and other common techniques.',
      'Identify the legal frameworks and regulations that govern cybercrime and digital evidence.',
      'Describe how cybercrime is reported, investigated, and prosecuted.',
      'Assess the impact of cybercrime on individuals, organizations, and national security.',
      'Apply basic prevention and digital hygiene practices to reduce cyber risk.',
      'Evaluate emerging threats, including those enabled by Artificial Intelligence.'
    ],
    image: '/course-images/introduction-to-cybersecurity.jpg'
  },
  {
    slug: 'digital-forensics',
    title: 'Digital Forensics',
    category: 'Cybersecurity',
    duration: '',
    detailsReady: true,
    overview: 'This course introduces the principles and procedures used to identify, preserve, analyze, and present digital evidence. Learners explore forensic workflows for computers, mobile devices, networks, and cloud services, with emphasis on chain of custody and evidence integrity. Guided labs and case simulations prepare learners to support lawful investigations.',
    outcomes: [
      'Explain the objectives and phases of the digital forensic investigation process.',
      'Apply proper procedures for evidence identification, acquisition, and preservation.',
      'Maintain chain of custody and document findings to legal standards.',
      'Analyze file systems, logs, and artifacts from computers and mobile devices.',
      'Describe techniques used to investigate network activity and cloud-based evidence.',
      'Recognize anti-forensic techniques and their impact on investigations.',
      'Prepare clear forensic reports and present findings in a legal setting.'
    ],
    image: '/course-images/cyber-defense-forensics.jpg'
  },
  {
    slug: 'criminal-investigation',
    title: 'Criminal Investigation',
    category: 'Cybersecurity',
    duration: '',
    detailsReady: true,
    overview: 'This course covers the fundamentals of conducting criminal investigations, from the initial response to case preparation. Learners study crime scene management, evidence handling, interviewing and interrogation, and the use of technology in modern investigations. Case studies and simulated scenarios reinforce sound, lawful, and ethical investigative practice.',
    outcomes: [
      'Describe the principles, stages, and objectives of criminal investigation.',
      'Apply proper crime scene protection, documentation, and evidence collection procedures.',
      'Conduct interviews and interrogations that respect legal and ethical standards.',
      'Use surveillance, informants, and records to develop investigative leads.',
      'Explain how forensic and digital evidence supports an investigation.',
      'Organize case files and prepare reports for prosecution.',
      'Evaluate investigative decisions for legality, accuracy, and professionalism.'
    ],
    image: '/course-images/offensive-securityethical-hacking.jpg'
  },
  {
    slug: 'forensic-science',
    title: 'Forensic Science',
    category: 'Cybersecurity',
    duration: '',
    detailsReady: true,
    overview: 'This course introduces learners to the scientific methods used to analyze physical evidence in support of criminal and civil investigations. Learners examine fingerprints, biological evidence, trace materials, toxicology, and questioned documents, along with the principles of evidence reliability and expert testimony. Practical case analyses illustrate how scientific findings contribute to justice.',
    outcomes: [
      'Explain the role of forensic science within the criminal justice system.',
      'Describe how physical, biological, and trace evidence is collected and analyzed.',
      'Outline the principles of fingerprint, DNA, firearms, and document examination.',
      'Explain the basics of forensic toxicology and pathology.',
      'Recognize factors that affect the validity and reliability of forensic evidence.',
      'Interpret forensic laboratory findings in the context of a case.',
      'Describe the responsibilities and ethical obligations of forensic experts.'
    ],
    image: '/course-images/IMG2.jpg'
  },
  {
    slug: 'criminal-law-intelligence',
    title: 'Criminal Law Intelligence',
    category: 'Cybersecurity',
    duration: '',
    detailsReady: true,
    overview: 'This course explores how criminal law principles and intelligence practices work together to prevent, detect, and respond to crime. Learners examine the elements of criminal liability, procedural safeguards, and the intelligence cycle used by law enforcement agencies. Scenario-based exercises develop sound judgment in collecting, analyzing, and applying information lawfully.',
    outcomes: [
      'Explain the fundamental principles and elements of criminal law and criminal liability.',
      'Describe constitutional rights and procedural safeguards that govern law enforcement.',
      'Outline the intelligence cycle: planning, collection, processing, analysis, and dissemination.',
      'Distinguish among types of intelligence sources and assess their reliability.',
      'Analyze information to identify criminal networks, threats, and patterns.',
      'Apply legal limits and oversight requirements to intelligence gathering.',
      'Communicate intelligence findings clearly to support operational decisions.'
    ],
    image: '/course-images/IMG3.jpg'
  },
  {
    slug: 'data-analytics-and-ai-for-law-enforcement',
    title: 'Data Analytics and AI for Law Enforcement',
    category: 'Data & Analytics',
    duration: '',
    detailsReady: true,
    overview: 'This course introduces learners to the use of data analytics and Artificial Intelligence in modern law enforcement. Learners explore crime data analysis, predictive and geospatial techniques, and AI-assisted tools for investigation and resource planning. The course emphasizes responsible use, including bias, privacy, transparency, and accountability.',
    outcomes: [
      'Explain how data analytics and AI are applied across policing and public safety.',
      'Prepare, clean, and analyze crime and incident datasets.',
      'Use visualization and geospatial mapping to identify crime hotspots and trends.',
      'Describe how predictive models support planning and resource allocation.',
      'Explain how AI assists in tasks such as pattern recognition and case analysis.',
      'Identify risks of algorithmic bias and over-reliance on automated outputs.',
      'Apply privacy, legal, and ethical safeguards when using data and AI in law enforcement.'
    ],
    image: '/course-images/ai-for-data-analytics-and-business-intelligence.jpg'
  },

  // Nursing / Healthcare
  {
    slug: 'ai-in-the-healthcare-industry-transforming-care-delivery',
    title: 'AI in the Healthcare Industry: Transforming Care Delivery',
    category: 'AI',
    duration: '40 hours',
    detailsReady: true,
    overview: 'This course introduces learners to how Artificial Intelligence is revolutionizing clinical care delivery, diagnostics, and healthcare operations. Learners examine core AI methodologies, healthcare data ecosystems, medical imaging workflows, predictive patient risk modeling, and precision medicine. The course combines Skillsoft conceptual modules with healthcare case analyses and applied workflow labs to prepare learners for responsible AI implementation in clinical and administrative settings.',
    outcomes: [
      'Outline core AI methods and healthcare data sources and explain their role in improving care delivery.',
      'Describe how AI tools enhance radiology, pathology, and diagnostic workflows for faster, more accurate disease detection.',
      'Identify how predictive analytics models anticipate patient risks, monitor chronic conditions, and optimize hospital resource allocation.',
      'Explain how AI analyzes genomic and clinical data to support individualized, precision treatment planning.',
      'Outline AI-driven automation for claims processing, clinical documentation, and healthcare operational efficiency.',
      'Evaluate real-world clinical decision support and healthcare AI deployment case studies.',
      'Recognize ethical issues, patient-privacy mandates, regulatory standards, and governance practices for responsible AI adoption in healthcare.'
    ],
    image: '/course-images/ai-for-project-management.jpg'
  },
  {
    slug: 'healthcare-industry-overview',
    title: 'Healthcare Industry Overview',
    category: 'Business & Finance',
    duration: '',
    detailsReady: true,
    overview: 'This course provides a broad introduction to how the healthcare industry is organized, financed, and delivered. Learners examine healthcare systems, stakeholders, service levels, quality and safety standards, and current trends shaping care delivery. The course builds the foundation learners need to work effectively across clinical and administrative settings.',
    outcomes: [
      'Describe the structure and key stakeholders of the healthcare system.',
      'Distinguish among primary, secondary, and tertiary levels of care.',
      'Explain how healthcare services are financed, insured, and regulated.',
      'Identify the roles of healthcare professionals within interdisciplinary teams.',
      'Explain quality, patient safety, and accreditation standards.',
      'Analyze trends such as digital health, aging populations, and value-based care.',
      'Recognize ethical and professional responsibilities in healthcare practice.'
    ],
    image: '/course-images/IMG4.jpg'
  },
  {
    slug: 'introduction-to-generative-ai-in-healthcare',
    title: 'Introduction to Generative AI in Healthcare',
    category: 'AI',
    duration: '40 hours',
    detailsReady: true,
    overview: 'This course explores the foundations, capabilities, and clinical-operational applications of Generative AI and Large Language Models within the healthcare sector. Learners examine how generative models synthesize clinical notes, summarize electronic health records (EHRs), support patient engagement, and assist biomedical research. Through structured prompt-engineering labs and healthcare workflow simulations, learners design safe, grounded Generative AI solutions tailored to healthcare environments.',
    outcomes: [
      'Explain the core concepts of Generative AI, foundation models, and LLMs in a healthcare context.',
      'Identify high-impact Generative AI use cases across clinical documentation, patient triage, medical education, and administrative workflows.',
      'Apply prompt engineering techniques to summarize clinical notes, extract medical entities, and structure unstructured health records.',
      'Evaluate the role of Retrieval-Augmented Generation (RAG) and clinical knowledge grounding in reducing model hallucinations.',
      'Analyze challenges related to clinical accuracy, model validation, and human-in-the-loop oversight.',
      'Apply data-deidentification, privacy protection, and regulatory compliance practices when working with healthcare Generative AI tools.',
      'Design a prototype Generative AI workflow for a healthcare communication or administrative support scenario.'
    ],
    image: '/course-images/introduction-to-generative-ai.jpg'
  },
  {
    slug: 'digital-health-transformation',
    title: 'Digital Health Transformation',
    category: 'DevOps & Cloud',
    duration: '',
    detailsReady: true,
    overview: 'This course explores how digital technologies are reshaping healthcare delivery, patient engagement, and health system operations. Learners examine electronic health records, telehealth, mobile and wearable technologies, data interoperability, and change management. Case analyses help learners plan and evaluate digital health initiatives in real settings.',
    outcomes: [
      'Explain the drivers and goals of digital transformation in healthcare.',
      'Describe how electronic health records and health information systems support care.',
      'Evaluate telehealth, remote monitoring, and mobile health solutions.',
      'Explain the role of data standards and interoperability in connected care.',
      'Identify the contribution of analytics and Artificial Intelligence to digital health.',
      'Apply change management strategies to support technology adoption among care teams.',
      'Assess digital health initiatives for patient outcomes, equity, and sustainability.'
    ],
    image: '/course-images/IMG5.jpg'
  },
  {
    slug: 'healthcare-cybersecurity-and-data-privacy',
    title: 'Healthcare Cybersecurity & Data Privacy',
    category: 'Cybersecurity',
    duration: '',
    detailsReady: true,
    overview: 'This course examines how to protect sensitive patient information and critical healthcare systems from cyber threats. Learners explore healthcare-specific risks such as ransomware and data breaches, along with privacy regulations, access control, and incident response. Practical scenarios build the habits and awareness needed to safeguard patient data.',
    outcomes: [
      'Identify common cybersecurity threats facing healthcare organizations.',
      'Explain the importance of confidentiality, integrity, and availability for patient data.',
      'Describe key privacy laws and regulations that govern health information.',
      'Apply access control, authentication, and encryption practices to protect records.',
      'Recognize phishing and social engineering attempts targeting healthcare staff.',
      'Outline incident response and breach notification procedures.',
      'Promote a culture of security and privacy within clinical and administrative teams.'
    ],
    image: '/course-images/cloud-security.jpg'
  },
  {
    slug: 'ai-ethics-in-healthcare',
    title: 'AI Ethics in Healthcare',
    category: 'AI',
    duration: '40 hours',
    detailsReady: true,
    overview: 'This course examines the ethical, legal, social, and governance frameworks required for trustworthy Artificial Intelligence in healthcare. Learners explore algorithmic bias in clinical datasets, health equity, explainability, patient consent, data privacy, and regulatory oversight. Through scenario-based ethics simulations and algorithmic audit exercises, learners develop practical frameworks to assess and mitigate risks in healthcare AI systems.',
    outcomes: [
      'Identify key ethical principles—beneficence, non-maleficence, autonomy, justice, and transparency—as applied to healthcare AI.',
      'Analyze sources of demographic, socioeconomic, and clinical data bias and their impact on diagnostic and treatment disparities.',
      'Evaluate the importance of model explainability and interpretability in clinician decision-making and patient trust.',
      'Outline patient privacy, informed consent, and data-governance requirements under healthcare regulations.',
      'Assess accountability, liability, and human-in-the-loop governance models for clinical AI failures.',
      'Conduct ethical risk assessments and bias audits on healthcare AI use cases using responsible AI simulators.',
      'Formulate organizational governance guidelines for equitable, safe, and compliant healthcare AI deployment.'
    ],
    image: '/course-images/business-ethics.jpg'
  },
  {
    slug: 'medical-devices-innovation-ai-and-regulatory-practice',
    title: 'Medical Devices: Innovation, AI, and Regulatory Practice',
    category: 'AI',
    duration: '',
    detailsReady: true,
    overview: 'This course introduces learners to the lifecycle of medical devices, from innovation and design to regulation, deployment, and post-market monitoring. Learners explore device classification, safety and quality requirements, and the growing role of Artificial Intelligence in software-enabled devices. Case studies illustrate how innovation is balanced with patient safety and compliance.',
    outcomes: [
      'Describe the stages of the medical device lifecycle.',
      'Classify medical devices according to risk and intended use.',
      'Explain regulatory pathways, standards, and quality management requirements.',
      'Describe how AI and software are used in medical devices and diagnostics.',
      'Identify risk management, validation, and clinical evaluation requirements.',
      'Explain post-market surveillance and adverse event reporting.',
      'Evaluate ethical, safety, and data-privacy considerations in device innovation.'
    ],
    image: '/course-images/IMG6.jpg'
  },

  // Education
  {
    slug: 'ai-for-teachers',
    title: 'AI for Teachers',
    category: 'AI',
    duration: '40 hours',
    detailsReady: true,
    overview: 'This course empowers educators and academic practitioners to integrate Artificial Intelligence and Generative AI responsibly into teaching, curriculum design, assessment, and student engagement. Learners explore AI literacy fundamentals, prompt engineering for pedagogy, personalized learning pathways, automated rubric and quiz generation, and academic integrity strategies. Practical workshops guide educators in building AI-enhanced lesson plans and classroom workflows.',
    outcomes: [
      'Understand foundational AI and Generative AI concepts and their evolving role in education.',
      'Craft effective pedagogical prompts to generate lesson plans, differentiated learning materials, case studies, and formative assessments.',
      'Design personalized learning support and adaptive feedback mechanisms for diverse student needs.',
      'Streamline academic administrative tasks, rubric creation, and instructional content preparation using AI productivity tools.',
      'Evaluate AI-generated educational content for factual accuracy, age/level appropriateness, and pedagogical alignment.',
      'Establish classroom policies addressing academic integrity, plagiarism, citation, and ethical student use of AI.',
      'Foster critical AI literacy among learners while safeguarding student data privacy and mitigating algorithmic bias.'
    ],
    image: '/course-images/design-thinking.jpg'
  },
  {
    slug: 'ict-for-teaching-and-learning',
    title: 'ICT for Teaching and Learning',
    category: 'Design & Innovation',
    duration: '',
    detailsReady: true,
    overview: 'This course equips educators to integrate Information and Communication Technology effectively into teaching, assessment, and learner engagement. Learners explore digital tools, learning management systems, multimedia resources, and online collaboration, with attention to digital citizenship and inclusive practice. Hands-on workshops guide the design of technology-enhanced lessons.',
    outcomes: [
      'Explain the role of ICT in improving teaching and learning outcomes.',
      'Select digital tools and resources that align with learning objectives.',
      'Design technology-enhanced lessons using appropriate pedagogical frameworks.',
      'Use learning management systems and collaboration tools to organize and deliver instruction.',
      'Create and curate multimedia content for diverse learners.',
      'Apply digital assessment and feedback tools to monitor learner progress.',
      'Promote digital citizenship, online safety, and responsible technology use in the classroom.'
    ],
    image: '/course-images/IMG7.jpg'
  },

  // Tourism & Hospitality → Business & Finance
  {
    slug: 'strategic-management',
    title: 'Strategic Management',
    category: 'Business & Finance',
    duration: '',
    detailsReady: true,
    overview: 'This course introduces the concepts and tools used to set direction, make strategic choices, and achieve competitive advantage in organizations. Learners analyze internal and external environments, formulate and evaluate strategies, and plan implementation and control. Case studies from tourism and hospitality illustrate strategy in practice.',
    outcomes: [
      'Explain the strategic management process and its role in organizational success.',
      'Analyze the external environment using tools such as PESTEL and Porter\'s Five Forces.',
      'Assess internal resources, capabilities, and competitive advantage.',
      'Formulate corporate, business, and functional strategies.',
      'Evaluate strategic alternatives using structured criteria.',
      'Develop plans for strategy implementation, monitoring, and control.',
      'Apply strategic thinking to real cases in tourism and hospitality.'
    ],
    image: '/course-images/business-strategy.jpg'
  },
  {
    slug: 'quality-management',
    title: 'Quality Management',
    category: 'Business & Finance',
    duration: '',
    detailsReady: true,
    overview: 'This course covers the principles and practices used to deliver consistent quality in products and services. Learners explore quality standards, customer focus, process improvement tools, and service quality measurement. Applied exercises show how quality management strengthens guest satisfaction and operational performance in hospitality settings.',
    outcomes: [
      'Explain the principles and evolution of quality management.',
      'Describe quality standards and frameworks such as ISO 9001 and Total Quality Management.',
      'Measure service quality and customer satisfaction using appropriate methods.',
      'Apply tools such as process mapping, root-cause analysis, and control charts.',
      'Design continuous improvement initiatives using approaches such as PDCA.',
      'Develop quality policies, procedures, and performance indicators.',
      'Foster a quality-focused culture through leadership, training, and teamwork.'
    ],
    image: '/course-images/business-operations-and-process-improvement.jpg'
  },
  {
    slug: 'professional-development-and-applied-ethics',
    title: 'Professional Development & Applied Ethics',
    category: 'Business & Finance',
    duration: '',
    detailsReady: true,
    overview: 'This course supports learners in building the professional skills, mindset, and ethical judgment needed in the workplace. Learners explore career planning, communication, teamwork, and personal effectiveness, alongside ethical frameworks for responsible decision-making. Reflective activities and workplace scenarios connect professional growth with integrity.',
    outcomes: [
      'Assess personal strengths, interests, and career goals.',
      'Develop a professional development plan with measurable milestones.',
      'Communicate professionally in written, verbal, and digital formats.',
      'Collaborate effectively in diverse teams and service environments.',
      'Explain major ethical frameworks and their application to workplace decisions.',
      'Analyze ethical dilemmas and justify responsible courses of action.',
      'Demonstrate professionalism, accountability, and integrity in practice.'
    ],
    image: '/course-images/leadership-essentials.jpg'
  },
  {
    slug: 'front-office-operations',
    title: 'Front Office Operations',
    category: 'Business & Finance',
    duration: '',
    detailsReady: true,
    overview: 'This course introduces the functions and procedures of the hotel front office, the central point of guest contact and coordination. Learners explore reservations, check-in and check-out, guest services, room management, and billing, along with the use of property management systems. Role-play and simulations build confident, guest-focused service skills.',
    outcomes: [
      'Describe the organization and functions of the front office department.',
      'Process reservations, registrations, and room assignments accurately.',
      'Manage guest check-in, check-out, and account settlement procedures.',
      'Use property management systems to support front office operations.',
      'Handle guest requests, complaints, and special situations professionally.',
      'Coordinate with housekeeping, sales, and other departments.',
      'Apply security, privacy, and service-quality standards at the front desk.'
    ],
    image: '/course-images/customer-servicecore-concepts-methods.jpg'
  },
  {
    slug: 'entrepreneurship',
    title: 'Entrepreneurship',
    category: 'Business & Finance',
    duration: '',
    detailsReady: true,
    overview: 'This course introduces learners to the mindset, skills, and processes involved in starting and growing a business. Learners explore opportunity identification, business model design, market research, financial planning, and venture launch. Practical projects guide learners in developing a viable business concept, with applications in tourism and hospitality.',
    outcomes: [
      'Explain the entrepreneurial mindset and the characteristics of successful entrepreneurs.',
      'Identify and evaluate business opportunities and customer needs.',
      'Develop a business model and value proposition.',
      'Conduct basic market research and competitor analysis.',
      'Prepare startup budgets, pricing strategies, and simple financial projections.',
      'Outline marketing, operations, and legal requirements for a new venture.',
      'Present a clear business plan or pitch to stakeholders.'
    ],
    image: '/course-images/business-planning-and-analysis.jpg'
  }

].map(withCourseDetails)
