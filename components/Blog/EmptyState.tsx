import Link from "next/link";
import type { ReactNode } from "react";
import { FiFileText } from "react-icons/fi";

type EmptyStateProps = {
  title: string;
  children?: ReactNode;
  actions?: { href: string; label: string; primary?: boolean }[];
};

const EmptyState = ({ title, children, actions = [] }: EmptyStateProps) => (
  <div className="mx-auto max-w-xl rounded-lg border border-stroke bg-white px-6 py-14 text-center shadow-solid-13 dark:border-strokedark dark:bg-blacksection">
    <div
      className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-300"
      aria-hidden="true"
    >
      <FiFileText className="h-6 w-6" />
    </div>
    <h2 className="text-2xl font-semibold text-black dark:text-white">{title}</h2>
    {children && <p className="mt-3 text-gray-600 dark:text-gray-300">{children}</p>}
    {actions.length > 0 && (
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        {actions.map((a) => (
          <Link
            key={a.href + a.label}
            href={a.href}
            className={
              a.primary
                ? "rounded-md bg-blue-600 px-6 py-2.5 font-semibold text-white transition-colors hover:bg-blue-700"
                : "rounded-md border border-stroke px-6 py-2.5 font-semibold text-black transition-colors hover:border-blue-600 hover:text-blue-600 dark:border-strokedark dark:text-white dark:hover:border-blue-400 dark:hover:text-blue-300"
            }
          >
            {a.label}
          </Link>
        ))}
      </div>
    )}
  </div>
);

export default EmptyState;
