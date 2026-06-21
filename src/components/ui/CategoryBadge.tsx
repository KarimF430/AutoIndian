import Link from "next/link";

interface CategoryBadgeProps {
  category: string;
  className?: string;
}

export default function CategoryBadge({ category, className = "" }: CategoryBadgeProps) {
  const formattedSlug = category.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-");
  
  // Custom border/bg details that look premium
  return (
    <Link
      href={`/category/${formattedSlug}`}
      className={`inline-flex items-center text-[10px] font-bold tracking-widest uppercase bg-[#C8102E] text-white px-2.5 py-1 rounded transition-all duration-200 hover:bg-[#9E0C22] ${className}`}
    >
      {category}
    </Link>
  );
}
