import { quizzes } from "../data/quizzes";
import { SubjectCard } from "../components/SubjectCard";

export function WelcomePage({ onSelect }) {
    return (
        <div className="flex items-start gap-16 max-w-5xl mx-auto px-8 py-20">
            <div className="flex-1">
                <h1 className="text-5xl font-light leading-tight">
                    Welcome to the
                    <span className="block font-semibold">Random Quiz!</span>
                </h1>
                <p className="mt-10 text-sm italic text-gray-500">Pick a subject to get started.</p>
            </div>

            <div className="flex-1 flex flex-col gap-4">
                {quizzes.map((quiz) => {
                    const catIcon = quiz.image;
                    const cat = quiz.title;

                    return (
                        <SubjectCard 
                            key={quiz.id} 
                            categoryIcon={catIcon} 
                            category={cat} 
                            onClick={() => onSelect(quiz)} 
                        />
                    );
                })}
            </div>
        </div>
    );
}