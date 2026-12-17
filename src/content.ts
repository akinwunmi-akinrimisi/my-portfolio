export const profile = {
  name: 'Akinwunmi Akinrimisi',
  shortName: 'Akinwunmi',
  monogram: 'AA',
  role: 'Cloud DevOps Engineer · AI Automation Architect',
  location: 'Lagos, Nigeria. I work on West African, UK and US hours.',
  availability: 'Taking on new projects',
  email: 'akinolaakinrimisi@gmail.com',
  whatsapp: '2347084863705',
  whatsappMessage: "Hello Akinwunmi, I'm interested in working with you.",
  linkedin: 'https://www.linkedin.com/in/akinwunmi-akinrimisi-1397a4139/',
  github: 'https://github.com/akinwunmi-akinrimisi?tab=repositories',
  cv: '/Akinwunmi-Akinrimisi-CV.pdf',
  photo: {
    webp480: '/portrait-480.webp',
    webp640: '/portrait-640.webp',
    jpg: '/portrait-640.jpg',
  },
  // The two labels floating beside the hero portrait. Kept short: they sit
  // over the photo edge on narrow screens and wrap badly past ~18 characters.
  photoChips: [
    { icon: 'bolt', label: 'Running', value: '40+ automations' },
    { icon: 'cloud', label: 'AWS', value: 'Certified ×3' },
  ],
  headline: ['I build systems that', 'run the business', 'while you sleep.'],
  headlineAccentLine: 1,
  subline:
    'Your customers get answered, orders get paid for and delivered, and leads get followed up, without anyone on your team doing it by hand. I set it up on five years of AWS cloud engineering, so it is still running months later, and I hand it over with instructions, a dashboard and alerts for when something breaks.',
} as const

export const metrics = [
  { value: 5, suffix: '+', label: 'Years building on AWS', sub: "Amazon's cloud, since Oct 2021" },
  { value: 40, suffix: '+', label: 'Automations running in live businesses', sub: 'Across five systems, with no one pressing a button' },
  { value: 16000, suffix: '+', label: 'Records moved to a new database', sub: 'Not one lost on the way' },
  { value: 121, suffix: '', label: 'Emails in one automated sequence', sub: 'Each subscriber on their own schedule' },
] as const

export const flowNodes = ['Enquiry', 'Look up', 'Decide', 'Act', 'Report'] as const

export type Project = {
  id: string
  index: string
  name: string
  tagline: string
  domain: string
  year: string
  problem: string
  build: string[]
  result: string[]
  stack: string[]
  flow: string[]
}

export const projects: Project[] = [
  {
    id: 'operscale-dossier',
    index: '01',
    name: 'Operscale Dossier',
    tagline: 'A digital product that sells and delivers itself',
    domain: 'Sales and delivery',
    year: '2026',
    problem:
      'Selling a digital product takes five steps: collect the email, warm the buyer up, take payment, deliver the file, follow up. Wherever a person has to move the buyer to the next step, sales stop at 2am, because nobody is awake to do it.',
    build: [
      'Free-guide, sales and after-purchase pages, where one setting in the link changes the price shown',
      'A 121-email sequence in Brevo that sends each subscriber their next email based on the day they joined, not one date for everyone',
      'Paystack checkout connected to n8n: the moment a payment clears, the order is marked paid and the buyer is emailed a private download link',
      'Supabase stores sign-ups and files, and Google Analytics and TikTok tracking show which ad led to each sale',
      'Hosted with Docker and Traefik on a private server that also runs three other live systems',
    ],
    result: [
      'A buyer pays and has the product within seconds, with nobody on the team involved',
      'Seven follow-up emails go out on their own after every purchase',
      'Changing the price in one place updates the sales page, the checkout and every email',
    ],
    stack: ['n8n', 'Brevo', 'Paystack', 'Supabase', 'Next.js', 'Docker', 'Traefik', 'GA4'],
    flow: ['Free guide', 'Sign-up', '121 emails', 'Paystack payment', 'Instant delivery', 'Follow-up emails'],
  },
  {
    id: 'cloudboosta-learning-ops',
    index: '02',
    name: 'Cloudboosta Learning Ops',
    tagline: 'Two training classes run without anyone doing it by hand',
    domain: 'Training business',
    year: '2025–2026',
    problem:
      'Running a training class by hand means sending the daily lesson, setting quizzes, marking them, chasing students who fall behind and reporting progress. One class is manageable. Two at the same time is not, and a third breaks it.',
    build: [
      'n8n workflows that send a short lesson at 7am WAT, Monday to Friday, and stop on their own when the course ends',
      'A quiz site students open in one click from their email, already signed in',
      'An admin dashboard, the Command Center, that runs four programmes and their students, quizzes, lessons and classes from one screen',
      'One weekly score report in Slack in place of a message for every event, with the other notifications behind a single on/off switch',
      'Pause and resume for each class, used to hold all student emails during a course rewrite without anyone losing their place',
    ],
    result: [
      'The Cloud Computing and Advanced DevOps courses run at the same time on the same system',
      '158 lessons rewritten and resent without a single missed day for students',
      'Slack messages cut from one per event to one report per class per week',
    ],
    stack: ['n8n', 'Supabase', 'React', 'Netlify', 'Resend', 'Slack API', 'PostgreSQL'],
    flow: ['Class schedule', 'Daily lesson', 'Quiz', 'Marking', 'Weekly report', 'Admin dashboard'],
  },
  {
    id: 'ai-voice-sales-agent',
    index: '03',
    name: 'AI Voice Sales Agent',
    tagline: 'An AI that takes sales calls, books meetings and follows up',
    domain: 'Sales calls',
    year: '2026',
    problem:
      "Discovery calls take more of a founder's time than almost anything else, and need the least of their judgement. The questions are the same every time, there are only a few possible outcomes, and the follow-up is always one of five emails.",
    build: [
      'A live voice agent on Retell that can use six tools during the call, including booking a meeting on Cal.com',
      'Nine n8n workflows behind it that route the call, look up the caller and handle everything after the call ends',
      'Every conversation saved in Supabase, so a call can be picked up again and checked, not only logged',
      'Five follow-up emails written by Claude and chosen by how the call ended, so the email matches what was said',
      'An operator screen for reviewing calls and stepping in when the agent hands over',
    ],
    result: [
      'Ran an eight-minute live sales call on its own, using both of its tools correctly while it talked',
      'The follow-up email goes out in the same minute the call ends',
      'Entered in the Gemini Live Agent Challenge, Live Agents category',
    ],
    stack: ['Retell', 'Gemini Live', 'FastAPI', 'Python', 'n8n', 'Supabase', 'Claude', 'React', 'Cal.com'],
    flow: ['Incoming call', 'AI answers', 'Checks details', 'Books meeting', 'Sorts outcome', 'Follow-up email'],
  },
  {
    id: 'vision-gridai',
    index: '04',
    name: 'Vision GridAI',
    tagline: 'Research that decides what content to make, then writes the script',
    domain: 'Content research',
    year: '2026',
    problem:
      'Most decisions about what content to make are guesses. Doing the research properly takes hours, and it is the same research every time, which is exactly the kind of work a system should do.',
    build: [
      'More than twenty linked n8n workflows that find a niche, suggest topics, score them against top performers and search demand, report whether a topic is worth making, then write the script',
      "A 21-table Supabase database that assembles each project's research itself, so nothing is dropped between one step and the next",
      'Automatic checks that block a new step from going live until it states which research it relies on',
      'One login method across sixteen workflows, after an audit found mismatched credentials were quietly losing data',
    ],
    result: [
      '17 of 18 planned features delivered across eight sprints',
      'A bug that kept losing research fixed for good in the database, after four earlier patches had each worn off',
      'Twenty-two fixes across sixteen workflows from a single audit',
    ],
    stack: ['n8n', 'Supabase', 'PostgreSQL', 'PL/pgSQL', 'Claude', 'Python', 'YouTube Data API'],
    flow: ['Find a niche', 'Suggest topics', 'Score topics', 'Worth making?', 'Write script'],
  },
  {
    id: 'bridge',
    index: '05',
    name: 'Bridge',
    tagline: 'A jobs and visa-sponsor database rebuilt without losing a record',
    domain: 'Data collection',
    year: '2026',
    problem:
      'Employers that sponsor visas, and the jobs they post, are listed in scattered sources that disagree with each other and change format without warning. Collecting the data is the easy part. Restructuring it later without losing any is the hard part.',
    build: [
      'Scrapers that pull from several sources into Supabase, with checks that reject records in the wrong shape',
      'A sponsor database built so that removing a sponsor clears its links cleanly instead of deleting everything attached to it',
      'Thirty-two changes applied to a live database that kept no record of past changes, each one checked against the real database before it ran',
      'Access rules on every table, plus a written and rehearsed backup and restore drill',
    ],
    result: [
      '16,071 job listings carried through the rebuild, none lost',
      'Old snapshots can be cleared safely when a sponsor leaves the register',
      'Restore tested on a fresh copy by checking the access rules came back, not only the rows. A restore that drops the rules looks fine until someone sees data they should not',
    ],
    stack: ['Supabase', 'PostgreSQL', 'Python', 'n8n', 'RLS', 'Management API'],
    flow: ['Collect', 'Clean up', 'Load', 'Sponsor list', 'Clear old data'],
  },
]

export type Platform = {
  id: string
  name: string
  kind: string
  url: string
  host: string
  shot: string
  facts: string[]
  stack: string[]
}

// Products with a live address, kept apart from the five automation systems.
// No course, lab or customer counts here: they drift and nobody updates them.
export const platforms: Platform[] = [
  {
    id: 'lms',
    name: 'Cloudboosta LMS',
    kind: 'Online course platform',
    url: 'https://learn.cloudboosta.com',
    host: 'learn.cloudboosta.com',
    shot: '/platform-lms.webp',
    facts: [
      'Students join by invitation and sign in with an email link or Google',
      'Hands-on labs with a short screen recording of each step, and progress saved as they go',
      'Lessons open on the class schedule, and an admin view shows who is stuck',
    ],
    stack: ['Next.js', 'PostgreSQL', 'Docker', 'DigitalOcean'],
  },
  {
    id: 'website',
    name: 'Cloudboosta website',
    kind: 'Company website',
    url: 'https://www.cloudboosta.com',
    host: 'www.cloudboosta.com',
    shot: '/platform-website.webp',
    facts: [
      'Online assessments that score each lead before anyone gets on a call',
      'Webinar sign-up with reminders sent at set times',
      'Course enrolment and payment on the site',
    ],
    stack: ['Netlify', 'Supabase', 'n8n', 'Stripe'],
  },
  {
    id: 'cloudoptics',
    name: 'Cloudoptics',
    kind: 'Cloud cost tool',
    url: 'https://cloudoptics.cloudboosta.com',
    host: 'cloudoptics.cloudboosta.com',
    shot: '/platform-cloudoptics.webp',
    facts: [
      "Finds savings on African teams' AWS bills, with read-only access that cannot change anything",
      'Each saving shows its risk and how to undo it, in US dollars and local currency',
      "Each customer's data is walled off inside the database itself",
    ],
    stack: ['FastAPI', 'React', 'Postgres RLS', 'Astro'],
  },
]

export type Capability = {
  title: string
  summary: string
  evidence: string[]
  tools: string[]
}

export const capabilities: Capability[] = [
  {
    title: 'Infrastructure as code',
    summary: 'Servers set up from written instructions, so they can be rebuilt exactly, from nothing.',
    evidence: [
      'Wrote a CloudFormation template that builds a WordPress setup able to survive a server failure, reused across several projects',
      'Deployed a containerised app to AWS ECS through Terraform Cloud, with automatic releases built in from the start',
    ],
    tools: ['Terraform', 'Terraform Cloud', 'CloudFormation'],
  },
  {
    title: 'Automated releases (CI/CD)',
    summary: 'New code goes live without anyone typing a command.',
    evidence: [
      'Built a pipeline on Jenkins, ArgoCD, Kubernetes (EKS), Docker and GitHub that redeploys on every code change',
      'Designed a Terraform, Jenkins and AWS pipeline that sets up the servers, the network and each release for a REST API',
      'Set up AWS CodePipeline, CodeBuild and CodeDeploy for services on ECS and Fargate',
    ],
    tools: ['Jenkins', 'ArgoCD', 'CodePipeline', 'CodeBuild', 'CodeDeploy', 'GitHub Actions'],
  },
  {
    title: 'Containers and Kubernetes',
    summary: 'Apps that add capacity when traffic rises and restart themselves when they crash.',
    evidence: [
      'Simplified a Jenkins pipeline that deploys Docker web apps from GitHub onto Terraform-managed servers',
      'Automated build, test, release and update on AWS EKS, triggered by each change to the code',
    ],
    tools: ['Docker', 'Kubernetes', 'EKS', 'ECS', 'Fargate'],
  },
  {
    title: 'Serverless systems',
    summary: 'Systems that cost nothing while idle and stretch to meet a rush.',
    evidence: [
      'Designed a serverless setup on SNS, SQS and Lambda that handles uneven traffic without extra servers standing by',
      'Combined AWS CodePipeline with Lambda to run release steps automatically',
    ],
    tools: ['Lambda', 'SNS', 'SQS', 'API Gateway'],
  },
  {
    title: 'Monitoring',
    summary: 'When something fails, someone hears about it.',
    evidence: [
      'Added Prometheus and Grafana to a Kubernetes cluster, giving the team live reliability and performance figures they did not have before',
      'Set alerts on live automations so a failed run sends a message instead of disappearing',
    ],
    tools: ['Prometheus', 'Grafana', 'CloudWatch'],
  },
  {
    title: 'Cost and speed',
    summary: 'Spending decisions backed by numbers.',
    evidence: [
      'Set up AWS Budgets to track cost and usage across an account',
      'Compared and chose the infrastructure for a telehealth video platform, backed by a full cost study',
      'Served a website worldwide through CloudFront so overseas visitors load it quickly',
    ],
    tools: ['AWS Budgets', 'CloudFront', 'Cost Explorer'],
  },
]

export const process = [
  {
    step: '01',
    title: 'Map',
    body: 'I start with how the work is actually done, not how it is described. Where do the hours go, where does it break, and which steps is a person doing that a machine should be doing?',
  },
  {
    step: '02',
    title: 'Plan',
    body: 'I plan the data and the steps before choosing a tool. The most important decision is which steps must follow fixed rules and which can be left to AI judgement. Get that wrong and the automation behaves unpredictably.',
  },
  {
    step: '03',
    title: 'Build',
    body: 'I get one real record through the whole process first, then widen it. A small system that finishes the job is worth more than a big one that stalls halfway.',
  },
  {
    step: '04',
    title: 'Monitor',
    body: 'Before launch I add logs, alerts and checks. Every system I have taken over from someone else was failing somewhere without telling anyone. Every system I hand over tells you when something goes wrong.',
  },
  {
    step: '05',
    title: 'Hand over',
    body: 'You get written instructions, a dashboard and documentation, so the system belongs to your business and not to me. If it needs me to keep running, it is not finished.',
  },
] as const

export const toolbelt = [
  {
    group: 'Automation and AI',
    items: ['n8n', 'Claude', 'OpenAI', 'Gemini Live', 'Retell', 'LangChain-style tool routing', 'Webhooks'],
  },
  {
    group: 'Cloud and infrastructure',
    items: ['AWS', 'Terraform', 'CloudFormation', 'Docker', 'Kubernetes', 'EKS', 'ECS', 'Fargate', 'Lambda', 'Traefik'],
  },
  {
    group: 'Releases and monitoring',
    items: ['Jenkins', 'ArgoCD', 'GitHub Actions', 'CodePipeline', 'Prometheus', 'Grafana', 'CloudWatch'],
  },
  {
    group: 'Data and apps',
    items: ['Supabase', 'PostgreSQL', 'PL/pgSQL', 'Python', 'FastAPI', 'React', 'TypeScript', 'Next.js', 'Power BI'],
  },
] as const

export const experience = [
  {
    period: 'Oct 2021 – Present',
    role: 'Cloud DevOps Engineer',
    org: 'Cloudboosta Technology Solution',
    points: [
      'Built release pipelines that build, test and deploy code across the organisation with no manual steps',
      'Connected AWS CodePipeline with Lambda, ECS and Terraform so releases run hands-off',
      'Built Jenkins and GitHub Actions pipelines that deploy Docker apps to ECS on Terraform-managed infrastructure',
      'Set up AWS Budgets to track cost and usage closely',
      'Created a reusable CloudFormation template that sets up a WordPress site able to survive a server failure, on demand',
      'Served the company website worldwide through CloudFront so overseas visitors get fast load times',
    ],
  },
  {
    period: 'Jun 2021 – Sep 2021',
    role: 'Power BI Developer',
    org: 'Coven Works',
    points: [
      'Analysed 13 years of HR data to find the main reason staff were leaving and the best source of new hires',
      'Found the most profitable sales channel, product and stores in retail data from 35 countries',
      'Used ten years of company data to find products that cost too much to make, which raised overall profit',
      'Found which of four cities had the fastest year-on-year sales growth, and advised on repeating it elsewhere',
    ],
  },
  {
    period: 'Sep 2015 – Oct 2019',
    role: 'Technical Operator',
    org: 'Nigeria Bottling Company (Coca-Cola Hellenic Group)',
    points: [
      'Kept production lines at full daily output across the Asejire, Benin and Lagos plants',
      'Introduced and standardised Lean Manufacturing tools on the production lines',
      'Planned production flow to hold line efficiency at 85% or higher',
    ],
  },
] as const

export const education = [
  {
    qualification: 'MBA, Fintech and Blockchain',
    org: 'Nexford University',
  },
  {
    qualification: 'B.Sc. Mechanical Engineering, Second Class Upper',
    org: 'University of Ibadan, Nigeria',
  },
] as const

export const certifications = [
  { name: 'AWS Solutions Architect, Associate', status: 'Certified' },
  { name: 'AWS Developer, Associate', status: 'Certified' },
  { name: 'AWS DevOps Engineer, Professional', status: 'Certified' },
] as const

export const contact = {
  heading: 'Tell me what is still being done by hand.',
  body: 'Orders confirmed one by one on WhatsApp, leads nobody calls back, a weekly report someone builds from scratch, a cloud setup with no proper way to release changes. Describe how the work runs today and I will tell you honestly whether automation fixes it, and what it would cost.',
} as const
