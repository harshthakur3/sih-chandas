import { DraggableCardDemo } from "@/comp/drag";
import { FocusCardsDemo } from "@/comp/card1";

const Dashboard = () => {
  return (
    <div className="min-h-screen w-full bg-purple-900 text-amber-50 font-serif flex flex-col items-center px-6 py-10">
      {/* Page heading */}
      <div className="max-w-4xl text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-amber-300 mb-4">
          📚 Knowledge Dashboard — Chandas Shastra &amp; Meru Prastara
        </h1>
        <p className="mb-3 text-base sm:text-lg text-amber-100/90 leading-relaxed">
          Chandas Shastra (Prosody) studies rhythmic patterns in poetry using syllabic weights —
          <span className="font-semibold text-amber-200"> laghu</span> (short) and
          <span className="font-semibold text-amber-200"> guru</span> (long). The arrangement of these
          syllables determines the meter (chandas). Understanding these patterns is essential for
          correct pronunciation and recitation in many Indian languages.
        </p>
        <p className="text-sm sm:text-base text-amber-100/80 leading-relaxed">
          Acharya Pingala’s seminal work describes binary patterns, combinatorics, and binomial
          coefficients. Meru Prastara — the Indian antecedent of Pascal’s Triangle — appears in this
          tradition and predates Pascal by more than a millennium.
        </p>
      </div>

      {/* Knowledge sections */}
      <div className="grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2 max-w-6xl w-full mb-12">
        <section className="rounded-xl bg-purple-800/60 border border-purple-700 p-6 shadow-lg">
          <h2 className="text-xl sm:text-2xl font-bold text-amber-300 mb-3">Guru &amp; Laghu Basics</h2>
          <p className="text-amber-100/90 leading-relaxed">
            • Laghu (⏤/u): short syllable, typically one mora.
            <br />
            • Guru (—): long syllable, typically two morae or ending in a consonant cluster.
            <br />
            Patterns of these syllables create meters such as Anushtubh, Indravajrā, Upendravajrā,
            Vasantatilakā, Mandākrāntā, Śārdūlavikrīḍita, and more.
          </p>
        </section>

        <section className="rounded-xl bg-purple-800/60 border border-purple-700 p-6 shadow-lg">
          <h2 className="text-xl sm:text-2xl font-bold text-amber-300 mb-3">Meru Prastara (Pascal’s Triangle)</h2>
          <p className="text-amber-100/90 leading-relaxed">
            The Meru Prastara organizes binomial coefficients in a triangular form. It counts the
            number of ways to choose positions for guru/laghu in a line, linking poetic rhythm with
            combinatorial mathematics. This directly relates to expansions of (a+b)<sup>n</sup> and
            the distribution of patterns in meters.
          </p>
        </section>

        <section className="rounded-xl bg-purple-800/60 border border-purple-700 p-6 shadow-lg">
          <h2 className="text-xl sm:text-2xl font-bold text-amber-300 mb-3">Pingala’s Algorithms</h2>
          <p className="text-amber-100/90 leading-relaxed">
            Pingala describes algorithms for binary enumeration and interconversion — effectively
            mapping meters to binary strings where 1/0 encode guru/laghu. Techniques analogous to
            recursion and place-value arithmetic are used to generate meter families.
          </p>
        </section>

        <section className="rounded-xl bg-purple-800/60 border border-purple-700 p-6 shadow-lg">
          <h2 className="text-xl sm:text-2xl font-bold text-amber-300 mb-3">Seven Major Chandas</h2>
          <ul className="list-disc pl-6 text-amber-100/90 space-y-1">
            <li>Anuṣṭubh</li>
            <li>Indravajrā</li>
            <li>Upendravajrā</li>
            <li>Vasantatilakā</li>
            <li>Mandākrāntā</li>
            <li>Śārdūlavikrīḍita</li>
            <li>Bhujangaprayāta (and many other popular patterns)</li>
          </ul>
        </section>
      </div>

      {/* Interactive/Media components (pre-existing) */}
      <div className="max-w-6xl w-full space-y-10">
        <div>
          <h3 className="text-2xl font-extrabold text-amber-300 mb-4">Interactive Cards</h3>
          <p className="text-amber-100/80 mb-4">
            Explore curated topics and references. Drag and focus cards to reveal connections
            between meters, binary patterns, and Meru Prastara.
          </p>
          <DraggableCardDemo />
        </div>

        <div>
          <h3 className="text-2xl font-extrabold text-amber-300 mb-4">Featured Learning Path</h3>
          <p className="text-amber-100/80 mb-4">
            A guided sequence to learn core ideas: syllables → meters → combinatorics → algorithms.
          </p>
          <FocusCardsDemo />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
