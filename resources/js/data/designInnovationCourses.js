/**
 * Design & Innovation / Marketing & Design microcredentials (titles only for now).
 * Shown in the Available courses catalog under Design & Innovation.
 */

import { withCourseDetails } from './courseDetails'

export const DESIGN_INNOVATION_COURSES = [
  {
    slug: 'foundations-of-digital-marketing-i',
    title: 'Foundations of Digital Marketing - I',
    category: 'Design & Innovation',
    duration: '',
    detailsReady: true,
    overview: 'This course introduces the core concepts of digital marketing and how organizations reach and engage customers online. Learners explore the digital marketing landscape, customer journeys, websites, search engine optimization, and content marketing. Hands-on activities help learners plan and begin executing foundational digital campaigns.',
    outcomes: [
      'Explain the key channels and components of digital marketing.',
      'Describe customer behavior and the online customer journey.',
      'Define marketing goals, target audiences, and key performance indicators.',
      'Apply search engine optimization fundamentals to improve online visibility.',
      'Plan and create content that attracts and engages an audience.',
      'Describe the role of websites and landing pages in conversion.',
      'Use basic analytics to measure and interpret marketing results.'
    ],
    image: '/course-images/corporate-marketing.jpg'
  },
  {
    slug: 'foundations-of-digital-marketing-ii',
    title: 'Foundations of Digital Marketing - II',
    category: 'Design & Innovation',
    duration: '',
    detailsReady: true,
    overview: 'This course builds on the foundations of digital marketing with a focus on paid, owned, and earned channels and performance optimization. Learners explore email marketing, paid search and display advertising, social media promotion, and conversion optimization. The course emphasizes data-driven decisions and integrated campaign planning.',
    outcomes: [
      'Plan and segment email marketing campaigns for different audiences.',
      'Explain how paid search and display advertising work and how budgets are managed.',
      'Integrate social media and influencer activity into a marketing mix.',
      'Apply conversion rate optimization techniques and A/B testing.',
      'Track campaign performance using analytics dashboards and metrics.',
      'Allocate marketing budgets and evaluate return on investment.',
      'Design an integrated digital marketing campaign aligned to business goals.'
    ],
    image: '/course-images/product-marketing.jpg'
  },
  {
    slug: 'introduction-to-social-media-marketing',
    title: 'Introduction to Social Media Marketing',
    category: 'Design & Innovation',
    duration: '',
    detailsReady: true,
    overview: 'This course introduces learners to how brands use social media platforms to build awareness, community, and customer relationships. Learners explore platform features, audience targeting, content formats, and engagement strategies. Practical exercises guide learners in planning and launching a basic social media presence.',
    outcomes: [
      'Describe the major social media platforms and their audiences.',
      'Set social media objectives that support overall marketing goals.',
      'Develop content ideas and formats suited to different platforms.',
      'Create a simple content calendar and posting plan.',
      'Apply strategies to grow engagement and community.',
      'Measure performance using basic social media metrics.',
      'Follow ethical, legal, and brand-safety practices on social platforms.'
    ],
    image: '/course-images/IMG8.jpg'
  },
  {
    slug: 'social-media-management',
    title: 'Social Media Management',
    category: 'Design & Innovation',
    duration: '',
    detailsReady: true,
    overview: 'This course focuses on the day-to-day management of social media accounts and communities for organizations. Learners explore content planning and scheduling, community engagement, reputation and crisis handling, social advertising, and performance reporting. Real-world scenarios build the skills to run an effective, consistent social media presence.',
    outcomes: [
      'Develop and manage a social media strategy and content calendar.',
      'Use scheduling and management tools to streamline publishing.',
      'Engage with followers and moderate communities professionally.',
      'Respond to feedback, negative comments, and social media crises.',
      'Plan and monitor social advertising campaigns.',
      'Analyze performance data and prepare clear reports for stakeholders.',
      'Maintain brand voice, compliance, and data-privacy standards.'
    ],
    image: '/course-images/IMG9.jpg'
  },
  {
    slug: 'advertising-and-campaign-management',
    title: 'Advertising and Campaign Management',
    category: 'Design & Innovation',
    duration: '',
    detailsReady: true,
    overview: 'This course explores how advertising campaigns are planned, executed, and evaluated across traditional and digital media. Learners examine audience research, creative strategy, media planning, budgeting, and campaign measurement. Project-based work guides learners in developing a complete campaign from brief to evaluation.',
    outcomes: [
      'Explain the role of advertising within the marketing mix.',
      'Interpret a creative brief and define campaign objectives and audiences.',
      'Develop a creative concept and message strategy.',
      'Select media channels and prepare a media plan and budget.',
      'Coordinate campaign execution, timelines, and stakeholders.',
      'Measure campaign effectiveness and return on advertising spend.',
      'Apply ethical advertising and regulatory standards.'
    ],
    image: '/course-images/IMG10.jpg'
  },
  {
    slug: 'design-thinking-overview',
    title: 'Design Thinking Overview',
    category: 'Design & Innovation',
    duration: '',
    detailsReady: true,
    overview: 'This course provides an introduction to design thinking as a human-centered approach to solving problems and creating innovative solutions. Learners practice empathizing with users, defining problems, generating ideas, prototyping, and testing. Collaborative workshops build confidence in applying the process to real challenges.',
    outcomes: [
      'Explain the principles and stages of the design thinking process.',
      'Conduct user interviews and observations to build empathy.',
      'Frame clear problem statements and opportunity areas.',
      'Generate and select ideas using structured brainstorming techniques.',
      'Build low-fidelity prototypes to communicate concepts.',
      'Test solutions with users and refine them based on feedback.',
      'Apply design thinking in teams to address real-world challenges.'
    ],
    image: '/course-images/design-thinking.jpg'
  },
  {
    slug: 'user-experience-research-and-design',
    title: 'User Experience Research and Design',
    category: 'Design & Innovation',
    duration: '',
    detailsReady: true,
    overview: 'This course introduces the practices of user experience (UX) research and design used to create useful, usable, and engaging digital products. Learners explore user research methods, personas, user journeys, wireframing, prototyping, and usability testing. Hands-on projects take learners from understanding users to validating design solutions.',
    outcomes: [
      'Explain the principles and value of user-centered design.',
      'Plan and conduct user research using interviews, surveys, and observation.',
      'Synthesize findings into personas, journey maps, and requirements.',
      'Apply usability and accessibility principles to interface design.',
      'Create wireframes and interactive prototypes.',
      'Plan and run usability tests and interpret the results.',
      'Iterate designs and communicate decisions to stakeholders.'
    ],
    image: '/course-images/IMG11.jpg'
  },
  {
    slug: 'graphic-design',
    title: 'Graphic Design',
    category: 'Design & Innovation',
    duration: '',
    detailsReady: true,
    overview: 'This course introduces learners to the principles, tools, and workflows of graphic design. Learners explore layout, color, typography, imagery, and branding while creating visual materials for print and digital use. Practical design projects build a foundation for producing clear, professional, and visually effective work.',
    outcomes: [
      'Explain the core elements and principles of graphic design.',
      'Apply color theory and typography to communicate effectively.',
      'Use layout and composition techniques to organize visual information.',
      'Work with raster and vector graphics in design software.',
      'Develop basic brand identity elements such as logos and style guides.',
      'Prepare designs for print and digital delivery.',
      'Critique and refine designs based on feedback and design standards.'
    ],
    image: '/course-images/IMG12.jpg'
  },
  {
    slug: 'graphic-design-elements-for-non-designers',
    title: 'Graphic Design Elements for Non-Designers',
    category: 'Design & Innovation',
    duration: '',
    detailsReady: true,
    overview: 'This course helps professionals without a design background create clear and polished visual content. Learners are introduced to essential design principles, simple layout techniques, and accessible design tools for presentations, social posts, and documents. Practical exercises focus on quick, effective improvements that anyone can apply.',
    outcomes: [
      'Identify the basic elements of design: line, shape, color, space, and typography.',
      'Apply balance, contrast, alignment, and hierarchy to simple layouts.',
      'Choose effective color palettes and fonts for different audiences.',
      'Use beginner-friendly tools to create presentations, graphics, and infographics.',
      'Select and edit images appropriately and respect copyright.',
      'Create visuals that are consistent with a brand or organizational style.',
      'Evaluate and improve the clarity and accessibility of visual content.'
    ],
    image: '/course-images/IMG13.jpg'
  },
  {
    slug: 'multimedia-content-creation',
    title: 'Multimedia Content Creation',
    category: 'Design & Innovation',
    duration: '',
    detailsReady: true,
    overview: 'This course introduces the planning and production of multimedia content that combines text, images, audio, and video. Learners explore storytelling, content planning, basic production workflows, and editing tools. Hands-on projects guide learners in producing engaging content for websites, social media, and learning materials.',
    outcomes: [
      'Explain the types of multimedia and how they communicate messages.',
      'Plan content using storyboards, scripts, and production schedules.',
      'Capture and edit images and audio using common tools.',
      'Combine media elements into cohesive digital presentations and stories.',
      'Optimize multimedia files for different platforms and devices.',
      'Apply accessibility and copyright practices to multimedia projects.',
      'Evaluate content effectiveness and refine it using audience feedback.'
    ],
    image: '/course-images/customer-success.jpg'
  },
  {
    slug: 'video-content-development',
    title: 'Video Content Development',
    category: 'Design & Innovation',
    duration: '',
    detailsReady: true,
    overview: 'This course covers the end-to-end process of developing video content, from concept to final delivery. Learners explore scripting, storyboarding, shooting techniques, lighting, sound, and editing. Practical projects result in short, polished videos suited to marketing, education, and social media.',
    outcomes: [
      'Define video objectives, audiences, and key messages.',
      'Write scripts and create storyboards and shot lists.',
      'Apply basic camera, framing, lighting, and audio techniques.',
      'Edit footage using video editing software, including cuts, transitions, and titles.',
      'Add music, graphics, captions, and effects effectively.',
      'Export and publish videos in formats suited to different platforms.',
      'Follow copyright, consent, and accessibility best practices.'
    ],
    image: '/course-images/business-skills.jpg'
  }
].map(withCourseDetails)
