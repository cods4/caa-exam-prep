export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">About CAA Prep</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Understanding the NCEA Literacy &amp; Numeracy co-requisite requirements.
        </p>
      </div>

      {/* Core Requirements */}
      <section className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 space-y-4">
        <h2 className="text-xl font-semibold text-blue-600 dark:text-blue-400">Core NCEA Requirements</h2>
        <ul className="space-y-3 text-gray-700 dark:text-gray-300">
          <li className="flex gap-3">
            <span className="mt-1 shrink-0 w-2 h-2 rounded-full bg-blue-500 dark:bg-blue-400"></span>
            <div>
              <strong>Mandatory Co-requisite:</strong> Since 2024, achieving any level of NCEA (Levels 1, 2, or 3)
              requires a 20-credit Literacy and Numeracy co-requisite in addition to the standard 60 credits.
            </div>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 shrink-0 w-2 h-2 rounded-full bg-blue-500 dark:bg-blue-400"></span>
            <div>
              <strong>Credit Breakdown:</strong> The 20 credits are divided into 10 credits for Literacy
              (5 for Reading and 5 for Writing) and 10 credits for Numeracy.
            </div>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 shrink-0 w-2 h-2 rounded-full bg-blue-500 dark:bg-blue-400"></span>
            <div>
              <strong>One-Time Requirement:</strong> Once a student meets the co-requisite requirement,
              they do not need to repeat it for subsequent NCEA levels.
            </div>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 shrink-0 w-2 h-2 rounded-full bg-blue-500 dark:bg-blue-400"></span>
            <div>
              <strong>Level 1 Changes:</strong> By 2027, Level 1 will be replaced by a "Foundational Award".
            </div>
          </li>
        </ul>
      </section>

      {/* CAAs */}
      <section className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 space-y-4">
        <h2 className="text-xl font-semibold text-green-600 dark:text-green-400">Common Assessment Activities (CAAs)</h2>
        <ul className="space-y-3 text-gray-700 dark:text-gray-300">
          <li className="flex gap-3">
            <span className="mt-1 shrink-0 w-2 h-2 rounded-full bg-green-500 dark:bg-green-400"></span>
            <div>
              <strong>Primary Method:</strong> CAAs are the main way students meet the co-requisite requirements.
            </div>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 shrink-0 w-2 h-2 rounded-full bg-green-500 dark:bg-green-400"></span>
            <div>
              <strong>Digital and Timed:</strong> These are digital assessments designed to take one hour,
              though students can take more time if needed.
            </div>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 shrink-0 w-2 h-2 rounded-full bg-green-500 dark:bg-green-400"></span>
            <div>
              <strong>Assessment Windows:</strong> Schools administer CAAs within two designated NZQA assessment windows.
            </div>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 shrink-0 w-2 h-2 rounded-full bg-green-500 dark:bg-green-400"></span>
            <div>
              <strong>Early Implementation:</strong> Schools often offer CAAs to Year 10 students so they can
              either fulfil the requirement early or gain necessary experience.
            </div>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 shrink-0 w-2 h-2 rounded-full bg-green-500 dark:bg-green-400"></span>
            <div>
              <strong>Retakes:</strong> If a student does not pass, they can attempt the assessment again
              in the next window.
            </div>
          </li>
        </ul>
      </section>

      {/* Academic Standards */}
      <section className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 space-y-4">
        <h2 className="text-xl font-semibold text-purple-600 dark:text-purple-400">Academic Standards</h2>
        <div className="space-y-4 text-gray-700 dark:text-gray-300">
          <div className="p-4 bg-purple-50 dark:bg-purple-950 rounded-lg">
            <h3 className="font-semibold text-purple-700 dark:text-purple-300 mb-1">Literacy</h3>
            <p>
              Focuses on foundational reading and writing skills at New Zealand Curriculum (NZC) Level 4,
              preparing students for Level 5 work.
            </p>
          </div>
          <div className="p-4 bg-purple-50 dark:bg-purple-950 rounded-lg">
            <h3 className="font-semibold text-purple-700 dark:text-purple-300 mb-1">Numeracy</h3>
            <p>
              Requires mastering mathematics and statistics ideas at NZC Level 4, covering content such as
              operations, measurement, statistics, and chance.
            </p>
          </div>
        </div>
      </section>

      {/* Support & Resources */}
      <section className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 space-y-4">
        <h2 className="text-xl font-semibold text-orange-600 dark:text-orange-400">Support &amp; Resources</h2>
        <ul className="space-y-3 text-gray-700 dark:text-gray-300">
          <li className="flex gap-3">
            <span className="mt-1 shrink-0 w-2 h-2 rounded-full bg-orange-500 dark:bg-orange-400"></span>
            <div>
              <strong>Special Assessment Conditions (SAC):</strong> The school can provide support, such as
              reader-writers or small group settings, for students with SAC needs.
            </div>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 shrink-0 w-2 h-2 rounded-full bg-orange-500 dark:bg-orange-400"></span>
            <div>
              <strong>Practice Resources:</strong> Students can access past CAAs and practice materials
              through their MyNZQA account once they have been entered into a standard, typically by late March.
            </div>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 shrink-0 w-2 h-2 rounded-full bg-orange-500 dark:bg-orange-400"></span>
            <div>
              <strong>Parental Support:</strong> Caregivers are encouraged to help students by understanding
              the requirements, practising with past papers, and finding everyday opportunities to use
              literacy and numeracy skills at home.
            </div>
          </li>
        </ul>
      </section>
    </div>
  )
}
