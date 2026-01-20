import React from 'react';
import { HeroSplit } from '@/components/organisms/HeroSplit';
import { TrustTable } from '@/components/molecular/TrustTable';
import { ProcessTimeline } from '@/components/organisms/ProcessTimeline';
import { IndustrialButton } from '@/components/atomic/IndustrialButton';

export default function Home() {
  const PERFORMANCE_PROTOCOL = [
    { feature: "WERYFIKACJA SZCZELNOŚCI", competitorValue: "Test czujnikiem", ourValue: "Próba azotowa 40 bar (24h) + Raport Cyfrowy", isWin: true },
    { feature: "CZYSTOŚĆ OPERACYJNA", competitorValue: "Odkurzacz domowy", ourValue: "Hilti M-Class / Wiercenie diamentowe na sucho", isWin: true },
    { feature: "BILANS CIEPLNY", competitorValue: "Wróżenie 'z metraža'", ourValue: "Inżynieryjny bilans mocy OZC (Gratis)", isWin: true },
    { feature: "MODEL ROZLICZEŃ", competitorValue: "Zaliczka przed montażem", ourValue: "0 PLN Zaliczki. Płacisz po uruchomieniu.", isWin: true },
  ];

  const SEQUENCE_STEPS = [
    { id: "01", title: "Audyt Inżynieryjny OZC", description: "Nie liczymy 'na oko'. Wykonujemy pełny bilans cieplny budynku, żeby dobrać moc urządzenia, która nie zrujnuje Cię rachunkami za prąd.", tooling: ["FLIR THERMAL", "OZC SOFTWARE"] },
    { id: "02", title: "Instalacja Rygorystyczna", description: "Wiercenie diamentowe z aktywnym odsysaniem pyłu. Zero kurzu na meblach, zero uszkodzeń elewacji.", tooling: ["HILTI DD-150", "VACUUM M-CLASS"] },
    { id: "03", title: "Handshake & Verify", description: "Uruchamiamy system, szkolimy domowników i podpisujemy protokół rygoru. Dopiero teraz wystawiamy fakturę.", tooling: ["TESTO MANIFOLD", "5Y WARRANTY"] },
  ];

  return (
    <main className="min-h-screen bg-[var(--studio-black)]">

      <HeroSplit
        title="KLIMATYZACJA BEZ CWANIACTWA"
        subtitle="Sąsiedzki Inżynier w Twoim Domu. Projektujemy, montujemy i serwisujemy systemy HVAC w standardzie supercar studio. Kraków i Skawina."
        badge="RYGOR TECHNICZNY 2026"
      />

      {/* The Protocol Section */}
      <section className="relative py-24 border-y border-white/5 bg-gradient-to-b from-black to-[var(--studio-black)]">
        <TrustTable
          title="PROTOKÓŁ PRZEWAGI OPERACYJNEJ"
          rows={PERFORMANCE_PROTOCOL}
          caption="Dane oparte na 30-letniej autoryzacji Samsung, Daikin i Panasonic."
        />
      </section>

      {/* The Sequence Section */}
      <ProcessTimeline steps={SEQUENCE_STEPS} />

      {/* Philosophy Section */}
      <section className="py-48 px-6 bg-[#080809] border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="badge-tech mx-auto mb-8">Filozofia Piotra Małka</div>
          <h2 className="text-5xl md:text-7xl font-black text-white leading-none tracking-tighter">
            NIE SPRZEDAJEMY KLIMATYZACJI.<br />
            <span className="text-[var(--studio-accent)]">SPRZEDAJEMY ŚWIĘTY SPOKÓJ.</span>
          </h2>
          <div className="w-12 h-[2px] bg-[var(--studio-accent)] mx-auto"></div>
          <p className="text-2xl text-gray-500 font-light max-w-2xl mx-auto leading-relaxed">
            Jeśli nasza maszynka nie &quot;mruczy&quot; tak jak obiecałem podczas audytu – nie płacisz ani złotówki. To jest rygor ICE SERVICE.
          </p>
        </div>
      </section>

      {/* Bottom CTA / Structural Footer */}
      <section className="py-24 border-t border-white/5 bg-black">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="space-y-4">
            <h3 className="text-3xl font-black text-white">GOTOWY NA RYGOR?</h3>
            <p className="text-gray-600 font-mono text-xs uppercase tracking-[0.2em]">Darmowy audyt techniczny w promieniu 50km od Skawiny.</p>
          </div>
          <IndustrialButton variant="primary" className="md:w-auto w-full">
            ZAREZERWUJ TERMIN AUDYTU
          </IndustrialButton>
        </div>
      </section>

      <footer className="p-12 text-center text-[10px] font-mono text-gray-800 uppercase tracking-[0.5em] bg-black border-t border-white/5">
        ICE SERVICE PIOTR MAŁEK // PRZEMYSŁOWA 12, SKAWINA // EST. 1996 // VERIFICATION: 100%
      </footer>

    </main>
  );
}
