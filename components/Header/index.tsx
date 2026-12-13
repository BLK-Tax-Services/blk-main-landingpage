"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Menu, X } from "lucide-react";
import menuData from "./menuData";
import { MenuItem } from "@/components/MenuItem/MenuItem";

const Header = () => {
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [stickyMenu, setStickyMenu] = useState(false);
  const { theme, setTheme } = useTheme();
  const pathUrl = usePathname();
  const isSurveyPage = pathUrl === "/survey";

  useEffect(() => {
    const onScroll = () => setStickyMenu(window.scrollY >= 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleDarkMode = () => setTheme(theme === "dark" ? "light" : "dark");
  const toggleNavigation = () => setNavigationOpen((o) => !o);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        stickyMenu ? "bg-white py-4 shadow dark:bg-black" : "bg-transparent py-7"
      }`}
    >
      <div className="mx-auto flex max-w-c-1390 items-center justify-between px-4 md:px-8 xl:px-20">
        <Link href="/" className="w-48 xl:w-64">
          <Image
            src="/images/logo/logo-light.svg"
            alt="logo"
            width={240}
            height={50}
            className="w-full h-auto dark:hidden"
          />
          <Image
            src="/images/logo/logo-dark.svg"
            alt="logo"
            width={240}
            height={50}
            className="w-full h-auto hidden dark:block"
          />
        </Link>

        <button
          aria-label="Toggle navigation"
          onClick={toggleNavigation}
          className="xl:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
        >
          {navigationOpen ? (
            <X className="h-6 w-6 text-black dark:text-white" />
          ) : (
            <Menu className="h-6 w-6 text-black dark:text-white" />
          )}
        </button>

        <nav className="hidden xl:flex items-center space-x-8">
          <ul className="flex items-center space-x-6">
            {menuData.map((item, idx) => (
              <li key={idx}>
                {item.submenu ? (
                  <MenuItem item={item.title} active={active} setActive={setActive}>
                    <ul className="flex flex-col bg-white p-4 shadow-md">
                      {item.submenu.map((sub, i) => (
                        <li key={i} className="py-1">
                          <Link href={sub.path || "#"} className="hover:text-primary">
                            {sub.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </MenuItem>
                ) : (
                  <Link
                    href={item.path}
                    className={`hover:text-primary ${pathUrl === item.path ? "text-primary" : ""}`}
                  >
                    {item.title}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <a
            href="https://app.blktaxservices.com"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary/90"
          >
            Client Login
          </a>
          <Link
            href="/survey"
            className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Start Survey
          </Link>
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700"
            aria-label="Toggle Dark Mode"
          >
            {theme === "dark" ? <Sun className="h-5 w-5 text-yellow-500" /> : <Moon className="h-5 w-5 text-blue-500" />}
          </button>
        </nav>

        {navigationOpen && (
          <div className="absolute inset-x-0 top-full bg-white p-4 shadow-md dark:bg-black xl:hidden">
            <ul className="flex flex-col space-y-4">
              {menuData.map((item, idx) => (
                <li key={idx}>
                  {item.submenu ? (
                    <details>
                      <summary className="cursor-pointer py-2 hover:text-primary">
                        {item.title}
                      </summary>
                      <ul className="mt-2 flex flex-col space-y-2 pl-4">
                        {item.submenu.map((sub, i) => (
                          <li key={i}>
                            <Link
                              href={sub.path || "#"}
                              onClick={toggleNavigation}
                              className="hover:text-primary"
                            >
                              {sub.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <Link
                      href={item.path}
                      onClick={toggleNavigation}
                      className="block py-2 hover:text-primary"
                    >
                      {item.title}
                    </Link>
                  )}
                </li>
              ))}
              <li>
                <a
                  href="https://app.blktaxservices.com"
                  className="inline-flex w-full items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary/90"
                >
                  Client Login
                </a>
              </li>
              <li>
                <Link
                  href="/survey"
                  onClick={toggleNavigation}
                  className="inline-flex w-full items-center justify-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                  Start Survey
                </Link>
              </li>
              <li className="pt-2 border-t border-gray-200 dark:border-gray-700">
                <button
                  onClick={toggleDarkMode}
                  className="flex items-center gap-2 py-2 hover:text-primary"
                  aria-label="Toggle Dark Mode"
                >
                  {theme === "dark" ? (
                    <>
                      <Sun className="h-5 w-5 text-yellow-500" /> Light mode
                    </>
                  ) : (
                    <>
                      <Moon className="h-5 w-5 text-blue-500" /> Dark mode
                    </>
                  )}
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;