import { useState } from 'react'
import Header from './Header'
import Footer from './Footer'
import { PRE_TASK_QUESTIONS, PRE_TASK_ANSWERS } from '../data/preTaskCheck'
import { logEvent } from '../utils/logger'

const ANSWER_BY_ID = Object.fromEntries(PRE_TASK_ANSWERS.map(a => [a.id, a]))

export default function PreTaskCheck({ participantId, onComplete }) {
  const [selected, setSelected] = useState({})   // { Q1: 'A', ... }
  const [results, setResults] = useState({})     // { Q1: true|false } from the last submit
  const [attempt, setAttempt] = useState(0)
  const [passed, setPassed] = useState(false)

  const total = PRE_TASK_QUESTIONS.length
  const allAnswered = PRE_TASK_QUESTIONS.every(q => selected[q.id])

  const choose = (qid, key) => {
    if (passed) return
    setSelected(s => ({ ...s, [qid]: key }))
    // Clear the red mark on a question once the student changes its answer.
    setResults(r => {
      if (!(qid in r)) return r
      const { [qid]: _, ...rest } = r
      return rest
    })
  }

  const handleSubmit = () => {
    if (!allAnswered || passed) return
    const nextAttempt = attempt + 1
    const correctness = {}
    const answers = {}
    for (const q of PRE_TASK_QUESTIONS) {
      const key = selected[q.id]
      correctness[q.id] = key === ANSWER_BY_ID[q.id].correct
      answers[q.id] = { key, text: q.options.find(o => o.key === key).text }
    }
    const allCorrect = Object.values(correctness).every(Boolean)

    logEvent(participantId, 'pre_task_check_submit', {
      attempt: nextAttempt,
      answers,
      correct: correctness,
      allCorrect,
    })

    setAttempt(nextAttempt)
    setResults(correctness)
    setPassed(allCorrect)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-6">
        <h2 className="text-xl font-bold text-gray-800">Pre-Task Check</h2>
        <p className="text-sm text-gray-500 mt-1 mb-5">
          Please answer these five questions before you begin. Choose one answer for each question.
        </p>

        <div className="flex flex-col gap-3">
          {PRE_TASK_QUESTIONS.map((q, i) => {
            const isWrong = results[q.id] === false
            return (
              <div
                key={q.id}
                className={`rounded-2xl shadow-sm border p-4 transition-colors ${
                  isWrong ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white'
                }`}
              >
                <p className="text-xs font-medium text-gray-400 mb-1.5">Question {i + 1} of {total}</p>
                <p className="text-base text-gray-800 leading-[1.6] mb-3">{q.prompt}</p>

                <div className="flex flex-col gap-2" role="radiogroup" aria-label={`Question ${i + 1}`}>
                  {q.options.map(opt => {
                    const isSelected = selected[q.id] === opt.key
                    return (
                      <label
                        key={opt.key}
                        className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border text-sm transition-colors ${
                          passed ? 'cursor-default' : 'cursor-pointer'
                        } ${
                          isSelected
                            ? 'border-blue-500 bg-blue-50 text-gray-800'
                            : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          value={opt.key}
                          checked={isSelected}
                          disabled={passed}
                          onChange={() => choose(q.id, opt.key)}
                          className="accent-blue-600"
                        />
                        <span className="font-semibold text-gray-500 w-4">{opt.key}.</span>
                        <span>{opt.text}</span>
                      </label>
                    )
                  })}
                </div>

                {isWrong && (
                  <p className="mt-3 text-sm text-red-700">{ANSWER_BY_ID[q.id].explanation}</p>
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-5">
          {passed ? (
            <div className="flex items-center justify-between gap-3 px-4 py-3 bg-green-50 border border-green-200 rounded-xl">
              <p className="text-green-700 font-semibold text-sm">All correct! You're ready to begin.</p>
              <button
                onClick={onComplete}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm"
              >
                Start
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-end gap-3">
              {attempt > 0 && (
                <p className="text-sm text-red-600 mr-auto">
                  Some answers are not correct. Please review the questions marked in red and submit again.
                </p>
              )}
              <button
                onClick={handleSubmit}
                disabled={!allAnswered}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-blue-600"
              >
                Submit
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
