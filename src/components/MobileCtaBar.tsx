import { siteConfig } from "@/data/siteConfig";
import { MessageIcon, PhoneIcon } from "@/components/Icons";

export function MobileCtaBar() {
  return (
    <div
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white/98 px-3 py-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={siteConfig.phoneHref}
          data-cta="call-mobile-bar"
          className="cta-heartbeat inline-flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-slate-950 px-2.5 text-[13px] font-semibold text-white active:scale-[0.99]"
        >
          <PhoneIcon className="h-3.5 w-3.5 shrink-0 text-cedar-400" />
          <span>Call {siteConfig.phoneDisplay}</span>
        </a>
        <a
          href={siteConfig.smsHref}
          data-cta="sms-mobile-bar"
          className="cta-heartbeat inline-flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-cedar-600 px-2.5 text-[13px] font-semibold text-white active:scale-[0.99]"
        >
          <MessageIcon className="h-3.5 w-3.5 shrink-0" />
          <span>Text Us a Photo</span>
        </a>
      </div>
    </div>
  );
}
