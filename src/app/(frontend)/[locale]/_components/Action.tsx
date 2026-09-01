import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";

const actionClassName =
  "action-control bg-brand inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full px-10 text-[0.8125rem] leading-none font-semibold tracking-[0.08em] uppercase text-white transition-colors hover:bg-[#2e5f8f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

function mergeClassName(className?: string) {
  return className ? `${actionClassName} ${className}` : actionClassName;
}

export function ActionLink({
  className,
  ...props
}: ComponentProps<typeof Link>) {
  return <Link className={mergeClassName(className)} {...props} />;
}

export function ActionButton({
  className,
  ...props
}: ComponentProps<"button">) {
  return <button className={mergeClassName(className)} {...props} />;
}

export function ActionLabel({
  className,
  ...props
}: ComponentProps<"span">) {
  return (
    <span
      className={mergeClassName(
        `group-hover:bg-[#2e5f8f]${className ? ` ${className}` : ""}`,
      )}
      {...props}
    />
  );
}
