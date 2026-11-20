// Pre-Task Check: comprehension questions shown before the first problem.
// Question/option text is shown to students verbatim — edit with care.

export const PRE_TASK_QUESTIONS = [
  {
    id: 'Q1',
    prompt: 'You need help with a math problem. What can you do?',
    options: [
      { key: 'A', text: 'Ask for a hint' },
      { key: 'B', text: 'Skip the problem' },
      { key: 'C', text: 'Wait until the session ends' },
      { key: 'D', text: 'Not sure' },
    ],
  },
  {
    id: 'Q2',
    prompt: 'You want help from the AI without eye tracking. Which mode should you use?',
    options: [
      { key: 'A', text: 'Timing' },
      { key: 'B', text: 'Mirror' },
      { key: 'C', text: 'Off' },
      { key: 'D', text: 'Not sure' },
    ],
  },
  {
    id: 'Q3',
    prompt: 'You want the AI to use your eye movements to decide when to offer help. Which mode should you use?',
    options: [
      { key: 'A', text: 'Off' },
      { key: 'B', text: 'Timing' },
      { key: 'C', text: 'Mirror' },
      { key: 'D', text: 'Not sure' },
    ],
  },
  {
    id: 'Q4',
    prompt: 'You want to review where you looked after the session. Which mode should you use?',
    options: [
      { key: 'A', text: 'Mirror' },
      { key: 'B', text: 'Timing' },
      { key: 'C', text: 'Off' },
      { key: 'D', text: 'Not sure' },
    ],
  },
  {
    id: 'Q5',
    prompt: 'During the free-choice tasks, when can you change your mode?',
    options: [
      { key: 'A', text: 'Before each problem' },
      { key: 'B', text: 'After each problem' },
      { key: 'C', text: 'At any time' },
      { key: 'D', text: 'Not sure' },
    ],
  },
]

// Answer key, kept separate from the questions so it can be changed on its own.
// "Not sure" is never correct.
export const PRE_TASK_ANSWERS = [
  { id: 'Q1', correct: 'A', explanation: 'When you need help with a problem, you can ask for a hint.' },
  { id: 'Q2', correct: 'C', explanation: 'Off mode gives you AI help without using eye tracking.' },
  { id: 'Q3', correct: 'B', explanation: 'Timing mode uses your eye movements to decide when to offer help.' },
  { id: 'Q4', correct: 'A', explanation: 'Mirror mode lets you review where you looked after the session.' },
  { id: 'Q5', correct: 'C', explanation: 'During the free-choice tasks, you can change your mode at any time.' },
]
