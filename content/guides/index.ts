/*
 * Guides: long, useful articles (the only pages that may ever carry ads).
 * Everything here is original writing by the owner's team; never paste third-party
 * text. A guide stays `draft: true` (404 on production, noindex on previews, no
 * sitemap entry, not linked) until the owner approves it by name.
 * Adapting material from anyone else needs the credit/permission note in
 * docs/DECISIONS.md first.
 */
export type Guide = {
  slug: string;
  title: string;
  summary: string;
  author: string;
  /** ISO date (YYYY-MM-DD) of the last real change. */
  updated: string;
  draft: boolean;
  sections: GuideSection[];
};

/** Shown in this order: paragraphs, bullets, steps, prompt, figures, links. */
export type GuideSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  steps?: string[];
  /** Text the reader copies into an AI tool. */
  prompt?: { label: string; text: string };
  /** Only the owner's real screenshots and frames, never mock-ups. */
  figures?: { src: string; alt: string; caption: string; width: number; height: number }[];
  links?: { label: string; href: string }[];
};

export const guides: readonly Guide[] = [
  {
    slug: "animated-gmail-profile-picture",
    title: "How to make your Gmail profile picture move",
    summary:
      "Turn your logo or initials into a short looping GIF with ChatGPT or free tools, set it as your Google Account photo, and check that it plays.",
    author: "Chetan Pujari",
    updated: "2026-12-23",
    draft: false,
    sections: [
      {
        id: "what-it-is",
        heading: "What you are making",
        paragraphs: [
          "Your Gmail picture is your Google Account photo. Google accepts a GIF there, and Gmail on a computer can play it, so a small loop of your logo moves next to your name when someone opens your email. It is not an email signature, and it needs no browser extension.",
          "I use one for Chetan Studio. The petals break apart, spin, come back together as a flower, and then the name appears on top. The three pictures below are from a video I took of my own screen.",
          "Google explains how to change the photo, but it does not promise that a GIF will play everywhere. Some apps and devices show only the first frame. That one fact shapes the most important rule in this guide: your first frame must be your complete, readable logo.",
        ],
        figures: [
          {
            src: "/images/guides/gmail-avatar-moving.webp",
            alt: "Three moments of the same round profile picture: separate petals, a joined flower, then the words Chetan Studio.",
            caption: "My avatar at three moments, filmed on my computer screen.",
            width: 916,
            height: 300,
          },
        ],
      },
      {
        id: "what-you-need",
        heading: "What you need",
        paragraphs: ["You can do all of this without paying. You need:"],
        bullets: [
          "A square picture of your logo or initials. If you don’t have one, there is a prompt for it below.",
          "ChatGPT with image creation. Free accounts have limits, and making a GIF directly is not available to everyone yet. There is a free route below that doesn’t need it.",
          "Ezgif, a free website that joins pictures into a GIF, resizes it and makes the file smaller.",
          "A computer, to upload the photo and to test it.",
        ],
      },
      {
        id: "logo",
        heading: "Start with a still logo that works when it is tiny",
        paragraphs: [
          "Gmail shows your picture very small, so design for that size first. Use a simple shape, strong contrast and very little text. If your full name turns into a blur, use your initials or only the symbol.",
          "Already have a logo? Save it as a square PNG with empty space around it, because Google crops the picture to a circle. If you are starting from nothing, paste this prompt into ChatGPT and replace the words in square brackets.",
          "Before you use a new logo for a business, search its name on Google and check the image with Google Lens. If something looks too similar, change the shape and the lettering. A search like this is a sensible check, not legal clearance.",
        ],
        prompt: {
          label: "Prompt for a simple logo",
          text: "Create a minimalist personal profile logo using my name [FULL NAME] or initials [INITIALS]. Use bold custom typography and one simple original graphic accent in [COLOR]. Center the design on a solid background in a square 1:1 canvas. It must remain recognizable at 40 pixels and fit a circular avatar. No extra wording, shadows or decorative clutter. Generate one polished logo.",
        },
      },
      {
        id: "animate",
        heading: "Animate it with ChatGPT",
        paragraphs: [
          "Upload your still logo to a ChatGPT conversation and paste the prompt below. It asks for one actual GIF. It also gives ChatGPT a second option, a sheet of 16 frames, in case it can’t make a GIF for you.",
          "When you get a GIF, download it and open it in a browser tab to make sure it moves. If you want a change, ask for it in the same conversation, so ChatGPT still has your logo and the earlier version to work from.",
        ],
        prompt: {
          label: "Main animation prompt",
          text: "Use my uploaded logo as the exact brand reference. Preserve its spelling, colors, typography and recognizable symbol. Create an animated GIF for my Gmail / Google Account profile picture, with a 1:1 square canvas and a clean solid background.\n\nBegin with the finished readable logo as a static fallback. Animate the symbol using elastic squash-and-stretch, a smooth separation into small shapes, a circular orbit and a satisfying reassembly. Then reveal the brand name with a controlled slide or fade. Finish with the original logo, crisp and centered, and hold before returning seamlessly to the first frame.\n\nKeep every important element inside the central 75% of the canvas for a circular crop. Avoid extra words, flicker, distorted letters, watermarks or visible grid lines. Aim for a 3-5 second loop. Output one actual looping GIF file. If direct GIF creation is unavailable, create a 4 × 4 sprite sheet of 16 equal square frames, no borders or gaps, ordered left to right and top to bottom.",
        },
        figures: [
          {
            src: "/images/guides/gmail-bloom-frames.webp",
            alt: "Five frames in order: the full logo, separate petals, a spinning flower, the name sliding in, and the full logo again.",
            caption:
              "Five frames from the centred version in my PDF guide. It starts and ends on the complete logo. Yours will look different.",
            width: 1532,
            height: 300,
          },
        ],
      },
      {
        id: "my-versions",
        heading: "What went wrong in my first versions",
        paragraphs: [
          "My first result was not the one I kept. The first versions had no real animation. When I asked again I got more options, but the text sat to the side of the flower, and I didn’t like it there.",
          "So I asked for the flower in the centre, and picked the version where the flower builds up and the name settles in. When you ask for a change, describe the layout as well as the movement.",
          "So if your first GIF is close but not right, don’t start again. Say what to keep, then name the one thing to change.",
        ],
        figures: [
          {
            src: "/images/guides/gmail-before-after.webp",
            alt: "Left: a small flower with Chetan Studio written beside it. Right: Chetan Studio in the centre with a large pale flower behind it.",
            caption:
              "Left: name beside the symbol. Right: name in the centre, with the flower behind it.",
            width: 608,
            height: 300,
          },
        ],
        prompt: {
          label: "Prompt to fix one thing at a time",
          text: "Keep the approved logo and typography unchanged. Make the motion smoother, remove flicker and maintain consistent proportions. Slow the animation down, extend the final readable hold, and keep all important content within the circular crop.",
        },
      },
      {
        id: "styles",
        heading: "Five movements to try",
        paragraphs: [
          "Try one movement at a time. Add its description to the main prompt, or ask ChatGPT to change only the motion of the GIF it already made.",
        ],
        bullets: [
          "Liquid: the symbol melts into glossy drops, which swirl and join back into the exact logo.",
          "Glass lens: a clear lens slides across the logo and magnifies what is under it.",
          "Petal orbit: the parts of the symbol separate, travel in a circle and snap back.",
          "Inflatable: the symbol puffs up like soft 3D plastic, then flattens again.",
          "Paper stop motion: the logo builds itself from pieces of cut paper.",
        ],
        figures: [
          {
            src: "/images/guides/gmail-style-frames.webp",
            alt: "Five versions of the Chetan Studio logo: liquid drops, a glass lens, orbiting petals, an inflated flower and cut paper.",
            caption: "One frame from each style in my PDF guide, in the same order as the list.",
            width: 1532,
            height: 300,
          },
        ],
      },
      {
        id: "free-route",
        heading: "The free route when ChatGPT won’t make a GIF",
        paragraphs: [
          "If you got a grid of 16 pictures instead of a GIF, or you have used up your free images, you can build the GIF yourself.",
          "No AI at all? In Google Slides, choose File, then Page setup, and set a custom square size. Add your logo and one simple shape. Duplicate the slide 6 to 10 times and move, turn or resize the shape a little on each copy, keeping the text still. Download each slide as a PNG and start from step 3.",
          "Ezgif is a public website, so don’t upload anything private or confidential to it.",
        ],
        steps: [
          "Open the Ezgif sprite sheet cutter and upload your 4 × 4 sheet.",
          "Choose 4 columns and 4 rows, cut the sheet, and save the pictures.",
          "Open the Ezgif GIF maker and upload the pictures in order, with the complete logo first.",
          "Set the delay to between 15 and 25 for the moving frames. Ezgif counts in hundredths of a second, so that is 0.15 to 0.25 seconds each.",
          "Give the last frame a delay of 80 to 120, so people have time to read your name.",
          "Leave the loop count empty so it repeats forever, then make the GIF and save it.",
        ],
        links: [
          { label: "Ezgif sprite sheet cutter", href: "https://ezgif.com/sprite-cutter" },
          { label: "Ezgif GIF maker", href: "https://ezgif.com/maker" },
        ],
      },
      {
        id: "prepare",
        heading: "Get the file ready",
        paragraphs: [
          "These settings are good starting points, not official Google limits. If the file is too big, use fewer frames or gentle compression, then look closely for smudges around the letters.",
        ],
        bullets: [
          "Shape: square.",
          "Size: 256 × 256 or 512 × 512 pixels.",
          "Length: 3 to 5 seconds, looping forever.",
          "File size: under 1 MB if you can.",
          "First frame: the complete logo, easy to read.",
        ],
        links: [{ label: "Ezgif resize tool", href: "https://ezgif.com/resize" }],
      },
      {
        id: "upload",
        heading: "Set it as your Google Account photo",
        paragraphs: [
          "Do this on a computer. This photo is used across Google, not only in Gmail, so pick something you are happy to show everywhere.",
        ],
        steps: [
          "Go to myaccount.google.com/personal-info and sign in to the account you send email from.",
          "Click Profile picture, then choose Upload from Device and pick your GIF.",
          "Adjust the circle so your logo fits inside it, then click Next.",
          "Click Save as profile picture. If the preview looks still, save anyway and test it before you decide it failed.",
        ],
        links: [
          {
            label: "Google’s own steps for changing the picture",
            href: "https://support.google.com/mail/answer/35529?hl=en",
          },
        ],
      },
      {
        id: "test",
        heading: "Test it properly",
        paragraphs: [
          "Send an email to a different Gmail address and open it in Gmail on a computer. Look at the picture next to your name. Google says a new photo can take some time to appear everywhere, so wait and refresh before you change anything.",
          "Then open the same email on a phone. If it is still there, check that the still frame looks good, because that is what some people will see.",
        ],
      },
      {
        id: "problems",
        heading: "If something goes wrong",
        paragraphs: [
          "Only the first frame shows. Open the GIF in a browser tab. If it doesn’t move there, the file is a still picture and needs to be made again. If it does move there, try Gmail on a computer, signed in to a second account.",
          "The upload fails or the crop looks bad. Export it again as a 256 × 256 square with fewer frames, and leave more empty space around the logo.",
          "It moves too fast. Increase the delay between frames in Ezgif, and hold the finished logo for about one second. Avoid quick flashing, which is uncomfortable for many people and can be harmful to some.",
          "ChatGPT changes the spelling of your name. Upload the still logo again and ask for no changes to the lettering. If it keeps happening, leave the text still and animate only the symbol.",
          "You can’t change the photo on a work or school account. Your organisation may control it, so ask the person who manages your accounts.",
        ],
      },
      {
        id: "worth-it",
        heading: "When a still picture is the better choice",
        paragraphs: [
          "If the GIF looks blurry or distracting at inbox size, use the still logo. A clear picture that people recognise does more for you than a movement they can’t make out. Keep the PNG you started with, so you can switch back at any time.",
        ],
        links: [
          {
            label: "Free PDF version of this guide, with ten styles and more prompts",
            href: "/products/animated-gmail-profile-picture",
          },
          {
            label: "Matt Dunham’s test of an animated Gmail photo, made with code",
            href: "https://dunhammatt.com/blog/animated-gmail-profile-picture-gif/",
          },
        ],
      },
    ],
  },
  {
    slug: "name-your-reel-links",
    title: "How to name your Reel links so you can see which one worked",
    summary:
      "A simple naming habit for UTM tags, so each Instagram post tells you how many people claimed a kit.",
    author: "Chetan Pujari",
    updated: "2026-12-02",
    draft: true,
    sections: [
      {
        id: "why",
        heading: "Why name your links",
        paragraphs: [
          "If every Reel points to the same address, you only learn that people arrived, never which post sent them. A tag added to the end of the link fixes that.",
        ],
      },
      {
        id: "three-tags",
        heading: "The three tags to use",
        paragraphs: [
          "UTM tags are three short labels added to a link: utm_source (where the click came from, for example instagram), utm_medium (the kind of place, for example reel or bio) and utm_campaign (your name for this post).",
          "Use only lowercase letters, numbers and hyphens, and keep each label short. Pick a pattern once, such as the topic and the month, and reuse it.",
        ],
      },
      {
        id: "example",
        heading: "An example",
        paragraphs: [
          "A link for a Reel about a free guide could end with ?utm_source=instagram&utm_medium=reel&utm_campaign=gmail-guide-dec. Share the short link for the kit and add ?c=gmail-guide-dec to name that one Reel.",
        ],
      },
      {
        id: "read",
        heading: "Reading the results",
        paragraphs: [
          "In the owner admin, open Leads and look at the campaign column. The campaign with the most free-kit claims is the post worth repeating.",
        ],
      },
    ],
  },
  {
    slug: "tell-me-about-yourself",
    title: "How to answer “Tell me about yourself” in an interview",
    summary:
      "A simple present, past and future structure for a 60 to 90 second answer, with a worked example and the mistakes that make interviewers stop listening.",
    author: "Chetan Pujari",
    updated: "2026-12-03",
    draft: false,
    sections: [
      {
        id: "why-they-ask",
        heading: "Why interviewers ask it",
        paragraphs: [
          "“Tell me about yourself” is usually the first real question in an interview, and it is not a request for your life story. The interviewer wants three things from it: a quick picture of who you are at work, a sense of whether your background fits this role, and a first impression of how clearly you speak when you are a little nervous.",
          "There is a fourth thing that most candidates miss. Interviewers often use your answer to decide what to ask next. Whatever you mention becomes the menu for the rest of the conversation. If you mention a project you are proud of, there is a good chance you will be asked about it, and you can prepare for that. If you mention something you cannot talk about in depth, you have handed them a hard follow-up question.",
          "So treat this answer as a short, planned introduction that points the interview towards your strongest material.",
        ],
      },
      {
        id: "structure",
        heading: "The present, past and future structure",
        paragraphs: [
          "The easiest structure to remember has three parts, in this order. Present: what you do now, such as your current role, or your course and year if you are a student. Past: one or two experiences that led you here and that matter for this job. Future: why this role is the next step you want.",
          "Starting with the present gives the listener an anchor straight away. Moving to the past adds proof that you can do the work. Ending on the future connects everything to their job, which is the part they care about most. If you start with your school days instead, the interviewer has to wait a long time before learning anything useful.",
          "Aim for 60 to 90 seconds spoken aloud, which is roughly 140 to 220 words at a normal pace. Much shorter and it sounds as if you have not prepared. Much longer and the interviewer starts waiting for you to finish rather than listening.",
        ],
      },
      {
        id: "example",
        heading: "A worked example",
        paragraphs: [
          "Here is an example for a made-up candidate: a final-year B.Com student applying for a junior accounts executive role at a firm that handles accounts for retail businesses. Change every detail to match your own situation; the shape is what matters.",
          "Present: “I’m in the final year of my B.Com, specialising in accounting, and for the last six months I’ve been doing a part-time internship at a small CA firm. Most of my work there is preparing GST working files and reconciling bank statements for their clients.”",
          "Past: “Before that, I managed the accounts for my college fest, which had a budget of around four lakh rupees. That was where I realised I enjoy making the numbers add up and keeping records clean. Since then I’ve also completed a Tally course so I’m comfortable with the software many small businesses use.”",
          "Future: “I applied here because your team looks after several retail clients, and I want to move from helping on files to owning a set of accounts from start to finish. This role looks like the right next step for that.”",
          "Notice what the example leaves out: school marks, hobbies, hometown and family background. None of these are wrong to share in another setting, but they do not help the interviewer decide whether you fit this job. Notice also that every sentence gives the interviewer something to ask about: the internship, the fest budget, the software, the reason for applying.",
        ],
      },
      {
        id: "adapt",
        heading: "Adapting it to your situation",
        paragraphs: [
          "If you already have work experience, the present part is your current role plus one concrete thing you are responsible for or achieved. The past part becomes a short summary of how your career led here, not a list of every job. Two earlier roles are usually enough.",
          "If you are changing careers, use the past part as a bridge. Name the skills that carry over and say plainly that you are making a switch. Interviewers worry more about candidates who seem to be hiding a change than about the change itself.",
          "If you have a gap in your history, mention it briefly and neutrally in the past part, say what you did during that time if it is relevant, and move on to the future part. One honest sentence is better than a long explanation. Never invent a job or a course to fill a gap; it is easy to check and it will cost you the offer if it comes out.",
        ],
      },
      {
        id: "prepare",
        heading: "How to prepare it without sounding rehearsed",
        paragraphs: [
          "Write the full answer out once, in your own words. Then cut it down to a few keywords for each part, for example: internship, GST files, reconciliation; fest budget, Tally; retail clients, own the accounts. Practise speaking from the keywords, not from the full text. This keeps the structure fixed while the exact wording comes out a little differently each time, which sounds natural.",
          "Record yourself on your phone and play it back. Check the time, listen for filler words, and notice whether you rush the ending. Most people speed up at the end because they are relieved; the future part is the one to slow down on.",
          "Before each interview, change two things: the past example you choose, so it matches what this job needs, and the future part, so it names something specific about this company. The present part can stay almost the same.",
        ],
      },
      {
        id: "mistakes",
        heading: "Mistakes to avoid",
        paragraphs: [
          "Reading out your resume line by line. The interviewer already has it. Use your answer to give the story behind it instead.",
          "Opening with personal details such as your date of birth, your parents’ occupations or your marital status. Some older interview advice suggests this, but most employers do not need it, and it uses up the time you have to make a good first impression.",
          "Being vague. “I am hardworking, passionate and a team player” could be said by anyone. One specific example does more than three general adjectives.",
          "Criticising a current or former employer. Even when it is deserved, it makes the interviewer wonder what you would say about them later.",
          "Ending without a link to the job. If your last sentence is about the past, the interviewer has to make the connection for you. Make it yourself.",
        ],
      },
      {
        id: "after",
        heading: "What happens after your answer",
        paragraphs: [
          "Expect the next questions to come from what you mentioned. For each item in your answer, prepare a longer version of about two minutes: what exactly you did, what was difficult, and what the result was. The STAR method, covered in its own guide on this site, is a good way to shape those longer answers.",
          "If the interviewer moves straight to an unrelated question, that is fine too. A clear opening still sets the tone, and you can bring your prepared examples back in later when a question gives you the chance.",
        ],
      },
    ],
  },
  {
    slug: "star-method-interview-answers",
    title: "How to answer behavioural interview questions with the STAR method",
    summary:
      "Turn your real experiences into clear, short stories for questions like “Tell me about a time you…”, with a worked example and a way to prepare six stories that cover most questions.",
    author: "Chetan Pujari",
    updated: "2026-12-03",
    draft: false,
    sections: [
      {
        id: "what-they-are",
        heading: "What behavioural questions are",
        paragraphs: [
          "Behavioural questions ask you to describe something you actually did. They usually start with “Tell me about a time when…”, “Give me an example of…” or “Describe a situation where…”. The idea behind them is simple: how you handled real situations in the past is a better guide to how you will work than what you say you would do in theory.",
          "That is why vague answers do badly here. “I always stay calm under pressure” is an opinion about yourself. “Last March, two days before a deadline, our printer broke and I…” is evidence. Interviewers are listening for evidence.",
        ],
      },
      {
        id: "four-parts",
        heading: "The four parts of STAR",
        paragraphs: [
          "STAR stands for Situation, Task, Action and Result. Situation is the background: where you were and what was going on. Task is what you were responsible for, or the problem you had to solve. Action is what you personally did. Result is what happened because of it, and ideally what you learned.",
          "The parts are not equal. Situation and Task together should take about a quarter of your answer; just enough for the listener to follow. Action should be the biggest part, because it is the only part that shows your skills. Result should be short and specific.",
          "Say “I”, not “we”, when you describe the action. Teamwork matters, but the interviewer is hiring you, not your team. You can say “the team decided to change the schedule, and my part was to…” to give credit while still making your own contribution clear.",
          "A full STAR answer usually takes between one and a half and two minutes. If yours runs much longer, the Situation is probably too detailed.",
        ],
      },
      {
        id: "example",
        heading: "A worked example",
        paragraphs: [
          "Question: “Tell me about a time you dealt with an unhappy customer.” Here is an answer from a made-up candidate who worked part-time at a mobile phone shop.",
          "Situation: “I worked weekends at a phone accessories shop. One Saturday a customer came back angry because a screen protector we had fitted the week before had started peeling, and he had a wedding to attend that evening.”",
          "Task: “The owner was out, so it was my job to sort it out without losing the customer, and without breaking the shop’s rule that we only replace items with a bill.”",
          "Action: “First I let him finish explaining and repeated the problem back so he knew I had understood. He did not have the bill, so I searched our sales register by date and the model of his phone and found the entry. I checked the protector and saw it had been fitted slightly off-centre, which was our mistake, not a product fault. I told him that honestly, removed it, fitted a new one, and asked him to check it before he left.”",
          "Result: “He left happy and came back a month later to buy a charger. I also suggested to the owner that we photograph the fitted screen for every customer so we could settle these questions quickly, and he started doing that.”",
          "Notice that the Action is the longest part, it is in the first person, and the Result includes a small but concrete change. Nothing in it is exaggerated. A modest story told clearly beats a dramatic one told vaguely.",
        ],
      },
      {
        id: "story-bank",
        heading: "Build a bank of six stories",
        paragraphs: [
          "You cannot predict every question, but you do not need to. Most behavioural questions fall into a handful of themes, and one good story can answer several of them. Prepare six stories before any interview and you will rarely be caught without something to say.",
          "Aim for one story in each of these areas: a success you are proud of; a mistake or failure and what you changed afterwards; a disagreement or conflict with someone; a time you worked under pressure or against a deadline; a time you took the lead or did something without being asked; and a time you had to learn something quickly.",
          "Keep them in a simple note or spreadsheet with one row per story and a column for each of the four STAR parts. Add a final column listing the questions that story could answer. The customer story above, for example, also works for “a time you solved a problem on your own” and “a time you improved a process”.",
          "Read through the bank the night before an interview and again on the way. You are refreshing your memory of what happened, not memorising lines.",
        ],
      },
      {
        id: "no-big-results",
        heading: "When you do not have impressive results",
        paragraphs: [
          "Freshers often worry that they have nothing to talk about. You have more than you think. College projects, group assignments, part-time jobs, internships, organising an event, helping with a family business, volunteering and coaching younger students all count. What matters is that you can describe your own actions clearly.",
          "Results do not have to be large. “The project was submitted on time and our professor used our report as an example for the next batch” is a perfectly good result. So is “It did not work, but I learned to check the data before building anything, and I have done that on every project since.”",
          "Never invent numbers or outcomes. Interviewers are trained to ask follow-up questions, such as “How did you measure that?” or “What did your manager say?”, and made-up details fall apart quickly. If you are unsure of an exact figure, say so: “roughly a third more sign-ups, from what I remember of the report”.",
        ],
      },
      {
        id: "failure-question",
        heading: "Handling the failure question",
        paragraphs: [
          "“Tell me about a time you failed” worries people more than any other behavioural question. The interviewer is not trying to catch you out. They want to see whether you can admit a mistake, take responsibility and learn from it.",
          "Choose a real mistake that had real consequences, but not one that was dishonest or caused serious harm. Spend one or two sentences on what went wrong and why it was your responsibility. Spend most of the answer on what you did to fix it and what you now do differently. End with evidence that the change stuck, such as a later situation where the new habit helped.",
          "Avoid fake failures such as “I work too hard”. Interviewers hear them often and they suggest you are not willing to be honest about yourself.",
        ],
      },
      {
        id: "mistakes",
        heading: "Common mistakes",
        paragraphs: [
          "Spending too long on the Situation. If the interviewer is still waiting to hear what you did after 45 seconds, cut the background down.",
          "Answering hypothetically. “I would listen to the customer and then…” is not an answer to “Tell me about a time…”. If you truly have no example, say so briefly, then describe the closest real situation you have.",
          "Forgetting the Result. Many answers stop at the Action, which leaves the interviewer wondering whether it worked. Always finish the story.",
          "Telling the same story for every question. Your bank of six exists so you can choose the best fit each time.",
        ],
      },
    ],
  },
  {
    slug: "one-page-resume-for-freshers",
    title: "How to write a one-page resume when you do not have much experience",
    summary:
      "What to put on a fresher’s resume, in what order, how to write bullet points that show what you did, and the formatting that hiring software can read.",
    author: "Chetan Pujari",
    updated: "2026-12-03",
    draft: false,
    sections: [
      {
        id: "one-page",
        heading: "Why one page is enough",
        paragraphs: [
          "A resume has one job: to get you an interview. It does not need to tell your whole story. The people who read resumes usually have many to get through, so they scan each one quickly for a few signals: relevant education, relevant experience or projects, and skills that match the job.",
          "When you are early in your career, one page is enough to show all of that. Keeping to one page also forces you to choose your strongest material, which makes the resume better. If you find yourself shrinking the font to make things fit, it is time to remove something instead.",
        ],
      },
      {
        id: "order",
        heading: "What to include, and in what order",
        paragraphs: [
          "Header. Your name, phone number, a professional email address (ideally some form of your name), your city, and a link to your LinkedIn profile or portfolio if you have one. You do not need a photo, your date of birth, your parents’ names, your religion or your marital status. Many older templates include these, but most private-sector employers do not ask for them and they take up space. Add them only if the job posting asks.",
          "Summary (optional). Two or three lines saying what you are looking for and what you bring. Skip it if it would only repeat what is already below. Avoid empty phrases like “seeking a challenging position in a reputed organisation”.",
          "Education. For freshers, education goes near the top. List your degree, college, years and your score if it is good. Include your class 12 details if you are a recent graduate; drop class 10 once you have a degree unless an employer asks for it.",
          "Projects and internships. This is usually the most important section for a fresher. For each one, give a title, dates and two or three bullet points about what you did.",
          "Skills. List skills you could demonstrate in an interview, grouped simply, for example tools, languages and methods. If you write “Excel”, be ready to talk about formulas, sorting and pivot tables.",
          "Achievements and activities. Competitions, certifications, leadership roles in clubs, volunteering. One line each is enough.",
        ],
      },
      {
        id: "bullets",
        heading: "Writing bullet points that show what you did",
        paragraphs: [
          "A useful pattern for every bullet point is: action verb, then what you did, then the result or scale. Start with a strong verb such as built, organised, analysed, wrote, reduced, led or tested.",
          "Compare these two. Weak: “Responsible for social media of college fest.” Stronger: “Planned and posted 30 Instagram posts for the college fest over six weeks, and tracked which ones brought the most registrations.” The second one tells the reader what you actually did and how much of it.",
          "Another pair. Weak: “Did a project on sales data.” Stronger: “Cleaned and analysed two years of sales data for a local store in Excel, and found that three products made up half of the revenue.”",
          "Use numbers when they are true and you can explain them. If you do not have a number, describe the scale in words, such as “for a class of 60 students” or “for a family business with two shops”. Never invent figures; interviewers ask about them.",
        ],
      },
      {
        id: "tailor",
        heading: "Tailoring it to each job",
        paragraphs: [
          "Keep one master resume with everything you might ever include. For each application, make a copy and adjust it to the job. Read the job posting carefully and note the skills and tasks it mentions most.",
          "Move the most relevant project to the top of its section. Use the same words the posting uses where they honestly describe your experience; if the posting says “data analysis” and you wrote “number crunching”, change it. Remove items that have nothing to do with this job to make space.",
          "This takes ten to fifteen minutes per application, and it is usually worth more than sending the same resume to fifty places.",
        ],
      },
      {
        id: "ats",
        heading: "Formatting that hiring software can read",
        paragraphs: [
          "Many companies use an applicant tracking system, software that collects applications and pulls text out of resumes so recruiters can search and filter them. If the software cannot read your resume properly, a person may never see it at its best.",
          "A few formatting habits keep you safe. Use a single-column layout. Use standard section headings such as Education, Experience, Projects and Skills. Use a common font such as Arial, Calibri or Times New Roman at a readable size. Do not put important text inside images, text boxes, or the page header or footer, because some systems skip those areas. Avoid tables for key information.",
          "A clean PDF is usually fine, and it keeps your layout fixed. If the posting asks for a Word file, send a Word file. Always follow the instructions in the posting over any general advice.",
          "Fancy templates with skill bars, icons and two coloured columns look good on design websites but often read poorly in this software, and the bars do not mean anything to a recruiter anyway. Simple is safer.",
        ],
      },
      {
        id: "file",
        heading: "Naming and sending the file",
        paragraphs: [
          "Name the file with your name and the word resume, for example Priya-Sharma-Resume.pdf. Never send a file called resume_final_new_2.pdf; it looks careless and it is hard for the recruiter to find later among other files.",
          "Check that your email address and phone number are correct, and that any links open the right page. Open the PDF on your phone as well as on a computer, since many recruiters first read applications on a phone.",
        ],
      },
      {
        id: "final-check",
        heading: "A final check before you send",
        paragraphs: [
          "Read the whole resume aloud, slowly. You will hear mistakes your eyes skip over. Check that dates use one format throughout, that past roles use past tense and your current role uses present tense, and that every bullet point starts with a verb.",
          "Then ask one person to read it for thirty seconds and tell you what they remember. If they cannot name your strongest project or skill, move it higher or make it clearer. That thirty-second test is close to how your resume will actually be read.",
        ],
      },
    ],
  },
  {
    slug: "follow-up-after-interview",
    title: "What to send after an interview: thank-you and follow-up emails",
    summary:
      "When to send a thank-you note, what to write, how long to wait before following up, and short examples you can adapt.",
    author: "Chetan Pujari",
    updated: "2026-12-03",
    draft: false,
    sections: [
      {
        id: "why",
        heading: "Why a short note helps",
        paragraphs: [
          "A thank-you email will not turn a weak interview into an offer, and not every company expects one. But it is quick, it is polite, and it does three useful things. It reminds the interviewer who you are while they are comparing candidates. It shows that you follow through. And it gives you one more chance to make a point you forgot to make in the room.",
          "The follow-up email, sent later if you have not heard back, does a different job: it keeps your application moving without being pushy. Both are short. Neither should take you more than ten minutes to write.",
        ],
      },
      {
        id: "before-you-leave",
        heading: "Before you leave the interview",
        paragraphs: [
          "The best follow-up starts with one question at the end of the interview: “What are the next steps, and when should I expect to hear back?” The answer tells you when it is reasonable to follow up, so you are not guessing.",
          "If you do not have the interviewer’s email address, it is fine to ask the HR person who arranged the interview whether they can pass on a short thank-you note, or to send it to HR directly and ask them to forward it.",
        ],
      },
      {
        id: "thank-you",
        heading: "What to write in a thank-you email",
        paragraphs: [
          "Send it the same day or within 24 hours. Keep it to four to six sentences. Thank them for their time, mention one specific thing you discussed, connect it to why you want the role, and close politely.",
          "Subject: Thank you – Junior Accounts Executive interview.",
          "Example body: “Dear Ms Rao, thank you for meeting me today about the Junior Accounts Executive role. I enjoyed hearing about how your team is moving its retail clients to monthly closing, and it made me even more interested in the role, since that is exactly the kind of routine I want to learn to run. I also wanted to add that I have used Tally for bank reconciliation during my internship, which I did not get a chance to mention. Thank you again, and I look forward to hearing about the next steps. Best regards, Arjun Mehta, phone number.”",
          "If you met several people, send each one a separate, slightly different note rather than one email copied to everyone. Mention something each person said.",
        ],
      },
      {
        id: "follow-up",
        heading: "Following up when you have not heard back",
        paragraphs: [
          "If they gave you a date, wait until that date has passed plus two or three working days. If they gave no date, wait about a week. Hiring often takes longer than anyone plans, and silence usually means the process is slow, not that you have been rejected.",
          "Keep the follow-up short and friendly. Example: “Dear Ms Rao, I hope you are well. I am writing to follow up on my interview on 14 November for the Junior Accounts Executive role. I am still very interested in the position and would be grateful for any update on the timeline. Thank you, Arjun Mehta.”",
          "If there is still no reply after another week or so, one more short message is reasonable. After that, keep applying elsewhere and let this one go. You can still say yes if they come back to you later.",
        ],
      },
      {
        id: "rejection",
        heading: "If you get a rejection",
        paragraphs: [
          "Reply briefly and politely. Thank them for considering you, say you would be glad to be considered for future roles, and, if you like, ask whether they could share one thing you could improve. Many companies will not give feedback, so do not take silence personally.",
          "Example: “Thank you for letting me know, and for your time during the process. I enjoyed learning about the team and would be happy to be considered for future openings. If you are able to share any feedback on my interview, I would find it very helpful.”",
          "This takes two minutes and is remembered. People move between companies, and the interviewer who rejected you this month may be hiring somewhere else next year.",
        ],
      },
      {
        id: "other-offer",
        heading: "If you get another offer while you wait",
        paragraphs: [
          "If you receive an offer from another company but would prefer this one, it is fine to tell them. Write that you have received an offer with a deadline, that this role is your first choice, and ask whether they can share their timeline. Be honest about the date.",
          "Never invent an offer to speed things up. It is easy to discover, and if they call your bluff you may lose both.",
        ],
      },
      {
        id: "mistakes",
        heading: "Mistakes to avoid",
        paragraphs: [
          "Spelling the interviewer’s name wrong. Check it against their email signature or the meeting invite.",
          "Sending a generic note that could be about any job. One specific detail from the conversation makes the difference.",
          "Following up every couple of days. One thank-you and one or two follow-ups spread over a few weeks is enough.",
          "Messaging interviewers on personal WhatsApp or social media accounts they did not give you for this purpose. Use the email or contact the company gave you.",
        ],
      },
    ],
  },
  {
    slug: "clip-gameplay-for-reels",
    title: "How to turn long gameplay recordings into short vertical clips",
    summary:
      "A repeatable routine for finding the best moments in a recording, cropping them to 9:16, and adding the opening and captions that make a short clip worth watching.",
    author: "Chetan Pujari",
    updated: "2026-12-23",
    draft: false,
    sections: [
      {
        id: "record",
        heading: "Record with clipping in mind",
        paragraphs: [
          "Good clips start before you press record. Choose one recording setting and stick to it, so every clip you make has the same size and frame rate. Many creators record at 1920 by 1080 pixels and 60 frames per second, which gives smooth motion and enough detail to crop a vertical slice out of the middle.",
          "If your recording software lets you, record game sound and your microphone on separate audio tracks. OBS Studio, for example, can do this in its advanced output settings. Separate tracks let you turn your voice up or the game down later without re-recording.",
          "Check your free storage before a long session. High-quality recordings are large, and running out of space halfway through a good moment is a common way to lose it.",
        ],
      },
      {
        id: "mark",
        heading: "Mark moments while you play",
        paragraphs: [
          "The slowest part of clipping is searching through hours of footage for the ten seconds that matter. Save yourself that search by marking moments as they happen.",
          "The simplest way is a note on your phone: when something good happens, type the time shown on your recording and one word, such as 1:12:40 escape. Many capture tools also have a replay buffer, which keeps the last few minutes in memory and saves them to a file when you press a key. OBS calls this the Replay Buffer, and console and graphics-card software often has a similar instant-replay option. Using one means your best moments are already cut out for you.",
          "At the end of a session you should have a short list of times instead of a long video to watch.",
        ],
      },
      {
        id: "choose",
        heading: "Choosing which moments to clip",
        paragraphs: [
          "Ask one question about each moment: would someone who has never played this game understand why it is interesting within the first two seconds? If the answer needs thirty seconds of setup, it is probably better as part of a longer video.",
          "Moments that tend to work as short clips are a surprise, such as something unexpected happening; a display of skill, such as a difficult move pulled off cleanly; a funny failure; and a strong reaction from you. Moments that tend not to work are slow menus, loading screens, and long stretches of travel.",
          "Trim the build-up hard. Start the clip as late as you can while it still makes sense, and end it as soon as the moment lands. A tight 20-second clip is usually better than a loose 60-second one.",
        ],
      },
      {
        id: "crop",
        heading: "Cropping to vertical",
        paragraphs: [
          "Reels, Shorts and similar feeds are vertical, with a shape of 9 by 16, usually exported at 1080 by 1920 pixels. Your recording is horizontal, so you need to decide which part of the picture to keep.",
          "There are three common layouts. A centre crop keeps the middle third of the screen at full height; it is simple and works when the action is in the middle. A split layout puts the gameplay in the top half and a zoomed-in detail, or your face camera, in the bottom half. A blurred-background layout shows the whole horizontal video in the middle with a blurred, enlarged copy filling the space above and below; it keeps everything visible but makes the action small on a phone.",
          "Whichever you choose, keep the important action and any text away from the very bottom and the right-hand edge of the frame, because the app places its buttons, captions and your username there.",
        ],
      },
      {
        id: "crop-example",
        heading: "The same moment in three layouts",
        paragraphs: [
          "The wide picture is a screenshot from Saltwater Circuit, a browser game I built with AI coding tools. It is a still picture, not a finished clip, but the choice is the same: a patrol car is chasing the yellow car, and you have to decide what to lose.",
          "Here is what each layout does to it, from left to right in the second picture. The centre crop is easy to fix: both cars fit if you slide the crop to the right instead of using the exact middle.",
        ],
        bullets: [
          "Centre crop: the yellow car is large and clear, but the edge cuts through the patrol car. The map and the speed are gone.",
          "Split: the top half shows both cars, and the bottom half zooms in on the yellow one. The map and the speed are gone here too.",
          "Blurred background: nothing is cut off, but the cars are small, and the speed and the radio message are hard to read on a phone.",
        ],
        figures: [
          {
            src: "/images/guides/clip-wide.webp",
            alt: "A night scene from a pixel-art driving game: a patrol car with its headlights on follows a yellow car along a seaside road, with a map, a speed display and a radio message on screen.",
            caption: "The full wide picture, before cropping.",
            width: 1440,
            height: 900,
          },
          {
            src: "/images/guides/clip-three-layouts.webp",
            alt: "The same scene three times in vertical shape: a centre crop that cuts off the patrol car, a split with a close-up of the yellow car below, and the whole wide picture over a blurred background.",
            caption: "Left: centre crop. Middle: split. Right: blurred background.",
            width: 1668,
            height: 960,
          },
        ],
        links: [
          {
            label: "Play Saltwater Circuit (needs a computer with a keyboard)",
            href: "https://chetanpujari5105.github.io/saltwater-circuit/",
          },
        ],
      },
      {
        id: "opening",
        heading: "The first two seconds",
        paragraphs: [
          "People decide very quickly whether to keep watching a short video. Do not spend the opening on a logo, a title card or a slow pan. Start on movement, or on the moment just before the action.",
          "A short line of text at the top of the screen can tell viewers what to watch for, for example “Watch the car on the left” or “I did not expect this to work”. Keep it to a few words, and make sure the clip actually delivers what the text promises. A clip that tricks people into watching tends to get swiped away, and viewers remember it.",
        ],
      },
      {
        id: "captions-sound",
        heading: "Captions and sound",
        paragraphs: [
          "Many people scroll with the sound off, so add captions for anything you say. Most editing apps can generate captions automatically; always read them through, because automatic captions often get game names and slang wrong.",
          "Balance your audio so your voice is clearly louder than the game, and avoid sudden loud sounds that make viewers reach for the volume.",
          "Be careful with music. Adding a popular song to your edit can get the clip muted or taken down. Use music from the app’s own audio library, which is licensed for use on that app, or tracks you have a clear licence to use.",
        ],
      },
      {
        id: "rules",
        heading: "Check the game’s rules before you post",
        paragraphs: [
          "Most game publishers allow people to share gameplay videos, but each one sets its own rules. Some restrict how you can earn money from videos, some ask you not to show certain story moments, and almost all forbid sharing leaked or unreleased material. Look for the publisher’s video or content policy on their website and read it before you build a channel around a game.",
          "Stick to footage you recorded yourself. Re-uploading other people’s clips without permission can lead to copyright strikes against your account.",
        ],
      },
      {
        id: "export",
        heading: "Export settings that hold up",
        paragraphs: [
          "Export as an MP4 file using the H.264 video format, at 1080 by 1920 pixels, with the same frame rate as your recording. These are widely supported settings and avoid surprises when you upload.",
          "Before posting, send the file to your phone and watch it there the way a viewer will. Check that text is readable, nothing important is hidden under the app’s buttons, and the sound level is comfortable.",
        ],
      },
      {
        id: "routine",
        heading: "A simple weekly routine",
        paragraphs: [
          "Clipping is easier as a habit than as a big project. One routine that works for many people: record as normal during the week and mark moments as they happen; set aside one sitting at the weekend to cut five clips from your marked list; schedule them across the following week; and note which ones people watched to the end. After a few weeks you will see which kinds of moments your audience likes, and you can watch for more of them while you play.",
        ],
      },
    ],
  },
  {
    slug: "write-a-reel-hook",
    title: "How to write a hook for a short video",
    summary:
      "Seven kinds of opening line for Reels and Shorts, how to make the picture, the text and your voice agree, and a simple way to test which opening works for your audience.",
    author: "Chetan Pujari",
    updated: "2026-12-23",
    draft: false,
    sections: [
      {
        id: "what-it-does",
        heading: "What a hook does",
        paragraphs: [
          "The hook is the first line, the first image, or both, at the very start of a short video. Its job is narrow: to give the viewer a reason to watch the next few seconds. It does not have to explain the whole video. It has to make the viewer want to know what happens next.",
          "A hook is a promise. The rest of the video has to keep it. If the opening promises a useful tip and the video spends twenty seconds on an introduction, viewers feel misled and leave. So write the hook after you know what the video delivers, not before.",
        ],
      },
      {
        id: "seven-types",
        heading: "Seven kinds of hook",
        paragraphs: [
          "The question. Ask something your viewer has wondered about. “Why does your phone battery drain faster in winter?” Works when the answer is genuinely useful and arrives quickly.",
          "The result first. Show or say the outcome, then show how you got there. “This is the resume that got me three interview calls in a week. Here is what I changed.” Only use real results.",
          "The mistake. Point out a common error. “Stop writing ‘hardworking’ on your resume.” People pay attention when they suspect they are doing something wrong.",
          "The how-to promise. State exactly what the viewer will learn. “How to answer ‘Tell me about yourself’ in three parts.” Clear and honest; it works well for teaching content.",
          "The specific person. Speak to one kind of viewer. “If you are a fresher applying for accounts jobs, watch this.” The right people stop; the wrong people scroll on, which is fine.",
          "The unfinished story. Start in the middle of something. “I had ten minutes before the interview and realised my resume had the wrong company name on it.” Viewers want to know how it ended. Use your own true stories only.",
          "The bold, defensible claim. Make a statement people might disagree with, and then back it up. “You do not need a cover letter for most jobs, and here is when you do.” Only make claims you can actually support in the video.",
        ],
      },
      {
        id: "show-and-say",
        heading: "Make the picture, the text and your voice agree",
        paragraphs: [
          "Most short videos have three channels at the start: what the viewer sees, the text on screen, and what you say. When all three point at the same idea, the hook lands faster.",
          "For example, for a video about resume mistakes: the picture is a resume with one line circled in red; the on-screen text says “Delete this line”; and you say “The first thing I would remove from almost every fresher resume is this.” A viewer watching with the sound off still gets the point from the picture and the text.",
          "Keep on-screen text short enough to read in about two seconds, place it near the top of the frame, and make sure it is large enough to read on a small phone.",
        ],
      },
      {
        id: "two-real-openings",
        heading: "Two of my own openings, taken apart",
        paragraphs: [
          "Both pictures below are from the first two seconds of my own videos. I am not sharing watch-time numbers here, so read them as examples of how an opening is built, not as proof that one works better.",
          "On the left, a video about using an Android phone from a Mac. The text says “Android on your Mac”. My first words are “This is my Android phone, and it is on my Mac.” The picture shows the phone’s screen on the laptop, with my hand pointing at it. All three say the same thing, so it makes sense with the sound off. This is the result-first kind of hook.",
          "On the right, a video about my animated Gmail logo. The text says “How I made my Gmail logo animate”, which is a how-to promise. I start with “Whenever I work with any freelancing client, they always ask me this one question”, and then say the question. The text and the voice fit together, but the picture is only me talking. With the sound off, the text has to do all the work.",
          "One way to make the second opening stronger is to show the moving logo while the first line is spoken. Try the same check on your own video: cover the text, then mute the sound, and see what is left.",
        ],
        figures: [
          {
            src: "/images/guides/reel-two-openings.webp",
            alt: "Two vertical video frames. Left: a hand points at an Android phone screen shown on a laptop, with the text Android on your Mac. Right: Chetan talks to the camera, with the text How I made my Gmail logo animate.",
            caption: "Left: the picture shows the promise. Right: only the text does.",
            width: 1104,
            height: 960,
          },
        ],
        links: [
          {
            label: "Watch the Android on Mac video on YouTube",
            href: "https://youtube.com/shorts/kbwh4YQA844",
          },
        ],
      },
      {
        id: "rewrites",
        heading: "Turning weak hooks into strong ones",
        paragraphs: [
          "Weak: “Hi guys, welcome back to my channel, today we are going to talk about interviews.” Stronger: “Three words that make interviewers stop listening.” The weak version spends the most valuable seconds on a greeting.",
          "Weak: “Some tips for gaming clips.” Stronger: “Your gameplay clips are probably starting five seconds too early.” The stronger version is specific and suggests the viewer might be making a fixable mistake.",
          "Weak: “Let me show you my file organisation.” Stronger: “How I find any file on my laptop in under ten seconds.” The stronger version names the benefit. Only say “ten seconds” if it is true for you; otherwise say “quickly”.",
        ],
      },
      {
        id: "pay-off",
        heading: "Pay off the hook quickly",
        paragraphs: [
          "After the hook, get to the substance as fast as you can. Cut greetings, long introductions and “before we start” asides. If your video is about three mistakes, the first mistake should appear within a few seconds.",
          "A useful check is to watch your own video and ask, at every cut, “Would I keep watching here?” If the honest answer is no, shorten that part or remove it.",
        ],
      },
      {
        id: "testing",
        heading: "Testing which hooks work for you",
        paragraphs: [
          "Different audiences respond to different openings, so test rather than guess. When you post, keep a simple note of the hook type you used. After a week or two, compare the videos using the insights in your app, especially how many viewers kept watching past the first few seconds and how many watched to the end.",
          "If you want a cleaner comparison, make two versions of the same video with different hooks and post them some days apart. Change only the hook; keep the rest identical. With small audiences the numbers move around a lot, so look for patterns across several videos rather than trusting a single result.",
        ],
      },
      {
        id: "mistakes",
        heading: "Mistakes to avoid",
        paragraphs: [
          "Clickbait. A hook that the video does not deliver on might get a few extra seconds of watching, but it trains your audience to distrust you.",
          "Hooks that are too clever. If the viewer has to think hard to understand the opening, they will scroll on before they work it out.",
          "Saying the same hook every time. Patterns help, but if every video starts with “Stop doing this”, regular viewers stop noticing.",
          "Making promises you cannot back up, such as guaranteed jobs, income or follower numbers. These mislead people and can break the platform’s rules.",
        ],
      },
    ],
  },
  {
    slug: "name-files-and-folders",
    title: "A simple system for naming files and folders so you can always find them",
    summary:
      "Date-first file names, a three-level folder limit and one weekly habit that end the hunt for “final_v2_REAL.pdf”.",
    author: "Chetan Pujari",
    updated: "2026-12-03",
    draft: false,
    sections: [
      {
        id: "problem",
        heading: "Why files get lost",
        paragraphs: [
          "Files rarely disappear. They get lost because they were saved with names that made sense at the time and mean nothing a month later: document1.docx, new.pdf, final_final.pptx. Searching does not help much when the name has no useful words in it.",
          "A naming system fixes this by deciding, once, how every file will be named. You stop making the choice each time, and your future self knows what to search for. It takes a few days to become a habit and saves time every week after that.",
        ],
      },
      {
        id: "file-names",
        heading: "A file-name pattern that works",
        paragraphs: [
          "Use this pattern: date, then topic, then detail, then version. For example: 2026-11-28_resume_accounts-executive_v02.pdf.",
          "Write the date as year, month, day, with hyphens. This is the international standard date format, ISO 8601, and its big advantage is that files named this way sort into date order automatically in any folder. Dates written as day-month-year sort wrongly, putting 01-12-2026 before 28-11-2026.",
          'Use lowercase letters, and use hyphens or underscores instead of spaces. A simple rule is underscores between the parts of the pattern and hyphens inside a part, as in the example above. Avoid special characters: Windows does not allow \\ / : * ? " < > | in file names, and other characters can cause trouble when files move between phones, computers and cloud storage.',
          "Keep names short enough to read at a glance. The topic and detail should be the words you would type into search when looking for the file.",
        ],
      },
      {
        id: "versions",
        heading: "Handling versions",
        paragraphs: [
          "When you make a new version of a file, increase the version number: v01, v02, v03. Use two digits with a leading zero so that v10 sorts after v09 instead of after v01.",
          "Avoid the word final in file names. There is almost always another change, which is how you end up with final_v2_REAL.pdf. Instead, when a version is finished, move it to a folder for finished work, or keep only the latest version in the main folder and move older ones to an old-versions folder inside it.",
        ],
      },
      {
        id: "folders",
        heading: "Folders: three levels at most",
        paragraphs: [
          "Deep folder trees feel organised but slow you down, because every file needs a long chain of decisions. Try to keep to three levels: an area of your life or work, a project within it, and occasionally one more level inside a big project.",
          "For example: Work, then Client-Name, then Invoices. Or Study, then Semester-5, then Taxation. If you need a fourth level, the project is probably big enough to become its own top-level folder.",
          "Number your top-level folders if you want them in a fixed order: 00-inbox, 10-work, 20-study, 30-personal, 99-archive. The gaps let you add new areas later without renumbering.",
          "The 00-inbox folder is where anything goes when you are in a hurry. The 99-archive folder is where finished projects go so they stop cluttering your daily view but are still searchable.",
        ],
      },
      {
        id: "examples",
        heading: "Examples you can copy",
        paragraphs: [
          "Job search: a folder called 2026-job-search containing a master resume, one tailored copy per application named like 2026-11-28_resume_acme-accounts_v01.pdf, and a simple spreadsheet listing each application, its date and its status.",
          "Student: Study, then Semester-5, then one folder per subject, with notes named like 2026-08-14_taxation_gst-basics.pdf and assignments named like 2026-09-02_taxation_assignment-2_v03.docx.",
          "Freelancer or small seller: Work, then one folder per client, then Briefs, Drafts, Delivered and Invoices. Invoices named like 2026-11-30_invoice_client-name_0042.pdf, with a running invoice number at the end.",
        ],
      },
      {
        id: "downloads",
        heading: "Treat Downloads as a waiting room",
        paragraphs: [
          "Your Downloads folder fills up with files that were only needed once, and important files get buried among them. Treat it as a waiting room, not a home. Anything worth keeping should be renamed with your pattern and moved to its proper folder; everything else can be deleted.",
          "The same goes for files received on WhatsApp or by email. Save the ones you need, rename them properly, and file them. A file called IMG-20261128-WA0013.jpg is hard to find again.",
        ],
      },
      {
        id: "weekly-habit",
        heading: "The fifteen-minute weekly habit",
        paragraphs: [
          "Pick one time each week, such as Friday evening, and spend fifteen minutes tidying. Empty the inbox folder by renaming and filing everything in it. Clear out the Downloads folder. Move any finished projects to the archive.",
          "Fifteen minutes a week keeps the system working. Without it, even a good system slowly fills up with unnamed files, and you are back to searching.",
        ],
      },
      {
        id: "search",
        heading: "Let search do the rest",
        paragraphs: [
          "Once your files have descriptive names, your computer’s built-in search becomes far more useful. On Windows, the search box in the taskbar or File Explorer finds files by name. On a Mac, Spotlight does the same. Typing resume acme or invoice 2026-11 will find exactly what you need, because you chose those words on purpose when you saved the file.",
          "That is the real goal of the system: not perfect folders, but files you can find in seconds by typing what you remember about them.",
        ],
      },
    ],
  },
];

/** Approved guides: indexed, in the sitemap and linked from the footer. */
export const publishedGuides = guides.filter((g) => !g.draft);

/** Drafts exist only off production (local and Vercel previews), so the owner can read them there. */
export function visibleGuides() {
  return process.env.VERCEL_ENV === "production" ? publishedGuides : guides;
}

export function getGuide(slug: string) {
  return visibleGuides().find((g) => g.slug === slug) ?? null;
}
