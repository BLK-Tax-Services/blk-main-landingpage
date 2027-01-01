"use client";
import { useEffect, useRef, useState } from "react";
import { FaFacebookF, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { FiCheck, FiLink } from "react-icons/fi";

const buttonClass =
  "inline-flex h-10 w-10 items-center justify-center rounded-full border border-stroke text-gray-600 transition-colors duration-300 hover:border-blue-600 hover:bg-blue-600 hover:text-white dark:border-strokedark dark:text-gray-300 dark:hover:border-blue-500 dark:hover:bg-blue-500";

const ShareButtons = ({ url, title }: { url: string; title: string }) => {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(timer.current), []);

  const encodedUrl = encodeURIComponent(url);
  const links = [
    {
      label: "Share on LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      Icon: FaLinkedinIn,
    },
    {
      label: "Share on Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      Icon: FaFacebookF,
    },
    {
      label: "Share on X",
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodeURIComponent(title)}`,
      Icon: FaXTwitter,
    },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const input = document.createElement("input");
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm font-medium text-black dark:text-white">Share</span>
      {links.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className={buttonClass}
        >
          <Icon aria-hidden="true" className="h-4 w-4" />
        </a>
      ))}
      <button type="button" onClick={copy} aria-label="Copy link" title="Copy link" className={buttonClass}>
        {copied ? (
          <FiCheck aria-hidden="true" className="h-4 w-4" />
        ) : (
          <FiLink aria-hidden="true" className="h-4 w-4" />
        )}
      </button>
      <span role="status" aria-live="polite" className="text-sm text-gray-500 dark:text-gray-400">
        {copied ? "Link copied" : ""}
      </span>
    </div>
  );
};

export default ShareButtons;
