const CategoryBadge = ({ name }: { name?: string | null }) => {
  if (!name) return null;
  return (
    <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-600 dark:bg-blue-900/30 dark:text-blue-300">
      {name}
    </span>
  );
};

export default CategoryBadge;
