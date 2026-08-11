import { useState } from "react";

const grammarTopics = [
  {
    id: 1,
    shortTitle: "Verbs of Liking",
    title: "Verbs of Liking",
    subtitle: "Các động từ chỉ sở thích",
    content: (
      <div className="grid gap-3 sm:grid-cols-2">
        {[
          ["1", "Adore", "yêu thích, say mê"],
          ["2", "Love", "yêu thích"],
          ["3", "Like / Enjoy / Fancy", "thích"],
          ["4", "Don’t mind", "không phiền"],
          ["5", "Dislike / Don’t like", "không thích"],
          ["6", "Hate", "ghét"],
          ["7", "Detest", "ghét cay ghét đắng"],
        ].map(([number, word, meaning]) => (
          <div
            key={word}
            className="flex items-center gap-4 rounded-2xl border border-[#E8EAE9] bg-white p-4"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF3F2] font-black text-[#437868]">
              {number}
            </span>

            <div>
              <p className="font-bold text-[#353B39]">{word}</p>
              <p className="text-sm text-[#929E9A]">{meaning}</p>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 2,
    shortTitle: "Verb + V-ing",
    title: "Verbs of Liking + V-ing",
    subtitle: "Động từ chỉ sở thích theo sau bởi V-ing",
    content: (
      <div className="space-y-4">
        <div className="rounded-2xl bg-[#F6F9F8] p-5">
          <p className="text-sm font-bold uppercase tracking-wider text-[#459A80]">
            Structure
          </p>

          <p className="mt-2 text-xl font-black text-[#353B39]">
            Subject + verb of liking + V-ing
          </p>
        </div>

        {[
          [
            "Adore",
            "My sister adores dancing.",
            "Chị gái tôi say mê khiêu vũ.",
          ],
          [
            "Enjoy",
            "Do you enjoy listening to music?",
            "Cậu có thích nghe nhạc không?",
          ],
          [
            "Fancy",
            "She fancies doing the gardening.",
            "Cô ấy yêu thích làm vườn.",
          ],
          [
            "Don’t mind",
            "I don’t mind cleaning.",
            "Tôi không ngại lau dọn.",
          ],
          [
            "Detest",
            "I detest staying at home alone.",
            "Tôi cực kỳ ghét ở nhà một mình.",
          ],
        ].map(([verb, example, translation]) => (
          <div
            key={verb}
            className="rounded-2xl border border-[#E8EAE9] bg-white p-5"
          >
            <p className="font-black text-[#437868]">{verb}</p>
            <p className="mt-2 font-semibold text-[#353B39]">{example}</p>
            <p className="mt-1 text-sm italic text-[#929E9A]">
              {translation}
            </p>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 3,
    shortTitle: "V-ing / To-infinitive",
    title: "V-ing or To-infinitive",
    subtitle: "Động từ theo sau bởi V-ing hoặc to-infinitive",
    content: (
      <div className="space-y-4">
        <div className="rounded-2xl bg-[#F6F9F8] p-5">
          <p className="font-bold text-[#437868]">
            Like, love, hate and prefer can be followed by either V-ing or
            to-infinitive.
          </p>
        </div>

        {[
          [
            "Like",
            "He likes reading books.",
            "He likes to read books.",
            "Anh ấy thích đọc sách.",
          ],
          [
            "Love",
            "I love walking to school.",
            "I love to walk to school.",
            "Tôi thích đi bộ tới trường.",
          ],
          [
            "Hate",
            "I hate eating out.",
            "I hate to eat out.",
            "Tôi ghét đi ăn ngoài hàng.",
          ],
          [
            "Prefer",
            "I prefer going to the cinema.",
            "I prefer to go to the cinema.",
            "Tôi thích đi xem phim hơn.",
          ],
        ].map(([verb, example1, example2, translation]) => (
          <div
            key={verb}
            className="rounded-2xl border border-[#E8EAE9] bg-white p-5"
          >
            <p className="text-lg font-black text-[#437868]">{verb}</p>
            <p className="mt-2 font-semibold text-[#353B39]">{example1}</p>
            <p className="font-semibold text-[#353B39]">{example2}</p>
            <p className="mt-2 text-sm italic text-[#929E9A]">
              {translation}
            </p>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 4,
    shortTitle: "Other Expressions",
    title: "Other Ways to Express Preferences",
    subtitle: "Một số cấu trúc khác nói về sở thích",
    content: (
      <div className="space-y-4">
        {[
          [
            "Be quite into + V-ing / something",
            "I am quite into playing football.",
            "Tôi khá thích chơi bóng đá.",
          ],
          [
            "Be a big fan of + V-ing / something",
            "I am a big fan of horror movies.",
            "Tôi rất yêu thích phim kinh dị.",
          ],
          [
            "Be interested in + V-ing",
            "I am interested in taking photos.",
            "Tôi thích chụp ảnh.",
          ],
          [
            "Be addicted to + V-ing",
            "He is addicted to playing computer games.",
            "Anh ấy nghiện chơi trò chơi điện tử.",
          ],
          [
            "Be hooked on + V-ing / something",
            "She is hooked on going shopping.",
            "Cô ấy rất mê mua sắm.",
          ],
          [
            "Be keen on + V-ing / something",
            "She is keen on doing DIY.",
            "Cô ấy yêu thích các công việc tự sửa chữa.",
          ],
        ].map(([structure, example, translation]) => (
          <div
            key={structure}
            className="rounded-2xl border border-[#E8EAE9] bg-white p-5"
          >
            <p className="font-black text-[#437868]">{structure}</p>
            <p className="mt-2 font-semibold text-[#353B39]">{example}</p>
            <p className="mt-1 text-sm italic text-[#929E9A]">
              {translation}
            </p>
          </div>
        ))}
      </div>
    ),
  },
];

const practiceQuestions = [
  {
    question: "My sister adores _____ in her free time.",
    options: ["dance", "dancing", "to dancing", "danced"],
    answer: "dancing",
  },
  {
    question: "Do you enjoy _____ to music?",
    options: ["listen", "listening", "to listening", "listened"],
    answer: "listening",
  },
  {
    question: "She fancies _____ the gardening at weekends.",
    options: ["do", "doing", "to doing", "does"],
    answer: "doing",
  },
  {
    question: "I don't mind _____ the house.",
    options: ["clean", "cleaning", "to cleaning", "cleaned"],
    answer: "cleaning",
  },
  {
    question: "He detests _____ at home alone.",
    options: ["stay", "staying", "to staying", "stayed"],
    answer: "staying",
  },
  {
    question: "Mai is interested in _____ photos.",
    options: ["take", "taking", "to take", "takes"],
    answer: "taking",
  },
  {
    question: "Nam is addicted to _____ computer games.",
    options: ["play", "playing", "to play", "played"],
    answer: "playing",
  },
  {
    question: "She is keen on _____ DIY projects.",
    options: ["do", "doing", "to do", "does"],
    answer: "doing",
  },
  {
    question: "Linda is hooked on _____ shopping.",
    options: ["go", "going", "to going", "went"],
    answer: "going",
  },
  {
    question: "I am quite into _____ comic books.",
    options: ["collect", "collecting", "to collecting", "collected"],
    answer: "collecting",
  },
  {
    question: "Which verb shows the strongest dislike?",
    options: ["like", "enjoy", "don't mind", "detest"],
    answer: "detest",
  },
  {
    question: "Which expression means 'không phiền'?",
    options: ["adore", "don't mind", "be keen on", "be addicted to"],
    answer: "don't mind",
  },
];
function Grammar1Page({ onBack, onComplete }) {
  const [activeTopic, setActiveTopic] = useState(1);
  const [currentQuestion, setCurrentQuestion] = useState(0);
const [selectedAnswer, setSelectedAnswer] = useState("");
const [feedback, setFeedback] = useState("");
const [score, setScore] = useState(0);
const [isAnswered, setIsAnswered] = useState(false);
const [progressSaved, setProgressSaved] = useState(false);

  const selectedTopic = grammarTopics.find(
    (topic) => topic.id === activeTopic
  );
  const currentPractice = practiceQuestions[currentQuestion];

const checkAnswer = () => {
  if (!selectedAnswer) {
    setFeedback("Please choose an answer first.");
    return;
  }

  if (isAnswered) {
    return;
  }

  const isCorrect = selectedAnswer === currentPractice.answer;

  if (isCorrect) {
    setFeedback("✅ Correct! Well done!");
    setScore((previousScore) => previousScore + 1);
  } else {
    setFeedback(
      `❌ Not quite. The correct answer is "${currentPractice.answer}".`
    );
  }

  setIsAnswered(true);
};
const goToNextQuestion = () => {
  if (!isAnswered) {
    setFeedback("Please check your answer first.");
    return;
  }

  if (currentQuestion < practiceQuestions.length - 1) {
    setCurrentQuestion((previousQuestion) => previousQuestion + 1);
    setSelectedAnswer("");
    setFeedback("");
    setIsAnswered(false);
  } else {
    setFeedback(
      `🎉 Practice complete! Your score is ${score}/${practiceQuestions.length}.`
    );
    if (!progressSaved && onComplete) {
      setProgressSaved(true);
      onComplete({
        correctAnswers: score,
        totalQuestions: practiceQuestions.length,
      });
    }
  }
};

  return (
    <main className="min-h-screen bg-[#F9F7F6] px-4 py-6 text-[#47504D]">
      <div className="mx-auto max-w-6xl">
        <button
          type="button"
          onClick={onBack}
          className="mb-6 rounded-xl border border-[#DADCDC] bg-white px-4 py-2 font-semibold text-[#5D6965] transition hover:bg-[#F7F4F2]"
        >
          ← Back to Unit 1
        </button>

        <section className="rounded-3xl border border-[#D9E9E4] bg-[#F6F9F8] p-6 md:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#459A80]">
            Unit 1 • Grammar
          </p>

          <h1 className="mt-3 text-3xl font-black text-[#353B39] md:text-5xl">
            Expressing Likes and Dislikes
          </h1>

          <p className="mt-4 max-w-3xl leading-7 text-[#73827D]">
            Learn how to talk about activities you like, love, dislike or
            hate.
          </p>
        </section>

        <section className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {grammarTopics.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => setActiveTopic(topic.id)}
              className={`rounded-2xl border p-4 text-left font-bold transition ${
                activeTopic === topic.id
                  ? "border-[#459A80] bg-[#459A80] text-white"
                  : "border-[#E8EAE9] bg-white text-[#5D6965] hover:border-[#BEDBD2]"
              }`}
            >
              <span className="block text-xs uppercase tracking-wider opacity-70">
                Lesson {topic.id}
              </span>

              <span className="mt-2 block">{topic.shortTitle}</span>
            </button>
          ))}
        </section>

        <section className="mt-6 rounded-3xl border border-[#E8EAE9] bg-white p-6 md:p-8">
          <p className="text-sm font-bold uppercase tracking-wider text-[#459A80]">
            Lesson {selectedTopic.id}
          </p>

          <h2 className="mt-2 text-2xl font-black text-[#353B39] md:text-3xl">
            {selectedTopic.title}
          </h2>

          <p className="mt-2 text-[#929E9A]">{selectedTopic.subtitle}</p>

          <div className="mt-6">{selectedTopic.content}</div>
        </section>
        <section className="mt-6 rounded-3xl border border-[#E8EAE9] bg-white p-6 md:p-8">
  <div className="flex flex-wrap items-center justify-between gap-4">
    <div>
      <p className="text-sm font-bold uppercase tracking-wider text-[#459A80]">
        Grammar Practice
      </p>

      <h2 className="mt-2 text-2xl font-black text-[#353B39]">
        Choose the correct answer
      </h2>
    </div>

    <div className="rounded-xl bg-[#F6F9F8] px-4 py-2 font-bold text-[#437868]">
      Score: {score}/{practiceQuestions.length}
    </div>
  </div>

  <div className="mt-6 rounded-2xl bg-[#F9F7F6] p-5">
    <p className="text-sm font-bold text-[#929E9A]">
      Question {currentQuestion + 1} of {practiceQuestions.length}
    </p>

    <p className="mt-3 text-lg font-bold text-[#353B39]">
      {currentPractice.question}
    </p>
  </div>

  <div className="mt-5 grid gap-3 sm:grid-cols-2">
    {currentPractice.options.map((option) => (
      <button
        key={option}
        type="button"
        onClick={() => {
          if (!isAnswered) {
            setSelectedAnswer(option);
            setFeedback("");
          }
        }}
        className={`rounded-2xl border p-4 text-left font-semibold transition ${
          selectedAnswer === option
            ? "border-[#459A80] bg-[#F6F9F8] text-[#386356]"
            : "border-[#E8EAE9] bg-white text-[#5D6965] hover:border-[#BEDBD2]"
        }`}
      >
        {option}
      </button>
    ))}
  </div>

  {feedback && (
    <p className="mt-5 rounded-2xl bg-[#F7F4F2] p-4 font-semibold text-[#5D6965]">
      {feedback}
    </p>
  )}

  <div className="mt-6 flex flex-wrap gap-3">
    <button
      type="button"
      onClick={checkAnswer}
      className="rounded-xl bg-[#459A80] px-5 py-3 font-bold text-white transition hover:bg-[#437868]"
    >
      Check Answer
    </button>

    <button
      type="button"
      onClick={goToNextQuestion}
      className="rounded-xl border border-[#DADCDC] bg-white px-5 py-3 font-bold text-[#5D6965] transition hover:bg-[#F7F4F2]"
    >
      Next Question →
    </button>
  </div>
</section>
      </div>
    </main>
  );
}

export default Grammar1Page;