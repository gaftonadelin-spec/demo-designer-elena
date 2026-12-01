/* ==========================================================
   ELENA • Atelier de Design Vestimentar — configurare
   Editează valorile de mai jos; restul site-ului le preia automat.
   ========================================================== */
window.ATELIER_CONFIG = {
  nume: "ELENA",
  subtitlu: "Atelier de Design Vestimentar",

  // Număr WhatsApp în format internațional, fără „+”, spații sau cratime.
  // PLACEHOLDER — înlocuiește cu numărul real.
  whatsapp: "40700000000",
  telefonAfisat: "+40 700 000 000",

  // Mesaje precompletate trimise pe WhatsApp
  mesaje: {
    programare:
      "Bună ziua, Elena! Aș dori să programez o vizită în atelier pentru o creație pe comandă. Când ați avea disponibilitate?",
    piesa: (nume) =>
      `Bună ziua, Elena! Am văzut piesa „${nume}” în lookbook și aș dori mai multe detalii despre o creație asemănătoare.`,
    retusuri:
      "Bună ziua! Aș dori să programez o vizită pentru ajustări / retușuri. Când ați avea disponibilitate?"
  },

  adresa: {
    linie1: "Strada Mătăsarilor nr. 12, et. 1",
    oras: "Timișoara",
    mapsUrl: "https://maps.google.com/?q=Timisoara"
  },

  program: [
    { zile: "Luni – Vineri", ore: "10:00 – 19:00" },
    { zile: "Sâmbătă", ore: "10:00 – 14:00" },
    { zile: "Duminică", ore: "Închis" }
  ],

  instagram: {
    utilizator: "@elena.atelier",
    url: "https://instagram.com/"
  },

  anInfiintare: 2014
};
