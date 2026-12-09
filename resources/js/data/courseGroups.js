/**
 * Area 51 catalog filters. Every course is assigned to exactly one of the
 * Browse-by-Category groups below (never multi-tagged).
 */

export const SKILLSOFT_CATEGORIES = [
  'AI',
  'Data & Analytics',
  'Development',
  'DevOps & Cloud',
  'Cybersecurity',
  'Business & Finance',
  'Design & Innovation'
]

/** @deprecated Use SKILLSOFT_CATEGORIES — kept for older callers. */
export const PROGRAM_GROUPS = [...SKILLSOFT_CATEGORIES]

/**
 * Explicit single-category placement by slug. Anything not listed falls through
 * to title heuristics, then to a legacy-category remap.
 */
const CATEGORY_BY_SLUG = {
  // AI
  'artificial-intelligence': 'AI',
  'ai-data-science': 'AI',
  'introduction-to-generative-ai': 'AI',
  'machine-learning': 'AI',
  'data-structures-and-algorithms-for-ai': 'AI',
  'generative-ai-and-prompt-engineering-essentials': 'AI',
  'nlp-llms': 'AI',
  'prompt-engineering': 'AI',
  'deep-learning': 'AI',
  'generative-ai': 'AI',
  'ml-operations': 'AI',
  'low-code-ml': 'AI',
  'prompt-engineering-developers': 'AI',
  'ai-architect': 'AI',
  'ai-for-finance-professionals': 'AI',
  'ai-for-project-management': 'AI',
  'ai-for-teachers': 'AI',
  'ai-in-the-healthcare-industry-transforming-care-delivery': 'AI',
  'introduction-to-generative-ai-in-healthcare': 'AI',
  'ai-ethics-in-healthcare': 'AI',
  'medical-devices-innovation-ai-and-regulatory-practice': 'AI',

  // Data & Analytics
  'ai-data-analytics-bi': 'Data & Analytics',
  'data-science': 'Data & Analytics',
  'data-analysis-r': 'Data & Analytics',
  'mastering-power-bi': 'Data & Analytics',
  'data-analytics-specialist': 'Data & Analytics',
  'predictive-analytics': 'Data & Analytics',
  'data-analytics-and-ai-for-law-enforcement': 'Data & Analytics',

  // Development
  'ai-programmers': 'Development',
  'ai-software-engineers': 'Development',
  'c-programming': 'Development',
  'c-programming-2': 'Development',
  'c-programming-proficiency': 'Development',
  'python-programming': 'Development',
  'python-for-web-development': 'Development',
  'full-stack-development': 'Development',
  'operating-systems': 'Development',
  'javascript-novice-to-professional': 'Development',
  'learn-java': 'Development',
  'python-novice-to-python-apprentice': 'Development',
  'learn-c': 'Development',
  'mobile-development-with-android': 'Development',
  'software-testing-and-software-testing-automation': 'Development',
  'software-testing-and-automation': 'Development',
  'virtual-reality': 'Development',
  'mobile-development': 'Development',
  'scripting-languages': 'Development',
  'android-development-with-kotlin': 'Development',
  'ios-development-with-swift': 'Development',
  'agile-methodology': 'Development',
  'build-chatbot-python': 'Development',
  'python': 'Development',
  'automated-testing': 'Development',
  'vr-ar-game-development': 'Development',
  'data-structures-in-c': 'Development',
  'python-for-data-structures': 'Development',
  'blockchain-technology': 'Development',

  // DevOps & Cloud
  'ai-devops': 'DevOps & Cloud',
  'wireless-networking-basics': 'DevOps & Cloud',
  'devops-basics': 'DevOps & Cloud',
  'devops': 'DevOps & Cloud',
  'cloud-computing': 'DevOps & Cloud',
  'cloud-data': 'DevOps & Cloud',
  'cloud-administration': 'DevOps & Cloud',
  'cloud-infrastructure': 'DevOps & Cloud',
  'cloud-security': 'DevOps & Cloud',
  'genai-cloud-odyssey': 'DevOps & Cloud',
  'digital-health-transformation': 'DevOps & Cloud',

  // Cybersecurity
  'cybersecurity': 'Cybersecurity',
  'cyber-security': 'Cybersecurity',
  'cyber-defense-forensics': 'Cybersecurity',
  'offensive-security-ethical-hacking': 'Cybersecurity',
  'introduction-to-criminology': 'Cybersecurity',
  'cybercrime': 'Cybersecurity',
  'digital-forensics': 'Cybersecurity',
  'criminal-investigation': 'Cybersecurity',
  'forensic-science': 'Cybersecurity',
  'criminal-law-intelligence': 'Cybersecurity',
  'healthcare-cybersecurity-and-data-privacy': 'Cybersecurity',

  // Business & Finance
  'banking-and-finance': 'Business & Finance',
  'business-skills': 'Business & Finance',
  'fintech': 'Business & Finance',
  'business-operations-and-process-improvement': 'Business & Finance',
  'corporate-communications': 'Business & Finance',
  'corporate-marketing': 'Business & Finance',
  'customer-success': 'Business & Finance',
  'selling-skills': 'Business & Finance',
  'product-marketing': 'Business & Finance',
  'business-strategy': 'Business & Finance',
  'leadership-essentials': 'Business & Finance',
  'management-essentials': 'Business & Finance',
  'team-management': 'Business & Finance',
  'business-ethics': 'Business & Finance',
  'human-resource-management': 'Business & Finance',
  'project-management-fundamentals': 'Business & Finance',
  'project-management-methods': 'Business & Finance',
  'software-process-and-project-management': 'Business & Finance',
  'business-planning-and-analysis': 'Business & Finance',
  'leadership-by-mit-sloan': 'Business & Finance',
  'leading-your-team-with-mit-sloan': 'Business & Finance',
  'customer-service-core-concepts-and-methods': 'Business & Finance',
  'healthcare-industry-overview': 'Business & Finance',
  'strategic-management': 'Business & Finance',
  'quality-management': 'Business & Finance',
  'professional-development-and-applied-ethics': 'Business & Finance',
  'front-office-operations': 'Business & Finance',
  'entrepreneurship': 'Business & Finance',

  // Design & Innovation
  'design-thinking': 'Design & Innovation',
  'design-thinking-overview': 'Design & Innovation',
  'foundations-of-digital-marketing-i': 'Design & Innovation',
  'foundations-of-digital-marketing-ii': 'Design & Innovation',
  'introduction-to-social-media-marketing': 'Design & Innovation',
  'social-media-management': 'Design & Innovation',
  'advertising-and-campaign-management': 'Design & Innovation',
  'user-experience-research-and-design': 'Design & Innovation',
  'graphic-design': 'Design & Innovation',
  'graphic-design-elements-for-non-designers': 'Design & Innovation',
  'multimedia-content-creation': 'Design & Innovation',
  'video-content-development': 'Design & Innovation',
  'ict-for-teaching-and-learning': 'Design & Innovation'
}

const LEGACY_CATEGORY_MAP = {
  'Business & Leadership': 'Business & Finance',
  Criminology: 'Cybersecurity',
  Nursing: 'AI',
  Education: 'AI',
  'Tourism & Hospitality': 'Business & Finance'
}

function normalizeTitle(title = '') {
  return title
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

function categoryFromTitle(title = '') {
  const t = normalizeTitle(title)

  if (
    t.includes('cyber') ||
    t.includes('forensic') ||
    t.includes('ethical hacking') ||
    t.includes('criminology') ||
    t.includes('criminal') ||
    t.includes('offense') ||
    t.includes('offensive security')
  ) {
    return 'Cybersecurity'
  }

  if (
    t.includes('devops') ||
    t.includes('cloud') ||
    (t.includes('networking') && !t.includes('neural'))
  ) {
    return 'DevOps & Cloud'
  }

  if (
    t.includes('data analytics') ||
    t.includes('data analysis') ||
    t.includes('data science') ||
    t.includes('power bi') ||
    t.includes('predictive analytics') ||
    t.includes('business intelligence')
  ) {
    return 'Data & Analytics'
  }

  if (
    t.includes('design thinking') ||
    t.includes('graphic design') ||
    t.includes('user experience') ||
    t.includes('ux ') ||
    t.includes('multimedia') ||
    t.includes('video content') ||
    t.includes('digital marketing') ||
    t.includes('social media') ||
    t.includes('advertising')
  ) {
    return 'Design & Innovation'
  }

  if (
    t.includes('fintech') ||
    t.includes('finance') ||
    t.includes('banking') ||
    t.includes('business') ||
    t.includes('leadership') ||
    t.includes('management') ||
    t.includes('marketing') ||
    t.includes('customer') ||
    t.includes('selling') ||
    t.includes('project management') ||
    t.includes('entrepreneur') ||
    t.includes('hospitality') ||
    t.includes('front office')
  ) {
    return 'Business & Finance'
  }

  if (
    t.includes('generative ai') ||
    t.includes('machine learning') ||
    t.includes('deep learning') ||
    t.includes('prompt engineering') ||
    t.includes('nlp') ||
    t.includes('llm') ||
    t.startsWith('ai ') ||
    t.includes(' artificial intelligence') ||
    t === 'artificial intelligence'
  ) {
    // Developer-facing AI tracks stay in Development.
    if (t.includes('programmer') || t.includes('software engineer')) {
      return 'Development'
    }
    return 'AI'
  }

  return 'Development'
}

/**
 * Resolve exactly one Browse-by-Category group for a course.
 */
export function assignProgramGroup(course) {
  if (course?.slug && CATEGORY_BY_SLUG[course.slug]) {
    return CATEGORY_BY_SLUG[course.slug]
  }

  const raw = course?.category
  if (raw && SKILLSOFT_CATEGORIES.includes(raw)) {
    // Still allow title-based corrections for known mis-tags.
    if (course?.slug && CATEGORY_BY_SLUG[course.slug]) {
      return CATEGORY_BY_SLUG[course.slug]
    }
    // Prefer explicit title heuristics when legacy tag was too broad (e.g. all AI-*).
    const fromTitle = categoryFromTitle(course?.title)
    if (
      raw === 'AI' &&
      fromTitle !== 'AI' &&
      /ai for (devops|programmers|software)/i.test(course?.title || '')
    ) {
      return fromTitle
    }
    if (raw === 'Development' && /design thinking/i.test(course?.title || '')) {
      return 'Design & Innovation'
    }
    if (raw === 'Development' && /^artificial intelligence$/i.test(course?.title || '')) {
      return 'AI'
    }
    if (raw === 'AI' && /data analytics|business intelligence/i.test(course?.title || '')) {
      return 'Data & Analytics'
    }
    return raw
  }

  if (raw && LEGACY_CATEGORY_MAP[raw]) {
    // Prefer title heuristics for department remaps that are too coarse.
    if (raw === 'Nursing' || raw === 'Education' || raw === 'Criminology') {
      return categoryFromTitle(course?.title) || LEGACY_CATEGORY_MAP[raw]
    }
    return LEGACY_CATEGORY_MAP[raw]
  }

  return categoryFromTitle(course?.title)
}

/** @deprecated Multi-tag grouping is removed; returns a single category. */
export function assignProgramGroups(course) {
  return [assignProgramGroup(course)]
}

/** Attach exactly one category. No multi-tag `categories` list. */
export function withProgramGroup(course) {
  const category = assignProgramGroup(course)
  const { categories: _unused, ...rest } = course || {}
  return { ...rest, category }
}

export function courseMatchesGroup(course, group) {
  if (!group || group === 'All') return true
  // Strict single-category match only — never multi-tag includes().
  return assignProgramGroup(course) === group
}
