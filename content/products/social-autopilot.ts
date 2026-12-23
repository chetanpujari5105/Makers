import type { SeedProduct } from "@/db/seed-data";

/*
 * Product pages for the owner's own Claude Code skills. Shown as "Coming soon"
 * (lib/catalogue/coming-soon.ts) and not for sale yet. The files themselves are never
 * kept in this public repo. Every sample comes from a real test run on 2026-12-23.
 */

const price = 9900; // flat ₹99 each, no crossed-out price (owner, 2026-12-23)

const currentVersion = {
  question: "Are future updates included?",
  answer:
    "No. You are buying the current version, 1.0.0, as described on this page. We don’t promise future updates. If a platform or tool changes, the skill may need changes that are not included.",
};

const license =
  "For one person, on computers you own, for your own social media accounts. You may edit it for your own use. You may not resell, share or publish the files.";

const claudeCode = {
  name: "Claude Code",
  cost: "paid",
  note: "Your own Claude plan that includes Claude Code. It is not part of this product, and the skill uses your plan’s limits.",
} as const;
const python = {
  name: "Python 3.9 or newer",
  cost: "free",
  note: "Setup checks for it and tells you if it is missing.",
} as const;
const chrome = {
  name: "Chrome with the Claude in Chrome extension",
  cost: "paid",
  note: "Needs a Claude plan that includes it. You log in to your accounts yourself.",
} as const;
const videoTools = {
  name: "FFmpeg and whisper.cpp",
  cost: "free",
  note: "Setup can install them after asking you. The speech file is about 1.6 GB.",
} as const;

const install = {
  title: "Add the skill to Claude Code",
  body: "Unzip the download and keep the folder somewhere safe, such as Documents. Then type the two install lines from its README page into Claude Code.",
};
const setup = (name: string) => ({
  title: "Run the setup once",
  body: `Start a new session and type “Set up ${name}”. It checks your computer, then asks about your brand, your audience and how you like to write. Your answers are saved on your computer.`,
});

const coding = {
  question: "Do I need to know how to code?",
  answer:
    "No. You type normal sentences in Claude Code. You do need to be comfortable installing an app and following steps.",
};
const official = {
  question: "Is this made by Anthropic or by the social platforms?",
  answer: "No. It is an independent product by Chetan that works inside Claude Code.",
};
const dataStays = {
  question: "Where are my files kept?",
  answer:
    "In a folder on your own computer called .social-autopilot. Claude reads what it needs from there to do the work you ask for.",
};

type Draft = Pick<
  SeedProduct,
  "slug" | "title" | "tagline" | "shortDescription" | "categorySlug" | "level" | "setupTimeMinutes"
> & {
  requirements: SeedProduct["requirements"];
  content: Omit<SeedProduct["content"], "support">;
  /** What our one Mac test covered, and what nobody has tried yet. */
  tested: string;
  notTested: string;
  permissions: string;
  limits: string;
  inside: string;
  /** Overrides the line under "What you'll get". */
  fileLabel?: string;
};

const drafts: Draft[] = [
  {
    slug: "post-writer-skill",
    fileLabel: "Post Writer 1.0.0 for Claude Code (current version included)",
    tested: "a LinkedIn post and an X post from a short note",
    notTested:
      "captions from a video, the other platforms, matching a real person’s voice, the video tool installers, Windows and Linux",
    permissions:
      "It asks to run its scripts, to use its own folder on your computer, and to read the note or video you name.",
    limits:
      "It writes posts but does not publish them. It can get facts wrong, so read every post. Platforms change their length limits, and some values in its list are not verified. It was last checked in November 2026.",
    inside:
      "the writing skill, a setup skill, five post templates, a platform rules sheet and the helper scripts",
    title: "Post Writer: a Claude Code skill",
    tagline:
      "Turn one idea or video into a different caption for each platform, in your own voice.",
    shortDescription:
      "Give it a video, a link or your own notes. It writes a separate post for each platform you use, checks the length and hashtags, and shows you everything before you use it.",
    categorySlug: "create",
    level: "beginner",
    setupTimeMinutes: 15,
    requirements: [
      claudeCode,
      python,
      { ...videoTools, note: "Only if you want captions written from a video." },
    ],
    content: {
      benefit: [
        "Posting the same caption everywhere looks lazy, and rewriting it six times takes ages. This skill writes one version for each platform from the same idea.",
        "It learns from 2 to 5 of your own posts, so the drafts start close to how you already write.",
      ],
      audience: [
        "Creators who post on two or more platforms",
        "Coaches, teachers and freelancers who write their own posts",
        "People with videos ready to go and no captions",
      ],
      notFor: [
        "Anyone who doesn’t use Claude Code",
        "Anyone who wants posts published without reading them first",
      ],
      firstWin: {
        title: "Get a LinkedIn post and an X post from one idea",
        description:
          "Type “Write a LinkedIn post and an X post about the best thing I learned this week”, then tell Claude what it was. You get two different drafts with character counts.",
        minutes: 10,
      },
      steps: [
        install,
        setup("Post Writer"),
        {
          title: "Give it something real",
          body: "A video file, a link or a few lines you typed.",
        },
        {
          title: "Read the drafts",
          body: "Each platform’s text is shown exactly as it will look. Ask for changes in plain words, such as “shorter” or “never say game-changer”.",
        },
      ],
      results: [
        "A separate caption for each platform from one idea",
        "Drafts checked for length and hashtag count before you see them",
        "A saved record of your voice that you can add rules to",
      ],
      problems: [
        {
          problem: "A draft has [CONFIRM] in it.",
          fix: "The skill wasn’t sure about a name or a fact. Tell Claude the right answer and it removes the tag.",
        },
        {
          problem: "It doesn’t sound like me.",
          fix: "Add more of your real posts to the setup. The examples matter more than the other answers.",
        },
      ],
      faq: [
        currentVersion,
        {
          question: "Which platforms does it write for?",
          answer:
            "Instagram, YouTube Shorts, LinkedIn, X, Facebook, Substack Notes, Threads and TikTok.",
        },
        {
          question: "Will it make up results or customer stories?",
          answer:
            "It is told not to, and to mark anything it can’t confirm. Claude can still make mistakes, so read every post.",
        },
        coding,
        official,
      ],
      typeDetails: {
        kind: "text_resource",
        samplePreview:
          "From a real test run with made-up details.\n\nINPUT\n“Write a LinkedIn post and an X post from this note: Last Saturday I renamed 240 video clips on my laptop. I put the date first, then the place, like 2026-12-05_market_01. It took about 40 minutes…”\n\nOUTPUT FOR X (165 characters)\nDate first, then place: 2026-12-05_market_01\n\nI renamed 240 video clips this way in about 40 minutes. Now they sort by themselves, and typing the month finds a clip.\n\nOUTPUT FOR LINKEDIN (340 characters)\nI renamed 240 video clips on my laptop. Now they sort by themselves.\n\nI did it last Saturday, and it took about 40 minutes.\n\n(…and six more short lines, ending with a question for readers.)",
        compatibleApps: ["Claude Code on Mac", "Not tested on Windows or Linux"],
        whenToUse: [
          {
            name: "“Caption this video”",
            use: "You have a finished video and no words to go with it.",
          },
          {
            name: "“Turn this into posts”",
            use: "You have one idea, link or article for several platforms.",
          },
          { name: "“Write an X thread”", use: "Your idea needs more room than one post." },
        ],
      },
    },
  },
  {
    slug: "video-editor-skill",
    fileLabel: "Video Editor 1.0.0 for Claude Code (current version included)",
    tested: "making a 4-second test clip vertical and adding captions",
    notTested:
      "real talking videos, long videos, other languages, phone footage, the video tool installers, Windows and Linux",
    permissions:
      "It asks to run its scripts and the video tools, to read the video you name, and to save new files in its own folder.",
    limits:
      "It does simple edits only: no effects, music or layers. Speech recognition mishears names. Long videos take time and make your computer work hard.",
    inside:
      "the editing skill, a setup skill, the helper scripts and the installers for the video tools",
    title: "Video Editor: a Claude Code skill",
    tagline: "Trim, turn vertical and caption your videos by asking in plain words.",
    shortDescription:
      "Tell Claude what you want done to a video. The skill cuts it, makes it vertical, adds captions, or makes a YouTube Short or a copy that fits X. Your original file is never changed.",
    categorySlug: "create",
    level: "beginner",
    setupTimeMinutes: 20,
    requirements: [claudeCode, python, videoTools],
    content: {
      benefit: [
        "Small edits take longer than they should: open the editor, crop, caption, export, repeat. With this skill you type what you want and get a new file.",
        "It checks every file it makes and shows you frames from the result, so you can spot a bad crop before you post.",
      ],
      audience: [
        "People who record talking videos and tutorials",
        "Creators who turn wide videos into Reels and Shorts",
        "Anyone who finds full video editors too much for small jobs",
      ],
      notFor: [
        "Heavy edits with effects, music and many layers",
        "Anyone who doesn’t use Claude Code",
      ],
      firstWin: {
        title: "Make one wide video vertical",
        description:
          "Type “Make this video vertical” and give the file’s location. You get a new 1080 × 1920 file and a set of frames to check.",
        minutes: 10,
      },
      steps: [
        install,
        {
          title: "Add the video tools",
          body: "Type “Set up Video Editor”. It checks for FFmpeg and whisper.cpp and asks before installing anything.",
        },
        {
          title: "Ask for the edit",
          body: "Give the file’s location and say what you want, such as “cut the first 3 seconds and add captions”.",
        },
        {
          title: "Check the result",
          body: "Look at the frames it shows you, fix any misheard words, and use the new file.",
        },
      ],
      results: [
        "A vertical version of a wide video, cropped or with a blurred background",
        "Captions made from the speech, as a file or placed on the video",
        "A Short of up to 3 minutes, or a smaller copy for X",
      ],
      problems: [
        {
          problem: "It says FFmpeg cannot draw captions.",
          fix: "Your version has no text support. The skill shows how to get one that does. Until then you still get a caption file to upload separately.",
        },
        {
          problem: "Some caption words are wrong.",
          fix: "Speech recognition mishears names. Ask Claude to correct them before the captions go on the video.",
        },
      ],
      faq: [
        currentVersion,
        {
          question: "Does it change my original video?",
          answer: "No. Every edit makes a new file.",
        },
        {
          question: "Does it add a second set of captions if my video has some?",
          answer:
            "It looks at the frames first. If it sees captions already there, it tells you and offers a separate caption file.",
        },
        coding,
        official,
      ],
      typeDetails: {
        kind: "text_resource",
        samplePreview:
          "From a real test run with a 4-second test clip.\n\nINPUT\n“Make talk.mp4 vertical, keep the whole picture, and add captions.”\n\nOUTPUT\n• talk-vertical-captioned.mp4: 1080 × 1920, with sound and captions\n• talk-vertical.mp4: the same without captions\n• talk.srt: the captions as a separate file\n\nCAPTIONS ON SCREEN\nPut the date / first in every / file name, then / your folders sort / themselves.",
        compatibleApps: ["Claude Code on Mac", "Not tested on Windows or Linux"],
        whenToUse: [
          { name: "Trim", use: "Cut out the start, the end or everything outside one section." },
          { name: "Vertical", use: "Turn a wide video into 9:16 for Reels and Shorts." },
          { name: "Captions", use: "Add words to the screen for people watching without sound." },
          { name: "X copy", use: "Fit a video into 140 seconds and 512 MB for a free X account." },
        ],
      },
    },
  },
  {
    slug: "topic-research-skill",
    fileLabel: "Topic Research 1.0.0 for Claude Code (current version included)",
    tested: "one question about YouTube Shorts, which gave a sourced note and three ideas",
    notTested: "other subjects, other languages, the fact-check request, Windows and Linux",
    permissions:
      "It asks to run its scripts, to use its own folder on your computer, and to search the web and open public pages.",
    limits:
      "It can miss things or misread a page. It doesn’t log in anywhere. Don’t use it for medical, legal or financial decisions.",
    inside: "the research skill, a setup skill, a brand voice template and the helper scripts",
    title: "Topic Research: a Claude Code skill",
    tagline: "Know what to post about, with a dated source for every fact.",
    shortDescription:
      "Ask what is new in your field. The skill searches the web, notes where each fact came from and when, and suggests post ideas for the platforms you use.",
    categorySlug: "work-smarter",
    level: "beginner",
    setupTimeMinutes: 15,
    requirements: [claudeCode, python],
    content: {
      benefit: [
        "It is easy to repeat old news or a wrong number. This skill writes down the source and the date of each fact, and marks anything it found in only one place.",
        "You end up with one short page and three post ideas, not twenty open tabs.",
      ],
      audience: [
        "People who post about a fast-moving subject",
        "Newsletter writers and teachers who need sources",
        "Anyone stuck on what to post next",
      ],
      notFor: [
        "Academic or legal research",
        "Collecting data from other people’s profiles, which it is told not to do",
      ],
      firstWin: {
        title: "Get three post ideas for this week",
        description:
          "Type “What’s new in my niche this week? Give me 3 post ideas.” You get a one-page note with links, dates and three angles.",
        minutes: 10,
      },
      steps: [
        install,
        setup("Topic Research"),
        {
          title: "Ask a question",
          body: "Name a topic, or just ask what to post about in your field.",
        },
        {
          title: "Pick an angle",
          body: "Read the facts and the list of things to confirm, then choose the idea you like.",
        },
      ],
      results: [
        "A one-page note with a link and a date beside each fact",
        "A list of claims to double-check before you post",
        "Three post ideas matched to your platforms",
      ],
      problems: [
        {
          problem: "It found very little.",
          fix: "Make the topic narrower, or allow older sources. For news it prefers the last 30 days.",
        },
        {
          problem: "A fact is marked [CONFIRM].",
          fix: "It was found in one place only, or may be out of date. Check it yourself before you use it.",
        },
      ],
      faq: [
        currentVersion,
        {
          question: "Can I trust everything in the note?",
          answer:
            "Use it as a strong start. Open the links for any number or claim you plan to publish.",
        },
        {
          question: "Does it copy other people’s posts?",
          answer:
            "No. It is told to summarise in its own words and quote at most one short line, with a link.",
        },
        coding,
        official,
      ],
      typeDetails: {
        kind: "text_resource",
        samplePreview:
          "From a real test run on 23 December 2026, shortened.\n\nINPUT\n“Research how long a YouTube Short can be and what changed. Give me 3 post ideas for people making their first videos.”\n\nOUTPUT\nFact: up to 3 minutes, square or vertical, for uploads from 15 October 2024. Source: YouTube Help, read 23 December 2026.\n\nIdea 1: “Your Short can be 3 minutes. Your first one doesn’t have to be.”\nIdea 2: “Over 1 minute? Check your music before you post.”\nIdea 3: “Filmed it sideways? It may not count as a Short.”\n\nNot found: real questions from beginners. It said the ideas are its own suggestions, not trends.",
        compatibleApps: ["Claude Code on Mac", "Not tested on Windows or Linux"],
        whenToUse: [
          { name: "“What should I post about?”", use: "You need ideas for your field." },
          { name: "“Research this topic”", use: "You have a subject and need facts with sources." },
          { name: "“Fact-check this post”", use: "You wrote something and want it checked first." },
        ],
      },
    },
  },
  {
    slug: "content-calendar-skill",
    fileLabel: "Content Calendar 1.0.0 for Claude Code (current version included)",
    tested: "four short test clips, with one duplicate and one horizontal video",
    notTested:
      "folders with over 100 videos, external drives, transcripts, the video tool installers, Windows and Linux",
    permissions:
      "It asks to run its scripts, to use its own folder on your computer, and to read the video folders you name. It never moves or deletes a video.",
    limits:
      "It plans one video a day and does not post or schedule. It uses the times you choose and doesn’t work out the best ones.",
    inside:
      "the calendar skill, a setup skill, a weekly template, a platform rules sheet and the helper scripts",
    title: "Content Calendar: a Claude Code skill",
    tagline: "Find your finished videos and turn them into a day-by-day posting plan.",
    shortDescription:
      "It scans your video folders, spots duplicates, and builds a calendar you can open as a spreadsheet. It makes the plan. You do the posting.",
    categorySlug: "work-smarter",
    level: "beginner",
    setupTimeMinutes: 20,
    requirements: [claudeCode, python, videoTools],
    content: {
      benefit: [
        "Finished videos get lost in folders, and some get posted twice. This skill lists what you have, what is a copy and what is missing captions.",
        "It then plans one video a day for each platform, at the times you choose, and mixes in your text posts.",
      ],
      audience: [
        "Creators with a folder full of unposted videos",
        "People who post on several platforms and lose track",
        "Small businesses that want a simple weekly plan",
      ],
      notFor: [
        "Teams that need shared approvals and comments",
        "Anyone looking for an app with its own website: this runs inside Claude Code",
      ],
      firstWin: {
        title: "See how many videos you have ready",
        description:
          "Type “How many videos do I have ready?” and give it a folder. You get a list of ready videos, duplicates and ones to check.",
        minutes: 15,
      },
      steps: [
        install,
        setup("Content Calendar"),
        {
          title: "Add your video folder",
          body: "Tell Claude where your finished videos are. It reads them and never deletes anything.",
        },
        {
          title: "Plan the week",
          body: "Type “Plan my week”. Check the table and move anything you like, for example “move this post to Friday”.",
        },
      ],
      results: [
        "A list of the videos you have, with duplicates marked",
        "A seven-day plan with dates, times and platforms",
        "A calendar file that opens in Excel or Google Sheets",
      ],
      problems: [
        {
          problem: "A video is missing from the plan.",
          fix: "It may be marked as a duplicate, a short test or already posted. Ask Claude why it was left out.",
        },
        {
          problem: "The times are wrong.",
          fix: "Tell Claude your city so it can set your time zone.",
        },
      ],
      faq: [
        currentVersion,
        {
          question: "Does it post for me?",
          answer: "No. This skill makes the plan. You post or schedule each one yourself.",
        },
        dataStays,
        coding,
        official,
      ],
      typeDetails: {
        kind: "text_resource",
        samplePreview:
          "From a real test run with four short test clips.\n\nINPUT\n“How many videos do I have ready? They are in the videos folder. Then plan my week for LinkedIn and Instagram.”\n\nOUTPUT\n2 videos ready, out of 4 files.\n\nMon 28 Dec: 01-rename-files.mp4 (LinkedIn 09:00, Instagram 19:00)\nTue 29 Dec: 02-first-cut.mp4 (LinkedIn 09:00, Instagram 19:00)\n\nLeft out:\n• 01-rename-files copy.mp4, an exact duplicate\n• 03-wide-demo.mp4, which is horizontal and needs a vertical version\n\nStill to do: both videos need a caption.",
        compatibleApps: [
          "Claude Code on Mac",
          "Not tested on Windows or Linux",
          "Excel or Google Sheets, to open the calendar file",
        ],
        whenToUse: [
          { name: "“Plan my week”", use: "You want the next seven days filled in." },
          { name: "“What’s posting today?”", use: "You want today’s list." },
          { name: "“Move this post to Friday”", use: "Your plans changed." },
        ],
      },
    },
  },
  {
    slug: "publisher-skill",
    fileLabel: "Publisher 1.0.0 for Claude Code (current version included)",
    tested: "the safety checks: daily limit, duplicates, proof and text length",
    notTested:
      "the “Set up Publisher” steps, or posting, scheduling and practice mode on any real platform, plus Windows and Linux",
    permissions:
      "It asks to run its scripts, to use its own folder on your computer, and to use your browser: open the platforms, fill in posts, take screenshots, and click Post after your yes. On a Mac, video uploads also need the Accessibility permission.",
    limits:
      "Your account could be limited or suspended, and this skill can’t remove that risk. Websites change, so a step can stop working. It is told never to type passwords or to mass follow, like, comment or message.",
    inside:
      "the publishing skill, a setup skill, step-by-step notes for each platform, a platform rules sheet and the helper scripts",
    title: "Publisher: a Claude Code skill",
    tagline: "Post to your own accounts from one place, with your yes before every post.",
    shortDescription:
      "Built to open each platform in your own browser, fill in the post and show it to you. After your yes, it posts, opens the live post and saves the link and a screenshot. Live posting is not tested yet.",
    categorySlug: "work-smarter",
    level: "intermediate",
    setupTimeMinutes: 30,
    requirements: [
      claudeCode,
      chrome,
      python,
      {
        name: "Your own social media accounts",
        cost: "free",
        note: "Already logged in, in the same browser.",
      },
      {
        name: "FFmpeg",
        cost: "free",
        note: "Only for video posts.",
      },
      {
        name: "Buffer",
        cost: "free_or_paid",
        note: "Optional. Only if you already use it to schedule posts.",
      },
    ],
    content: {
      benefit: [
        "Uploading one video to several places means the same clicks again and again. This skill does the clicking and stops for your approval each time.",
        "A post counts as done only when Claude has opened it live and saved proof. If something fails, it tells you which step.",
      ],
      audience: [
        "Creators who post the same week’s content on several platforms",
        "People who want a record of every post, with links",
      ],
      notFor: [
        "Anyone who wants mass messages, follows, likes or comments: it is told never to do these",
        "Anyone who can’t accept the risk explained in “Common problems”",
        "Running an account for someone else without their permission",
      ],
      firstWin: {
        title: "Do a full practice run without posting",
        description:
          "Type “Turn on dry run”, then ask it to post something to one platform. It is built to fill everything in, show you, and stop before the last click. We haven’t tested this on a real platform yet, so watch the screen.",
        minutes: 15,
      },
      steps: [
        install,
        {
          title: "Connect your browser",
          body: "Turn on the Claude in Chrome extension, start Claude Code with “claude --chrome”, then type “Set up Publisher”.",
        },
        {
          title: "Log in yourself",
          body: "Claude opens each platform and waits while you log in. It never types or stores your password.",
        },
        {
          title: "Practise first",
          body: "Type “Turn on dry run”. This mode is built to stop before posting, but it is not tested on a real platform yet. Use it until you trust it.",
        },
        {
          title: "Approve your first post",
          body: "Check the account, the text and the file, then say yes.",
        },
      ],
      results: [
        "Posts on the platforms you chose, each one approved by you",
        "A log with the link and a screenshot of every live post",
        "Daily limits and a duplicate check on every post",
      ],
      problems: [
        {
          problem: "Could my account be restricted?",
          fix: "Yes, it is possible. Many platforms limit automated activity, and this skill can’t remove that risk. Read each platform’s rules, keep the daily limits low, and use the platform’s own scheduler where there is one.",
        },
        {
          problem: "A step stopped working.",
          fix: "Platforms change their websites. Claude stops and tells you where, so you can finish that post by hand.",
        },
        {
          problem: "It asks me to choose the video file.",
          fix: "Pick the file it names and click Open. On a Mac it is built to pick the file for you once you allow it.",
        },
      ],
      faq: [
        currentVersion,
        {
          question: "Which platforms are covered?",
          answer:
            "Instagram, YouTube Shorts, LinkedIn, X, Facebook and Substack Notes, with basic support for Threads and TikTok.",
        },
        {
          question: "Can it post without asking me?",
          answer:
            "Only if you switch that on yourself. The normal setting asks every time, and newsletters to your subscribers always ask.",
        },
        coding,
        official,
      ],
      typeDetails: {
        kind: "text_resource",
        samplePreview:
          "From a real test run with no browser connected. Nothing was posted.\n\nINPUT\n“Post this to LinkedIn: I put the date first in every file name. Now my folders sort themselves.”\n\nOUTPUT\n“Your post isn’t on LinkedIn yet.”\n• Checked: the text fits, and 0 of 2 LinkedIn posts used today\n• Not checked: whether it is already on the profile\n• Next: post it yourself, or connect your browser and ask again\n\nWITH A BROWSER (not tested yet)\nIt should fill in the post, show you a screenshot and ask: “Post this to linkedin? (yes / edit / skip)”",
        compatibleApps: [
          "Claude Code on Mac",
          "Not tested on Windows or Linux",
          "Google Chrome, Microsoft Edge or another Chromium browser",
        ],
        whenToUse: [
          { name: "“Post this to…”", use: "The words and the video are ready." },
          {
            name: "“Schedule this for…”",
            use: "The platform has its own scheduler, such as YouTube Studio or LinkedIn. Not tested yet.",
          },
          { name: "“Turn on dry run”", use: "You want to practise with nothing going live." },
        ],
      },
    },
  },
  {
    slug: "weekly-review-skill",
    fileLabel: "Weekly Review 1.0.0 for Claude Code (current version included)",
    tested: "eight made-up posts from two platforms, given as a file",
    notTested:
      "reading analytics pages in a browser, files exported by each platform, Windows and Linux",
    permissions:
      "It asks to run its scripts, to use its own folder on your computer, and to read the number files you give it. It opens your analytics pages only if you ask.",
    limits:
      "A few posts can only give hints. It doesn’t promise growth, and it doesn’t track other people’s accounts.",
    inside: "the review skill, a setup skill, a review template and the comparison script",
    title: "Weekly Review: a Claude Code skill",
    tagline: "See what worked this week and choose one thing to test next.",
    shortDescription:
      "It gathers the numbers from your own posts, compares this week with last week, and gives you a short list: what to repeat, what to change and what to stop.",
    categorySlug: "work-smarter",
    level: "beginner",
    setupTimeMinutes: 20,
    requirements: [
      claudeCode,
      python,
      {
        ...chrome,
        note: "Only if you want Claude to read your analytics pages. You can also give it downloaded files.",
      },
    ],
    content: {
      benefit: [
        "Most people look at likes and guess. This skill puts your numbers side by side, by platform, format and topic.",
        "It is honest about small numbers. If you have only a few posts, it calls a pattern a hint, not proof.",
      ],
      audience: [
        "Creators who post at least a few times a week",
        "People who want a simple habit for learning from their posts",
      ],
      notFor: [
        "Tracking other people’s accounts",
        "Anyone who has only just started posting: there won’t be much to compare",
      ],
      firstWin: {
        title: "Compare this week with last week",
        description:
          "Type “How did my posts do this week?” and choose how to collect the numbers. You get a short summary with links to your best posts.",
        minutes: 20,
      },
      steps: [
        install,
        setup("Weekly Review"),
        {
          title: "Collect the numbers",
          body: "Let Claude read your own analytics pages, or give it the files you downloaded from each platform.",
        },
        {
          title: "Read the review",
          body: "You get up to three things to repeat, three to change and three to stop.",
        },
        {
          title: "Run one test",
          body: "It suggests one change for next week and what would count as a win.",
        },
      ],
      results: [
        "This week and last week compared, platform by platform",
        "A short list of what to repeat, change and stop",
        "One clear test for next week",
      ],
      problems: [
        {
          problem: "Some numbers are blank.",
          fix: "Blank means the number wasn’t found. The skill never fills a gap with a zero or a guess.",
        },
        {
          problem: "It says “directional only”.",
          fix: "That group has fewer than five posts, so don’t read too much into it yet.",
        },
      ],
      faq: [
        currentVersion,
        {
          question: "Will it grow my account?",
          answer:
            "Nobody can promise that. It helps you see what your own audience responds to, so you can decide what to do next.",
        },
        dataStays,
        coding,
        official,
      ],
      typeDetails: {
        kind: "text_resource",
        samplePreview:
          "From a real test run with made-up numbers.\n\nINPUT\n“Weekly review for the week ending 2026-12-21. My numbers are in my-posts.csv.” (Eight posts: date, platform, format, topic, times shown, likes, comments, shares, saves.)\n\nOUTPUT\nInstagram, times shown: 3,600 to 5,200 (+44%)\nLinkedIn, times shown: 1,600 to 2,500 (+56%)\nInstagram saves: can’t compare, one number is blank\n\nRepeat: file organisation on both platforms\nChange: write down saves for every post\nStop: nothing yet\nOne test: one more reel on file organisation\n\n“You had 2 posts per platform each week, so treat all of this as hints, not proof.”",
        compatibleApps: ["Claude Code on Mac", "Not tested on Windows or Linux"],
        whenToUse: [
          { name: "“Weekly review”", use: "Once a week, on the same day." },
          {
            name: "“What performed best?”",
            use: "You want your top posts and the likely reasons.",
          },
          { name: "“What should I post more of?”", use: "You are planning next week." },
        ],
      },
    },
  },
];

export const skillDrafts: SeedProduct[] = drafts.map(
  ({ tested, notTested, permissions, limits, inside, fileLabel, ...draft }) => ({
    ...draft,
    requirements: [
      ...draft.requirements,
      { name: "Your permission", cost: "free", note: permissions },
    ],
    content: {
      ...draft.content,
      benefit: [
        ...draft.content.benefit,
        `Tested once, on a Mac, on 23 December 2026: ${tested}. Not tested yet: ${notTested}.`,
      ],
      faq: [{ question: "What are its limits?", answer: limits }, ...draft.content.faq],
      typeDetails: {
        ...draft.content.typeDetails,
        kind: "text_resource",
        fileDetails: `Inside the ZIP: ${inside}. You also get an install page, a worked example, a troubleshooting page, the licence and notices.`,
      } as SeedProduct["content"]["typeDetails"],
    },
    productType: "prompt_pack",
    priceInr: price,
    isFree: false,
    featured: false,
    licenseType: "personal",
    licenseText: license,
    files: [
      {
        label: fileLabel ?? "The skill, ready to install in Claude Code",
        deliveryType: "file",
        fileName: `${draft.slug}.zip`,
        mimeType: "application/zip",
      },
    ],
  }),
);
