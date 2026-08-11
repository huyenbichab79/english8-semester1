import { useState } from "react";

const messageTasks = [
  {
    level: "MEDIUM",
    title: "A Healthy Plan",
    message:
      "Hi Mai, I want to become healthier. I ______ exercise every morning next week.",
    options: ["will", "did", "am", "have"],
    answer: "will",
    completed:
      "Hi Mai, I want to become healthier. I will exercise every morning next week.",
    explanation:
      "Use will + base verb to describe a future plan.",
  },
  {
    level: "MEDIUM",
    title: "An Online Lesson",
    message:
      "Our Internet connection is weak today. If it improves, we ______ join the online lesson.",
    options: ["will", "were", "did", "are"],
    answer: "will",
    completed:
      "Our Internet connection is weak today. If it improves, we will join the online lesson.",
    explanation:
      "The main clause of the first conditional uses will + base verb.",
  },
  {
    level: "MEDIUM",
    title: "A Weekend Activity",
    message:
      "My family is free this Sunday. We ______ visit a traditional craft village.",
    options: ["will", "visited", "visiting", "visits"],
    answer: "will",
    completed:
      "My family is free this Sunday. We will visit a traditional craft village.",
    explanation:
      "Will is used for an activity that will happen in the future.",
  },
  {
    level: "MEDIUM",
    title: "A Simple Promise",
    message:
      "Don’t worry about the presentation. I ______ help you prepare the pictures.",
    options: ["will", "helped", "helps", "helping"],
    answer: "will",
    completed:
      "Don’t worry about the presentation. I will help you prepare the pictures.",
    explanation:
      "Will can express a promise or an immediate decision.",
  },
  {
    level: "GOOD",
    title: "Better Study Habits",
    message:
      "If I organise my study time carefully, I ______ more independent.",
    options: [
      "will become",
      "became",
      "becoming",
      "will becomes",
    ],
    answer: "will become",
    completed:
      "If I organise my study time carefully, I will become more independent.",
    explanation:
      "Use present simple in the if-clause and will + base verb in the result clause.",
  },
  {
    level: "GOOD",
    title: "A Lifestyle Change",
    message:
      "I spend too much time online. From tomorrow, I ______ use my phone during family meals.",
    options: [
      "won’t",
      "don’t will",
      "wasn’t",
      "not will",
    ],
    answer: "won’t",
    completed:
      "I spend too much time online. From tomorrow, I won’t use my phone during family meals.",
    explanation:
      "The negative future form is won’t + base verb.",
  },
];

const paragraphTasks = [
  {
    level: "MEDIUM",
    title: "My Healthier Lifestyle",
    introduction:
      "I want to improve my lifestyle during the summer holiday.",
    middle:
      "I will eat more vegetables and drink enough water every day.",
    question:
      "Choose the best concluding sentence.",
    options: [
      "I hope these habits will help me feel healthier.",
      "My teacher greeted us at the school gate.",
      "The musher drove across the snow.",
      "Street food is available near the market.",
    ],
    answer:
      "I hope these habits will help me feel healthier.",
    explanation:
      "The concluding sentence should summarise the expected result of the healthy habits.",
  },
  {
    level: "MEDIUM",
    title: "Learning at Home",
    introduction:
      "Online learning is convenient for many students.",
    middle:
      "They can study at home and review recorded lessons.",
    question:
      "Choose the best sentence to continue the paragraph.",
    options: [
      "However, they need to manage their time carefully.",
      "An igloo is made from blocks of snow.",
      "We will buy some fruit at the market.",
      "Tribal dances are part of native culture.",
    ],
    answer:
      "However, they need to manage their time carefully.",
    explanation:
      "The sentence adds a suitable disadvantage of online learning.",
  },
  {
    level: "MEDIUM",
    title: "A Family Weekend",
    introduction:
      "My family will spend Sunday together.",
    middle:
      "We will prepare lunch and play games in the garden.",
    question:
      "Choose the best final sentence.",
    options: [
      "It will be a good chance for family bonding.",
      "The students are learning pronunciation.",
      "The restaurant serves local dishes.",
      "A nomad moves from place to place.",
    ],
    answer:
      "It will be a good chance for family bonding.",
    explanation:
      "The final sentence explains the value of spending time together.",
  },
  {
    level: "MEDIUM",
    title: "A Cultural Visit",
    introduction:
      "Our class will visit an ethnic culture museum next month.",
    middle:
      "We will learn about native art, traditional homes and local customs.",
    question:
      "Choose the most suitable concluding sentence.",
    options: [
      "The visit will give us a useful cultural experience.",
      "I usually have cereal for breakfast.",
      "Online students need a computer.",
      "The waiter brought us some water.",
    ],
    answer:
      "The visit will give us a useful cultural experience.",
    explanation:
      "The sentence concludes the paragraph by stating the benefit of the visit.",
  },
  {
    level: "GOOD",
    title: "Reducing Screen Time",
    introduction:
      "Nam often uses his phone late at night.",
    middle:
      "If he continues this habit, he will feel tired at school.",
    question:
      "Choose the best advice to complete the paragraph.",
    options: [
      "He should turn off his phone before going to bed.",
      "He will buy a dogsled next winter.",
      "His family enjoys native art.",
      "He greeted the visitor politely.",
    ],
    answer:
      "He should turn off his phone before going to bed.",
    explanation:
      "The paragraph needs practical advice related to Nam’s unhealthy habit.",
  },
  {
    level: "ADVANCED",
    title: "Tradition and Technology",
    introduction:
      "Modern technology is changing the lives of some nomadic communities.",
    middle:
      "Solar panels and mobile phones make communication easier.",
    question:
      "Choose the sentence that best completes the main idea.",
    options: [
      "If people use technology wisely, they can improve their lives without losing their traditions.",
      "Unless people will use technology, they lost every tradition.",
      "Technology is common because an igloo is made of snow.",
      "People will traditions if they use mobile phones.",
    ],
    answer:
      "If people use technology wisely, they can improve their lives without losing their traditions.",
    explanation:
      "This sentence correctly connects modern technology with the preservation of traditional lifestyles.",
  },
];

const levelStyles = {
  MEDIUM: "bg-[#EAE1DB] text-[#49524F]",
  GOOD: "bg-[#DAEAE5] text-[#365F53]",
  ADVANCED: "bg-[#DDECE7] text-[#396457]",
};

function ActivityResult({
  score,
  total,
  title,
  onRestart,
}) {
  return (
    <div className="mt-7 rounded-[1.75rem] bg-white p-9 text-center shadow-sm">
      <p className="text-xs font-semibold tracking-[0.2em] text-[#71807B]">
        ACTIVITY COMPLETE
      </p>

      <h3 className="mt-4 font-serif text-4xl font-semibold text-[#2E5348]">
        {score}/{total}
      </h3>

      <p className="mt-3 text-[#687571]">
        {score >= 5
          ? `Excellent work in ${title}.`
          : score >= 3
            ? "Good progress. Review the explanations for a few details."
            : "Review the model sentences and try the activity again."}
      </p>

      <button
        type="button"
        onClick={onRestart}
        className="mt-7 rounded-full bg-[#386356] px-7 py-3 font-semibold text-white transition hover:bg-[#2D4F45]"
      >
        Try Again
      </button>
    </div>
  );
}

export default function Writing6Page({ onBack }) {
  const [messageIndex, setMessageIndex] = useState(0);
  const [messageAnswer, setMessageAnswer] = useState("");
  const [messageChecked, setMessageChecked] = useState(false);
  const [messageScore, setMessageScore] = useState(0);
  const [messageFinished, setMessageFinished] = useState(false);

  const [paragraphIndex, setParagraphIndex] = useState(0);
  const [paragraphAnswer, setParagraphAnswer] = useState("");
  const [paragraphChecked, setParagraphChecked] = useState(false);
  const [paragraphScore, setParagraphScore] = useState(0);
  const [paragraphFinished, setParagraphFinished] = useState(false);

  const messageTask = messageTasks[messageIndex];
  const paragraphTask = paragraphTasks[paragraphIndex];

  const checkMessage = () => {
    if (!messageAnswer || messageChecked) return;

    if (messageAnswer === messageTask.answer) {
      setMessageScore((previousScore) => previousScore + 1);
    }

    setMessageChecked(true);
  };

  const nextMessage = () => {
    if (messageIndex === messageTasks.length - 1) {
      setMessageFinished(true);
      return;
    }

    setMessageIndex((previousIndex) => previousIndex + 1);
    setMessageAnswer("");
    setMessageChecked(false);
  };

  const restartMessages = () => {
    setMessageIndex(0);
    setMessageAnswer("");
    setMessageChecked(false);
    setMessageScore(0);
    setMessageFinished(false);
  };

  const checkParagraph = () => {
    if (!paragraphAnswer || paragraphChecked) return;

    if (paragraphAnswer === paragraphTask.answer) {
      setParagraphScore((previousScore) => previousScore + 1);
    }

    setParagraphChecked(true);
  };

  const nextParagraph = () => {
    if (paragraphIndex === paragraphTasks.length - 1) {
      setParagraphFinished(true);
      return;
    }

    setParagraphIndex((previousIndex) => previousIndex + 1);
    setParagraphAnswer("");
    setParagraphChecked(false);
  };

  const restartParagraphs = () => {
    setParagraphIndex(0);
    setParagraphAnswer("");
    setParagraphChecked(false);
    setParagraphScore(0);
    setParagraphFinished(false);
  };

  return (
    <main className="min-h-screen bg-[#F5F2F1] px-4 py-6 text-[#28473E]">
      <div className="mx-auto max-w-6xl">
        <button
          type="button"
          onClick={onBack}
          className="rounded-full border border-[#DDC7B9] bg-white px-5 py-2 font-semibold text-[#355E52] shadow-sm transition hover:bg-[#EFE7E2]"
        >
          ← Unit 6
        </button>

        <header className="relative mt-6 overflow-hidden rounded-[2.25rem] border border-[#CED3D2] bg-gradient-to-br from-[#366154] via-[#437767] to-[#6C7975] px-7 py-10 text-white shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:px-12 md:py-14">
          <div className="absolute right-10 top-8 h-28 w-28 rounded-full border border-white/15" />
          <div className="absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-white/5" />

          <div className="relative max-w-4xl">
            <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.2em]">
              UNIT 6 · WRITING
            </span>

            <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight md:text-6xl">
              Write with
              <span className="mt-2 block text-[#D8E9E4]">
                Purpose and Connection
              </span>
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-8 text-[#EDF3F1] md:text-lg">
              Complete real-life messages and choose suitable sentences to
              develop short, meaningful paragraphs.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">
                Lifestyle messages
              </span>

              <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">
                Mini paragraphs
              </span>

              <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">
                12 levelled tasks
              </span>
            </div>
          </div>
        </header>

        <section className="mt-10 rounded-[2.25rem] border border-[#DCCCC1] bg-[#EFE7E2] p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-9">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#66726F]">
                ACTIVITY 1
              </p>

              <h2 className="mt-2 font-serif text-3xl font-semibold">
                Complete the Lifestyle Message
              </h2>
            </div>

            <div className="rounded-full bg-white px-5 py-2 font-semibold text-[#515B58]">
              Score: {messageScore}/{messageTasks.length}
            </div>
          </div>

          {!messageFinished ? (
            <div className="mt-7 rounded-[1.75rem] bg-white p-6 shadow-sm md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-semibold text-[#697672]">
                  Message {messageIndex + 1}/{messageTasks.length}
                </span>

                <span
                  className={`rounded-full px-4 py-2 text-xs font-semibold ${
                    levelStyles[messageTask.level]
                  }`}
                >
                  {messageTask.level}
                </span>
              </div>

              <div className="mt-6 rounded-[1.5rem] bg-[#E8EFED] p-6">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#606C68]">
                  {messageTask.title.toUpperCase()}
                </p>

                <p className="mt-4 text-lg leading-8 text-[#355F52]">
                  {messageTask.message}
                </p>
              </div>

              <p className="mt-6 font-semibold text-[#3A685A]">
                Choose the best word or phrase.
              </p>

              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {messageTask.options.map((option) => {
                  const isSelected = messageAnswer === option;
                  const isCorrect =
                    messageChecked && option === messageTask.answer;
                  const isWrong =
                    messageChecked &&
                    isSelected &&
                    option !== messageTask.answer;

                  let optionStyle =
                    "border-[#DECEC3] bg-[#F6F4F2] hover:bg-[#EFE8E3]";

                  if (isSelected) {
                    optionStyle =
                      "border-[#9DA9A5] bg-[#DAEAE5]";
                  }

                  if (isCorrect) {
                    optionStyle =
                      "border-[#78BDA8] bg-[#DBEAE6]";
                  }

                  if (isWrong) {
                    optionStyle =
                      "border-[#C9A690] bg-[#ECE2DC]";
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={messageChecked}
                      onClick={() => setMessageAnswer(option)}
                      className={`rounded-xl border p-4 text-left font-semibold text-[#365F53] transition disabled:cursor-default ${optionStyle}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {messageChecked && (
                <div
                  className={`mt-6 rounded-[1.25rem] p-5 ${
                    messageAnswer === messageTask.answer
                      ? "bg-[#DBEAE6]"
                      : "bg-[#ECE2DC]"
                  }`}
                >
                  <p className="font-semibold">
                    {messageAnswer === messageTask.answer
                      ? "Correct."
                      : `Correct answer: ${messageTask.answer}`}
                  </p>

                  <p className="mt-3 leading-7 text-[#56605D]">
                    {messageTask.completed}
                  </p>

                  <p className="mt-2 text-sm leading-6 text-[#66726F]">
                    {messageTask.explanation}
                  </p>
                </div>
              )}

              <div className="mt-7 flex justify-end">
                {!messageChecked ? (
                  <button
                    type="button"
                    disabled={!messageAnswer}
                    onClick={checkMessage}
                    className="rounded-full bg-[#386356] px-7 py-3 font-semibold text-white transition hover:bg-[#2D4F45] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Check Message
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={nextMessage}
                    className="rounded-full bg-[#BC8969] px-7 py-3 font-semibold text-white transition hover:bg-[#B07550]"
                  >
                    {messageIndex === messageTasks.length - 1
                      ? "View Result"
                      : "Next Message →"}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <ActivityResult
              score={messageScore}
              total={messageTasks.length}
              title="message writing"
              onRestart={restartMessages}
            />
          )}
        </section>

        <section className="mt-12 rounded-[2.25rem] border border-[#CCD2D0] bg-[#E5F0ED] p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] md:p-9">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#66736F]">
                ACTIVITY 2
              </p>

              <h2 className="mt-2 font-serif text-3xl font-semibold">
                Build a Mini Paragraph
              </h2>
            </div>

            <div className="rounded-full bg-white px-5 py-2 font-semibold text-[#386356]">
              Score: {paragraphScore}/{paragraphTasks.length}
            </div>
          </div>

          {!paragraphFinished ? (
            <div className="mt-7 rounded-[1.75rem] bg-white p-6 shadow-sm md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-semibold text-[#697672]">
                  Paragraph {paragraphIndex + 1}/{paragraphTasks.length}
                </span>

                <span
                  className={`rounded-full px-4 py-2 text-xs font-semibold ${
                    levelStyles[paragraphTask.level]
                  }`}
                >
                  {paragraphTask.level}
                </span>
              </div>

              <div className="mt-6 rounded-[1.5rem] border border-[#DFCFC5] bg-[#F9F7F6] p-6">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#71807B]">
                  {paragraphTask.title.toUpperCase()}
                </p>

                <div className="mt-5 space-y-3 text-[17px] leading-8 text-[#376356]">
                  <p>{paragraphTask.introduction}</p>
                  <p>{paragraphTask.middle}</p>

                  <p className="rounded-xl border border-dashed border-[#AAB3B0] bg-[#EDF3F1] px-4 py-3 font-medium text-[#63706C]">
                    Choose the best sentence to complete this paragraph.
                  </p>
                </div>
              </div>

              <p className="mt-6 font-semibold text-[#3A685A]">
                {paragraphTask.question}
              </p>

              <div className="mt-5 grid gap-3">
                {paragraphTask.options.map((option) => {
                  const isSelected = paragraphAnswer === option;
                  const isCorrect =
                    paragraphChecked &&
                    option === paragraphTask.answer;
                  const isWrong =
                    paragraphChecked &&
                    isSelected &&
                    option !== paragraphTask.answer;

                  let optionStyle =
                    "border-[#DECEC3] bg-[#F6F4F2] hover:bg-[#EFE8E3]";

                  if (isSelected) {
                    optionStyle =
                      "border-[#9DA9A5] bg-[#DAEAE5]";
                  }

                  if (isCorrect) {
                    optionStyle =
                      "border-[#78BDA8] bg-[#DBEAE6]";
                  }

                  if (isWrong) {
                    optionStyle =
                      "border-[#C9A690] bg-[#ECE2DC]";
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={paragraphChecked}
                      onClick={() => setParagraphAnswer(option)}
                      className={`rounded-xl border p-4 text-left font-medium leading-7 text-[#365F53] transition disabled:cursor-default ${optionStyle}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {paragraphChecked && (
                <div
                  className={`mt-6 rounded-[1.25rem] p-5 ${
                    paragraphAnswer === paragraphTask.answer
                      ? "bg-[#DBEAE6]"
                      : "bg-[#ECE2DC]"
                  }`}
                >
                  <p className="font-semibold">
                    {paragraphAnswer === paragraphTask.answer
                      ? "The paragraph is complete."
                      : `Best sentence: ${paragraphTask.answer}`}
                  </p>

                  <p className="mt-2 text-sm leading-6 text-[#66726F]">
                    {paragraphTask.explanation}
                  </p>
                </div>
              )}

              <div className="mt-7 flex justify-end">
                {!paragraphChecked ? (
                  <button
                    type="button"
                    disabled={!paragraphAnswer}
                    onClick={checkParagraph}
                    className="rounded-full bg-[#386356] px-7 py-3 font-semibold text-white transition hover:bg-[#2D4F45] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Check Paragraph
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={nextParagraph}
                    className="rounded-full bg-[#BC8969] px-7 py-3 font-semibold text-white transition hover:bg-[#B07550]"
                  >
                    {paragraphIndex === paragraphTasks.length - 1
                      ? "View Result"
                      : "Next Paragraph →"}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <ActivityResult
              score={paragraphScore}
              total={paragraphTasks.length}
              title="paragraph building"
              onRestart={restartParagraphs}
            />
          )}
        </section>
      </div>
    </main>
  );
}