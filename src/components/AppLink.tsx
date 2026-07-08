import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";

function buildHref(to: string, params?: Record<string, string | number>) {
  let href = to;
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      href = href.replace(`$${key}`, encodeURIComponent(String(value)));
      href = href.replace(`:${key}`, encodeURIComponent(String(value)));
    }
  }
  return href;
}

function navigate(href: string) {
  if (window.location.pathname + window.location.search === href) return;
  window.history.pushState({}, "", href);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: string;
  params?: Record<string, string | number>;
  activeProps?: { className?: string };
  children: ReactNode;
};

export function Link({
  to,
  params,
  activeProps,
  className = "",
  onClick,
  children,
  ...props
}: LinkProps) {
  const href = buildHref(to, params);
  const isActive = typeof window !== "undefined" && window.location.pathname === href.split("?")[0];
  const mergedClassName = [className, isActive ? activeProps?.className : ""]
    .filter(Boolean)
    .join(" ");

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      props.target
    )
      return;
    event.preventDefault();
    navigate(href);
  };

  return (
    <a href={href} className={mergedClassName} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
