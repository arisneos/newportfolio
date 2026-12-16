const caseStudies = [
  {
    id: 'weatherxm',
    tag: '01 — WeatherXM',
    visual: 'trajectory',
    company: 'WeatherXM',
    role: 'Head of Design (0→1 team building)',
    title: 'From bottleneck to force multiplier',
    hook: 'A subscription product with $0 revenue and no clear customer. Research found the wedge, I turned a Grafana dashboard into a product inside the product, and Pro reached $10K MRR.',
    chips: [
      { before: '$0', after: '$10K MRR' },
      { before: '0.1%', after: '2% conv.' },
      { before: '6-month redesign', after: '4 shippable phases' },
    ],
    sections: [
      {
        heading: 'Context',
        body: `I joined WeatherXM as the first design hire, reporting into the CPO, before WeatherXM Pro — a subscription product layered on top of the company's crowdsourced weather station network — launched. I helped ship it as a 20-day MVP under business pressure, with no research behind it. The mandate after launch was broad: fix Pro.`,
      },
      {
        heading: 'The problem',
        body: `The V1 numbers told the story before any user did: 1,200 monthly users and $0 revenue. An early project retro put it bluntly — there was no clear value proposition and no research in place. The question V1 had skipped was the one that mattered: who is this for, and why would they pay?`,
      },
      {
        heading: 'Discovery',
        body: `We answered it with 30+ interviews, two focus groups, four surveys and continuous analytics in Mixpanel, plus direct validation at industry meteorology expos. The findings became four personas: big-data consumers, solution providers, system integrators and trial users. The people who kept the project alive were the agritech community: farmers who had already put their faith in the network and could see the value it gave them. The research surfaced Forecast Accuracy Tracking (FACT) as the real product wedge.`,
      },
      {
        heading: 'The call',
        body: `FACT already existed, but only as a Grafana dashboard. It was my call to turn it into a full-fledged product inside the product. A full redesign was estimated at six months of dev time, which wasn't viable, so we broke it into four shippable phases instead of one big bet: an area forecast release, an interim FACT release to test the idea, a hyperlocal forecast release, and the full FACT and pricing plan release.`,
      },
      {
        heading: 'What we cut',
        body: `We killed the existing UI and rewrote it, keeping only the bare minimum of what users already knew. What the product lacked was depth: the network held a great deal of detailed data that the interface barely surfaced. The rebuild added in-depth explanation for each metric, so that data finally reached the user.`,
      },
      {
        heading: 'Results',
        body: `The interim FACT release moved free-to-paid conversion from 0.1% to 2% within a month, with a 40% higher acceptance rate in post-mortem research. The full rollout took Pro from $0 to 5,000 unique users and $10,000 MRR, while the underlying station network scaled from roughly 2,000 to over 10,000 worldwide.`,
      },
      {
        heading: 'Beyond the subscription',
        body: `The data also drew larger companies, who used our API for crop and weather forecasting. We then struck a deal with Meteoblue to use WeatherXM data to train and improve their AI model, which in turn made our own models better, with a 12% increase in their accuracy.`,
      },
      {
        heading: 'The team behind it',
        body: `I was the only designer in the building, so every roadmap decision ran through one person. Over nine months I grew the team to four, hiring with a two-day live exercise: re-ideate a weather app from scratch under time pressure. The hires covered the companion apps, ongoing research (two Discord research panels) and the design system and its design debt.`,
      },
      {
        heading: 'What was next',
        body: `The next step was a clearer differentiator from global GFS models: local forecasting, then hyperlocal forecasting, to show how much better local data works for everyone. I was also preparing a KYC-like process for station installation, where photos of a station would be analysed with AI to spot obstacles that make its data less useful.`,
      },
      {
        heading: 'Reflection',
        body: `The headline metric is the revenue jump, but the more durable outcome was structural: a product with no clear customer got one, and a team that could keep finding the next wedge without me being the single point of failure.`,
      },
    ],
  },
  {
    id: 'etg-payments',
    tag: '02 — ETG Group',
    visual: 'network',
    company: 'ETG Group',
    role: 'UX Lead, Pre-Booking Experience',
    title: 'Influence without authority',
    hook: 'As the lead designer covering Payments and Fraud, I had no positional leverage to shape the roadmap \u2014 so I earned a seat at the table instead of waiting for one.',
    chips: [{ before: 'no seat', after: 'trusted input' }],
    sections: [
      {
        heading: 'Context',
        body: `At ETG, I lead UX strategy across the flight booking funnel. I directly lead five designers and mentor them, and I host two or more critiques and workshops every month for all 15 designers in the org. Within that, I'm the lead designer covering two of the highest-stakes, lowest-visibility surfaces in the product: Payments UX and an internal fraud detection system \u2014 surfaces that get treated as "solved" engineering problems until something breaks.`,
      },
      {
        heading: 'The problem',
        body: `Payments and fraud tooling don't come with a built-in seat at the table. Roadmap decisions here are made by engineering and risk stakeholders first, with UX brought in late if at all. Being the lead designer on these surfaces, without authority over engineering and risk, meant no positional leverage to change that by fiat \u2014 I had to earn input by being right often enough, and early enough, that leaving design out of a conversation started to feel like a mistake.`,
      },
      {
        heading: 'Approach',
        body: `I treated every roadmap item as something to actively evaluate rather than passively design for \u2014 pushing back on feasibility assumptions before a spec was finalized, and building direct relationships with the engineering and risk stakeholders who actually owned these systems. Over time that shifted the pattern: instead of being handed a scoped ticket, I started getting looped into problem framing before a solution existed.`,
      },
      {
        heading: 'Outcome',
        body: `Two shipped products across the booking flow, part of a broader effort that contributed to a measurable lift in daily sales. The more transferable outcome: proof that design influence in a technically-owned, high-stakes surface doesn't require a title \u2014 it requires judgment stakeholders come to rely on.`,
      },
    ],
  },
  {
    // Grounded in the Experience timeline entry for this role (dates,
    // studio, stack). STILL PLACEHOLDER where marked below — the actual
    // level/systems work, and any concrete outcome, need your input.
    id: 'genesis',
    tag: '03 — Genesis Game Studios',
    visual: 'levelpath',
    company: 'Genesis Game Studios',
    role: 'Experience Designer, Game Development (2012–2015)',
    title: 'Where the UX instincts started',
    hook: 'Long before "UX" was in my title, this Microsoft-incubated studio was the first time I designed for how a person actually moves through something — pacing, friction, and feedback loops, just for players instead of users.',
    chips: [
      { before: '2-person team', after: '1-month ship' },
      { before: '0', after: '50K in 3 months' },
    ],
    externalLink: { label: 'Play the game', url: 'https://apps.microsoft.com/detail/9nblggh5x2kd' },
    sections: [
      {
        heading: 'Context',
        body: `From 2012 to 2015 I worked as an Experience Designer at Genesis Game Studios, a Microsoft-incubated studio building games in C# and Unity.`,
      },
      {
        heading: 'What I designed',
        body: `I designed every level along with the game's pacing and difficulty curve, scripted its events, and coded the small timed scripts behind its visual effects and interactions. I also owned every UI element and everything story-side — level design, systems, and narrative all came out of the same seat.`,
      },
      {
        heading: 'The UX connection',
        body: `This was the origin of the design-plus-code hybrid approach that still defines how I work: not handing off a spec and waiting, but staying close enough to the implementation to shape the experience directly.`,
      },
      {
        heading: 'Results',
        body: `We shipped with a two-person team in a single month. The game reached 50,000 downloads within three months of launch. We made other titles too, and not all of them landed as well.`,
      },
    ],
  },
  {
    id: 'etg-design-system',
    tag: '04 \u2014 ETG Group',
    visual: 'tokens',
    company: 'ETG Group',
    role: 'UX Lead, Pre-Booking Experience',
    title: 'Reverse-engineering a design system',
    hook: `A new fraud tool needed its own look and a UI that design and engineering could build from together. I reverse-engineered Mantine UI and rebuilt it as a custom system \u2014 in Figma and in our existing codebase, joined by design tokens.`,
    chips: [{ before: 'Mantine UI', after: 'custom + tokens' }],
    sections: [
      {
        heading: 'Context',
        body: `ETG was building a new internal fraud detection tool, and it needed a UI foundation that fit the product rather than a stock component library. The codebase already used Mantine UI, so the practical route was to customize Mantine instead of replacing it.`,
      },
      {
        heading: 'The approach',
        body: `I reverse-engineered the Mantine UI design system: how its components, variants, states and styling rules fit together, and where its defaults could be changed without fighting the library. That gave me a complete picture to build a custom version on top of, instead of restyling components one at a time.`,
      },
      {
        heading: 'Tokens as the bridge',
        body: `I integrated the custom system into both Figma and the existing codebase using design tokens. Colors, spacing, type and component styling are defined once as tokens and used on both sides, so the Figma components and the coded components come from the same decisions.`,
      },
      {
        heading: 'Where it stands',
        body: `The system now underpins the fraud tool we're developing. I'm also preparing a stock, non-company version of the Mantine UI 9.7 re-skin, with a design wiki, to release for free.`,
      },
    ],
  },
  {
    id: 'etg-ai-ambassador',
    tag: '05 — ETG Group',
    visual: 'cleanup',
    company: 'ETG Group',
    role: 'Named AI Ambassador, UX team',
    title: 'Scaling AI fluency across a team',
    hook: 'Trusted to raise an entire team\u2019s ceiling \u2014 named AI Ambassador, mentoring on Figma agents and Claude Code, and now median prototyping time is down 75%.',
    chips: [
      { before: '8h', after: '2h prototyping' },
      { before: 'file drift', after: '80% cleaner' },
    ],
    sections: [
      {
        heading: 'Context',
        body: `I became the person people came to when they wanted to know what AI could actually do for design work. That reputation turned into a formal mandate: I was named AI Ambassador for the UX team, with an open brief to raise the team's AI fluency, not just my own.`,
      },
      {
        heading: 'The mandate',
        body: `Being an ambassador rather than just an early adopter meant the job wasn't "use AI well," it was "make sure the team can." That split into three threads: evangelizing adoption, mentoring designers hands-on in building their own Figma agents and pairing Claude Code with Figma for prototyping, and making sure none of this came at the cost of design system integrity.`,
      },
      {
        heading: 'What I built',
        body: `I taught the team to combine Claude Code with Figma \u2014 using code generation to handle the mechanical parts of a prototype while Figma stayed the source of truth for design decisions. I also built AI-assisted checks that watch for design system changes and propagate awareness of them across the team's working files automatically, instead of relying on individual designers to notice drift.`,
      },
      {
        heading: 'Results',
        body: `Median prototyping time dropped from a full 8-hour workday to roughly 2 hours. The design-system sync work cut file inconsistency and clutter across the team's working files by 80%.`,
      },
      {
        heading: 'Reflection',
        body: `This was about turning my own AI fluency into something a team can rely on without me in the room \u2014 the same shift from individual contribution to force multiplication that defines the WeatherXM story, at a different scale.`,
      },
    ],
  },
];

export default caseStudies;
