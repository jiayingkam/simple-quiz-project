import { Link } from "react-router";

export function SubjectCard({categoryIcon, category, to}) {
    return (
        <Link to={to} className="flex items-center gap-4 w-full bg-[#AEC6CF] p-3 rounded-[10px] cursor-pointer hover:bg-[#398AA2] hover:border-3 hover:border-gray-600">
            <img src={`${import.meta.env.BASE_URL}img/${categoryIcon}.png`} alt={categoryIcon} className="size-[50px] p-2 bg-white/50 rounded-[6px]"/>
            <p className="text-xl font-medium text-black">{category}</p>
        </Link>
    );
}