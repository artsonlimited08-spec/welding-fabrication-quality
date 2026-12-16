import React from 'react'
import { GraduationCap, FileText, CheckCircle, Book } from 'lucide-react'

const CERTS = [
  {
    id: 'cert-cwi',
    title: 'AWS Certified Welding Inspector (CWI)',
    body: 'Part A — Welding processes and fundamentals. Part B — Practical (weld measurement, visual inspection). Part C — Code book navigation (AWS D1.1).',
    focus: 'WPS/PQR review, weld discontinuities, NDT methods, code acceptance criteria.',
    refs: ['AWS D1.1', 'AWS B5.1', 'ASME Section IX', 'ASME Section V'],
  },
  {
    id: 'cert-api-1104',
    title: 'API 1104 Pipeline Welding Inspector',
    body: 'Welding procedure and welder qualification for pipeline construction. Field welding, tie-ins, and NDT for cross-country pipelines.',
    focus: 'WPS/PQR, welder qualification, radiographic acceptance, hydrostatic testing.',
    refs: ['API 1104', 'ASME B31.8', 'ASME Section IX'],
  },
  {
    id: 'cert-asme-ix',
    title: 'ASME Section IX Welder/WPS Qualification',
    body: 'Procedure and performance qualification under ASME Boiler and Pressure Vessel Code. P-Numbers, F-Numbers, A-Numbers, and essential variables.',
    focus: 'QW-250 essential variables, welder qualification tests, PQR documentation.',
    refs: ['ASME Section IX', 'ASME Section II', 'ASME Section V'],
  },
]

const QUESTIONS = [
  {
    q: 'Which ASME section covers welding, brazing, and fusing qualifications?',
    options: ['Section V', 'Section VIII', 'Section IX', 'Section II'],
    answer: 'Section IX',
  },
  {
    q: 'What does P-Number identify in ASME Section IX?',
    options: ['Filler metal group', 'Base metal group', 'Welding position', 'Joint type'],
    answer: 'Base metal group',
  },
  {
    q: 'Which NDT method is best for detecting surface-breaking cracks in non-ferromagnetic material?',
    options: ['MT', 'RT', 'PT', 'VT'],
    answer: 'PT',
  },
  {
    q: 'What is the primary purpose of preheat in welding?',
    options: ['Increase weld speed', 'Reduce cooling rate to prevent cracking', 'Improve bead appearance', 'Reduce spatter'],
    answer: 'Reduce cooling rate to prevent cracking',
  },
  {
    q: 'Which code governs structural welding of steel?',
    options: ['ASME B31.3', 'AWS D1.1', 'API 1104', 'ASME Section VIII'],
    answer: 'AWS D1.1',
  },
]

export default function CertPrep() {
  const [current, setCurrent] = React.useState(0)
  const [selected, setSelected] = React.useState(null)
  const [showAnswer, setShowAnswer] = React.useState(false)
  const [score, setScore] = React.useState(0)
  const [completed, setCompleted] = React.useState(false)

  const question = QUESTIONS[current]

  const handleSelect = (option) => {
    setSelected(option)
    setShowAnswer(true)
    if (option === question.answer) {
      setScore((s) => s + 1)
    }
  }

  const next = () => {
    if (current < QUESTIONS.length - 1) {
      setCurrent((c) => c + 1)
      setSelected(null)
      setShowAnswer(false)
    } else {
      setCompleted(true)
    }
  }

  const restart = () => {
    setCurrent(0)
    setSelected(null)
    setShowAnswer(false)
    setScore(0)
    setCompleted(false)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-2 mb-6">
        <GraduationCap className="w-5 h-5 text-blue-600" />
        <h1 className="text-2xl font-bold text-slate-900">Certification Prep</h1>
      </div>
      <p className="text-slate-600 mb-8">
        Practice questions and study references for AWS CWI, API 1104, and ASME certification exams.
        Test your knowledge of codes, NDT, and welding fundamentals.
      </p>

      {completed ? (
        <div className="card text-center py-12">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-4xl mb-4 mx-auto">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Practice Complete</h2>
          <p className="text-slate-600 mb-6">
            You scored <span className="font-bold text-blue-600">{score}</span> of{' '}
            <span className="font-bold text-blue-600">{QUESTIONS.length}</span> correct.
          </p>
          <button onClick={restart} className="btn-primary">
            Try Again
          </button>
        </div>
      ) : (
        <>
          <div className="mb-6 bg-blue-50 border border-blue-100 rounded-lg p-4">
            <h3 className="font-bold text-blue-900 text-sm mb-2">{question.q}</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {question.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleSelect(opt)}
                  disabled={showAnswer}
                  className={`text-left px-4 py-3 rounded border text-sm font-medium transition-all ${
                    selected === opt || showAnswer
                      ? opt === question.answer
                        ? 'bg-green-50 border-green-200 text-green-800'
                        : 'bg-red-50 border-red-200 text-red-800'
                      : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {showAnswer && selected !== question.answer && (
              <p className="mt-3 text-xs text-red-600 flex items-center gap-1">
                Correct answer: <span className="font-bold">{question.answer}</span>
              </p>
            )}
          </div>

          {!showAnswer && selected ? (
            <div className="flex justify-end">
              <button onClick={next} className="btn-primary">
                Next Question
              </button>
            </div>
          ) : null}

          <div className="mt-8 flex items-center justify-between text-sm text-slate-500">
            <span>Question {current + 1} of {QUESTIONS.length}</span>
            <span>Score: {score}</span>
          </div>
        </>
      )}

      <div className="mt-12 card">
        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Book className="w-5 h-5 text-blue-600" />
          Certification Focus Areas
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {CERTS.map((cert) => (
            <div key={cert.id} id={cert.id} className="p-4">
              <h3 className="font-bold text-slate-900 mb-2">{cert.title}</h3>
              <p className="text-sm text-slate-600 mb-3">{cert.body}</p>
              <p className="text-xs font-medium text-blue-600 mb-2">Focus:</p>
              <p className="text-xs text-slate-500 mb-3">{cert.focus}</p>
              <p className="text-xs font-medium text-slate-700 mb-1">Key references:</p>
              <ul className="text-xs text-slate-500 space-y-0.5">
                {cert.refs.map((r) => (
                  <li key={r} className="flex items-center gap-1">
                    <span className="text-blue-600">➤</span> {r}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
