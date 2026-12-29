// where jobs are posted: group | name | what is there | link
const SITES=`
Start here|LinkedIn Jobs|The biggest one. Turn on alerts, apply on day one.|https://www.linkedin.com/jobs/
Start here|Indeed|Every kind of job, every city.|https://www.indeed.com/
Start here|Google Jobs|Type any job. It collects them from everywhere.|https://www.google.com/search?q=jobs+near+me
Start here|Glassdoor|See the pay and what workers say first.|https://www.glassdoor.com/Job/index.htm
Start here|Levels.fyi Jobs|Tech jobs with the real pay next to them.|https://www.levels.fyi/jobs
Start here|Hiring Cafe|Jobs taken straight from company pages.|https://hiring.cafe/
From home|We Work Remotely|One of the oldest boards for remote work.|https://weworkremotely.com/
From home|Remote OK|Remote jobs, many with the pay shown.|https://remoteok.com/
From home|Remotive|Remote jobs in tech and more.|https://remotive.com/
From home|Himalayas|Shows which countries can apply.|https://himalayas.app/jobs
From home|Working Nomads|A short list every day.|https://www.workingnomads.com/jobs
From home|Dynamite Jobs|Small online companies.|https://dynamitejobs.com/
AI and startups|Work at a Startup|One form for many Y Combinator companies.|https://www.workatastartup.com/
AI and startups|Wellfound|Startups, with pay and shares.|https://wellfound.com/jobs
AI and startups|HN Who is hiring|A new thread on the first of each month.|https://hnhiring.com/
AI and startups|80,000 Hours|Jobs that do good, many in AI safety.|https://jobs.80000hours.org/
AI and startups|Built In|Tech jobs city by city.|https://builtin.com/jobs
After university|Handshake|Made for students. Use your school mail.|https://joinhandshake.com/
After university|New grad jobs on GitHub|A live list that many people watch.|https://github.com/SimplifyJobs/New-Grad-Positions
After university|Summer 2027 internships|The same, for summer.|https://github.com/SimplifyJobs/Summer2027-Internships
After university|WayUp|First jobs and internships.|https://www.wayup.com/
After university|The Muse|See the office before you apply.|https://www.themuse.com/search
After university|Idealist|Work for a good cause.|https://www.idealist.org/en/
No degree|Apprenticeship.gov|Learn a trade and get paid from day one.|https://www.apprenticeship.gov/apprenticeship-job-finder
No degree|NEIEP|The door to elevator work.|https://www.neiep.org/
No degree|Electrical Training Alliance|The door to electrician work.|https://www.electricaltrainingalliance.org/
No degree|United Association|Plumbers and pipe welders.|https://ua.org/
No degree|Job Corps|Free training if you are 16 to 24.|https://www.jobcorps.gov/
No degree|Snagajob|Work by the hour, start soon.|https://www.snagajob.com/
Health|Health eCareers|Doctors, nurses, assistants.|https://www.healthecareers.com/
Health|Vivian|Nurse jobs with the weekly pay.|https://www.vivian.com/
Health|PracticeLink|Jobs for doctors.|https://www.practicelink.com/
Health|DentalPost|Dentists and hygienists.|https://www.dentalpost.net/
Money and law|eFinancialCareers|Banks, funds and trading.|https://www.efinancialcareers.com/
Money and law|LawCrossing|Law firms of any size.|https://www.lawcrossing.com/
Money and law|OpenQuant|Quant and trading jobs.|https://openquant.co/
Money and law|DW Simpson|Only actuaries.|https://www.dwsimpson.com/
Sky and sea|AviationJobSearch|Pilots, mechanics, crew.|https://www.aviationjobsearch.com/
Sky and sea|JSfirm|Aircraft work in America.|https://www.jsfirm.com/
Sky and sea|gCaptain jobs|Work at sea.|https://jobs.gcaptain.com/
Sky and sea|Space Careers|Rockets and satellites.|https://www.space-careers.com/
Create|Dribbble jobs|For designers.|https://dribbble.com/jobs
Create|ProductionHUB|Film and video crews.|https://www.productionhub.com/jobs
Create|Mandy|Film, theatre, TV.|https://www.mandy.com/
Create|ProBlogger jobs|For writers.|https://problogger.com/jobs/
Create|Archinect jobs|For architects.|https://archinect.com/jobs
Government|USAJOBS|The whole US government.|https://www.usajobs.gov/
Government|EURES|Jobs in all of Europe.|https://eures.europa.eu/
Government|UN Careers|The United Nations.|https://careers.un.org/
`;
// free classes, books and videos that fit many jobs: kind | title | what you get | link (? = a paid book, opens in a library; plain words = a YouTube search)
const EXTRA=`
Course|CS50, Harvard|The best first class in code. Free.|https://cs50.harvard.edu/x/
Course|freeCodeCamp|Thousands of hours of code classes. Free.|https://www.freecodecamp.org/learn
Course|Learning how to learn|Learn any job faster.|https://www.coursera.org/learn/learning-how-to-learn
Course|Khan Academy|Maths and science from zero.|https://www.khanacademy.org/
Course|Google career certificates|Data, design, security, projects.|https://grow.google/certificates/
Course|MIT OpenCourseWare|Real MIT classes, all free.|https://ocw.mit.edu/
Course|Anthropic courses|How to work with Claude.|https://github.com/anthropics/courses
Course|Missing Semester, MIT|The tools nobody teaches at school.|https://missing.csail.mit.edu/
Book|What Color Is Your Parachute?|The classic about changing your job.|?
Book|So Good They Can't Ignore You|Cal Newport. Why skill beats passion.|?
Book|Never Split the Difference|Chris Voss. How to ask for more money.|?
Book|Designing Your Life|Burnett and Evans. Try 3 lives on paper first.|?
Book|Range|David Epstein. For people who changed their mind late.|?
Book|The 2-Hour Job Search|Steve Dalton. A system, not luck.|?
Book|Deep Work|Cal Newport. Two good hours beat ten bad ones.|?
Book|Show Your Work!|Austin Kleon. Get found by people who hire.|?
Book|Tech Interview Handbook|Free. Everything for a tech interview.|https://www.techinterviewhandbook.org/
Book|System Design Primer|Free on GitHub.|https://github.com/donnemartin/system-design-primer
Book|Developer roadmaps|A clear map for many tech jobs. Free.|https://roadmap.sh/
Video|Steve Jobs at Stanford|15 minutes. Watch it before you quit.|steve jobs stanford commencement speech 2005
Video|Tell me about yourself|The question you will always get.|tell me about yourself best answer interview
Video|How to ask for more money|Real talks about pay.|salary negotiation real example conversation
Video|I quit my job at 35|People who did it.|i quit my job at 35 career change story
Video|Neural networks, 3Blue1Brown|AI, drawn so that you see it.|3blue1brown neural networks
Video|Learn Python in one video|Start tonight.|python full course for beginners freecodecamp
Video|A CV that gets calls|Before and after.|resume before and after recruiter
`;
// guides: id | title | one line | colour | picture | steps | text to copy
const GUIDES=[
['cv','The one page CV','They look at it for a few seconds. Win those seconds.','#DDE6FF','pm',['One page. White paper, black text, no photo, no icons.','First line: the job you want and your best number. Support lead. Cut the wait from 9 hours to 40 minutes.','Each line starts with what you did and ends with a number.','Put links to your work at the top, not at the bottom.','Take 5 words from the job post and use them, if they are true.','Save it as Name-Job.pdf and send it on the first day.'],'Write my CV for one job.\nJob post: [paste it here]\nWhat I did in my life: [write it like you talk, with numbers]\nRules: one page, simple words, every line ends with a result, do not invent anything. If a number is missing, ask me.'],
['msg','The message that gets an answer','Five lines to a person, not to a form.','#FFE1C7','marketing',['Find the person who would be your boss, not HR.','Say one true thing about their work.','Say what you can do for them, with one proof.','Ask for 15 minutes, not for a job.','No answer after 5 days? Write once more, then stop.'],'Hi [name],\nI saw [one real thing they made]. I liked [what exactly].\nI do [your skill]. Last month I [one result with a number]: [link].\nI want to work on [their problem]. Can I ask you 3 questions this week, 15 minutes?\nThank you, [your name]'],
['proof','Proof in 14 days','No experience? Make some.','#DDF3E4','aerospace',['Days 1 to 2: pick a real problem of a real person.','Days 3 to 9: solve it in the smallest way.','Day 10: ask that person to use it. Watch and stay quiet.','Days 11 to 12: fix the worst thing.','Day 13: write one page. The problem, what you did, what changed.','Day 14: post it and send it to 5 people who hire.'],'I want to become a [job]. I have 14 days and 1 hour a day.\nGive me 5 small projects that prove I can do it. For each one: who needs it, what I make each day, and how I show the result.\nThen ask me which one I choose and guide me day by day.'],
['int','The interview','Can you, will you, are you nice to work with. That is all they ask.','#EBE0FF','psych',['Prepare 5 short stories: a win, a mistake, a fight, a hard week, an idea.','Every story has a start, what you did, and a number at the end.','Say your answers out loud 3 times. In your head does not count.','Ask them: what does a great first year look like?','Write a thank you note the same day, 3 lines.'],'Be a strict interviewer for this job: [paste the job post].\nAsk me one question at a time. After each answer give me a mark from 1 to 10 and one thing to fix.\nAfter 8 questions tell me honestly if you would hire me.'],
['pay','Ask for more money','One quiet minute that can be worth years.','#FFD9DE','finmgr',['Do not say a number first. Ask what they planned for this job.','Look up the pay on Levels.fyi and Glassdoor before the call.','When you hear the number, say thank you and wait 3 seconds.','Ask once, with a reason. Then stop talking.','If the pay cannot move, ask for days off, a start bonus or a review in 6 months.','Get it in writing before you quit anything.'],'Thank you, I am really happy about this offer.\nI looked at the pay for this job and I bring [your proof]. I was thinking about [number, a bit above what you want].\nCan we get closer to that?'],
['quit','Quit the right way','Leave like a professional. You will meet these people again.','#D3F0EE','security',['Save 3 to 6 months of rent and food first.','Wait for a signed offer. A nice call is not an offer.','Check what happens with your insurance and your last pay.','Tell your boss first, in person, in 2 minutes.','Finish well and write down how your work is done.','Do not say what you really think on the last day.'],'Hi [boss],\nI want to tell you that I am leaving. My last day is [date].\nThank you for [one true thing]. I will finish [task] and write down everything for the next person.\n[your name]'],
['scam','Spot a fake job','Six signs that it is a scam.','#FFF0C2','actuary',['They hire you without a call.','They ask you to pay for training or a laptop.','They send you a check and want part of it back.','The mail is not from the company address.','They only write on Telegram or WhatsApp.','The pay is huge and the work is easy. Open the company site yourself and look for the job there.'],'Check this job offer for signs of a scam. Be careful and tell me what you cannot know.\n[paste the message]\nGive me: the red flags, what looks fine, and 3 things I must check myself before I answer.'],
['switch','Change your job after 30','You do not start from zero. You start from experience.','#E3E8EF','train',['Write down everything you do well now, also the boring things.','Look for a job where half of that is useful.','Learn only the missing half.','Ask to watch somebody work for one day in the new field.','Use your old field as your power: a nurse who codes, a driver who runs logistics.'],'I am [age] and I worked as [your jobs] for [years].\nMy skills: [list them, also the small ones].\nFind 5 better paid jobs where at least half of my skills are useful. For each: what I already have, what is missing, how long it takes, and the first step this week.']];
// a saved copy from the Anthropic job board, used only when the live list cannot load: title | place | first posted | number in the link
const SAVED=`
Applied AI Architect|Sydney|2026-11-02|5450798008
AI Outcomes Manager, Industries|New York, San Francisco, Austin, Chicago|2026-04-03|5068570008
AI Outcomes Manager, Financial Services|New York, San Francisco, Seattle|2026-08-17|5391062008
Anthropic Fellows Program, AI Safety and Security|London, San Francisco, Remote in the US|2026-04-09|5183044008
AI Infrastructure Operations, Demand Planning|San Francisco, New York|2026-08-11|5382750008
Account Executive, AI Native|New York, San Francisco|2024-12-20|4461450008
Account Executive, Beneficial Deployments|London|2026-12-03|5499991008
Account Executive, Beneficial Deployments, India|Bangalore|2026-12-10|5505190008
Account Executive, Nonprofit|San Francisco, New York|2025-11-12|4976314008
Account Executive, Public Sector|Singapore|2026-08-20|5391381008
Accounts Receivable Lead, EMEA|Dublin|2026-12-11|5474624008
Administrative Business Partner, Reinforcement Learning|San Francisco|2026-12-04|5503243008
APAC Tax Lead|Singapore|2026-08-11|5358148008
Audit Operations Lead|San Francisco|2026-10-21|5459290008
`,SAVED_ON='22 December 2026';
