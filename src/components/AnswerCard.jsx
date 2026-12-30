export function AnswerCard({ answer, index, isSelected, onClick }) {
    const letter = String.fromCharCode(65 + index);

    return (
        <div
            onClick={onClick}
            className={`flex items-center gap-3 w-full p-3 rounded-[10px] cursor-pointer border-3 transition
                hover:bg-[#398AA2] hover:border-gray-600
                ${isSelected ? "bg-[#398AA2] border-gray-600" : "bg-[#AEC6CF] border-transparent"}`}
        >
            <h1 className="flex items-center justify-center bg-white/50 rounded-[6px] size-[50px] font-bold text-2xl">{letter}</h1>
            <p className="text-xl font-medium text-black">{answer}</p>
        </div>
    );
}