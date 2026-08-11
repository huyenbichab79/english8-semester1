import Grade8ReviewShell from "./Grade8ReviewShell";

const activities = [
  {
    "id": "vocabulary",
    "number": "01",
    "icon": "📖",
    "title": "Vocabulary Review",
    "shortLabel": "Vocabulary",
    "description": "Review key words about leisure activities, countryside life, and teenagers.",
    "detail": "8 questions · audio support",
    "questions": [
      {
        "id": "r1-v1",
        "skill": "Unit 1",
        "prompt": "Which word means “to look through websites or information on the internet”?",
        "options": [
          "browse",
          "cultivate",
          "concentrate"
        ],
        "answer": "browse",
        "explanation": "Browse means look through information, especially on the internet."
      },
      {
        "id": "r1-v2",
        "skill": "Unit 1",
        "prompt": "Which phrase means spending time relaxing with friends?",
        "options": [
          "hang out",
          "plough a field",
          "log on to"
        ],
        "answer": "hang out",
        "explanation": "Hang out means spend informal time with other people."
      },
      {
        "id": "r1-v3",
        "skill": "Unit 1",
        "prompt": "The word “detest” means ______.",
        "options": [
          "dislike very much",
          "enjoy a little",
          "do regularly"
        ],
        "answer": "dislike very much",
        "explanation": "Detest expresses a very strong dislike."
      },
      {
        "id": "r1-v4",
        "skill": "Unit 2",
        "prompt": "Farmers ______ the soil before planting crops.",
        "options": [
          "plough",
          "upload",
          "socialise"
        ],
        "answer": "plough",
        "explanation": "Plough means turn over the soil before planting."
      },
      {
        "id": "r1-v5",
        "skill": "Unit 2",
        "prompt": "A place where fruit trees are grown is an ______.",
        "options": [
          "orchard",
          "forum",
          "account"
        ],
        "answer": "orchard",
        "explanation": "An orchard is an area of land where fruit trees are grown."
      },
      {
        "id": "r1-v6",
        "skill": "Unit 2",
        "prompt": "A picturesque village is ______.",
        "options": [
          "beautiful and attractive",
          "very stressful",
          "full of notifications"
        ],
        "answer": "beautiful and attractive",
        "explanation": "Picturesque describes a place that is attractive, like a picture."
      },
      {
        "id": "r1-v7",
        "skill": "Unit 3",
        "prompt": "A message from an app that tells you about something new is a ______.",
        "options": [
          "notification",
          "harvest",
          "specialty"
        ],
        "answer": "notification",
        "explanation": "A notification is an alert from an app or device."
      },
      {
        "id": "r1-v8",
        "skill": "Unit 3",
        "prompt": "Good ______ helps a group finish a project successfully.",
        "options": [
          "teamwork",
          "pressure",
          "cattle"
        ],
        "answer": "teamwork",
        "explanation": "Teamwork means working well together as a group."
      }
    ]
  },
  {
    "id": "grammar",
    "number": "02",
    "icon": "✍️",
    "title": "Grammar Review",
    "shortLabel": "Grammar",
    "description": "Practise verbs of liking, comparative adverbs, and simple or compound sentences.",
    "detail": "8 questions",
    "questions": [
      {
        "id": "r1-g1",
        "skill": "Unit 1 Grammar",
        "prompt": "My sister adores ______ photos in her free time.",
        "options": [
          "taking",
          "take",
          "to taking"
        ],
        "answer": "taking",
        "explanation": "Adore is followed by a verb in the -ing form."
      },
      {
        "id": "r1-g2",
        "skill": "Unit 1 Grammar",
        "prompt": "Do you enjoy ______ to music?",
        "options": [
          "listening",
          "listen",
          "to listened"
        ],
        "answer": "listening",
        "explanation": "Enjoy is followed by V-ing."
      },
      {
        "id": "r1-g3",
        "skill": "Unit 1 Grammar",
        "prompt": "She is interested in ______ DIY projects.",
        "options": [
          "doing",
          "do",
          "to do"
        ],
        "answer": "doing",
        "explanation": "After the preposition in, use V-ing."
      },
      {
        "id": "r1-g4",
        "skill": "Unit 2 Grammar",
        "prompt": "My brother runs ______ than me.",
        "options": [
          "faster",
          "more fast",
          "fastest"
        ],
        "answer": "faster",
        "explanation": "The comparative form of the short adverb fast is faster."
      },
      {
        "id": "r1-g5",
        "skill": "Unit 2 Grammar",
        "prompt": "Lan speaks English ______ than Mai.",
        "options": [
          "more fluently",
          "fluentlier",
          "most fluently"
        ],
        "answer": "more fluently",
        "explanation": "Use more before a long adverb such as fluently."
      },
      {
        "id": "r1-g6",
        "skill": "Unit 3 Grammar",
        "prompt": "“Mai and Hoa enjoy school clubs.” is a ______.",
        "options": [
          "simple sentence",
          "compound sentence",
          "question"
        ],
        "answer": "simple sentence",
        "explanation": "It has a compound subject but only one independent clause."
      },
      {
        "id": "r1-g7",
        "skill": "Unit 3 Grammar",
        "prompt": "I felt stressed, ______ I took a short break.",
        "options": [
          "so",
          "but",
          "or"
        ],
        "answer": "so",
        "explanation": "So introduces a result."
      },
      {
        "id": "r1-g8",
        "skill": "Unit 3 Grammar",
        "prompt": "Which sentence is punctuated correctly?",
        "options": [
          "She studied hard; therefore, she passed.",
          "She studied hard therefore; she passed.",
          "She studied, hard therefore she passed."
        ],
        "answer": "She studied hard; therefore, she passed.",
        "explanation": "Use a semicolon before therefore and a comma after it."
      }
    ]
  },
  {
    "id": "reading",
    "number": "03",
    "icon": "📚",
    "title": "Reading & Listening",
    "shortLabel": "Reading",
    "description": "Read or listen to a short text combining ideas from Units 1–3.",
    "detail": "1 passage · 8 questions",
    "passage": "Mai lives in a peaceful village, but she studies at a school in a nearby town. At weekends, she often helps her grandparents on their farm. She feeds the cattle, picks fruit in the orchard, and takes photos of the picturesque fields.\n\nIn her free time, Mai enjoys browsing the internet and chatting with her friends. However, she turns off notifications when she does homework because she wants to concentrate. She also joins a school club. The members share ideas, organise competitions, and practise teamwork. Mai sometimes feels pressure before a test, but she talks to her peers and stays calm.",
    "questions": [
      {
        "id": "r1-r1",
        "prompt": "Where does Mai live?",
        "options": [
          "In a peaceful village",
          "In a large city",
          "At her school"
        ],
        "answer": "In a peaceful village",
        "explanation": "The first sentence says that Mai lives in a peaceful village."
      },
      {
        "id": "r1-r2",
        "prompt": "What does Mai do in the orchard?",
        "options": [
          "She picks fruit.",
          "She uploads videos.",
          "She feeds notifications."
        ],
        "answer": "She picks fruit.",
        "explanation": "The passage says that she picks fruit in the orchard."
      },
      {
        "id": "r1-r3",
        "prompt": "Why does Mai turn off notifications?",
        "options": [
          "To concentrate on homework",
          "To avoid the countryside",
          "To grow crops"
        ],
        "answer": "To concentrate on homework",
        "explanation": "She turns them off because she wants to concentrate."
      },
      {
        "id": "r1-r4",
        "prompt": "What do the school club members organise?",
        "options": [
          "Competitions",
          "Harvest machines",
          "Ferry trips"
        ],
        "answer": "Competitions",
        "explanation": "The members organise competitions."
      },
      {
        "id": "r1-r5",
        "prompt": "Which skill do the club members practise?",
        "options": [
          "Teamwork",
          "Milking cattle",
          "Ploughing"
        ],
        "answer": "Teamwork",
        "explanation": "They share ideas and practise teamwork."
      },
      {
        "id": "r1-r6",
        "prompt": "When does Mai sometimes feel pressure?",
        "options": [
          "Before a test",
          "When she picks fruit",
          "At every weekend"
        ],
        "answer": "Before a test",
        "explanation": "The passage says she sometimes feels pressure before a test."
      },
      {
        "id": "r1-r7",
        "prompt": "The word “picturesque” is closest in meaning to ______.",
        "options": [
          "beautiful",
          "stressful",
          "virtual"
        ],
        "answer": "beautiful",
        "explanation": "Picturesque means visually attractive or beautiful."
      },
      {
        "id": "r1-r8",
        "prompt": "What is the main idea of the passage?",
        "options": [
          "Mai balances countryside activities, online life, and school responsibilities.",
          "Mai dislikes all leisure activities.",
          "Mai only wants to become a farmer."
        ],
        "answer": "Mai balances countryside activities, online life, and school responsibilities.",
        "explanation": "The passage combines Mai’s rural life, leisure interests, and school life."
      }
    ]
  },
  {
    "id": "writing",
    "number": "04",
    "icon": "📝",
    "title": "Writing Builder",
    "shortLabel": "Writing",
    "description": "Choose clear and correct sentences about leisure, the countryside, and teenage life.",
    "detail": "8 guided questions",
    "questions": [
      {
        "id": "r1-w1",
        "prompt": "Choose the correct sentence.",
        "options": [
          "I enjoy listening to music after school.",
          "I enjoy listen to music after school.",
          "I enjoy to listening music after school."
        ],
        "answer": "I enjoy listening to music after school.",
        "explanation": "Enjoy is followed by V-ing."
      },
      {
        "id": "r1-w2",
        "prompt": "Choose the best sentence about countryside life.",
        "options": [
          "Farmers work harder during harvest time.",
          "Farmers work more hard during harvest time.",
          "Farmers work hardest than before."
        ],
        "answer": "Farmers work harder during harvest time.",
        "explanation": "Harder is the correct comparative form of hard."
      },
      {
        "id": "r1-w3",
        "prompt": "Choose the best compound sentence.",
        "options": [
          "I like social media, but I limit my screen time.",
          "I like social media but, I limit my screen time.",
          "I like social media limit my screen time."
        ],
        "answer": "I like social media, but I limit my screen time.",
        "explanation": "Use a comma before but when it joins two independent clauses."
      },
      {
        "id": "r1-w4",
        "prompt": "Which is the best topic sentence for a paragraph about a hobby?",
        "options": [
          "My favourite leisure activity is making crafts.",
          "The orchard has many cattle.",
          "Notifications are always a crop."
        ],
        "answer": "My favourite leisure activity is making crafts.",
        "explanation": "It clearly introduces a paragraph about a hobby."
      },
      {
        "id": "r1-w5",
        "prompt": "Which sentence best follows: “The village is peaceful and picturesque.”",
        "options": [
          "Therefore, many visitors enjoy taking photos there.",
          "However, teamwork is a notification.",
          "Or the villagers browse a tractor."
        ],
        "answer": "Therefore, many visitors enjoy taking photos there.",
        "explanation": "Therefore introduces a logical result."
      },
      {
        "id": "r1-w6",
        "prompt": "Choose the clearest advice for a stressed teenager.",
        "options": [
          "Take a short break and talk to someone you trust.",
          "Upload every notification during class.",
          "Avoid all teamwork and sleep."
        ],
        "answer": "Take a short break and talk to someone you trust.",
        "explanation": "This is clear and practical advice."
      },
      {
        "id": "r1-w7",
        "prompt": "Choose the correctly punctuated sentence.",
        "options": [
          "The work was difficult; however, we stayed calm.",
          "The work was difficult however; we stayed calm.",
          "The work was; difficult however we stayed calm."
        ],
        "answer": "The work was difficult; however, we stayed calm.",
        "explanation": "Use a semicolon before however and a comma after it."
      },
      {
        "id": "r1-w8",
        "prompt": "Choose the best concluding sentence.",
        "options": [
          "These activities help teenagers relax, connect, and learn useful skills.",
          "A ferry is more stressful than a notification.",
          "The paragraph has no main idea."
        ],
        "answer": "These activities help teenagers relax, connect, and learn useful skills.",
        "explanation": "It summarises the benefits of the activities."
      }
    ]
  },
  {
    "id": "games",
    "number": "05",
    "icon": "🎮",
    "title": "Review Games",
    "shortLabel": "Games",
    "description": "Complete a friendly word and grammar challenge.",
    "detail": "8 quick rounds",
    "questions": [
      {
        "id": "r1-game1",
        "prompt": "Word Hunt: Which word belongs to countryside life?",
        "options": [
          "paddy field",
          "account",
          "notification"
        ],
        "answer": "paddy field",
        "explanation": "A paddy field is used for growing rice."
      },
      {
        "id": "r1-game2",
        "prompt": "Word Hunt: Which word belongs to online communication?",
        "options": [
          "upload",
          "harvest",
          "cattle"
        ],
        "answer": "upload",
        "explanation": "Upload means transfer a file or post to the internet."
      },
      {
        "id": "r1-game3",
        "prompt": "Fast Choice: Which expression shows a strong dislike?",
        "options": [
          "detest",
          "adore",
          "fancy"
        ],
        "answer": "detest",
        "explanation": "Detest means dislike very much."
      },
      {
        "id": "r1-game4",
        "prompt": "Grammar Race: She works ______ than her brother.",
        "options": [
          "more carefully",
          "carefullier",
          "most carefully"
        ],
        "answer": "more carefully",
        "explanation": "Use more with the long adverb carefully."
      },
      {
        "id": "r1-game5",
        "prompt": "Connector Quest: I was tired, ______ I finished the project.",
        "options": [
          "but",
          "so",
          "or"
        ],
        "answer": "but",
        "explanation": "But shows contrast."
      },
      {
        "id": "r1-game6",
        "prompt": "Sentence Detective: Which is a simple sentence?",
        "options": [
          "Nam logs on and checks his messages.",
          "Nam logged on, but the internet was slow.",
          "Nam was tired; therefore, he rested."
        ],
        "answer": "Nam logs on and checks his messages.",
        "explanation": "It has one subject and one independent clause with two verbs."
      },
      {
        "id": "r1-game7",
        "prompt": "Meaning Match: “hospitable” means ______.",
        "options": [
          "friendly to visitors",
          "very noisy",
          "online only"
        ],
        "answer": "friendly to visitors",
        "explanation": "Hospitable people warmly welcome guests."
      },
      {
        "id": "r1-game8",
        "prompt": "Final Round: Choose the correct phrase.",
        "options": [
          "focus on homework",
          "focus at homework",
          "focus homework on"
        ],
        "answer": "focus on homework",
        "explanation": "The correct pattern is focus on something."
      }
    ]
  },
  {
    "id": "quiz",
    "number": "06",
    "icon": "🏆",
    "title": "Final Review Quiz",
    "shortLabel": "Quiz",
    "description": "Check your understanding of the most important language from Units 1–3.",
    "detail": "8 mixed questions",
    "questions": [
      {
        "id": "r1-q1",
        "prompt": "Which activity is a leisure activity?",
        "options": [
          "making crafts",
          "ploughing a field for work",
          "loading a truck"
        ],
        "answer": "making crafts",
        "explanation": "Making crafts can be an enjoyable free-time activity."
      },
      {
        "id": "r1-q2",
        "prompt": "A combine harvester is used to ______.",
        "options": [
          "harvest crops",
          "browse websites",
          "reduce notifications"
        ],
        "answer": "harvest crops",
        "explanation": "A combine harvester is a farm machine used during harvest."
      },
      {
        "id": "r1-q3",
        "prompt": "Choose the correct form: He detests ______ alone.",
        "options": [
          "staying",
          "stay",
          "to staying"
        ],
        "answer": "staying",
        "explanation": "Detest is followed by V-ing."
      },
      {
        "id": "r1-q4",
        "prompt": "The old tractor moves ______ than the new one.",
        "options": [
          "more slowly",
          "slowlier",
          "slowest"
        ],
        "answer": "more slowly",
        "explanation": "Use more with the long adverb slowly."
      },
      {
        "id": "r1-q5",
        "prompt": "Which connector shows a choice?",
        "options": [
          "or",
          "so",
          "but"
        ],
        "answer": "or",
        "explanation": "Or presents a choice or alternative."
      },
      {
        "id": "r1-q6",
        "prompt": "Which sentence is compound?",
        "options": [
          "I joined the club, and I made new friends.",
          "Mai and Lan joined the club.",
          "Nam checks messages every day."
        ],
        "answer": "I joined the club, and I made new friends.",
        "explanation": "It contains two independent clauses joined by and."
      },
      {
        "id": "r1-q7",
        "prompt": "What can help teenagers concentrate?",
        "options": [
          "turning off notifications",
          "checking every post",
          "increasing pressure"
        ],
        "answer": "turning off notifications",
        "explanation": "Fewer notifications can reduce distraction."
      },
      {
        "id": "r1-q8",
        "prompt": "Which title best covers Units 1–3?",
        "options": [
          "Free Time, Countryside Life, and Teenagers",
          "Customs and Nomadic Lifestyles",
          "Ethnic Groups and Articles"
        ],
        "answer": "Free Time, Countryside Life, and Teenagers",
        "explanation": "These are the three main themes of Units 1–3."
      }
    ]
  }
];

export default function Review1Page({
  studentInformation,
  onBack,
}) {
  return (
    <Grade8ReviewShell
      reviewNumber={1}
      units="UNITS 1–3"
      title="Review Units 1–3"
      summary="Review Leisure Activities, Life in the Countryside, and Teenagers through six calm, guided activities."
      activities={activities}
      accent="#B86E69"
      accentDark="#7F4A47"
      accentSoft="#F7EDEC"
      studentInformation={studentInformation}
      onBack={onBack}
    />
  );
}
