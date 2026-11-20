import { useState, useEffect, useMemo } from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'
import allProblems from '../data/problems.json'

const images = import.meta.glob('../assets/problem-images/*.png', { eager: true, import: 'default' })

function getImageUrl(filename) {
  return images[`../assets/problem-images/${filename}`]
}

// ---- Plain-text math → KaTeX ----------------------------------------------
// Prompts store math as plain Unicode text (e.g. "√(2x+3) = x", "h(t) = -16t² + 56t + 5",
// "0≤x<2"). We detect those spans and render them with KaTeX; the wording is unchanged.

// An operand: optional sign, then a √(...) group, a fraction like 3/4 or x/2, or a run of letters/digits/()/superscripts.
// A "." only counts when a digit follows (decimal point), so a sentence-ending period stays as text.
const OPERAND = String.raw`[-−]?(?:√\([^)]*\)|[A-Za-z0-9]+\/[A-Za-z0-9]+|(?:[A-Za-z0-9()²³]|\.(?=\d))+)`
// Operand (operator operand)+ — e.g. "AB=6.1", "√(2x+3) = x", "0≤x<2"
const EXPR = String.raw`${OPERAND}(?:\s*[=+\-−≤≥<>]\s*${OPERAND})+`
// A lone variable such as the "x" in "find the value of x" or the "t" in "time t"
const LONE_VAR = String.raw`(?<![\w'’$/])[xyth](?![\w'’/])`
// A standalone numeric fraction (not money like "$3/hour")
const FRACTION = String.raw`(?<![\w$.])\d+\/\d+(?![\w/])`
const MATH_RE = new RegExp(`(${EXPR})|(${FRACTION})|(${LONE_VAR})`, 'g')

// Only treat an expression as math if it has a real math marker,
// so hyphenated words like "ground-level" stay as text.
const isMathExpr = (s) => /[=≤≥<>√²³]/.test(s)

function toLatex(s) {
  return s
    .replace(/√\(([^)]*)\)/g, (_, inner) => `\\sqrt{${inner}}`)
    .replace(/([A-Za-z0-9]+)\/([A-Za-z0-9]+)/g, (_, a, b) => `\\frac{${a}}{${b}}`)
    .replace(/²/g, '^{2}')
    .replace(/³/g, '^{3}')
    .replace(/≤/g, ' \\le ')
    .replace(/≥/g, ' \\ge ')
    .replace(/−/g, '-')
}

function renderMath(latex) {
  return katex.renderToString(latex, { throwOnError: false, output: 'html' })
}

function MathText({ text }) {
  const parts = useMemo(() => {
    const out = []
    let last = 0
    for (const m of text.matchAll(MATH_RE)) {
      const [whole, expr] = m
      if (expr && !isMathExpr(expr)) continue
      if (m.index > last) out.push({ type: 'text', value: text.slice(last, m.index) })
      out.push({ type: 'math', value: renderMath(toLatex(whole)) })
      last = m.index + whole.length
    }
    if (last < text.length) out.push({ type: 'text', value: text.slice(last) })
    return out
  }, [text])

  return parts.map((p, i) =>
    p.type === 'math'
      ? <span key={i} dangerouslySetInnerHTML={{ __html: p.value }} />
      : <span key={i}>{p.value}</span>
  )
}

// ---------------------------------------------------------------------------

export default function ProblemDisplay({ problem }) {
  const [enlarged, setEnlarged] = useState(false)

  useEffect(() => {
    if (!enlarged) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setEnlarged(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [enlarged])

  const imageUrl = problem.image ? getImageUrl(problem.image) : null
  const questionNumber = allProblems.findIndex(p => p.id === problem.id) + 1

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-3">
      <p className="text-xs font-medium text-gray-400 mb-1.5">
        Question {questionNumber} of {allProblems.length}
      </p>

      <p className="text-base font-normal text-gray-800 leading-[1.6]">
        <MathText text={problem.prompt} />
      </p>

      {problem.image && (
        <div className="mt-2 flex flex-col items-center">
          <img
            src={imageUrl}
            alt={problem.topic}
            onClick={() => setEnlarged(true)}
            className="max-w-full max-h-[22vh] w-auto object-contain cursor-zoom-in rounded-xl border border-gray-100"
          />
          <p className="mt-1 text-xs text-gray-400">Click image to enlarge</p>
        </div>
      )}

      {enlarged && imageUrl && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center cursor-zoom-out"
          onClick={() => setEnlarged(false)}
        >
          <img
            src={imageUrl}
            alt={problem.topic}
            className="max-w-[90vw] max-h-[90vh] object-contain rounded-xl bg-white shadow-2xl"
          />
        </div>
      )}
    </div>
  )
}
