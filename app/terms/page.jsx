import LegalPage from "@/components/concepts/shared/LegalPage";
import { TERMS } from "@/lib/legal";

export const metadata = {
  title: "Terms & Conditions — SHINHO GLOBAL",
  description: "The terms that apply to this website and to any enquiry or sample request sent through it.",
};

export default function Terms() {
  return <LegalPage doc={TERMS} current="/terms" />;
}
