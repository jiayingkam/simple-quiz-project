import { useState, useMemo } from "react";
import { useParams, Navigate } from "react-router";
import { quizzes } from "../data/quizzes";
import { AnswerCard } from "../components/AnswerCard";

// Fisher-Yates shuffle: returns a new array in random order (doesn't change the original)
function shuffle(array) {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

export function QuestionPage() {
    // Read the :subject part of the URL, e.g. "general-knowledge"
    const { subject } = useParams();
    const quiz = quizzes.find((q) => q.image === subject);

    // Unknown subject in the URL -> go back to the welcome page
    if (!quiz) {
        return <Navigate to="/" replace />;
    }

    // key={quiz.id} starts fresh (question 1, nothing selected) when the subject changes
    return <QuizQuestions key={quiz.id} quiz={quiz} />;
}

function QuizQuestions({ quiz }) {
    const [questionIndex, setQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);

    const question = quiz.questions[questionIndex];
    const total = quiz.questions.length;
    const options = useMemo(
        () => shuffle([question.correct_answer, ...question.incorrect_answers]),
        [question]
    );
    const progress = ((questionIndex + 1) / total) * 100;

    function handleSubmit() {
        if (questionIndex < total - 1) {
            setQuestionIndex(questionIndex + 1);
            setSelectedAnswer(null);
        }
    }

    return (
        <div className="flex items-start gap-16 max-w-5xl mx-auto px-8 py-20">
            <div className="flex-1 flex flex-col">
                <p className="text-sm italic text-gray-500">
                    Question {questionIndex + 1} of {total}
                </p>
                <h1 className="mt-4 text-3xl font-semibold leading-tight">{question.question}</h1>

                <div className="mt-16 h-2 w-full bg-gray-200 rounded-full">
                    <div
                        className="h-full bg-[#AEC6CF] rounded-full"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            <div className="flex-1 flex flex-col gap-4">
                {options.map((option, index) => (
                    <AnswerCard
                        key={option}
                        answer={option}
                        index={index}
                        isSelected={selectedAnswer === option}
                        onClick={() => setSelectedAnswer(selectedAnswer === option ? null : option)}
                    />
                ))}

                <button
                    onClick={handleSubmit}
                    className="w-full p-4 rounded-[10px] bg-purple-600 text-white text-xl font-medium"
                >
                    Submit answer
                </button>
            </div>
        </div>
    );
}
