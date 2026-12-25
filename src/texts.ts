// Generated from fpvdrone.racing site data by the maintainer. Do not edit by hand.
export type Locale = "en" | "ro";
export const TEXTS = {
  "slug": "fpv-range-calculator",
  "url": {
    "en": "https://fpvdrone.racing/tools/fpv-range-calculator",
    "ro": "https://fpvdrone.racing/ro/tools/fpv-range-calculator"
  },
  "sources": [
    {
      "label": "ITU-R P.525: free-space attenuation",
      "url": "https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.525-5-202411-I!!PDF-E.pdf"
    },
    {
      "label": "ITU-R P.530: Fresnel zone clearance",
      "url": "https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.530-16-201507-S!!PDF-E.pdf"
    },
    {
      "label": "CEPT ERC/REC 70-03 (short range devices)",
      "url": "https://docdb.cept.org/download/4635"
    },
    {
      "label": "ANCOM RO-IR 01 (Romania)",
      "url": "https://www.ancom.ro/wp-content/uploads/ancom/links_files/RO-IR01-SRD-nespecifice_RED_ro_V2.pdf"
    },
    {
      "label": "Campbell Scientific: link budget",
      "url": "https://s.campbellsci.com/documents/us/technical-papers/link-budget.pdf"
    }
  ],
  "en": {
    "title": "FPV Range Calculator",
    "intro": "Enter the frequency, transmitter power, antenna gains, the receiver sensitivity from its datasheet and a safety margin. The calculator returns the theoretical line-of-sight range in free space, the clearance you need around the path (Fresnel zone) and the radiated power to compare with legal limits.",
    "howItWorks": [
      "Free-space path loss in dB is 20·log10(distance in km) + 20·log10(frequency in MHz) + 32.45 (ITU-R P.525). It grows by 6 dB every time the distance doubles.",
      "The link works while transmitter power + both antenna gains − path loss stays above the receiver sensitivity plus a fade margin. The calculator solves this for the distance.",
      "The first Fresnel zone is the oval space around the straight line between the antennas; at mid-path its radius is about 8.65 × √(distance in km ÷ frequency in GHz) metres, and at least 60 % of it should stay clear (ITU-R P.530). Ground, trees or buildings inside it weaken the signal."
    ],
    "factorsTitle": "Real range can be much shorter. It depends on:",
    "factors": [
      "Obstacles and terrain: trees, buildings, hills and the ground itself block or reflect the signal.",
      "Antenna orientation, polarisation and condition, and your body or the frame blocking the antenna.",
      "Interference from other transmitters, Wi-Fi and other pilots on nearby channels.",
      "The real output power and receiver sensitivity, which can differ from the datasheet and change with temperature.",
      "Weather, humidity and the height of both antennas above the ground.",
      "The fade margin you choose: a smaller margin gives a bigger number but a less reliable link.",
      "The law: the calculator does not check the power limits of your country, and in the EU you must keep the drone within visual line of sight (with FPV goggles, through an observer)."
    ],
    "disclaimer": "This calculator gives a theoretical estimate only, not a safe flying distance. Keep within the legal power limits and the visual line of sight rules where you fly. fpvdrone.racing accepts no liability for decisions or results based on these numbers."
  },
  "ro": {
    "title": "Calculator rază FPV",
    "intro": "Introdu frecvența, puterea emițătorului, câștigul antenelor, sensibilitatea receptorului din fișa tehnică și o marjă de siguranță. Calculatorul îți arată raza teoretică în spațiu liber, cât spațiu liber îți trebuie în jurul traseului (zona Fresnel) și puterea radiată, ca să o compari cu limitele legale.",
    "howItWorks": [
      "Atenuarea în spațiu liber, în dB, este 20·log10(distanța în km) + 20·log10(frecvența în MHz) + 32,45 (ITU-R P.525). Ea crește cu 6 dB de fiecare dată când distanța se dublează.",
      "Legătura funcționează cât timp puterea emițătorului + câștigul ambelor antene − atenuarea rămâne peste sensibilitatea receptorului plus o marjă de siguranță. Calculatorul rezolvă această relație pentru distanță.",
      "Prima zonă Fresnel este spațiul oval din jurul liniei drepte dintre antene; la mijlocul traseului raza ei este de aproximativ 8,65 × √(distanța în km ÷ frecvența în GHz) metri, iar cel puțin 60 % din ea ar trebui să rămână liberă (ITU-R P.530). Solul, copacii sau clădirile din această zonă slăbesc semnalul."
    ],
    "factorsTitle": "Raza reală poate fi mult mai mică. Ea depinde de:",
    "factors": [
      "Obstacole și relief: copacii, clădirile, dealurile și chiar solul blochează sau reflectă semnalul.",
      "Orientarea, polarizarea și starea antenelor, plus corpul tău sau cadrul dronei care acoperă antena.",
      "Interferențele de la alte emițătoare, Wi-Fi și alți piloți pe canale apropiate.",
      "Puterea reală de ieșire și sensibilitatea reală a receptorului, care pot diferi de fișa tehnică și se schimbă cu temperatura.",
      "Vremea, umiditatea și înălțimea ambelor antene deasupra solului.",
      "Marja de siguranță aleasă: o marjă mică dă un număr mai mare, dar o legătură mai puțin sigură.",
      "Legea: calculatorul nu verifică limitele de putere din țara ta, iar în UE drona trebuie ținută în raza vizuală (cu ochelari FPV, prin intermediul unui observator)."
    ],
    "disclaimer": "Calculatorul oferă doar o estimare teoretică, nu o distanță sigură de zbor. Respectă limitele legale de putere și regulile de zbor în raza vizuală acolo unde zbori. fpvdrone.racing nu își asumă răspunderea pentru decizii sau rezultate bazate pe aceste cifre."
  }
} as const;
