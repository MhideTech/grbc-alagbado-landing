export type SocialPlatform = "youtube" | "instagram" | "facebook" | "tiktok";

export interface SocialLink {
  platform: SocialPlatform;
  name: string;
  handle: string;
  actionLabel: string;
  url: string;
}

export interface PhoneNumber {
  display: string;
  tel: string;
}

export interface BankAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountName: string;
}

export const CHURCH = {
  name: "Golden Rule Baptist Church",
  fullName: "Golden Rule Baptist Church, Alagbado",
  locationLabel: "Alagbado, Lagos",
  regionLabel: "Lagos State, Nigeria",
  welcomeMessage:
    "Welcome — we’re glad you’re here. Find our phone numbers, address, email, and social pages all in one place.",
  address:
    "Elysian Event Centre, beside Finecoat paints, Casso Bus-stop, Lagos-Abeokuta expressway, Alagbado, Lagos State.",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Elysian+Event+Centre,+beside+Finecoat+paints,+Casso+Bus-stop,+Lagos-Abeokuta+expressway,+Alagbado,+Lagos+State",
  email: "grbcalagbado@gmail.com",
  phones: [
    { display: "+234 816 086 6882", tel: "+2348160866882" },
    { display: "+234 803 940 6869", tel: "+2348039406869" },
    { display: "+234 803 430 3057", tel: "+2348034303057" },
  ] satisfies PhoneNumber[],
  bankAccounts: [
    {
      id: "fidelity",
      bankName: "Fidelity Bank",
      accountNumber: "4110140213",
      accountName: "Golden Rule Baptist Church",
    },
    {
      id: "firstbank",
      bankName: "FirstBank",
      accountNumber: "2022369037",
      accountName: "Golden Rule Baptist Church",
    },
  ] satisfies BankAccount[],
  socials: [
    {
      platform: "youtube",
      name: "YouTube",
      handle: "@Grbca_Live",
      actionLabel: "Watch",
      url: "https://www.youtube.com/@Grbca_Live",
    },
    {
      platform: "instagram",
      name: "Instagram",
      handle: "@grbcalive",
      actionLabel: "Follow",
      url: "https://www.instagram.com/grbcalive/",
    },
    {
      platform: "facebook",
      name: "Facebook",
      handle: "Goldenrulebaptistmedia",
      actionLabel: "Visit",
      url: "https://web.facebook.com/Goldenrulebaptistmedia",
    },
    {
      platform: "tiktok",
      name: "TikTok",
      handle: "@grbca_live",
      actionLabel: "Watch",
      url: "https://www.tiktok.com/@grbca_live",
    },
  ] satisfies SocialLink[],
} as const;

export function buildChurchVCard(): string {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${CHURCH.fullName}`,
    `ORG:${CHURCH.fullName}`,
    ...CHURCH.phones.map((p) => `TEL;TYPE=CELL,VOICE:${p.tel}`),
    `EMAIL;TYPE=INTERNET:${CHURCH.email}`,
    "ADR;TYPE=WORK:;;Elysian Event Centre\\, beside Finecoat paints\\, Casso Bus-stop\\, Lagos-Abeokuta expressway;Alagbado;Lagos State;;Nigeria",
    ...CHURCH.socials.map((s) => `URL;TYPE=${s.name}:${s.url}`),
    "END:VCARD",
  ];
  return lines.join("\r\n");
}
