import LegalPage from "@/components/concepts/shared/LegalPage";
import { PRIVACY } from "@/lib/legal";

export const metadata = {
  title: "Privacy Policy — SHINHO GLOBAL",
  description: "What we collect when you send an enquiry, why we collect it, and what you can ask us to do with it.",
};

export default function PrivacyPolicy() {
  return <LegalPage doc={PRIVACY} current="/privacy-policy" />;
}
