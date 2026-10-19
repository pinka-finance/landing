import type { Metadata } from "next";
import { Navigation } from "@/components/sections/navigation";
import { Footer } from "@/components/sections/footer";
import { DonationsContent } from "@/components/legal/donations-content";

// Javna verzija interne analize iz docs/pravni-okvir-primanja-sredstava.md.
// Slug je namjerno hrvatski i doslovan — to je upit koji klubovi i udruge
// stvarno pretražuju.
export const metadata: Metadata = {
  title: "Tko smije primati donacije u Hrvatskoj",
  description:
    "Udruge, zaklade, fizičke osobe i tvrtke — tko smije prikupljati sredstva, kada treba rješenje, kada račun i kakav je porezni tretman. Pregled s izvorima.",
};

export default function DonationsPage() {
  return (
    <>
      <Navigation />
      <main id="main" className="pt-32 pb-24">
        <DonationsContent />
      </main>
      <Footer />
    </>
  );
}
