export function SubjectCard({categoryIcon, category}) {
    return (
        <div className="flex items-center gap-4 w-full bg-[#AEC6CF] p-3 rounded-[10px]">
            <img src={`/img/${categoryIcon}.png`} alt={categoryIcon} className="size-[50px] p-2 bg-white/50 rounded-[6px]"/>
            <p className="text-xl font-medium text-black">{category}</p>
        </div>
    );
}