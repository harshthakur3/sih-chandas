import { FocusCardsDemo } from '@/comp/card1'

const Sages = () => {
  return (
    <div className="min-h-screen w-full bg-purple-900 text-amber-50 font-serif flex flex-col items-center px-6 py-10">
      {/* Page heading */}
      <div className="max-w-4xl text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-amber-300 mb-4">👳🏽‍♂️ Indian Sages — Chandas &amp; Mathematics</h1>
        <p className="text-amber-100/90 leading-relaxed">
          A curated overview of scholars who shaped the study of Sanskrit prosody (Chandas) and its deep
          connections to combinatorics, binary arithmetic, and what is known today as Pascal’s Triangle.
        </p>
      </div>

      {/* Sage Cards */}
      <div className="grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2 max-w-6xl w-full mb-12">
        {/* Pingala */}
        <section className="rounded-xl bg-purple-800/60 border border-purple-700 p-6 shadow-lg">
          <h2 className="text-xl sm:text-2xl font-bold text-amber-300 mb-2">Ācārya Pingala (c. 3rd–2nd century BCE)</h2>
          <p className="text-amber-100/90 leading-relaxed mb-2">
            Traditionally credited with the earliest treatise on Sanskrit prosody, the <em>Chandas Śāstra</em>.
            Pingala presents metrical analysis using binary-like enumeration of syllable weights (guru/laghu),
            anticipates combinatorial methods, and lays foundations for the Meru Prastara (binomial coefficients).
          </p>
          <ul className="list-disc pl-6 text-amber-100/90 space-y-1">
            <li>Binary encoding of meters (guru ≈ 1, laghu ≈ 0).</li>
            <li>Enumeration algorithms for metrical patterns.</li>
            <li>Links to combinatorics and binomial expansions.</li>
          </ul>
        </section>

        {/* Halayudha */}
        <section className="rounded-xl bg-purple-800/60 border border-purple-700 p-6 shadow-lg">
          <h2 className="text-xl sm:text-2xl font-bold text-amber-300 mb-2">Halāyudha (10th century CE)</h2>
          <p className="text-amber-100/90 leading-relaxed mb-2">
            A noted commentator on Pingala’s work. Halāyudha elaborates the <em>Meru Prastara</em>, the Indian
            counterpart of Pascal’s Triangle, and clarifies procedures for generating binomial coefficients and
            counting metrical forms.
          </p>
          <ul className="list-disc pl-6 text-amber-100/90 space-y-1">
            <li>Systematic construction of Meru Prastara.</li>
            <li>Interpretation of binomial coefficients in prosody.</li>
            <li>Pedagogical exposition connecting poetry and arithmetic.</li>
          </ul>
        </section>

        {/* Kedara Bhatta */}
        <section className="rounded-xl bg-purple-800/60 border border-purple-700 p-6 shadow-lg">
          <h2 className="text-xl sm:text-2xl font-bold text-amber-300 mb-2">Kedāra Bhaṭṭa (c. 8th–10th century CE)</h2>
          <p className="text-amber-100/90 leading-relaxed mb-2">
            Author of <em>Vṛttaratnākara</em>, a seminal compendium on Sanskrit meters widely used for teaching.
            It catalogs meters, their laghu–guru patterns, and practical guidelines for recognition and recitation.
          </p>
          <ul className="list-disc pl-6 text-amber-100/90 space-y-1">
            <li>Comprehensive classification of meters.</li>
            <li>Accessible rules for students and poets.</li>
            <li>Bridges theory with traditional practice.</li>
          </ul>
        </section>

        {/* Jayadeva & others */}
        <section className="rounded-xl bg-purple-800/60 border border-purple-700 p-6 shadow-lg">
          <h2 className="text-xl sm:text-2xl font-bold text-amber-300 mb-2">Jayadeva and Later Poetic Tradition</h2>
          <p className="text-amber-100/90 leading-relaxed mb-2">
            Later poets and scholars reinforced metrical sophistication in works like <em>Gīta Govinda</em>, using
            intricate patterns such as <em>Śārdūlavikrīḍita</em>, <em>Mandākrāntā</em>, and <em>Vasantatilakā</em>,
            exemplifying how metrical knowledge permeated literature and music.
          </p>
          <ul className="list-disc pl-6 text-amber-100/90 space-y-1">
            <li>Showcases aesthetic power of metrical choice.</li>
            <li>Transmission of prosodic knowledge through the arts.</li>
            <li>Inspires modern study and computational analysis.</li>
          </ul>
        </section>
      </div>

      {/* Learning path / Interactive */}
      <div className="max-w-6xl w-full">
        <h3 className="text-2xl font-extrabold text-amber-300 mb-4">Explore Interactively</h3>
        <p className="text-amber-100/80 mb-4">
          Use the cards below to follow a guided path from historical figures to core concepts
          such as guru/laghu, metrical families, Meru Prastara, and Pingala’s algorithms.
        </p>
        <FocusCardsDemo />
      </div>
    </div>
  )
}

export default Sages