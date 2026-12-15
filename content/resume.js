// Single source of truth for the page, the metadata, the structured data and the PDF.
// Contact rule: no phone number and no ZIP code anywhere.
export default {
  site: {
    url: 'https://chrismarasco.io/',
    lang: 'en',
    title: 'Christopher J. Marasco - Senior Software Engineer',
    themeColor: '#1f5fbf',
    resumeFile: 'assets/Marasco_Resume2025.pdf',
    ogImage: 'assets/og.png',
    icon: 'assets/logos/cjm-logo.svg',
  },
  person: {
    name: 'Christopher J. Marasco',
    headline: 'Senior Software Engineer: back end, platform and AI agent systems',
    // Draft wording; the owner gave none.
    summary:
      'I build back-end services and platforms, and lately the AI agent systems that run on them. I run my own Kubernetes platform where agents write a spec first, then build and review, and I approve each step.',
    email: 'cxm6467@gmail.com',
    github: 'https://github.com/cxm6467',
    linkedin: 'https://linkedin.com/in/chris-marasco',
    city: 'Rochester',
    region: 'NY',
  },
  projects: [
    {
      name: 'Caboose AI platform',
      text: 'A self-hosted single-node Kubernetes lab. No open inbound ports: it is reached through a Cloudflare tunnel. An org brain exposes MCP tools, and Prometheus, Loki and Grafana watch it.',
      stack: 'k3s, Traefik, Go, MCP, gRPC, Prometheus, Loki, Grafana',
      link: { href: 'https://caboose-ai.io', label: 'caboose-ai.io' },
    },
    {
      name: 'The agent team',
      text: 'Agents write a spec first, then build and review. I approve at each gate.',
      stack: 'AI agents, MCP, Claude Code',
    },
    {
      name: 'moto-edit',
      text: 'Motorcycle ride video editor: trim, timelapse, plate blur. It comes with its own Android recorder.',
      stack: 'Android, Video',
    },
    {
      name: 'caboose-kit',
      text: 'A CLI and Claude Code plugin, installed with Homebrew.',
      stack: 'CLI, Claude Code, Homebrew',
    },
  ],
  experience: [
    {
      when: '12/2024 - 06/2025',
      role: 'Senior Full-Stack Software Engineer',
      org: 'Quest Mindshare',
      bullets: [
        'Enhanced an existing full-stack application using React (hooks, context) and TypeScript by developing reusable UI components',
        'Integrated GraphQL APIs using a backend-for-frontend (BFF) approach and worked with both relational and NoSQL databases',
        'Refactored codebase to improve code quality while maintaining backward compatibility of existing functionality',
        'Collaborated with product owners to define software requirements for new features',
      ],
    },
    {
      when: '10/2022 - 11/2024',
      role: 'Full Stack Software Developer',
      org: 'Progress Residential',
      bullets: [
        'True full-stack developer with a passion for back-end development, working with Node.js, AWS, MongoDB, and React stack',
        'Led the back-end community of practice, coordinated production releases, and integrated third-party payment APIs',
        'Contributed to AWS architecture design and provided off-hours support for critical systems',
        'Played a key role in designing and implementing a new customer portal project',
        'Developed unit tests using Jest and worked extensively with Jira platform and agile methodologies',
      ],
    },
    {
      when: '11/2021 - 08/2022',
      role: 'Software Engineer Full Stack',
      org: 'Aerosafe Global',
      bullets: [
        'Developed and maintained software for the Cold Storage supply chain using AWS services',
        'Worked with AWS Lambda Functions, Cloud Formation, API Gateway, Secrets Manager, DynamoDB, and RDS',
        'Utilized Node.js, TypeORM, PostgreSQL, and TypeScript on the back end with Angular frontend',
        'Built scalable microservices architecture for supply chain management systems',
      ],
    },
    {
      when: '01/2018 - 11/2020',
      role: 'Software Developer Engineer',
      org: 'Medisked',
      bullets: [
        'Worked on a care provider management product using .NET Web Forms focused on improving the life of individuals with intellectual or developmental disabilities',
        'Responsible for a data warehouse and business intelligence platform utilizing .NET MVC',
        'Implemented and designed projects utilizing AWS resources including Lambda, API Gateway, Secrets Manager, and CloudFormation',
        'Integrated with customizable .NET MVC based survey tool for enhanced user experience',
      ],
    },
    {
      when: '09/2013 - 01/2015',
      role: 'System Administrator',
      org: 'Modis Contract at Xerox',
      bullets: [
        'Provided application support for public development and production VMware-based virtualized environments',
        'Managed Microsoft Server and Microsoft SQL Server along with maintenance and script-based tasks',
        'Responsible for closing day-to-day service tickets and identified opportunities to streamline tasks through scripting',
        'Delivered comprehensive hardware and software technical support for end-users',
      ],
    },
    {
      when: '04/2013 - 06/2013',
      role: 'Field Service Engineer',
      org: 'Synergy Global Solutions',
      bullets: [
        'Provided hardware and software technical support for end-users in field service capacity',
        'Diagnosed and resolved technical issues across various hardware and software platforms',
        'Maintained detailed service records and communicated technical solutions to clients',
      ],
    },
  ],
  skills: [
    {
      group: 'Back end',
      items: [
        { name: 'Node.js', years: '4+ yrs' },
        { name: 'TypeScript', years: '4+ yrs' },
        { name: 'JavaScript', years: '7+ yrs' },
        { name: 'Go' },
        { name: 'RESTful APIs', years: '3+ yrs' },
        { name: 'GraphQL', years: '3+ yrs' },
      ],
    },
    {
      group: 'Cloud and platform',
      items: [{ name: 'AWS', years: '6+ yrs' }, { name: 'Kubernetes' }, { name: 'AI agents / MCP' }],
    },
    {
      group: 'Data',
      items: [
        { name: 'PostgreSQL', years: '4+ yrs' },
        { name: 'MongoDB', years: '2+ yrs' },
        { name: 'DynamoDB', years: '1 yr' },
      ],
    },
    { group: 'Front end', items: [{ name: 'React', years: '2+ yrs' }] },
  ],
  // **text** marks bold.
  education: [
    '**M.S. Information Technology**, Kaplan University, September 2015. Information Security and Assurance.',
    '**B.S. Information Technology**, Rochester Institute of Technology, November 2012. Minor in Criminal Justice.',
    '**Full-Stack Web Development Bootcamp**, The Firehose Project, January 2018.',
    '**AWS Certified Architect Associate** and **Developer Associate**, Amazon Web Services.',
    'Eagle Scout, Boy Scouts of America.',
  ],
  alumniOf: ['Rochester Institute of Technology', 'Kaplan University'],
}
