const chatLog = document.getElementById('chat-log');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const startAssessmentBtn = document.getElementById('start-assessment');
const quizContainer = document.getElementById('quiz-container');
const quizResult = document.getElementById('quiz-result');
const quizFeedback = document.getElementById('quiz-feedback');
const restartQuizBtn = document.getElementById('restart-quiz');
const directoryFilter = document.getElementById('directory-filter');
const directoryList = document.getElementById('directory-list');
const tabButtons = Array.from(document.querySelectorAll('.tab-button'));
const tabPanels = Array.from(document.querySelectorAll('.tab-panel'));
const vendorTableBody = document.getElementById('vendor-table');
const sortTriggers = Array.from(document.querySelectorAll('.sort-trigger'));
const currentYearEl = document.getElementById('current-year');
const downloadSrsLink = document.getElementById('download-srs');
const moodSummaryLabel = document.getElementById('mood-summary-label');

const providerDirectory = [
  {
    name: 'Calm Minds Therapy Collective',
    specialization: 'therapy',
    location: 'Kolkata, India',
    description: 'Licensed counsellors specialising in CBT, adolescent support, and grief recovery.',
    url: 'https://www.psychologytoday.com',
    keywords: ['kolkata', 'india', 'therapy', 'counsellor', 'counseling'],
    availability: 'Virtual & on-site | Wait time: 24-48 hrs',
  },
  {
    name: 'MindSpring Psychiatry',
    specialization: 'psychiatry',
    location: 'Bengaluru, India',
    description: 'Medication management, telepsychiatry consults, and collaborative care plans.',
    url: 'https://mindful.org',
    keywords: ['psychiatry', 'bengaluru', 'bangalore', 'medication', 'psychiatrist'],
    availability: 'Telehealth slots | Wait time: under 72 hrs',
  },
  {
    name: 'SereneWave Digital Wellness',
    specialization: 'telehealth',
    location: 'Remote-first (South Asia focus)',
    description: 'Integrated telehealth platform delivering guided programs and live group sessions.',
    url: 'https://calm.com',
    keywords: ['telehealth', 'remote', 'digital', 'virtual', 'platform'],
    availability: 'App-based | On-demand & scheduled support',
  },
  {
    name: 'North Star Family Clinic',
    specialization: 'therapy',
    location: 'Toronto, Canada',
    description: 'Family therapy, perinatal care, and trauma-informed workshops for diverse communities.',
    url: 'https://www.camh.ca',
    keywords: ['toronto', 'family', 'clinic', 'perinatal', 'canada'],
    availability: 'Hybrid care | Wait time: 1 week',
  },
];

const vendorData = [
  {
    name: 'WellNest Cloud',
    focus: 'Managed mental health SaaS',
    compliance: 'HIPAA, GDPR ready',
    cost: 'Mid-tier',
  },
  {
    name: 'HealBridge',
    focus: 'Teletherapy infrastructure',
    compliance: 'HIPAA, DPDPA roadmapped',
    cost: 'Premium',
  },
  {
    name: 'MindMesh',
    focus: 'Analytics & engagement',
    compliance: 'GDPR native',
    cost: 'Entry',
  },
  {
    name: 'CarePulse',
    focus: 'Remote monitoring',
    compliance: 'HIPAA certified',
    cost: 'Mid-tier',
  },
];

const quizQuestions = [
  {
    id: 'q1',
    prompt: 'How would you describe your current sleep quality?',
    options: [
      { label: 'Restful and consistent', value: 5 },
      { label: 'Mostly okay with minor disruptions', value: 4 },
      { label: 'Light sleep or irregular patterns', value: 3 },
      { label: 'Frequently restless or waking up', value: 2 },
      { label: 'Hardly sleeping at all', value: 1 },
    ],
  },
  {
    id: 'q2',
    prompt: 'When facing challenges today, how resilient did you feel?',
    options: [
      { label: 'Confident and adaptable', value: 5 },
      { label: 'Mostly steady with brief dips', value: 4 },
      { label: 'Neutral or unsure', value: 3 },
      { label: 'A bit overwhelmed', value: 2 },
      { label: 'Completely drained', value: 1 },
    ],
  },
  {
    id: 'q3',
    prompt: 'How connected have you felt to others recently?',
    options: [
      { label: 'Deeply connected and supported', value: 5 },
      { label: 'Generally supported', value: 4 },
      { label: 'Somewhat neutral', value: 3 },
      { label: 'A little distant', value: 2 },
      { label: 'Isolated or unseen', value: 1 },
    ],
  },
  {
    id: 'q4',
    prompt: 'Which statement matches your daily routines?',
    options: [
      { label: 'Balanced with mindful pauses', value: 5 },
      { label: 'Fairly balanced', value: 4 },
      { label: 'Occasionally mindful', value: 3 },
      { label: 'Often rushed', value: 2 },
      { label: 'Chaotic or absent', value: 1 },
    ],
  },
  {
    id: 'q5',
    prompt: 'How energised do you feel about the upcoming week?',
    options: [
      { label: 'Excited and purposeful', value: 5 },
      { label: 'Looking forward to it', value: 4 },
      { label: 'Open but uncertain', value: 3 },
      { label: 'A bit apprehensive', value: 2 },
      { label: 'Very anxious or hesitant', value: 1 },
    ],
  },
];

const moodProfiles = {
  grounded: {
    label: 'Grounding Recommended',
    description: 'Your responses suggest you may benefit from grounding rituals—gentle breathing, journaling, or connecting with a supportive voice.',
    dataset: [40, 38, 35],
  },
  balanced: {
    label: 'Balanced',
    description: 'You are holding steady. Continue nurturing mindful routines, keep checking in with yourself, and celebrate the small wins.',
    dataset: [65, 60, 62],
  },
  energized: {
    label: 'Energised',
    description: 'You are radiating momentum. Channel this energy toward meaningful actions, while keeping rest and reflection in the mix.',
    dataset: [82, 77, 80],
  },
};

const moodGuidance = {
  grounded: {
    headline: 'Grounding Recommended',
    affirmations: [
      'Let’s anchor the present moment—small breaths, gentle stretches, and compassionate check-ins can soften intensity.',
      'Consider reaching out to a trusted voice or scheduling a micro-break to reset your rhythm.',
    ],
    actions: [
      'Try a 5-sense grounding pattern and write down one bright moment from today.',
      'Explore calm-focused providers nearby who specialise in emotional regulation support.',
    ],
  },
  balanced: {
    headline: 'Balanced Momentum',
    affirmations: [
      'You’re holding steady—celebrate the pockets of steadiness that keep you moving.',
      'Consistency is a quiet strength; keep honouring what nourishes you.',
    ],
    actions: [
      'Schedule a mindful pause tomorrow to maintain your baseline.',
      'Check out holistic wellness workshops that pair breathwork with community spaces.',
    ],
  },
  energized: {
    headline: 'Energised Expansion',
    affirmations: [
      'Your energy is magnetic—remember to channel it toward meaningful micro-goals.',
      'Share the momentum with your support circle to keep inspiration flowing.',
    ],
    actions: [
      'Map out a creative ritual for the upcoming week and include moments of rest.',
      'Explore advanced coaching or innovation labs that help sustain your drive.',
    ],
  },
};

const chatIntents = [
  {
    keywords: ['stress', 'stressed', 'overwhelmed', 'anxious', 'anxiety'],
    response: () =>
      generateNarrative({
        tone: 'grounding',
        focus: 'stress relief',
        content:
          'I hear that things feel heavy. Consider a quick box-breathing cycle (inhale 4, hold 4, exhale 6) and honour breaks that soothe your system.',
      }),
  },
  {
    keywords: ['depress', 'depressed', 'depression', 'sad', 'down', 'low', 'hopeless'],
    response: () =>
      generateNarrative({
        tone: 'grounding',
        focus: 'low mood',
        content:
          'Moments of low mood can feel deeply personal. Try anchoring yourself with a gentle check-in—breathing, journaling, or speaking with someone you trust can create room to breathe.',
      }),
  },
  {
    keywords: ['sleep', 'insomnia', 'tired'],
    response: () =>
      generateNarrative({
        tone: 'soothing',
        focus: 'sleep hygiene',
        content:
          'Sleep rhythms can shift under pressure. Dim the lights, lean into gentle stretches, and invite a tech-free wind-down to invite rest.',
      }),
  },
  {
    keywords: ['quiz', 'assessment'],
    response: () =>
      generateNarrative({
        tone: 'uplifting',
        focus: 'self-reflection',
        content:
          'The Mood Reflection Quiz offers a quick snapshot—five questions designed for awareness, not diagnosis. Scroll to the Assessment section whenever you are ready.',
      }),
  },
  {
    keywords: ['compliance', 'hipaa', 'gdpr', 'dpdpa', 'privacy'],
    response: () =>
      generateNarrative({
        tone: 'assured',
        focus: 'compliance',
        content:
          'Our Compliance Strategy Visualization tab outlines how MindWell prototypes safeguards across HIPAA, GDPR, and India’s DPDPA—ideal for stakeholders evaluating readiness.',
      }),
  },
  {
    keywords: ['breakup', 'heartbreak', 'girlfriend', 'boyfriend', 'relationship', 'left me', 'separated'],
    response: () =>
      generateNarrative({
        tone: 'soothing',
        focus: 'relationship healing',
        content:
          'Relationship shifts can stir deep feelings. Consider honouring the memories, allowing space for grief, and leaning on supportive routines while you process the change.',
      }),
  },
];

const conversationalPalette = {
  grounding: ['steady', 'calming', 'gentle', 'anchored'],
  soothing: ['soft', 'restful', 'tranquil', 'easeful'],
  uplifting: ['bright', 'hopeful', 'encouraging', 'expansive'],
  assured: ['clear', 'confident', 'trust-led', 'aligned'],
  explorative: ['curious', 'insightful', 'thoughtful', 'reflective'],
};

const srsContent = `Software Requirements Specification (SRS)
MindWell Platform: An Interactive Digital Mental Health Blueprint
Version 1.0

Prepared by: Aniket Chowdhury
Github username: AbyssalCoder
Date: August 2025

1. Introduction
1.1 Purpose
This SRS describes the requirements for the MindWell Platform, a web-based interactive digital mental health system prototype. The platform is designed to:
- Provide an AI-powered conversational assistant.
- Offer a non-clinical self-assessment quiz.
- Present a professional directory with booking integration.
- Support compliance with global data protection regulations.
- Visualize the user journey for clarity and engagement.

1.2 Document Conventions
Requirements are labeled as REQ-#. Priorities are defined as High, Medium, or Low.
1.3 Intended Audience
Developers, Project Managers, Designers, Stakeholders/Clients. Developers use it for implementation, managers for scope, designers for UI/UX, and stakeholders for understanding the platform's purpose.
1.4 Product Scope
MindWell Platform is a conceptual interactive blueprint for a digital-first mental health service. It is not a replacement for professional healthcare but serves as an educational, awareness, and demonstration tool.
1.5 References
- IEEE SRS Template
- MindWell Platform Website: https://abyssalcoder.github.io/AbyssalCoder
- Libraries: Tailwind CSS, Chart.js, Vanilla JS

2. Overall Description
2.1 Product Perspective
Single-page application built with HTML, Tailwind CSS, and JavaScript. Prototype only.
2.2 Product Functions
- AI Assistant
- Assessment Quiz
- Professional Directory
- Compliance visualization
- Vendor Comparison
- User Journey visualization
2.3 User Classes and Characteristics
General Users, Healthcare Stakeholders, Researchers/Students.
2.4 Operating Environment
Browsers: Chrome, Firefox, Edge, Safari. Dependencies: TailwindCSS, Chart.js, Vanilla JS.
2.5 Design and Implementation Constraints
No backend integration. Static site only. Compliance simulated.
2.6 User Documentation
Online help (tooltips, disclaimers). Explanatory text in UI.
2.7 Assumptions and Dependencies
Users have internet access. Future versions may integrate APIs.

3. External Interface Requirements
3.1 User Interfaces
Navigation bar, Chat window, Quiz interface, Compliance tabs, Vendor table, Flowchart.
3.2 Hardware Interfaces
Standard user devices (PC, laptop, tablet, mobile).
3.3 Software Interfaces
Standalone prototype, no external database.
3.4 Communications Interfaces
Runs locally in browser. Redirects to Google search when required.

4. System Features
AI Conversational Assistant
Priority: High
REQ-1: Display chat bubbles.
REQ-2: Respond with hospital details if available.
REQ-3: Default to web search if unknown query.

Assessment Quiz
Priority: Medium
REQ-4: Provide 5 multiple-choice questions.
REQ-5: Calculate mood snapshot.
REQ-6: Allow restart.

Professional Directory
Priority: Medium
REQ-7: Display provider recommendations.
REQ-8: Provide external hospital link.

Compliance Strategy Visualization
Priority: High
REQ-9: Show compliance info per tab (HIPAA, GDPR, DPDPA).

Vendor Comparison Table
Priority: Low
REQ-10: Allow sorting of vendors.

User Journey Flowchart
Priority: Medium
REQ-11: Animate steps on hover.

5. Other Nonfunctional Requirements
5.1 Performance Requirements
Load within 3 seconds on broadband. Handle up to 100 users (static hosting).
5.2 Safety Requirements
Show disclaimers. Prevent misinterpretation as clinical advice.
5.3 Security Requirements
No personal data stored. Local-only execution.
5.4 Software Quality Attributes
Usability, Maintainability, Portability, Cross-browser compatibility.
5.5 Business Rules
AI cannot provide diagnoses. Quiz is non-diagnostic.

6. Other Requirements
Future API integrations. Expand compliance coverage.

Appendix A: Glossary
HIPAA – Health Insurance Portability and Accountability Act
GDPR – General Data Protection Regulation
DPDPA – Digital Personal Data Protection Act
`;

const ctx = document.getElementById('mood-chart').getContext('2d');
const moodChart = new Chart(ctx, {
  type: 'radar',
  data: {
    labels: ['Calm', 'Focus', 'Energy'],
    datasets: [
      {
        label: 'Wellness Pulse',
        data: moodProfiles.balanced.dataset,
        backgroundColor: 'rgba(59, 130, 246, 0.15)',
        borderColor: 'rgba(59, 130, 246, 0.7)',
        pointBackgroundColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 2,
      },
    ],
  },
  options: {
    responsive: true,
    scales: {
      r: {
        suggestedMin: 0,
        suggestedMax: 100,
        angleLines: { color: 'rgba(148, 163, 184, 0.2)' },
        grid: { color: 'rgba(148, 163, 184, 0.2)' },
        ticks: { display: false },
        pointLabels: {
          font: {
            size: 12,
            family: 'Inter, system-ui, sans-serif',
          },
          color: 'rgb(71, 85, 105)',
        },
      },
    },
    plugins: {
      legend: { display: false },
    },
  },
});

function renderDirectory(filter) {
  directoryList.innerHTML = '';
  const filtered = providerDirectory.filter((provider) =>
    filter === 'all' ? true : provider.specialization === filter,
  );

  filtered.forEach((provider) => {
    const card = document.createElement('article');
    card.className = 'rounded-3xl border border-slate-200 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg';
    card.innerHTML = `
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 class="text-lg font-semibold text-slate-900">${provider.name}</h3>
          <p class="mt-1 text-sm text-slate-500">${provider.location}</p>
        </div>
        <span class="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-600">${provider.specialization}</span>
      </div>
      <p class="mt-4 text-sm text-slate-600">${provider.description}</p>
      <div class="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-500">
        <span class="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1"><span class="inline-block h-2 w-2 rounded-full bg-emerald-400"></span>${provider.availability}</span>
        <a href="${provider.url}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded-full bg-blue-500 px-3 py-1 text-white shadow hover:bg-blue-600">Visit site</a>
      </div>
    `;
    card.dataset.provider = provider.name;
    card.dataset.region = provider.keywords.join(',');
    directoryList.appendChild(card);
  });

  if (!filtered.length) {
    const empty = document.createElement('p');
    empty.className = 'rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500';
    empty.textContent = 'No providers match this focus just yet. Check back soon—MindWell keeps evolving.';
    directoryList.appendChild(empty);
  }

  personalizeDirectory();
}

function renderQuiz() {
  quizContainer.innerHTML = '';
  quizQuestions.forEach((question, index) => {
    const section = document.createElement('section');
    section.className = 'rounded-2xl border border-slate-200 bg-slate-50/80 p-5 shadow-sm';
    section.innerHTML = `
      <h3 class="text-base font-semibold text-slate-900">${index + 1}. ${question.prompt}</h3>
      <div class="mt-4 grid gap-2 md:grid-cols-2">
        ${question.options
          .map(
            (option, optionIndex) => `
            <label class="flex cursor-pointer items-center gap-3 rounded-xl border border-transparent bg-white px-4 py-3 text-sm text-slate-600 shadow-sm transition hover:border-blue-200">
              <input class="h-4 w-4 text-blue-500 focus:ring-blue-500" type="radio" name="${question.id}" value="${option.value}" aria-label="${question.prompt} option ${optionIndex + 1}" />
              <span class="leading-snug">${option.label}</span>
            </label>
          `,
          )
          .join('')}
      </div>
    `;
    quizContainer.appendChild(section);
  });
}

function evaluateQuiz() {
  const responses = quizQuestions.map((question) => {
    const selected = document.querySelector(`input[name="${question.id}"]:checked`);
    return selected ? Number(selected.value) : null;
  });

  if (responses.includes(null)) {
    return;
  }

  const totalScore = responses.reduce((acc, value) => acc + value, 0);
  const averageScore = totalScore / quizQuestions.length;

  let profileKey = 'balanced';
  if (averageScore >= 4.2) {
    profileKey = 'energized';
  } else if (averageScore < 3) {
    profileKey = 'grounded';
  }

  const profile = moodProfiles[profileKey];
  moodSummaryLabel.textContent = profile.label;
  moodChart.data.datasets[0].data = [...profile.dataset];
  moodChart.update();

  quizFeedback.innerHTML = '';
  const guidance = moodGuidance[profileKey];

  const headline = document.createElement('p');
  headline.className = 'text-base font-semibold text-slate-800';
  headline.textContent = guidance.headline;
  quizFeedback.appendChild(headline);

  const affirmationList = document.createElement('ul');
  affirmationList.className = 'list-disc space-y-1 pl-5 text-sm text-slate-600';
  guidance.affirmations.forEach((line) => {
    const item = document.createElement('li');
    item.textContent = line;
    affirmationList.appendChild(item);
  });
  quizFeedback.appendChild(affirmationList);

  const actionHeader = document.createElement('p');
  actionHeader.className = 'pt-2 text-sm font-semibold uppercase tracking-wide text-blue-500';
  actionHeader.textContent = 'Next micro-actions';
  quizFeedback.appendChild(actionHeader);

  const actionList = document.createElement('ul');
  actionList.className = 'list-disc space-y-1 pl-5 text-sm text-slate-600';
  guidance.actions.forEach((line) => {
    const item = document.createElement('li');
    item.textContent = line;
    actionList.appendChild(item);
  });
  quizFeedback.appendChild(actionList);

  const recommendation = getRecommendedProviders();
  if (recommendation.providers.length) {
    const recHeading = document.createElement('p');
    recHeading.className = 'pt-4 text-sm font-semibold uppercase tracking-wide text-purple-500';
    recHeading.textContent =
      recommendation.context === 'local'
        ? 'Nearby support pathways'
        : recommendation.context === 'remote'
        ? 'Remote-first specialists ready to connect'
        : 'Curated providers to explore';
    quizFeedback.appendChild(recHeading);

    const recList = document.createElement('div');
    recList.className = 'mt-2 space-y-3';

    recommendation.providers.forEach((provider) => {
      const card = document.createElement('div');
      card.className = 'rounded-2xl border border-purple-100 bg-white/80 p-4 shadow-sm';

      const title = document.createElement('p');
      title.className = 'text-sm font-semibold text-purple-600';
      title.textContent = provider.name;
      card.appendChild(title);

      const location = document.createElement('p');
      location.className = 'text-xs text-slate-500';
      location.textContent = provider.location;
      card.appendChild(location);

      const description = document.createElement('p');
      description.className = 'mt-2 text-sm text-slate-600';
      description.textContent = provider.description;
      card.appendChild(description);

      const link = document.createElement('a');
      link.className = 'mt-3 inline-flex items-center gap-2 text-xs font-semibold text-blue-600 underline';
      link.href = provider.url;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = 'Open provider profile';
      card.appendChild(link);

      recList.appendChild(card);
    });

    quizFeedback.appendChild(recList);
  }

  quizResult.hidden = false;

  chatAssistant(
    generateNarrative({
      tone: profileKey === 'grounded' ? 'grounding' : profileKey === 'energized' ? 'uplifting' : 'soothing',
      focus: 'mood snapshot',
      content: profile.description,
    }),
  );
}

function chatAssistant(message) {
  addMessage('ai', message);
}

function addMessage(role, message) {
  const bubble = document.createElement('div');
  bubble.className = `flex ${role === 'user' ? 'justify-end' : 'justify-start'}`;

  const inner = document.createElement('div');
  inner.className = `max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow ${role === 'user' ? 'bubble-user' : 'bubble-ai border border-slate-200/70'}`;
  inner.innerHTML = message;

  bubble.appendChild(inner);
  chatLog.appendChild(bubble);
  chatLog.scrollTo({ top: chatLog.scrollHeight, behavior: 'smooth' });
}

function formatProviderMessage(provider) {
  return `
    <div class="space-y-1">
      <p class="text-slate-900 font-semibold">${provider.name}</p>
      <p class="text-slate-600 text-sm">${provider.location}</p>
      <p class="text-slate-600 text-sm">${provider.description}</p>
      <p class="text-xs text-slate-500">${provider.availability}</p>
      <a class="mt-2 inline-flex items-center gap-2 text-sm font-medium text-blue-600 underline" href="${provider.url}" target="_blank" rel="noopener">Explore booking</a>
    </div>
  `;
}

function handleChatSubmit(event) {
  event.preventDefault();
  const userMessage = chatInput.value.trim();
  if (!userMessage) {
    return;
  }

  addMessage('user', sanitize(userMessage));
  chatInput.value = '';

  setTimeout(() => {
    const response = buildAssistantResponse(userMessage);
    addMessage('ai', response.content);

    if (response.intent === 'provider' && response.providers.length) {
      response.providers.slice(1).forEach((provider) => {
        addMessage('ai', formatProviderMessage(provider));
      });
    }
  }, 450);
}

function buildAssistantResponse(rawMessage) {
  const lowerMessage = rawMessage.toLowerCase();

  const providerMatches = providerDirectory.filter((provider) =>
    provider.keywords.some((keyword) => lowerMessage.includes(keyword)),
  );

  if (providerMatches.length) {
    return {
      intent: 'provider',
      providers: providerMatches,
      content: `I\'ve surfaced a match that may help you. ${formatProviderMessage(providerMatches[0])}`,
    };
  }

  const intentMatch = chatIntents.find((intent) =>
    intent.keywords.some((keyword) => lowerMessage.includes(keyword)),
  );

  if (intentMatch) {
    return {
      intent: 'insight',
      providers: [],
      content: intentMatch.response(),
    };
  }

  return {
    intent: 'reflection',
    providers: [],
    content: generateEmpathyResponse(rawMessage),
  };
}

function sanitize(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function updateSortIndicators(activeKey, direction) {
  sortTriggers.forEach((trigger) => {
    const indicator = trigger.querySelector('.sort-indicator');
    if (trigger.dataset.sort === activeKey) {
      indicator.textContent = direction === 'asc' ? '↑' : '↓';
    } else {
      indicator.textContent = '⇅';
    }
  });
}

function renderVendors(sortKey = 'name', direction = 'asc') {
  const sorted = [...vendorData].sort((a, b) => {
    const valueA = a[sortKey].toLowerCase();
    const valueB = b[sortKey].toLowerCase();

    if (valueA < valueB) return direction === 'asc' ? -1 : 1;
    if (valueA > valueB) return direction === 'asc' ? 1 : -1;
    return 0;
  });

  vendorTableBody.innerHTML = '';
  sorted.forEach((vendor) => {
    const row = document.createElement('tr');
    row.className = 'hover:bg-blue-50/40 transition';
    row.innerHTML = `
      <td class="px-4 py-3 font-medium text-slate-700">${vendor.name}</td>
      <td class="px-4 py-3 text-slate-600">${vendor.focus}</td>
      <td class="px-4 py-3 text-slate-600">${vendor.compliance}</td>
      <td class="px-4 py-3 text-slate-600">${vendor.cost}</td>
    `;
    vendorTableBody.appendChild(row);
  });
}

function handleTabChange(targetTab) {
  tabButtons.forEach((button) => {
    const isActive = button.dataset.tab === targetTab;
    button.setAttribute('aria-selected', isActive);
  });

  tabPanels.forEach((panel) => {
    if (panel.id.startsWith(targetTab)) {
      panel.hidden = false;
    } else {
      panel.hidden = true;
    }
  });
}

function initChat() {
  addMessage(
    'ai',
    "Hi there, I'm the MindWell companion. I offer reflective prompts, provider insights, and compliance guidance—always non-clinical. How can I support your exploration today?",
  );
}

function init() {
  renderDirectory('all');
  renderQuiz();
  renderVendors();
  initChat();
  currentYearEl.textContent = new Date().getFullYear().toString();
}

let currentSort = { key: 'name', direction: 'asc' };
let geoContext = null;

chatForm.addEventListener('submit', handleChatSubmit);
quizContainer.addEventListener('change', evaluateQuiz);
directoryFilter.addEventListener('change', (event) => {
  renderDirectory(event.target.value);
});

startAssessmentBtn.addEventListener('click', () => {
  document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' });
});

restartQuizBtn.addEventListener('click', () => {
  renderQuiz();
  quizResult.hidden = true;
  moodSummaryLabel.textContent = moodProfiles.balanced.label;
  moodChart.data.datasets[0].data = [...moodProfiles.balanced.dataset];
  moodChart.update();
  chatAssistant('Quiz refreshed. Take another moment whenever you feel ready.');
});

sortTriggers.forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const key = trigger.dataset.sort;
    if (currentSort.key === key) {
      currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
    } else {
      currentSort = { key, direction: 'asc' };
    }

    updateSortIndicators(currentSort.key, currentSort.direction);
    renderVendors(currentSort.key, currentSort.direction);
  });
});

updateSortIndicators(currentSort.key, currentSort.direction);

tabButtons.forEach((button) => {
  button.addEventListener('click', () => {
    handleTabChange(button.dataset.tab);
  });
});

chatLog.setAttribute('role', 'log');
chatLog.setAttribute('aria-live', 'polite');

currentYearEl.textContent = new Date().getFullYear().toString();

downloadSrsLink.addEventListener('click', (event) => {
  event.preventDefault();
  const blob = new Blob([srsContent], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'MindWell-SRS-v1.0.txt';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
});

const locationStatus = document.getElementById('location-status');
const requestLocationBtn = document.getElementById('request-location');

requestLocationBtn.addEventListener('click', async () => {
  locationStatus.textContent = 'Location recommendation: requesting permission...';
  try {
    const position = await getCoordinates();
    geoContext = position;
    locationStatus.textContent = `Location recommendation: enabled • approx. ${formatCoordinates(position.coords)}`;
    personalizeDirectory();
    chatAssistant(
      generateNarrative({
        tone: 'uplifting',
        focus: 'location match',
        content:
          'Thanks for enabling location awareness. I’ll highlight providers that are closer to you while keeping remote options open.',
      }),
    );
  } catch (error) {
    locationStatus.textContent = 'Location recommendation: permission declined';
    chatAssistant(
      generateNarrative({
        tone: 'grounding',
        focus: 'location match decline',
        content:
          'No worries—MindWell works just as well without location data. You can still explore remote-first providers anytime.',
      }),
    );
  }
});

function getCoordinates() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation unsupported'));
      return;
    }

    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: false,
      timeout: 8000,
      maximumAge: 600000,
    });
  });
}

function formatCoordinates(coords) {
  const lat = coords.latitude.toFixed(2);
  const lon = coords.longitude.toFixed(2);
  return `${lat}°, ${lon}°`;
}

function personalizeDirectory() {
  if (!geoContext) return;

  directoryList.querySelectorAll('[data-provider]').forEach((card) => {
    card.classList.remove('ring-2', 'ring-blue-400', 'ring-offset-2');
  });

  const regionalMatches = Array.from(directoryList.children).filter((card) => {
    const region = card.getAttribute('data-region');
    if (!region) return false;
    const keywords = region.split(',');
    return keywords.some((keyword) => geoHint(keyword.trim(), geoContext.coords));
  });

  regionalMatches.slice(0, 2).forEach((card) => {
    card.classList.add('ring-2', 'ring-blue-400', 'ring-offset-2');
  });
}

function geoHint(keyword, coords) {
  const mapping = {
    india: { lat: 20.59, lon: 78.96, tolerance: 20 },
    kolkata: { lat: 22.57, lon: 88.36, tolerance: 4 },
    bengaluru: { lat: 12.97, lon: 77.59, tolerance: 4 },
    bangalore: { lat: 12.97, lon: 77.59, tolerance: 4 },
    remote: { lat: coords.latitude, lon: coords.longitude, tolerance: 180 },
    canada: { lat: 56.13, lon: -106.35, tolerance: 15 },
    toronto: { lat: 43.65, lon: -79.38, tolerance: 5 },
    'south asia': { lat: 20.59, lon: 78.96, tolerance: 25 },
  };

  const key = keyword.toLowerCase();
  if (!mapping[key]) return false;
  return haversineDistance(coords, mapping[key]) <= mapping[key].tolerance;
}

function haversineDistance(coords, target) {
  const R = 6371;
  const dLat = toRad(target.lat - coords.latitude);
  const dLon = toRad(target.lon - coords.longitude);
  const lat1 = toRad(coords.latitude);
  const lat2 = toRad(target.lat);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(value) {
  return (value * Math.PI) / 180;
}

function generateEmpathyResponse(rawMessage) {
  const lowerMessage = rawMessage.toLowerCase();
  const profile = detectEmotionProfile(lowerMessage);
  const snippet = truncateMessage(rawMessage, 140);

  const acknowledgment = `${selectRandom(profile.openers)} I hear you saying “${snippet}”. ${profile.validation}`;
  const exploration = `${selectRandom(profile.explorations)} ${selectRandom(profile.suggestions)}`;
  const invitation = `${selectRandom(profile.invitations)} ${profile.followUp}`;
  const reminder =
    'If emotions ever feel unmanageable or you need immediate help, please reach out to a trusted professional or local helpline.';

  return sanitize(`${acknowledgment} ${exploration} ${invitation} ${reminder}`);
}

function generateNarrative({ tone, focus, content }) {
  const palette = conversationalPalette[tone] || conversationalPalette.explorative;
  const accentWord = palette[Math.floor(Math.random() * palette.length)];
  return sanitize(
    `Here’s a ${accentWord} reflection around ${focus}: ${content} Let me know if you’d like to explore it from another angle.`,
  );
}

function detectEmotionProfile(lowerMessage) {
  const profiles = [
    {
      keywords: ['depress', 'sad', 'down', 'hopeless', 'worthless', 'numb'],
      toneWord: 'steady, compassionate',
      validation: 'It makes sense that waves of heaviness show up—your feelings are valid and deserve gentleness.',
      openers: [
        'Thank you for trusting me with something so personal.',
        'I’m holding space with you right now.',
        'Let’s take a slow breath together while we acknowledge what you shared.',
      ],
      suggestions: [
        'Maybe set aside five minutes for a grounding exercise—name three things you can see, touch, and hear to reconnect with the present.',
        'You could journal a few lines about what support would feel nourishing right now, even if it’s a small ritual.',
        'Consider sharing these emotions with someone you trust or scheduling time with a mental health professional.',
      ],
      explorations: [
        'What have you noticed helping even a tiny bit when moments like this arrive?',
        'Where in your body do you feel these emotions, and what would it need most right now?',
        'If you could speak to yourself as a supportive friend, what might you say?',
      ],
      invitations: [
        'Feel welcome to stay with this feeling for a few moments and observe it gently.',
        'If it feels okay, try placing a hand on your heart or another comforting gesture.',
        'Would it help to list a couple of anchors—activities, people, or spaces—that restore even a spark of calm?',
      ],
      followUp: 'I can surface nearby or remote supportive practitioners whenever you feel ready.',
    },
    {
      keywords: ['anxious', 'panic', 'worried', 'stressed', 'overwhelmed', 'pressure'],
      toneWord: 'calming, grounded',
      validation: 'Feeling wound up is understandable when life stacks many demands at once.',
      openers: [
        'I appreciate you naming the tension you’re carrying—it takes courage.',
        'Let’s slow the pace for a moment while we notice what’s happening inside.',
        'I’m here with you; let’s acknowledge the weight on your shoulders.',
      ],
      suggestions: [
        'Try slowing your breath—inhale for four counts, exhale for six, and repeat a few times to signal safety to your body.',
        'A gentle body scan or short walk might help discharge some of that built-up energy.',
        'Perhaps list what is within your control today and allow yourself permission to pause the rest.',
      ],
      explorations: [
        'What signals does your body give you when things begin to feel overwhelming?',
        'When was the last time you felt even a sliver of ease, and what contributed to it?',
        'Which small boundary or break could lighten today’s load?',
      ],
      invitations: [
        'Try rolling your shoulders and unclenching your jaw as we talk—small releases add up.',
        'Give yourself permission to pause; even a two-minute reset can shift your nervous system.',
        'Would it feel supportive to map out a short plan for the next hour rather than the whole day?',
      ],
      followUp: 'Let me know if you want targeted stress-relief resources or practitioner leads.',
    },
    {
      keywords: ['lonely', 'alone', 'isolated', 'isolating'],
      toneWord: 'warm, connective',
      validation: 'That sense of isolation can feel heavy—seeking connection shows meaningful self-awareness.',
      openers: [
        'Reaching out when loneliness hits can be tough, and I’m glad you did.',
        'Let’s sit with that feeling together for a moment.',
        'Your experience matters; thank you for voicing it.',
      ],
      suggestions: [
        'Maybe reach out to one person who brings light, even with a quick message—shared moments matter.',
        'Consider scheduling time in a community space, virtual or local, that aligns with your interests.',
        'You could explore peer support groups or guided circles tailored to what you’re experiencing.',
      ],
      explorations: [
        'What kinds of connections feel most nourishing to you right now?',
        'Is there a community or interest area that once gave you a sense of belonging?',
        'What would a small step toward connection look like in the next day or so?',
      ],
      invitations: [
        'Maybe consider writing a short message to someone you appreciate—it can be brief and heartfelt.',
        'Could it feel supportive to schedule a shared activity, like a call or a coffee, even if it’s tentative?',
        'Take a minute to note two qualities you bring to relationships; reminding yourself of these strengths matters.',
      ],
      followUp: 'I can highlight directories and community-led resources whenever you wish.',
    },
    {
      keywords: ['breakup', 'heartbreak', 'girlfriend', 'boyfriend', 'relationship', 'left me', 'divorce'],
      toneWord: 'soothing, understanding',
      validation: 'Heart shifts after relationships can leave a significant ache—your reaction is human and worthy of care.',
      openers: [
        'I’m hearing the weight of this relationship change, and I’m here with compassion.',
        'Let’s acknowledge the mix of memories and emotions this brings up.',
        'You’re not alone in feeling this ache; it’s okay to let the feelings surface here.',
      ],
      suggestions: [
        'Try honoring the chapter with a reflection ritual—write what it brought you, and what you hope to invite next.',
        'A self-compassion meditation or grounding playlist might help you ride the waves when memories surface.',
        'If you have access, consider a conversation with a counselor to process the layers at your own pace.',
      ],
      explorations: [
        'What emotions are most present right now—grief, anger, longing, something else?',
        'How would you describe the care you need while you heal from this?',
        'Are there boundaries or rituals that could help you honour yourself during this transition?',
      ],
      invitations: [
        'Give yourself permission to feel each emotion without rushing its timeline.',
        'Would it help to reach out to a friend or journal about a supportive memory unrelated to the relationship?',
        'Try closing your eyes for a breath and letting your shoulders soften—tiny acts of care matter.',
      ],
      followUp: 'Whenever you’d like, I can point to relationship-focused therapists or support circles.',
    },
  ];

  for (const profile of profiles) {
    if (profile.keywords.some((keyword) => lowerMessage.includes(keyword))) {
      return profile;
    }
  }

  return {
    toneWord: 'thoughtful, curious',
    validation: 'Thank you for trusting me with that—your perspective matters.',
    openers: [
      'I’m listening closely to what you’ve shared.',
      'Let’s take a breath together as we reflect on this.',
      'I appreciate you naming that—awareness is a powerful step.',
    ],
    suggestions: [
      'Maybe explore how the situation is affecting your energy, emotions, and support systems in your journal.',
      'A short grounding practice—like feeling your feet on the floor and taking a slow breath—can bring clarity.',
      'If you want to take action, outline one tiny step that could support you over the next day or two.',
    ],
    explorations: [
      'What feels most tender about this right now?',
      'Is there a value or intention you want to keep in focus as you navigate this?',
      'What support has helped in similar situations before?',
    ],
    invitations: [
      'Notice how your body responds as you talk about this—are there spots that could use some kindness?',
      'Consider pausing to name one strength you carry into this moment.',
      'Would jotting down a question for future reflection feel helpful?',
    ],
    followUp: 'Share more whenever you’re comfortable, and I’ll adapt resources to match.',
  };
}

function truncateMessage(message, limit = 140) {
  const trimmed = message.replace(/\s+/g, ' ').trim();
  if (!trimmed) return 'what you shared.';
  if (trimmed.length <= limit) return trimmed;
  return `${trimmed.slice(0, limit - 1)}…`;
}

function selectRandom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function getRecommendedProviders(limit = 3) {
  const coords = geoContext?.coords;

  if (coords) {
    const localMatches = providerDirectory.filter((provider) =>
      provider.keywords.some((keyword) => geoHint(keyword, coords)),
    );

    if (localMatches.length) {
      return { providers: localMatches.slice(0, limit), context: 'local' };
    }
  }

  const remoteMatches = providerDirectory.filter(
    (provider) => provider.keywords.includes('remote') || provider.specialization === 'telehealth',
  );

  if (remoteMatches.length) {
    return { providers: remoteMatches.slice(0, limit), context: 'remote' };
  }

  return { providers: providerDirectory.slice(0, limit), context: 'general' };
}

init();
