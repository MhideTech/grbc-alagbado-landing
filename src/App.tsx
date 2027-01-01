import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Landmark,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Share2,
  UserPlus,
} from "lucide-react";
import { CHURCH, buildChurchVCard, type SocialPlatform } from "./data/church";
import { HeroCarousel, type CarouselSlide } from "./components/HeroCarousel";
import { SocialIcon } from "./components/SocialIcons";

const HERO_SLIDES: CarouselSlide[] = [
  {
    src: "/grbc.jpg",
    alt: "Congregation worshipping together at Golden Rule Baptist Church, Alagbado",
    width: 1400,
    height: 1000,
  },
  {
    src: "/grbc-2.jpg",
    alt: "Preaching during service at Golden Rule Baptist Church, Alagbado",
    width: 1400,
    height: 936,
  },
  {
    src: "/grbc-4.jpg",
    alt: "Members rejoicing in praise at Golden Rule Baptist Church, Alagbado",
    width: 1400,
    height: 936,
  },
  {
    src: "/grbc-3.jpg",
    alt: "Worship and prayer at Golden Rule Baptist Church, Alagbado",
    width: 1400,
    height: 936,
  },
];

const SOCIAL_TILE_THEME: Record<
  SocialPlatform,
  {
    bg: string;
    text: string;
    subtext: string;
    iconBg: string;
    iconText: string;
    arrow: string;
    span: string;
    tagline: string;
  }
> = {
  youtube: {
    bg: "bg-crimson hover:bg-[#b22427]",
    text: "text-ivory",
    subtext: "text-[#f7e5dc]",
    iconBg: "bg-ivory/16",
    iconText: "text-ivory",
    arrow: "text-ivory",
    span: "md:col-span-7",
    tagline: "Livestreams, sermons & past broadcasts",
  },
  instagram: {
    bg: "bg-burgundy hover:bg-[#720d20]",
    text: "text-ivory",
    subtext: "text-parchment",
    iconBg: "bg-gold/20",
    iconText: "text-gold",
    arrow: "text-gold",
    span: "md:col-span-5",
    tagline: "Reels, photos & church updates",
  },
  facebook: {
    bg: "bg-gold hover:bg-gold-hover",
    text: "text-obsidian",
    subtext: "text-[#2b241b]",
    iconBg: "bg-obsidian/12",
    iconText: "text-obsidian",
    arrow: "text-obsidian",
    span: "md:col-span-5",
    tagline: "Community posts & event videos",
  },
  tiktok: {
    bg: "bg-parchment hover:bg-[#f1ece2]",
    text: "text-obsidian",
    subtext: "text-[#4d463f]",
    iconBg: "bg-obsidian/10",
    iconText: "text-obsidian",
    arrow: "text-burgundy",
    span: "md:col-span-7",
    tagline: "Short clips & recent highlights",
  },
};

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
    <div id="top" className="min-h-screen bg-obsidian text-ivory">
      <a
        href="#main"
        className="fixed left-4 -top-16 z-50 rounded-full bg-gold px-4 py-2 text-sm font-bold text-obsidian transition-[top] duration-150 focus:top-[calc(12px+env(safe-area-inset-top,0px))]"
      >
        Skip to church details
      </a>

      {/* Slim Sticky Brand Bar */}
      <nav
        aria-label="Primary actions"
        className="sticky top-0 z-40 border-b border-ivory/10 bg-obsidian/95 pt-[env(safe-area-inset-top,0px)]"
      >
        <div className="mx-auto flex h-16 w-full max-w-[1160px] items-center justify-between gap-3 px-[max(20px,env(safe-area-inset-left,0px))] pr-[max(20px,env(safe-area-inset-right,0px))]">
          <a
            href="#top"
            className="flex min-w-0 items-center gap-2.5 text-ivory"
          >
            <span className="h-9 w-9 shrink-0 overflow-hidden rounded-full bg-white p-[2px]">
              <img
                src="/logo.png"
                alt=""
                width={36}
                height={36}
                className="h-full w-full rounded-full object-contain"
              />
            </span>
            <span className="truncate font-display text-[1rem] font-bold tracking-[-0.01em]">
              GRBC <span className="font-normal text-gold">Alagbado</span>
            </span>
          </a>

          <button
            type="button"
            onClick={handleSaveContact}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-[0.88rem] font-bold text-obsidian transition-[transform,background-color] duration-150 ease-[var(--ease-poster)] hover:bg-gold-hover active:scale-[0.96]"
          >
            <UserPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Save Contact</span>
          </button>
        </div>
      </nav>

      <main
        id="main"
        className="mx-auto w-full max-w-[1160px] px-[max(20px,env(safe-area-inset-left,0px))] pr-[max(20px,env(safe-area-inset-right,0px))] pt-7 pb-14 md:pt-12 md:pb-20"
      >
        {/* Monumental Asymmetric Poster Hero */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center md:gap-8">
          <div className="reveal-1 order-2 flex flex-col justify-between py-1 md:order-1 md:col-span-6 md:py-4 md:pr-2">
            <div>
              <h1 className="m-0 font-display text-[clamp(2.5rem,8.5vw,4.5rem)] font-extrabold leading-[0.96] tracking-[-0.035em] text-ivory text-balance">
                Golden Rule{" "}
                <span className="block text-gold">Baptist Church</span>
              </h1>
              <p className="mt-5 max-w-[38ch] text-[1.08rem] leading-[1.52] text-parchment md:mt-6 md:text-[1.16rem]">
                {CHURCH.welcomeMessage}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 md:mt-9">
              <a
                href={CHURCH.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] select-none items-center justify-center gap-2 rounded-full bg-ivory px-6 py-3 text-[0.96rem] font-bold tracking-[0.02em] text-obsidian transition-[transform,background-color] duration-150 ease-[var(--ease-poster)] hover:bg-parchment active:scale-[0.97]"
              >
                <Navigation className="h-[18px] w-[18px]" aria-hidden="true" />
                <span>LOCATE ON MAP</span>
              </a>

              <button
                type="button"
                onClick={handleSharePage}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-ivory/30 bg-transparent px-6 py-3 text-[0.96rem] font-semibold text-ivory transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-poster)] hover:border-ivory hover:bg-ivory/10 active:scale-[0.97]"
              >
                <Share2 className="h-[18px] w-[18px]" aria-hidden="true" />
                <span>Share</span>
              </button>
            </div>
          </div>

          {/* Church Photo Carousel */}
          <HeroCarousel slides={HERO_SLIDES} />
        </section>

        {/* Crest & Location Pass Strip */}
        <section
          aria-label="Church address and location"
          className="reveal-2 mt-6 flex flex-col gap-6 rounded-[24px] bg-burgundy p-6 text-ivory md:mt-8 md:flex-row md:items-center md:justify-between md:gap-8 md:p-8"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
            <div className="h-[72px] w-[72px] shrink-0 rounded-full bg-white p-[3px] md:h-[84px] md:w-[84px]">
              <img
                src="/logo.png"
                alt={`${CHURCH.fullName} official crest`}
                width={408}
                height={408}
                decoding="async"
                className="h-full w-full rounded-full object-contain"
              />
            </div>

            <div className="min-w-0">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-[0.8rem] font-bold text-gold">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {CHURCH.locationLabel}
              </span>
              <address className="m-0 mt-2.5 max-w-[56ch] text-[1.02rem] leading-[1.52] not-italic text-ivory md:text-[1.06rem]">
                {CHURCH.address}
              </address>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() =>
                handleCopy("address-hero", CHURCH.address, "Church address copied")
              }
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-[0.9rem] font-bold text-obsidian transition-[transform,background-color] duration-150 ease-[var(--ease-poster)] hover:bg-gold-hover active:scale-[0.96]"
            >
              {copiedKey === "address-hero" ? (
                <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {copiedKey === "address-hero" ? "Address Copied" : "Copy Address"}
              </span>
            </button>

            <a
              href={CHURCH.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-ivory/35 px-5 py-2.5 text-[0.9rem] font-bold tracking-[0.02em] text-ivory transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-poster)] hover:border-ivory hover:bg-ivory/12 active:scale-[0.96]"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              <span>LOCATE ON MAP</span>
            </a>
          </div>
        </section>

        {/* Full-Color Bento Social Grid */}
        <section aria-labelledby="socials-heading" className="reveal-3 mt-12 md:mt-16">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <h2
              id="socials-heading"
              className="m-0 font-display text-[clamp(1.65rem,4.5vw,2.3rem)] font-bold leading-tight tracking-[-0.025em] text-ivory"
            >
              Follow &amp; Watch
            </h2>
            <p className="m-0 text-[0.96rem] text-[#d6cfc2]">
              Tap any tile to open our handle directly.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 min-[460px]:grid-cols-2 md:grid-cols-12">
            {CHURCH.socials.map((social) => {
              const theme = SOCIAL_TILE_THEME[social.platform];
              return (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex min-h-[164px] flex-col justify-between rounded-[24px] p-6 transition-[transform,background-color] duration-150 ease-[var(--ease-poster)] active:scale-[0.98] md:min-h-[192px] md:p-7 ${theme.bg} ${theme.text} ${theme.span}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${theme.iconBg} ${theme.iconText}`}
                    >
                      <SocialIcon platform={social.platform} className="h-6 w-6" />
                    </span>

                    <ArrowUpRight
                      className={`h-6 w-6 shrink-0 transition-transform duration-150 ease-[var(--ease-poster)] group-hover:translate-x-1 group-hover:-translate-y-1 ${theme.arrow}`}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-6">
                    <span className="block font-display text-[1.45rem] font-bold leading-tight tracking-[-0.02em] md:text-[1.65rem]">
                      {social.name}
                    </span>
                    <span className={`mt-1 block break-words text-[0.94rem] font-medium ${theme.subtext}`}>
                      {social.handle} &middot; {theme.tagline}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        {/* Direct Contact Spread */}
        <section
          aria-labelledby="contact-heading"
          className="mt-12 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-12"
        >
          {/* Phone Directory Block — Crisp Alabaster */}
          <div className="rounded-[24px] bg-ivory p-5 text-obsidian md:col-span-7 md:p-8">
            <h2
              id="contact-heading"
              className="m-0 font-display text-[clamp(1.6rem,4vw,2.1rem)] font-bold leading-tight tracking-[-0.025em] text-burgundy"
            >
              Call Us Directly
            </h2>
            <p className="mt-1.5 text-[0.96rem] text-[#524b45]">
              Speak with us for inquiries, prayers, or directions.
            </p>

            <ul className="m-0 mt-6 flex list-none flex-col gap-3 p-0">
              {CHURCH.phones.map((phone) => {
                const isCopied = copiedKey === phone.tel;
                return (
                  <li
                    key={phone.tel}
                    className="flex items-center justify-between gap-2.5 rounded-2xl bg-parchment px-3.5 py-3.5 md:px-4"
                  >
                    <a
                      href={`tel:${phone.tel}`}
                      className="flex min-w-0 flex-1 items-center gap-3 md:gap-3.5"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-burgundy text-ivory">
                        <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block whitespace-nowrap text-[clamp(0.92rem,3.9vw,1.16rem)] font-bold leading-tight tabular-nums text-obsidian">
                          {phone.display}
                        </span>
                        <span className="block text-[0.84rem] font-medium text-[#4d463f]">
                          Tap to dial
                        </span>
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(phone.tel, phone.display, "Phone number copied")
                      }
                      aria-label={`Copy ${phone.display}`}
                      className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.84rem] font-bold transition-[transform,background-color,color] duration-150 ease-[var(--ease-poster)] active:scale-[0.95] ${
                        isCopied
                          ? "bg-burgundy text-ivory"
                          : "bg-ivory text-obsidian hover:bg-burgundy hover:text-ivory"
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span className="hidden min-[400px]:inline">Copy</span>
                        </>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right Stack — Email + Maps CTA */}
          <div className="flex flex-col gap-4 md:col-span-5">
            {/* Email Block */}
            <div className="flex flex-1 flex-col justify-between rounded-[24px] bg-burgundy p-6 text-ivory md:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold text-obsidian">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="m-0 font-display text-[1.4rem] font-bold tracking-[-0.02em]">
                  Send an Email
                </h3>
              </div>

              <div className="mt-6">
                <a
                  href={`mailto:${CHURCH.email}`}
                  className="block break-words text-[1.12rem] font-bold text-gold underline decoration-gold/40 underline-offset-4 transition-colors hover:text-ivory hover:decoration-ivory"
                >
                  {CHURCH.email}
                </a>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <a
                    href={`mailto:${CHURCH.email}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ivory px-4 py-2 text-[0.9rem] font-bold text-obsidian transition-[transform,background-color] duration-150 hover:bg-parchment active:scale-[0.96]"
                  >
                    <span>Write Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy("email", CHURCH.email, "Email address copied")
                    }
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ivory/35 px-4 py-2 text-[0.9rem] font-semibold text-ivory transition-[transform,background-color] duration-150 hover:bg-ivory/12 active:scale-[0.96]"
                  >
                    {copiedKey === "email" ? (
                      <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{copiedKey === "email" ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Save Contact Strip Block */}
            <div className="flex flex-col justify-between rounded-[24px] bg-gold p-6 text-obsidian md:p-7">
              <p className="m-0 font-display text-[1.28rem] font-bold leading-snug tracking-[-0.02em]">
                Keep all our contacts right inside your phonebook.
              </p>
              <button
                type="button"
                onClick={handleSaveContact}
                className="mt-5 inline-flex min-h-[46px] w-fit items-center gap-2 rounded-full bg-obsidian px-5 py-2.5 text-[0.92rem] font-bold text-ivory transition-[transform,background-color] duration-150 hover:bg-burgundy active:scale-[0.96]"
              >
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                <span>Download Contact Card</span>
              </button>
            </div>
          </div>
        </section>

        {/* Ways to Give */}
        <section
          id="give"
          aria-labelledby="give-heading"
          className="mt-12 md:mt-16"
        >
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <h2
              id="give-heading"
              className="m-0 font-display text-[clamp(1.65rem,4.5vw,2.3rem)] font-bold leading-tight tracking-[-0.025em] text-ivory"
            >
              Ways to Give
            </h2>
            <p className="m-0 text-[0.96rem] text-[#d6cfc2]">
              Tap copy to paste directly into your bank app.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {CHURCH.bankAccounts.map((account, index) => {
              const copyId = `bank-${account.id}`;
              const isCopied = copiedKey === copyId;
              const isLightCard = index === 0;

              return (
                <div
                  key={account.id}
                  className={`flex flex-col justify-between gap-6 rounded-[24px] p-6 md:p-8 ${
                    isLightCard
                      ? "bg-parchment text-obsidian"
                      : "bg-burgundy text-ivory"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${
                          isLightCard
                            ? "bg-burgundy text-ivory"
                            : "bg-gold text-obsidian"
                        }`}
                      >
                        <Landmark className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="m-0 font-display text-[1.35rem] font-bold leading-tight tracking-[-0.02em]">
                          {account.bankName}
                        </h3>
                        <p
                          className={`m-0 mt-0.5 text-[0.88rem] font-medium ${
                            isLightCard ? "text-[#4d463f]" : "text-parchment/90"
                          }`}
                        >
                          {account.accountName}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <span
                        className={`block text-[0.76rem] font-bold uppercase tracking-[0.08em] ${
                          isLightCard ? "text-[#5a5147]" : "text-gold"
                        }`}
                      >
                        Account Number
                      </span>
                      <span className="mt-1 block font-display text-[clamp(1.65rem,6vw,2.2rem)] font-extrabold leading-none tracking-[0.03em] tabular-nums">
                        {account.accountNumber}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          copyId,
                          account.accountNumber,
                          `${account.bankName} account number copied`
                        )
                      }
                      aria-label={`Copy ${account.bankName} account number ${account.accountNumber}`}
                      className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-[0.9rem] font-bold transition-[transform,background-color,color] duration-150 ease-[var(--ease-poster)] active:scale-[0.96] ${
                        isLightCard
                          ? isCopied
                            ? "bg-burgundy text-ivory"
                            : "bg-obsidian text-ivory hover:bg-burgundy"
                          : isCopied
                            ? "bg-ivory text-obsidian"
                            : "bg-gold text-obsidian hover:bg-gold-hover"
                      }`}
                    >
                      {isCopied ? (
                        <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                      ) : (
                        <Copy className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>{isCopied ? "Copied" : "Copy Number"}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-ivory/12 bg-obsidian pt-8 pb-[calc(32px+env(safe-area-inset-bottom,0px))] text-parchment">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col items-center justify-between gap-4 px-[max(20px,env(safe-area-inset-left,0px))] pr-[max(20px,env(safe-area-inset-right,0px))] text-center md:flex-row md:text-left">
          <div>
            <p className="m-0 font-display text-[1.06rem] font-bold text-ivory">
              {CHURCH.fullName}
            </p>
            <p className="mt-1 text-[0.88rem] text-[#c8c1b4]">
              {CHURCH.regionLabel} &middot; {CHURCH.email}
            </p>
          </div>

          <a
            href="#top"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-ivory/25 px-4 py-2 text-[0.88rem] font-semibold text-ivory transition-[background-color,border-color,transform] duration-150 hover:border-gold hover:text-gold active:scale-[0.96]"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            <span>Back to top</span>
          </a>
        </div>

        <div className="mx-auto mt-6 w-full max-w-[1160px] border-t border-ivory/8 px-[max(20px,env(safe-area-inset-left,0px))] pr-[max(20px,env(safe-area-inset-right,0px))] pt-5 text-center">
          <p className="m-0 text-[0.86rem] text-[#c8c1b4]">
            Built by{" "}
            <a
              href="https://okefolahan-olamide.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="professeur-link"
            >
              <span className="professeur-roll">
                <span className="professeur-roll__main">Professeur</span>
                <span className="professeur-roll__alt" aria-hidden="true">
                  Professeur
                </span>
              </span>
              <ArrowUpRight
                className="professeur-arrow h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              />
            </a>
          </p>
        </div>
      </footer>

      {/* Toast */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className={`pointer-events-none fixed left-1/2 bottom-[calc(20px+env(safe-area-inset-bottom,0px))] z-50 inline-flex max-w-[calc(100vw-32px)] items-center gap-2 rounded-full bg-gold px-[18px] py-3 text-[0.92rem] font-bold text-obsidian shadow-[0_10px_26px_rgba(0,0,0,0.35)] transition-[opacity,transform] duration-200 ease-[var(--ease-poster)] ${
          toast.visible
            ? "-translate-x-1/2 translate-y-0 opacity-100"
            : "-translate-x-1/2 translate-y-4 opacity-0"
        }`}
      >
        <Check className="h-[17px] w-[17px] shrink-0" strokeWidth={2.5} aria-hidden="true" />
        <span>{toast.message}</span>
      </div>
    </div>
  );
}
