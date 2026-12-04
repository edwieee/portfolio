// Published work and proposed studies share one card and page format.
export const projects = [
  {
    "kind": "Case study",
    "showOnHomepage": true,
    "slug": "claimtrail",
    "title": "ClaimTrail",
    "field": "Security review",
    "subtitle": "From a questionnaire row to the evidence behind the answer.",
    "summary": "Review a customer’s security questionnaire alongside policy PDFs and repository evidence. Each question has a draft, supporting material and a review decision.",
    "coverStyle": "rag-intelligence",
    "image": "passages",
    "plate": "Layered evidence",
    "tools": [
      "Next.js",
      "TypeScript",
      "ExcelJS",
      "PDF.js",
      "GitHub API"
    ],
    "sections": [
      [
        "The problem",
        "When a customer asks how a team protects its data, the answer often sits across a spreadsheet, a policy and a codebase. ClaimTrail gives the reviewer one place to compare a proposed answer with those sources."
      ],
      [
        "How it works",
        "An assessment starts with an Excel questionnaire. The upload handler extracts question rows, and the reviewer attaches policy PDFs or connects a GitHub repository. The review workspace brings each claim together with its retrieved evidence."
      ],
      [
        "Engineering decisions",
        "Explicit rules check selected security requirements. A separate conflict analyzer flags potential discrepancies for review. Model-assisted drafting is optional, so a reviewer can inspect the underlying evidence independently of the generated wording."
      ],
      [
        "What to explore",
        "Open the question review workspace, follow a claim to its evidence, and inspect any findings before approving an answer for export. The checks cover selected requirements and leave the final judgment with the reviewer."
      ]
    ],
    "flow": [
      "Import an Excel questionnaire",
      "Attach policy or repository evidence",
      "Evaluate each claim",
      "Review answers and export"
    ],
    "links": [
      [
        "Open ClaimTrail",
        "https://claimtraill.vercel.app/"
      ],
      [
        "Source on GitHub",
        "https://github.com/edwieee/claimtrail"
      ]
    ],
    "featured": true
  },
  {
    slug: 'lore', showOnHomepage: true, title: 'LORE', kind: 'Case study', field: 'Knowledge systems',
    subtitle: 'A workspace that remembers.',
    summary: 'A knowledge assistant that connects documents, decisions and working rules to the projects they belong to.',
    image: 'brain', plate: 'Base of the brain',
    tools: ['React', 'TypeScript', 'Node.js', 'SQLite FTS5'],
    sections: [
      ['The problem', 'A proposal might live in a document while the rule for approving it lives in someone’s head. To help draft the next proposal, an assistant needs both. LORE keeps project records, source documents and explicit working rules in a persistent workspace.'],
      ['The adaptation', 'LORE builds on the MYND prototype. The adaptation adds the public entrance and editorial identity, and addresses browser navigation and document uploads. The retrieval, memory and task systems come from the upstream application.'],
      ['From upload to answer', 'The browser sends a document to an Express API. The server extracts its text and stores it with source metadata in the signed-in account’s SQLite index. When a question arrives, full-text search retrieves relevant passages. The configured model receives those passages alongside project context and memory. The interface streams the answer and lets the reader open its sources.'],
      ['Where the boundaries matter', 'Uploading a second file should preserve the first. LORE treats individual uploads as additions and reconciles folder uploads against the selected folder’s snapshot. Account context also follows each asynchronous request so that retrieval stays inside the right workspace.'],
      ['Working with the evidence', 'The knowledge map opens indexed material for inspection. Memory lets a user review and correct working rules. Tasks can hold a draft for revision, and supported external actions have approval checks. Generating answers requires a configured model provider.']
    ],
    flow: ['Upload a document', 'Extract and index text', 'Retrieve passages', 'Answer with sources'],
    gallery: [
      ['lore-landing','The public entrance','The engraved brain introduces how documents and decisions move into the workspace.'],
      ['lore-map','Inside the knowledge map','The local verification account contains uploaded documents that can be opened from the list.'],
      ['lore-document','Reading a source','Selecting a document exposes its extracted text, including the sample policy about two reviewers.']
    ],
    links: [
      ['LORE on GitHub (access required)', 'https://github.com/edwieee/lore'],
      ['Upstream MYND prototype', 'https://github.com/tobiadonadon1/myynd.prototype']
    ]
  },
  {
    "kind": "Case study",
    "showOnHomepage": true,
    "slug": "nattuvazhi",
    "title": "Nattuvazhi",
    "field": "Cultural mapping",
    "coverStyle": "ai-agent-platform",
    "image": "handoff",
    "plate": "Intersecting orbits",
    "subtitle": "A living map of Kerala’s cultural traditions.",
    "summary": "Explore Kerala’s festivals, sacred sites and craft traditions by district. Each map entry opens a cultural record, and local contributions go through curator review.",
    "tools": [
      "Next.js",
      "TypeScript",
      "Leaflet",
      "OpenStreetMap",
      "Supabase"
    ],
    "sections": [
      [
        "The problem",
        "A map pin can tell you where a performance takes place. It rarely tells you when to visit, what the tradition means locally or which customs visitors should respect. Nattuvazhi connects those details to the place."
      ],
      [
        "How it works",
        "Readers can filter the directory by district and category, select a marker and open the corresponding record. Festival pages give time-sensitive events their own place alongside the cultural listings."
      ],
      [
        "Engineering decisions",
        "The map loads Leaflet on the client. A separate contribution form accepts descriptions and photographs. With Supabase configured, authenticated curator actions can request changes, reject an entry or publish an approved listing."
      ],
      [
        "What to explore",
        "Pick a district in Explore, open a cultural listing, then compare its visitor guidance with the event calendar. The source also includes the submission-to-publication workflow."
      ]
    ],
    "flow": [
      "Filter a district",
      "Select a map marker",
      "Open the cultural record",
      "Read the visitor guidance"
    ],
    "links": [
      [
        "Explore the cultural map",
        "https://naatuvazhi.vercel.app/"
      ],
      [
        "Source on GitHub",
        "https://github.com/edwieee/naatuvazhi"
      ]
    ]
  },
  {
    "kind": "Case study",
    "showOnHomepage": true,
    "slug": "talyn",
    "title": "TALYN",
    "field": "Job search",
    "coverStyle": "meter-book",
    "image": "meter",
    "plate": "Graduated dial",
    "subtitle": "AI engineering roles, straight from employer job boards.",
    "summary": "Search AI and applications engineering openings across employer feeds, combine company and remote filters, and apply on the original job posting.",
    "tools": [
      "Next.js",
      "TypeScript",
      "React",
      "Ashby Job Posting API"
    ],
    "sections": [
      [
        "The problem",
        "Engineering roles that involve applied AI appear under different titles across company career sites. TALYN gives candidates one searchable list and sends them back to the employer to apply."
      ],
      [
        "How it works",
        "The server fetches configured Ashby boards, normalizes their listings, filters for relevant roles and combines the results by publication time. The browser filters that list by search text, company and remote status."
      ],
      [
        "Engineering decisions",
        "Each employer has a separate cache entry. Feed reads run in bounded batches with a timeout per request. A failing board can leave a gap or a stale snapshot while results from other employers remain available."
      ],
      [
        "What to explore",
        "The repository includes the role-matching rules, feed aggregation logic and tests for the job data. The Apply action points to the employer’s posting, keeping the application and its status with the employer."
      ]
    ],
    "flow": [
      "Read employer boards",
      "Normalize and filter roles",
      "Search the combined list",
      "Apply with the employer"
    ],
    "links": [
      [
        "Source on GitHub",
        "https://github.com/edwieee/talyn"
      ],
      [
        "Read the job-data tests",
        "https://github.com/edwieee/talyn/blob/main/tests/jobs.test.ts"
      ]
    ]
  },
  {
    "kind": "Case study",
    "showOnHomepage": true,
    "slug": "better-than-mona-lisa",
    "title": "Better Than Mona Lisa",
    "field": "Creative development",
    "coverStyle": "passage-index",
    "image": "trace",
    "plate": "Contour lines",
    "subtitle": "A digital museum with a room for every painting.",
    "summary": "Browse 42 public-domain paintings on a continuous gallery wall or follow one of eight themed collections. Each viewing room links to the museum’s original artwork record.",
    "tools": [
      "Next.js",
      "TypeScript",
      "Three.js",
      "GSAP"
    ],
    "sections": [
      [
        "The problem",
        "A gallery wall encourages exploration, but an individual painting needs a stable address, legible context and a source. This museum connects a freely pannable wall to a conventional catalogue."
      ],
      [
        "How it works",
        "The entrance opens into a gallery that visitors can navigate by dragging, scrolling or using the keyboard. Selecting a work opens a dedicated viewing room with artist, medium and collection information drawn from National Gallery of Art records."
      ],
      [
        "Engineering decisions",
        "The renderer packs paintings and captions into a texture atlas. A fragment shader repeats that wall across the viewport. Pointer selection uses the same coordinate mapping, so clicking a distorted tile opens the corresponding painting."
      ],
      [
        "What to explore",
        "Each collection has its own sequence and each painting has a shareable route. Reduced-motion preferences or unavailable WebGL switch the gallery to a scrollable grid of links that reaches the same viewing rooms."
      ]
    ],
    "flow": [
      "Enter the gallery",
      "Explore a wall or collection",
      "Open a painting",
      "Follow its museum record"
    ],
    "links": [
      [
        "Source on GitHub",
        "https://github.com/edwieee/betterthanmonalisa"
      ],
      [
        "Inspect the gallery renderer",
        "https://github.com/edwieee/betterthanmonalisa/blob/main/lib/gallery-scene.ts"
      ]
    ]
  },
  {
    slug: 'pulse-study', title: 'Pulse Study', kind: 'Research brief', field: 'AI forensics',
    subtitle: 'Reading a pulse in portrait video.',
    summary: 'Could tiny changes in facial colour help an analyst assess the authenticity of a video?',
    image: 'pulse', plate: 'Signal interference', tools: ['rPPG', 'Video authenticity', 'Digital trust'],
    sections: [
      ['The question', 'Remote photoplethysmography (rPPG) estimates pulse-related changes in light reflected from skin. The proposed study asks whether agreement between facial regions could contribute one piece of evidence during deepfake analysis.'],
      ['Proposed method', 'Track the cheeks and forehead across a consented clip, summarize colour changes over time, and compare the resulting signals. An analyst would see the traces alongside the frames and the intervals where tracking became unreliable.'],
      ['What would count as evidence?', 'Compare matched original and manipulated clips under different levels of compression, lighting and motion. Track false alarms on genuine video and reserve an inconclusive outcome for weak signals. This is a research proposal with no measured detection performance.']
    ],
    flow: ['Track facial regions', 'Estimate colour traces', 'Compare regions', 'Review signal quality'],
    links: [['Read the FakeCatcher paper','https://arxiv.org/abs/1901.02212']]
  },
  {
    slug: 'passage-index', title: 'Passage Index', kind: 'Concept brief', field: 'RAG',
    subtitle: 'Finding the paragraph behind an answer.',
    summary: 'A retrieval experiment tracing an answer back to a particular passage and edition.',
    image: 'passages', plate: 'Layered passages', tools: ['Retrieval', 'Citations', 'Evaluation'],
    sections: [
      ['The question','What happens to a citation when a handbook changes? This proposed reader would keep a link between each quoted passage, its file and the edition available when the question was asked.'],
      ['Proposed architecture','An importer would preserve headings and page boundaries. A retriever would return passages with edition identifiers, giving the reader enough context to inspect a citation beside the answer.'],
      ['First experiment','Build a small collection with two editions of the same handbook. Ask questions whose answers changed and record when retrieval selects the superseded passage.']
    ], flow: ['Import editions','Index passages','Retrieve evidence','Inspect citation']
  },
  {
    slug: 'meter-book', title: 'Meter Book', kind: 'Concept brief', field: 'SaaS',
    subtitle: 'A readable ledger for usage.',
    summary: 'A billing concept for explaining which usage events contributed to an invoice.',
    image: 'meter', plate: 'Graduated dial', tools: ['Usage metering','Event processing','Billing'],
    sections: [
      ['The question','A customer sees a monthly total. Which requests made up that number? The proposed ledger would let a team follow an invoice line back to the events behind it.'],
      ['Proposed architecture','A collector would record events using stable identifiers. A rating step would apply the price effective at the time of use and a statement view would show how individual entries add up.'],
      ['First experiment','Replay the same batch twice and introduce a late event after a statement closes. Check whether a reviewer can explain the total, the duplicate and the adjustment.']
    ], flow: ['Receive event','Deduplicate','Apply rate','Review statement']
  },
  {
    slug: 'handoff', title: 'Handoff', kind: 'Concept brief', field: 'Agents',
    subtitle: 'Work that pauses for a decision.',
    summary: 'A proposed agent workflow for reviewing a draft, changing its scope and resuming it.',
    image: 'handoff', plate: 'Intersecting orbits', tools: ['Task state','Human review','Resumption'],
    sections: [
      ['The question','When a brief changes halfway through a task, which parts of a draft can still be used? This concept explores the point where a person takes a decision back from an agent.'],
      ['Proposed architecture','Each run would keep its input, draft and checkpoint together. A review screen would show the pending decision. A revision would create a new version tied to the reviewer’s instructions.'],
      ['First experiment','Interrupt a draft during review, edit its instructions and reopen it in a new session. Verify that resuming selects the reviewed version and preserves the earlier draft.']
    ], flow: ['Receive brief','Prepare draft','Request review','Resume work']
  },
  {
    slug: 'trace-reader', title: 'Trace Reader', kind: 'Concept brief', field: 'Developer tools',
    subtitle: 'Following a request across services.',
    summary: 'A local trace viewer concept for investigating slow requests and missing spans.',
    image: 'trace', plate: 'Parallel traces', tools: ['Tracing','Local tooling','Observability'],
    sections: [
      ['The question','A request took five seconds. Was the delay in a service, between services, or in an interval nobody measured? This proposed tool would open an exported trace locally so a developer can follow its timing.'],
      ['Proposed architecture','A parser would group spans by trace identifier and parent. A timeline would show overlapping calls, with a detail view for durations, attributes and missing parents.'],
      ['First experiment','Start with one slow child span, a pair of overlapping calls and an incomplete trace. Test whether the display keeps gaps visible and avoids double-counting concurrent work.']
    ], flow: ['Open export','Group spans','Lay out timing','Inspect gaps']
  }
];
