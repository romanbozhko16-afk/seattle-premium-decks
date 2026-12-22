import { siteConfig } from "@/data/siteConfig";
import { MessageIcon, PhoneIcon } from "@/components/Icons";

export function MobileCtaBar() {
  return (
    <div
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-800 bg-slate-950/98 px-3 py-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.2)] backdrop-blur-sm md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
        <a
          href={siteConfig.phoneHref}
          className="inline-flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-[2px] bg-surface px-2.5 text-[13px] font-semibold text-ink active:scale-[0.99]"
        >
          <PhoneIcon className="h-3.5 w-3.5 shrink-0 text-cedar-600" />
          <span>Call {siteConfig.phoneDisplay}</span>
        </a>
        <a
          href={siteConfig.smsHref}
          className="inline-flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-[2px] bg-cedar-600 px-2.5 text-[13px] font-semibold text-white active:scale-[0.99]"
        >
          <MessageIcon className="h-3.5 w-3.5 shrink-0" />
          <span>Text Us a Photo</span>
        </a>
      </div>
    </div>
  );
}
