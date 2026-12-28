import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronUp,
  Copy,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Share2,
  UserPlus,
} from "lucide-react";
import { CHURCH, buildChurchVCard } from "./data/church";
import { SocialIcon } from "./components/SocialIcons";

async function copyToClipboard(text: string): Promise<void> {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

export default function App() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({
    message: "",
    visible: false,
  });

  const toastTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  function showToast(message: string) {
    setToast({ message, visible: true });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2400);
  }

  async function handleCopy(key: string, value: string, label: string) {
    try {
      await copyToClipboard(value);
      setCopiedKey(key);
      showToast(label);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 1600);
    } catch {
      showToast("Press and hold to copy");
    }
  }

  function handleSaveContact() {
    const vcard = buildChurchVCard();
    const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "GRBC-Alagbado.vcf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Contact card ready to save");
  }

  async function handleSharePage() {
    const shareData: ShareData = {
      title: CHURCH.fullName,
      text: `Connect with ${CHURCH.fullName} — phone numbers, address, email, and socials all in one place.`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
      }
    }

    try {
      await copyToClipboard(window.location.href);
      showToast("Page link copied");
    } catch {
      showToast("Copy the link from your browser");
    }
  }

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 -top-16 focus:top-[calc(12px+env(safe-area-inset-top,0px))] z-50 rounded-md bg-gold px-4 py-2.5 text-sm font-bold text-obsidian transition-[top] duration-150"
      >
        Skip to church details
      </a>

      {/* HERO — Deep Burgundy Sanctuary Header */}
      <header
        id="top"
        className="relative overflow-hidden border-b border-gold bg-burgundy text-ivory pt-[calc(36px+env(safe-area-inset-top,0px))] pb-[34px] md:pt-[calc(56px+env(safe-area-inset-top,0px))] md:pb-[52px]"
      >
        <div className="hero-atmosphere pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto flex w-full max-w-[1060px] flex-col items-center gap-5 px-[max(20px,env(safe-area-inset-left,0px))] pr-[max(20px,env(safe-area-inset-right,0px))] text-center md:flex-row md:justify-between md:gap-11 md:text-left">
          <div className="flex flex-col items-center gap-5 md:flex-1 md:flex-row md:gap-8">
            <div className="animate-crest h-[108px] w-[108px] shrink-0 rounded-full border-2 border-gold bg-white p-[3px] shadow-[0_12px_28px_rgba(29,29,30,0.34)] md:h-[136px] md:w-[136px]">
              <img
                src="/logo.png"
                alt={`${CHURCH.fullName} official crest`}
                width={408}
                height={408}
                decoding="async"
                className="h-full w-full rounded-full object-contain"
              />
            </div>

            <div className="animate-copy flex max-w-[560px] flex-col items-center md:items-start">
              <h1 className="m-0 font-display text-[clamp(2rem,6.8vw,3.35rem)] leading-[1.08] font-normal tracking-[-0.01em] text-ivory text-balance">
                {CHURCH.name}
              </h1>
              <p className="mt-2 font-sans text-[0.98rem] font-semibold uppercase tracking-[0.14em] text-gold">
                {CHURCH.locationLabel}
              </p>
              <span className="mt-4 h-px w-14 bg-gold/65 md:mt-[18px]" aria-hidden="true" />
              <p className="mt-4 max-w-[44ch] text-[1.05rem] leading-[1.5] text-parchment text-pretty">
                {CHURCH.welcomeMessage}
              </p>
            </div>
          </div>

          <div className="animate-actions mt-0.5 grid w-full max-w-[390px] grid-cols-1 min-[375px]:grid-cols-2 gap-2.5 md:mt-0 md:flex md:w-auto md:min-w-[210px] md:flex-col md:gap-3">
            <button
              type="button"
              onClick={handleSaveContact}
              aria-label={`Save ${CHURCH.fullName} contact card to your phone`}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gold px-[18px] py-3 text-[0.96rem] font-semibold tracking-[0.01em] text-obsidian transition-[transform,background-color] duration-150 ease-[var(--ease-sanctuary)] hover:bg-gold-hover active:scale-[0.97] active:bg-gold-press"
            >
              <UserPlus className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
              <span>Save Contact</span>
            </button>

            <a
              href={CHURCH.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] select-none items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-parchment/50 bg-transparent px-[18px] py-3 text-[0.96rem] font-semibold tracking-[0.01em] text-ivory transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-sanctuary)] hover:border-ivory hover:bg-parchment/15 active:scale-[0.97] active:bg-parchment/15"
            >
              <MapPin className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        {/* Seamless 50/50 split band on desktop, full-bleed stacked bands on mobile */}
        <div className="spread-shell w-full">
          <div className="w-full md:mx-auto md:grid md:max-w-[1060px] md:grid-cols-2 md:items-stretch md:px-[max(20px,env(safe-area-inset-left,0px))] md:pr-[max(20px,env(safe-area-inset-right,0px))]">
            {/* Watch & Follow (Socials) */}
            <section
              aria-labelledby="socials-heading"
              className="bg-ivory py-10 md:bg-transparent md:py-[54px] md:pr-12"
            >
              <div className="mx-auto w-full max-w-[1060px] px-[max(20px,env(safe-area-inset-left,0px))] pr-[max(20px,env(safe-area-inset-right,0px))] md:max-w-none md:px-0">
                <div className="mb-3.5">
                  <h2
                    id="socials-heading"
                    className="m-0 font-display text-[clamp(1.5rem,4.4vw,1.9rem)] leading-[1.18] font-normal text-burgundy text-balance"
                  >
                    Watch &amp; Follow
                  </h2>
                  <p className="mt-1.5 max-w-[50ch] text-[0.96rem] text-ink-muted">
                    Tap any channel below to follow us, catch up on past posts, and
                    watch our broadcasts.
                  </p>
                </div>

                <ul className="m-0 list-none border-t border-obsidian/14 p-0 pt-1">
                  {CHURCH.socials.map((social) => (
                    <li key={social.platform} className="border-b border-obsidian/14">
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group -mx-1.5 flex min-h-[70px] items-center gap-3.5 rounded-md px-1.5 py-3.5 transition-[background-color,transform] duration-150 ease-[var(--ease-sanctuary)] hover:bg-burgundy/[0.045] active:scale-[0.988] active:bg-burgundy/[0.06]"
                      >
                        <span
                          className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border border-burgundy/14 bg-parchment transition-[background-color,color,border-color] duration-150 ease-[var(--ease-sanctuary)] group-hover:border-burgundy group-hover:bg-burgundy group-hover:text-ivory ${
                            social.platform === "youtube" ? "text-crimson" : "text-burgundy"
                          }`}
                        >
                          <SocialIcon platform={social.platform} />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="block text-[1.06rem] font-bold leading-tight text-obsidian">
                            {social.name}
                          </span>
                          <span className="block break-words text-[0.92rem] text-ink-muted">
                            {social.handle}
                          </span>
                        </span>

                        <span className="inline-flex shrink-0 items-center gap-1 text-[0.88rem] font-semibold text-burgundy">
                          <span className="hidden min-[375px]:inline">
                            {social.actionLabel}
                          </span>
                          <ArrowUpRight
                            className="h-[18px] w-[18px] transition-transform duration-150 ease-[var(--ease-sanctuary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Call or Email Us */}
            <section
              aria-labelledby="reach-heading"
              className="border-y border-obsidian/8 bg-parchment py-10 md:border-y-0 md:border-l md:border-obsidian/10 md:bg-transparent md:py-[54px] md:pl-12"
            >
              <div className="mx-auto w-full max-w-[1060px] px-[max(20px,env(safe-area-inset-left,0px))] pr-[max(20px,env(safe-area-inset-right,0px))] md:max-w-none md:px-0">
                <div className="mb-3.5">
                  <h2
                    id="reach-heading"
                    className="m-0 font-display text-[clamp(1.5rem,4.4vw,1.9rem)] leading-[1.18] font-normal text-burgundy text-balance"
                  >
                    Call or Email Us
                  </h2>
                  <p className="mt-1.5 max-w-[50ch] text-[0.96rem] text-ink-muted-parchment">
                    Have a question, prayer request, or want to speak with us? Tap
                    any number to call directly.
                  </p>
                </div>

                <ul className="m-0 list-none border-t border-obsidian/18 p-0 pt-1">
                  {CHURCH.phones.map((phone) => {
                    const isCopied = copiedKey === phone.tel;
                    return (
                      <li key={phone.tel} className="border-b border-obsidian/18">
                        <div className="flex min-h-[68px] items-center gap-3 py-3">
                          <a
                            href={`tel:${phone.tel}`}
                            className="group -mx-1.5 -my-1 flex min-w-0 flex-1 items-center gap-3.5 rounded-md px-1.5 py-1 transition-[background-color,transform] duration-150 ease-[var(--ease-sanctuary)] hover:bg-burgundy/[0.055] active:scale-[0.985] active:bg-burgundy/[0.08]"
                          >
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-burgundy text-ivory transition-colors duration-150 group-hover:bg-crimson">
                              <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
                            </span>
                            <span className="min-w-0">
                              <span className="block break-words text-[clamp(0.95rem,4.1vw,1.08rem)] font-bold leading-tight tabular-nums text-obsidian">
                                {phone.display}
                              </span>
                              <span className="block text-[0.87rem] text-ink-muted-parchment">
                                Tap to call
                              </span>
                            </span>
                          </a>

                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(phone.tel, phone.display, "Phone number copied")
                            }
                            aria-label={`Copy ${phone.display}`}
                            className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg border transition-[transform,background-color,color,border-color] duration-150 ease-[var(--ease-sanctuary)] active:scale-[0.94] ${
                              isCopied
                                ? "border-burgundy bg-burgundy text-ivory"
                                : "border-obsidian/18 bg-ivory/60 text-burgundy hover:border-burgundy hover:bg-burgundy hover:text-ivory active:border-burgundy active:bg-burgundy active:text-ivory"
                            }`}
                          >
                            {isCopied ? (
                              <Check className="h-[18px] w-[18px]" strokeWidth={2.4} aria-hidden="true" />
                            ) : (
                              <Copy className="h-[18px] w-[18px]" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      </li>
                    );
                  })}

                  <li className="border-b border-obsidian/18">
                    <div className="flex min-h-[68px] items-center gap-3 py-3">
                      <a
                        href={`mailto:${CHURCH.email}`}
                        className="group -mx-1.5 -my-1 flex min-w-0 flex-1 items-center gap-3.5 rounded-md px-1.5 py-1 transition-[background-color,transform] duration-150 ease-[var(--ease-sanctuary)] hover:bg-burgundy/[0.055] active:scale-[0.985] active:bg-burgundy/[0.08]"
                      >
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-crimson text-ivory transition-colors duration-150 group-hover:bg-burgundy">
                          <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block break-words text-[clamp(0.95rem,4.1vw,1.08rem)] font-bold leading-tight text-obsidian">
                            {CHURCH.email}
                          </span>
                          <span className="block text-[0.87rem] text-ink-muted-parchment">
                            Send us an email
                          </span>
                        </span>
                      </a>

                      <button
                        type="button"
                        onClick={() =>
                          handleCopy("email", CHURCH.email, "Email address copied")
                        }
                        aria-label={`Copy ${CHURCH.email}`}
                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg border transition-[transform,background-color,color,border-color] duration-150 ease-[var(--ease-sanctuary)] active:scale-[0.94] ${
                          copiedKey === "email"
                            ? "border-burgundy bg-burgundy text-ivory"
                            : "border-obsidian/18 bg-ivory/60 text-burgundy hover:border-burgundy hover:bg-burgundy hover:text-ivory active:border-burgundy active:bg-burgundy active:text-ivory"
                        }`}
                      >
                        {copiedKey === "email" ? (
                          <Check className="h-[18px] w-[18px]" strokeWidth={2.4} aria-hidden="true" />
                        ) : (
                          <Copy className="h-[18px] w-[18px]" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </li>
                </ul>
              </div>
            </section>
          </div>
        </div>

        {/* Visit Us */}
        <section
          aria-labelledby="visit-heading"
          className="border-t border-obsidian/10 bg-ivory py-10 md:py-[58px]"
        >
          <div className="mx-auto w-full max-w-[1060px] px-[max(20px,env(safe-area-inset-left,0px))] pr-[max(20px,env(safe-area-inset-right,0px))]">
            <div className="mb-3.5">
              <h2
                id="visit-heading"
                className="m-0 font-display text-[clamp(1.5rem,4.4vw,1.9rem)] leading-[1.18] font-normal text-burgundy text-balance"
              >
                Visit Us
              </h2>
            </div>

            <div className="md:grid md:grid-cols-[minmax(0,1.1fr)_auto] md:items-center md:gap-12">
              <div className="flex items-start gap-3.5 border-t border-obsidian/14 pt-5 pb-[22px] md:pb-0">
                <span
                  className="mt-0.5 grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full border border-crimson/20 bg-parchment text-crimson"
                  aria-hidden="true"
                >
                  <MapPin className="h-5 w-5" />
                </span>

                <address className="m-0 max-w-[48ch] text-[1.08rem] leading-[1.55] not-italic text-obsidian">
                  {CHURCH.address}
                  <span className="mt-1.5 block text-[0.92rem] text-ink-muted">
                    {CHURCH.fullName}
                  </span>
                </address>
              </div>

              <div className="mt-4 grid grid-cols-1 min-[375px]:grid-cols-2 gap-2.5 md:mt-0 md:min-w-[310px]">
                <a
                  href={CHURCH.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] select-none items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-burgundy px-[18px] py-3 text-[0.96rem] font-semibold text-ivory transition-[transform,background-color] duration-150 ease-[var(--ease-sanctuary)] hover:bg-crimson active:scale-[0.97] active:bg-burgundy-deep"
                >
                  <Navigation className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                  <span>Open in Maps</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy("address", CHURCH.address, "Church address copied")
                  }
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-obsidian/28 bg-transparent px-[18px] py-3 text-[0.96rem] font-semibold text-obsidian transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-sanctuary)] hover:border-obsidian hover:bg-obsidian/[0.06] active:scale-[0.97] active:bg-obsidian/[0.07]"
                >
                  {copiedKey === "address" ? (
                    <Check className="h-[18px] w-[18px] shrink-0" strokeWidth={2.4} aria-hidden="true" />
                  ) : (
                    <Copy className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                  )}
                  <span>{copiedKey === "address" ? "Copied" : "Copy Address"}</span>
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-col items-stretch justify-between gap-4 border-t border-obsidian/14 pt-5 text-center md:flex-row md:items-center md:text-left">
              <p className="m-0 text-[0.95rem] text-ink-muted md:max-w-[34ch]">
                Know someone looking for a church home in Alagbado? Share our
                contact page with them.
              </p>

              <button
                type="button"
                onClick={handleSharePage}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-obsidian/28 bg-transparent px-4 py-2.5 text-[0.96rem] font-semibold text-obsidian transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-sanctuary)] hover:border-obsidian hover:bg-obsidian/[0.06] active:scale-[0.97] active:bg-obsidian/[0.07]"
              >
                <Share2 className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                <span>Share This Page</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gold bg-obsidian pt-8 pb-[calc(32px+env(safe-area-inset-bottom,0px))] text-parchment">
        <div className="mx-auto flex w-full max-w-[1060px] flex-col items-center gap-3.5 px-[max(20px,env(safe-area-inset-left,0px))] pr-[max(20px,env(safe-area-inset-right,0px))] text-center md:flex-row md:justify-between md:text-left">
          <div>
            <p className="m-0 font-display text-[1.12rem] text-ivory">
              {CHURCH.fullName}
            </p>
            <p className="mt-1 text-[0.88rem] text-[#c8c1b4]">
              {CHURCH.regionLabel} &middot; {CHURCH.email}
            </p>
          </div>

          <a
            href="#top"
            className="inline-flex min-h-[40px] select-none items-center gap-1.5 rounded-md border border-gold/35 px-3.5 py-1.5 text-[0.88rem] font-semibold text-gold transition-[background-color,border-color,transform] duration-150 ease-[var(--ease-sanctuary)] hover:border-gold hover:bg-gold/14 active:scale-[0.96] active:bg-gold/14"
          >
            <ChevronUp className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
            <span>Back to top</span>
          </a>
        </div>
      </footer>

      {/* Toast */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className={`pointer-events-none fixed left-1/2 bottom-[calc(20px+env(safe-area-inset-bottom,0px))] z-50 inline-flex max-w-[calc(100vw-32px)] items-center gap-2 rounded-full bg-obsidian px-[18px] py-3 text-[0.92rem] font-semibold text-ivory shadow-[0_10px_26px_rgba(29,29,30,0.28)] transition-[opacity,transform] duration-200 ease-[var(--ease-sanctuary)] ${
          toast.visible
            ? "-translate-x-1/2 translate-y-0 opacity-100"
            : "-translate-x-1/2 translate-y-4 opacity-0"
        }`}
      >
        <Check className="h-[17px] w-[17px] shrink-0 text-gold" strokeWidth={2.4} aria-hidden="true" />
        <span>{toast.message}</span>
      </div>
    </>
  );
}
