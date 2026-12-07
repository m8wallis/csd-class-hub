const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/'
const RUN_LIMIT_MS = 10000

const VALUES = [
  {
    id: 'str',
    label: 'String',
    name: 'snack',
    value: "'chips'",
    printed: 'chips',
    type: 'str',
    hint: 'A string (str) is text. The quotes tell Python these letters are words, not code.'
  },
  {
    id: 'int',
    label: 'Int',
    name: 'score',
    value: '12',
    printed: '12',
    type: 'int',
    hint: 'An int is a whole number. No quotes. You can add it, compare it, and count with it.'
  },
  {
    id: 'float',
    label: 'Float',
    name: 'price',
    value: '2.5',
    printed: '2.5',
    type: 'float',
    hint: 'A float is a number with a decimal point, like a price or a temperature.'
  },
  {
    id: 'bool',
    label: 'Bool',
    name: 'ready',
    value: 'True',
    printed: 'True',
    type: 'bool',
    hint: 'A bool is only True or False. In Python they start with a capital letter. if uses this kind of answer.'
  }
]

const FUNCTIONS = [
  {
    id: 'greet',
    label: 'greet',
    inputLabel: 'Name',
    sample: 'CSD',
    explain:
      'greet takes a name and returns a sentence. The f before the quotes makes an f-string: anything in {curly braces} gets filled in.',
    build: function (input) {
      const name = String(input || 'CSD').replaceAll("'", '')
      return {
        source: "def greet(name):\n    return f'Hi, {name}!'\n\nprint(greet('" + name + "'))",
        result: 'Hi, ' + name + '!'
      }
    }
  },
  {
    id: 'double',
    label: 'double',
    inputLabel: 'Number',
    sample: '6',
    explain:
      'double takes a number and returns that number times 2. The indented line is the recipe.',
    build: function (input) {
      const n = Number(input)
      const safe = Number.isFinite(n) ? n : 0
      return {
        source: 'def double(n):\n    return n * 2\n\nprint(double(' + safe + '))',
        result: String(safe * 2)
      }
    }
  },
  {
    id: 'prize',
    label: 'prize',
    inputLabel: 'Points',
    sample: '12',
    explain:
      'prize asks a yes-or-no question: are the points at least 10? It returns True or False.',
    build: function (input) {
      const n = Number(input)
      const safe = Number.isFinite(n) ? n : 0
      return {
        source: 'def prize(points):\n    return points >= 10\n\nprint(prize(' + safe + '))',
        result: safe >= 10 ? 'True' : 'False'
      }
    }
  }
]

const SCORES = [
  { id: '3', label: '3', score: 3 },
  { id: '7', label: '7', score: 7 },
  { id: '10', label: '10', score: 10 },
  { id: '15', label: '15', score: 15 }
]

const INDENT_MODES = [
  { id: 'yes', label: 'Indented' },
  { id: 'no', label: 'Forgot to indent' }
]

const START_SNACKS = ['chips', 'candy', 'soda']
const EXTRA_SNACKS = ['cookies', 'pie', 'fruit']

const LIST_MODES = [
  { id: 'start', label: 'The start (0, 1, 2)' },
  { id: 'end', label: 'The end (-1, -2, -3)' }
]

const STUDENT = [
  { key: 'name', value: 'Zayan', shown: "'Zayan'" },
  { key: 'points', value: '12', shown: '12' },
  { key: 'grade', value: '9', shown: '9' },
  { key: 'ready', value: 'True', shown: 'True' }
]

const LOOP_MODES = [
  { id: 'list', label: 'A list' },
  { id: 'range', label: 'range(3)' }
]

const QUIZ = [
  {
    code: 'x = 3\nx = x + 2\nprint(x)',
    choices: ['5', '3', '32', 'x + 2'],
    answer: '5',
    why: 'x starts as 3. The second line reads 3, adds 2, and stores 5 back in x.'
  },
  {
    code: "print('Hi' * 3)",
    choices: ['HiHiHi', 'Hi 3', 'Hi Hi Hi', 'Error'],
    answer: 'HiHiHi',
    why: 'In Python, multiplying a string repeats it. No spaces get added.'
  },
  {
    code: "snacks = ['chips', 'candy', 'soda']\nprint(snacks[1])",
    choices: ['chips', 'candy', 'soda', 'Error'],
    answer: 'candy',
    why: 'Counting starts at 0, so index 1 is the second item.'
  },
  {
    code: "snacks = ['chips', 'candy', 'soda']\nprint(snacks[-1])",
    choices: ['chips', 'soda', '-1', 'Error'],
    answer: 'soda',
    why: 'Negative indexes count from the end. -1 is always the last item.'
  },
  {
    code: "score = 7\nif score >= 10:\n    print('Prize')\nelif score >= 5:\n    print('Close')\nelse:\n    print('Keep going')",
    choices: ['Prize', 'Close', 'Keep going', 'Close\nKeep going'],
    answer: 'Close',
    why: '7 is not at least 10, so Python checks elif. 7 is at least 5, so it prints Close and skips else.'
  },
  {
    code: 'for i in range(3):\n    print(i)',
    choices: ['0\n1\n2', '1\n2\n3', '0\n1\n2\n3', '3'],
    answer: '0\n1\n2',
    why: 'range(3) starts at 0 and stops before 3, so it gives 0, 1, 2.'
  },
  {
    code: "name = 'Ava'\nprint(f'Hi, {name}!')",
    choices: ['Hi, Ava!', 'Hi, {name}!', 'Hi, name!', 'Error'],
    answer: 'Hi, Ava!',
    why: 'The f in front makes an f-string. Python swaps {name} for the value of name.'
  },
  {
    code: "student = {'name': 'Zayan', 'points': 12}\nstudent['points'] += 5\nprint(student['points'])",
    choices: ['12', '17', '125', 'Error'],
    answer: '17',
    why: "student['points'] starts at 12. += 5 adds 5 and stores 17 back under that key."
  },
  {
    code: 'def double(n):\n    return n * 2\n\nprint(double(4) + 1)',
    choices: ['9', '10', '8', '5'],
    answer: '9',
    why: 'double(4) returns 8. Then 8 + 1 is 9.'
  },
  {
    code: "print(len('turkey'))",
    choices: ['6', '5', 'turkey', '1'],
    answer: '6',
    why: 'len() counts the characters in a string: t-u-r-k-e-y is 6.'
  }
]

const TRY_SNIPPETS = [
  {
    id: 'hello',
    label: 'Hello',
    code: "print('Hello, class!')\nprint(2 + 2)\nprint('Ha' * 3)",
    inputs: ''
  },
  {
    id: 'variables',
    label: 'Variables',
    code: "points = 5\npoints = points + 3\npoints += 10\nprint('Points:', points)",
    inputs: ''
  },
  {
    id: 'input',
    label: 'Input',
    code: "name = input('What is your name? ')\nfood = input('Favorite food? ')\nprint(f'Nice to meet you, {name}. I like {food} too!')",
    inputs: 'Zayan\npizza'
  },
  {
    id: 'function',
    label: 'Function',
    code: "def greet(name):\n    return f'Hi, {name}!'\n\nprint(greet('CSD'))\nprint(greet('Mr. Wallis'))",
    inputs: ''
  },
  {
    id: 'if',
    label: 'If',
    code: "score = int(input('Your score? '))\n\nif score >= 10:\n    print('Prize time!')\nelif score >= 5:\n    print('Almost there.')\nelse:\n    print('Keep earning.')",
    inputs: '7'
  },
  {
    id: 'list',
    label: 'List',
    code: "snacks = ['chips', 'candy', 'soda']\nsnacks.append('cookies')\nprint(snacks)\nprint(snacks[0], snacks[-1])\nprint(len(snacks))",
    inputs: ''
  },
  {
    id: 'dict',
    label: 'Dictionary',
    code: "student = {'name': 'Zayan', 'points': 12}\nstudent['points'] += 5\nprint(student['name'], 'has', student['points'], 'points')",
    inputs: ''
  },
  {
    id: 'loop',
    label: 'Loop',
    code: "snacks = ['chips', 'candy', 'soda']\n\nfor snack in snacks:\n    print('I like', snack)\n\nfor i in range(3):\n    print('Lap', i + 1)",
    inputs: ''
  },
  {
    id: 'game',
    label: 'Guessing game',
    code: "import random\n\nsecret = random.randint(1, 5)\nguess = int(input('Guess 1 to 5: '))\n\nif guess == secret:\n    print('You got it!')\nelse:\n    print(f'Nope, it was {secret}.')",
    inputs: '3'
  }
]

const COMPARE = [
  { idea: 'Print', js: "console.log('Hi')", py: "print('Hi')" },
  { idea: 'Variable', js: 'let points = 5', py: 'points = 5' },
  { idea: 'True / false', js: 'true  false', py: 'True  False' },
  {
    idea: 'Function',
    js: 'function double(n) {\n  return n * 2\n}',
    py: 'def double(n):\n    return n * 2'
  },
  {
    idea: 'If / else if',
    js: 'if (score >= 10) {\n  ...\n} else if (score >= 5) {\n  ...\n}',
    py: 'if score >= 10:\n    ...\nelif score >= 5:\n    ...'
  },
  { idea: 'And, or, not', js: '&&  ||  !', py: 'and  or  not' },
  { idea: 'List', js: "const snacks = ['chips', 'soda']", py: "snacks = ['chips', 'soda']" },
  { idea: 'How many', js: 'snacks.length', py: 'len(snacks)' },
  { idea: 'Add an item', js: "snacks.push('pie')", py: "snacks.append('pie')" },
  {
    idea: 'Labeled values',
    js: "const student = { name: 'Zayan' }",
    py: "student = {'name': 'Zayan'}"
  },
  {
    idea: 'Loop',
    js: 'for (const snack of snacks) {\n  console.log(snack)\n}',
    py: 'for snack in snacks:\n    print(snack)'
  },
  { idea: 'Comment', js: '// a note', py: '# a note' }
]

const pyState = {
  valueId: 'str',
  valuePart: 'value',
  points: 5,
  lastOp: '',
  fnId: 'greet',
  scoreId: '7',
  indent: 'yes',
  snacks: START_SNACKS.slice(),
  listIndex: 0,
  listMode: 'start',
  dictKey: 'name',
  loopMode: 'list',
  loopStep: 0,
  quizIndex: 0,
  quizPicks: {}
}

function $(sel) {
  return document.querySelector(sel)
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function py(code) {
  return window.CSD_HIGHLIGHT.python(code)
}

function renderChips(el, rows, selected, attr) {
  el.innerHTML = rows
    .map((row) => {
      const on = row.id === selected ? ' is-on' : ''
      return `<button class='filter-btn${on}' type='button' ${attr}='${row.id}'>${escapeHtml(row.label)}</button>`
    })
    .join('')
}

function onChip(el, attr, handler) {
  el.addEventListener('click', (event) => {
    const btn = event.target.closest(`[${attr}]`)
    if (btn) handler(btn.getAttribute(attr))
  })
}

function renderValueStation() {
  const example = VALUES.find((row) => row.id === pyState.valueId) || VALUES[0]
  const part = pyState.valuePart
  renderChips($('#value-chips'), VALUES, example.id, 'data-value')

  const bits = [
    { id: 'name', text: example.name },
    { id: '', text: '=' },
    { id: 'value', text: example.value },
    { id: 'print', text: 'print()' }
  ]
  $('#value-sandwich').innerHTML = bits
    .map((row) => {
      const on = row.id && row.id === part ? ' is-on' : ''
      const attr = row.id ? ` data-part='${row.id}'` : ''
      return `<button class='tag-piece${on}' type='button' data-kind='${row.id || 'mark'}'${attr}>${escapeHtml(row.text)}</button>`
    })
    .join('')

  $('#value-code').innerHTML = py(
    example.name +
      ' = ' +
      example.value +
      '\nprint(' +
      example.name +
      ')\nprint(type(' +
      example.name +
      '))'
  )
  $('#value-console').textContent = example.printed + "\n<class '" + example.type + "'>"

  let explain = example.hint
  if (part === 'name') {
    explain =
      example.name +
      ' is the label on the box. Python names use lowercase letters and underscores, like high_score.'
  } else if (part === 'print') {
    explain =
      'print() shows the value on the screen. type() tells you what kind of value it is: ' +
      example.type +
      '.'
  }
  $('#value-explain').textContent = explain
}

function initValues() {
  onChip($('#value-chips'), 'data-value', (id) => {
    pyState.valueId = id
    renderValueStation()
  })
  onChip($('#value-sandwich'), 'data-part', (id) => {
    pyState.valuePart = id
    renderValueStation()
  })
  renderValueStation()
}

function renderVarStation() {
  const points = pyState.points
  const op = pyState.lastOp
  $('#var-readout').textContent = String(points)
  let code = 'points = ' + points
  let explain =
    'points is the name. 5 is the value stored in the box. There is no let in Python: = alone makes the box.'
  if (op === '1') {
    code = 'points = ' + (points - 1) + '\npoints = points + 1'
    explain =
      'points = points + 1 reads the current number, adds 1, and stores the new number back in the same box.'
  } else if (op === '-1') {
    code = 'points = ' + (points + 1) + '\npoints = points - 1'
    explain =
      'points = points - 1 reads the current number, subtracts 1, and stores the result back in the box.'
  } else if (op === '10') {
    code = 'points = ' + (points - 10) + '\npoints += 10'
    explain = '+= 10 is a shortcut. It means the same thing as points = points + 10.'
  }
  $('#var-code').innerHTML = py(code + '\nprint(points)')
  $('#var-console').textContent = String(points)
  $('#var-explain').textContent = explain
}

function initVars() {
  onChip($('#var-actions'), 'data-var', (action) => {
    if (action === 'reset') {
      pyState.points = 5
      pyState.lastOp = ''
    } else {
      const next = pyState.points + Number(action)
      if (next < 0) return
      pyState.points = next
      pyState.lastOp = action
    }
    renderVarStation()
  })
  renderVarStation()
}

function renderFnStation() {
  const fn = FUNCTIONS.find((row) => row.id === pyState.fnId) || FUNCTIONS[0]
  renderChips($('#fn-chips'), FUNCTIONS, fn.id, 'data-fn')
  $('#fn-input-label').textContent = fn.inputLabel
  const built = fn.build($('#fn-input').value)
  $('#fn-code').innerHTML = py(built.source)
  $('#fn-console').textContent = built.result
  $('#fn-explain').textContent = fn.explain
}

function initFns() {
  $('#fn-input').value = FUNCTIONS[0].sample
  onChip($('#fn-chips'), 'data-fn', (id) => {
    pyState.fnId = id
    $('#fn-input').value = FUNCTIONS.find((row) => row.id === id).sample
    renderFnStation()
  })
  $('#fn-input').addEventListener('input', renderFnStation)
  renderFnStation()
}

function renderIfStation() {
  const row = SCORES.find((item) => item.id === pyState.scoreId) || SCORES[1]
  const indented = pyState.indent === 'yes'
  renderChips($('#if-chips'), SCORES, row.id, 'data-score')
  renderChips($('#indent-chips'), INDENT_MODES, pyState.indent, 'data-indent')

  const pad = indented ? '    ' : ''
  const branch = row.score >= 10 ? 'if' : row.score >= 5 ? 'elif' : 'else'
  const lines = [
    { text: 'score = ' + row.score, runs: true },
    { text: 'if score >= 10:', runs: true },
    { text: pad + "print('Prize time!')", runs: branch === 'if' },
    { text: 'elif score >= 5:', runs: branch !== 'if' },
    { text: pad + "print('Almost there.')", runs: branch === 'elif' },
    { text: 'else:', runs: branch === 'else' },
    { text: pad + "print('Keep earning.')", runs: branch === 'else' },
    { text: "print('Done checking.')", runs: true }
  ]

  $('#if-code').innerHTML = lines
    .map((line, i) => {
      const cls =
        !indented && i === 2 ? 'is-error' : indented ? (line.runs ? 'is-run' : 'is-skip') : ''
      return `<span class='py-line ${cls}'>${py(line.text) || ' '}</span>`
    })
    .join('')

  if (!indented) {
    $('#if-console').innerHTML =
      "<span class='if-no'>IndentationError: expected an indented block after 'if' statement on line 2</span>"
    $('#if-explain').textContent =
      'Without spaces in front, Python can’t tell which lines belong to the if, so the program doesn’t run at all. Use 4 spaces (or the Tab key) to indent.'
    return
  }

  const messages = { if: 'Prize time!', elif: 'Almost there.', else: 'Keep earning.' }
  $('#if-console').innerHTML =
    `<span class='${branch === 'if' ? 'if-yes' : 'if-no'}'>${messages[branch]}</span>\nDone checking.`
  const explain = {
    if:
      row.score +
      ' is at least 10, so the if is True. Python runs that indented line and skips elif and else.',
    elif:
      row.score +
      ' is not at least 10, so Python checks the elif. ' +
      row.score +
      ' is at least 5, so it runs that line and skips else.',
    else:
      row.score +
      ' is not at least 10 or at least 5. Neither condition is True, so the else line runs.'
  }
  $('#if-explain').textContent =
    explain[branch] + ' The last line has no indent, so it always runs.'
}

function initIf() {
  onChip($('#if-chips'), 'data-score', (id) => {
    pyState.scoreId = id
    renderIfStation()
  })
  onChip($('#indent-chips'), 'data-indent', (id) => {
    pyState.indent = id
    renderIfStation()
  })
  renderIfStation()
}

function listLabel(i) {
  const size = pyState.snacks.length
  return pyState.listMode === 'end' ? String(i - size) : String(i)
}

function renderListStation() {
  const snacks = pyState.snacks
  const index = Math.min(pyState.listIndex, snacks.length - 1)
  const label = listLabel(index)
  renderChips($('#list-mode'), LIST_MODES, pyState.listMode, 'data-list-mode')
  $('#list-slots').innerHTML = snacks
    .map((item, i) => {
      const on = i === index ? ' is-on' : ''
      return `<button class='js-slot${on}' type='button' data-index='${i}'><span>${listLabel(i)}</span><strong>${escapeHtml(item)}</strong></button>`
    })
    .join('')

  const added = snacks.slice(START_SNACKS.length)
  const appendLines = added.map((item) => `snacks.append('${item}')\n`).join('')
  $('#list-code').innerHTML = py(
    "snacks = ['chips', 'candy', 'soda']\n" +
      appendLines +
      'print(snacks[' +
      label +
      '])\nprint(len(snacks))'
  )
  $('#list-console').textContent = snacks[index] + '\n' + snacks.length

  const next = EXTRA_SNACKS[added.length]
  $('#list-append').textContent = next ? `append('${next}')` : 'List is full'
  $('#list-append').disabled = !next

  const tail =
    pyState.listMode === 'end'
      ? ' Negative indexes count backward from the end, so -1 is always the last item, even after you append.'
      : ' Counting starts at 0, so the last item is index ' + (snacks.length - 1) + '.'
  $('#list-explain').textContent =
    'snacks[' +
    label +
    '] is ' +
    snacks[index] +
    '.' +
    tail +
    ' len(snacks) is ' +
    snacks.length +
    '.'
}

function initLists() {
  onChip($('#list-slots'), 'data-index', (i) => {
    pyState.listIndex = Number(i)
    renderListStation()
  })
  onChip($('#list-mode'), 'data-list-mode', (id) => {
    pyState.listMode = id
    renderListStation()
  })
  $('#list-append').addEventListener('click', () => {
    const next = EXTRA_SNACKS[pyState.snacks.length - START_SNACKS.length]
    if (!next) return
    pyState.snacks.push(next)
    pyState.listIndex = pyState.snacks.length - 1
    renderListStation()
  })
  $('#list-reset').addEventListener('click', () => {
    pyState.snacks = START_SNACKS.slice()
    pyState.listIndex = 0
    renderListStation()
  })
  renderListStation()
}

function renderDictStation() {
  const prop = STUDENT.find((row) => row.key === pyState.dictKey) || STUDENT[0]
  $('#dict-keys').innerHTML = STUDENT.map((row) => {
    const on = row.key === prop.key ? ' is-on' : ''
    return `<button class='js-slot${on}' type='button' data-key='${row.key}'><span>'${escapeHtml(row.key)}'</span><strong>${escapeHtml(row.value)}</strong></button>`
  }).join('')
  const body = STUDENT.map((row) => `    '${row.key}': ${row.shown}`).join(',\n')
  $('#dict-code').innerHTML = py(
    'student = {\n' + body + "\n}\n\nprint(student['" + prop.key + "'])"
  )
  $('#dict-console').textContent = prop.value
  $('#dict-explain').textContent =
    "student['" +
    prop.key +
    "'] looks up the key '" +
    prop.key +
    "' and gives back its value, " +
    prop.value +
    '. The key goes in square brackets and quotes.'
}

function initDicts() {
  onChip($('#dict-keys'), 'data-key', (key) => {
    pyState.dictKey = key
    renderDictStation()
  })
  renderDictStation()
}

function loopItems() {
  return pyState.loopMode === 'list' ? START_SNACKS : [0, 1, 2]
}

function renderLoopStation() {
  const items = loopItems()
  const step = pyState.loopStep
  const isList = pyState.loopMode === 'list'
  renderChips($('#loop-chips'), LOOP_MODES, pyState.loopMode, 'data-loop-mode')
  $('#loop-slots').innerHTML = items
    .map((item, i) => {
      const on = step > 0 && i === step - 1 ? ' is-on' : ''
      return `<button class='js-slot${on}' type='button' data-loop-index='${i}'><span>pass ${i + 1}</span><strong>${escapeHtml(item)}</strong></button>`
    })
    .join('')

  const code = isList
    ? "snacks = ['chips', 'candy', 'soda']\n\nfor snack in snacks:\n    print('I like', snack)"
    : "for i in range(3):\n    print('Lap', i)"
  $('#loop-code').innerHTML = py(code)

  const name = isList ? 'snack' : 'i'
  const line = (item) => (isList ? 'I like ' + item : 'Lap ' + item)
  if (step === 0) {
    $('#loop-console').textContent = 'Press Next pass. The loop has not started.'
    $('#loop-explain').textContent = isList
      ? 'The loop will take each item from snacks, one at a time, and call it snack.'
      : 'range(3) makes the numbers 0, 1, 2. The loop runs once for each number.'
    return
  }
  $('#loop-console').textContent = items.slice(0, step).map(line).join('\n')
  const current = items[step - 1]
  $('#loop-explain').textContent =
    step < items.length
      ? 'Pass ' +
        step +
        ': ' +
        name +
        ' is ' +
        current +
        ', so the indented line prints “' +
        line(current) +
        '.” Then the loop moves to the next item.'
      : 'Pass ' +
        step +
        ': ' +
        name +
        ' is ' +
        current +
        '. There are no items left, so the loop stops. Every item was visited once.'
}

function initLoops() {
  onChip($('#loop-chips'), 'data-loop-mode', (id) => {
    pyState.loopMode = id
    pyState.loopStep = 0
    renderLoopStation()
  })
  onChip($('#loop-slots'), 'data-loop-index', (i) => {
    pyState.loopStep = Number(i) + 1
    renderLoopStation()
  })
  $('#loop-next').addEventListener('click', () => {
    pyState.loopStep = Math.min(loopItems().length, pyState.loopStep + 1)
    renderLoopStation()
  })
  $('#loop-reset').addEventListener('click', () => {
    pyState.loopStep = 0
    renderLoopStation()
  })
  renderLoopStation()
}

function renderQuiz() {
  const q = QUIZ[pyState.quizIndex]
  const pick = pyState.quizPicks[pyState.quizIndex]
  $('#quiz-progress').textContent = 'Question ' + (pyState.quizIndex + 1) + ' of ' + QUIZ.length
  $('#quiz-code').innerHTML = py(q.code)
  $('#quiz-choices').innerHTML = q.choices
    .map((choice, i) => {
      let cls = ''
      if (pick != null) {
        if (choice === q.answer) cls = ' is-right'
        else if (i === pick) cls = ' is-wrong'
      }
      const disabled = pick != null ? ' disabled' : ''
      return `<button class='py-choice${cls}' type='button' data-choice='${i}'${disabled}>${escapeHtml(choice)}</button>`
    })
    .join('')

  const feedback = $('#quiz-feedback')
  if (pick == null) {
    feedback.textContent = ''
    feedback.className = 'py-quiz-feedback'
  } else {
    const right = q.choices[pick] === q.answer
    feedback.className = 'py-quiz-feedback ' + (right ? 'if-yes' : 'if-no')
    feedback.textContent = (right ? 'Correct! ' : 'Not quite. ') + q.why
  }

  const score = Object.keys(pyState.quizPicks).filter(
    (i) => QUIZ[i].choices[pyState.quizPicks[i]] === QUIZ[i].answer
  ).length
  const answered = Object.keys(pyState.quizPicks).length
  $('#quiz-score').textContent = score + ' / ' + QUIZ.length
  $('#quiz-explain').textContent =
    answered === QUIZ.length
      ? score === QUIZ.length
        ? 'Perfect score. You can read Python like a programmer.'
        : 'All done! Go back to any question you missed and read the explanation.'
      : answered + ' answered so far. Each question checks one idea from the stations above.'
  $('#quiz-prev').disabled = pyState.quizIndex === 0
  $('#quiz-next').textContent =
    pyState.quizIndex === QUIZ.length - 1 ? 'Start over' : 'Next question'
}

function initQuiz() {
  onChip($('#quiz-choices'), 'data-choice', (i) => {
    if (pyState.quizPicks[pyState.quizIndex] != null) return
    pyState.quizPicks[pyState.quizIndex] = Number(i)
    renderQuiz()
  })
  $('#quiz-prev').addEventListener('click', () => {
    pyState.quizIndex = Math.max(0, pyState.quizIndex - 1)
    renderQuiz()
  })
  $('#quiz-next').addEventListener('click', () => {
    if (pyState.quizIndex === QUIZ.length - 1) {
      pyState.quizIndex = 0
      pyState.quizPicks = {}
    } else {
      pyState.quizIndex += 1
    }
    renderQuiz()
  })
  renderQuiz()
}

const WORKER_SOURCE = `
importScripts('${PYODIDE_URL}pyodide.js')
const ready = loadPyodide({ indexURL: '${PYODIDE_URL}' })
ready.then(() => postMessage({ type: 'ready' }), (err) => postMessage({ type: 'load-error', text: String(err) }))
const PRELUDE = [
  'import builtins',
  'def _csd_input(prompt=""):',
  '    if not _csd_inputs:',
  '        raise EOFError("input() needs an answer. Type one in the Inputs box.")',
  '    answer = _csd_inputs.pop(0)',
  '    print(str(prompt) + answer)',
  '    return answer',
  'builtins.input = _csd_input'
].join('\\n')
self.onmessage = async (event) => {
  const py = await ready
  py.setStdout({ batched: (text) => postMessage({ type: 'out', text }) })
  py.setStderr({ batched: (text) => postMessage({ type: 'out', text }) })
  const scope = py.globals.get('dict')()
  scope.set('_csd_inputs', py.toPy(event.data.inputs))
  try {
    py.runPython(PRELUDE, { globals: scope })
    const user = py.globals.get('dict')()
    await py.runPythonAsync(event.data.code, { globals: user })
    postMessage({ type: 'done' })
  } catch (err) {
    postMessage({ type: 'error', text: String(err && err.message ? err.message : err) })
  }
}
`

const runner = {
  worker: null,
  ready: false,
  pending: null,
  timer: null,
  lines: []
}

function showOutput(lines) {
  $('#try-console').textContent = lines.join('\n')
}

function friendlyError(text) {
  const lines = String(text).trim().split('\n')
  let lineNo = ''
  lines.forEach((line) => {
    const match = line.match(/File "<exec>", line (\d+)/)
    if (match && !lineNo) lineNo = match[1]
  })
  const last = lines[lines.length - 1]
  return (lineNo ? 'Line ' + lineNo + ': ' : '') + last
}

function stopTimer() {
  if (runner.timer) clearTimeout(runner.timer)
  runner.timer = null
}

function startWorker() {
  const blob = new Blob([WORKER_SOURCE], { type: 'text/javascript' })
  runner.worker = new Worker(URL.createObjectURL(blob))
  runner.ready = false
  runner.worker.onmessage = (event) => {
    const data = event.data
    if (data.type === 'ready') {
      runner.ready = true
      if (runner.pending) sendRun(runner.pending)
    } else if (data.type === 'load-error') {
      showOutput([
        'Python could not load. The school network might be blocking cdn.jsdelivr.net.',
        'The stations above still work without it.'
      ])
      runner.pending = null
    } else if (data.type === 'out') {
      runner.lines.push(data.text)
      showOutput(runner.lines)
    } else if (data.type === 'error') {
      stopTimer()
      runner.lines.push(friendlyError(data.text))
      showOutput(runner.lines)
      $('#try-console').classList.add('has-error')
    } else if (data.type === 'done') {
      stopTimer()
      if (!runner.lines.length) showOutput(['(Your code ran, but it didn’t print anything.)'])
    }
  }
  runner.worker.onerror = () => {
    showOutput(['Python could not load. The school network might be blocking cdn.jsdelivr.net.'])
  }
}

function sendRun(job) {
  runner.pending = null
  runner.lines = []
  $('#try-console').classList.remove('has-error')
  showOutput(['Running…'])
  stopTimer()
  runner.timer = setTimeout(() => {
    stopRun()
    const msg = 'Stopped after 10 seconds. Is there a loop that never ends?'
    showOutput(runner.lines.length ? runner.lines.concat(['', msg]) : [msg])
  }, RUN_LIMIT_MS)
  runner.worker.postMessage(job)
}

function runTry() {
  const job = {
    code: $('#try-py').value,
    inputs: $('#try-inputs')
      .value.split('\n')
      .filter((line, i, all) => line !== '' || i < all.length - 1)
  }
  if (!runner.worker) startWorker()
  if (runner.ready) {
    sendRun(job)
  } else {
    runner.pending = job
    $('#try-console').classList.remove('has-error')
    showOutput(['Loading Python… (only slow the first time)'])
  }
}

function stopRun() {
  stopTimer()
  if (runner.worker) runner.worker.terminate()
  runner.worker = null
  runner.ready = false
  runner.pending = null
}

function lineStart(text, pos) {
  return text.lastIndexOf('\n', pos - 1) + 1
}

function replaceRange(textarea, start, end, insert) {
  textarea.value = textarea.value.slice(0, start) + insert + textarea.value.slice(end)
  textarea.selectionStart = textarea.selectionEnd = start + insert.length
}

function onPyEditorKey(event, afterChange) {
  const textarea = event.target
  if (event.key !== 'Tab' && event.key !== 'Enter') return
  event.preventDefault()
  const value = textarea.value
  const start = textarea.selectionStart
  const end = textarea.selectionEnd
  const startLine = lineStart(value, start)

  if (event.key === 'Tab') {
    if (event.shiftKey) {
      const lead = value.slice(startLine).match(/^ {1,4}/)
      if (!lead) return
      textarea.value = value.slice(0, startLine) + value.slice(startLine + lead[0].length)
      textarea.selectionStart = textarea.selectionEnd = Math.max(startLine, start - lead[0].length)
    } else {
      replaceRange(textarea, start, end, '    ')
    }
    afterChange()
    return
  }

  const before = value.slice(startLine, start)
  const indent = before.match(/^ */)[0]
  const extra = before.trimEnd().endsWith(':') ? '    ' : ''
  replaceRange(textarea, start, end, '\n' + indent + extra)
  afterChange()
}

function initTry() {
  const first = TRY_SNIPPETS[0]
  renderChips($('#try-chips'), TRY_SNIPPETS, first.id, 'data-try')
  $('#try-py').value = first.code
  $('#try-inputs').value = first.inputs
  const paint = window.CSD_HIGHLIGHT.bindEditor($('#try-py'), window.CSD_HIGHLIGHT.python)

  onChip($('#try-chips'), 'data-try', (id) => {
    const snippet = TRY_SNIPPETS.find((row) => row.id === id)
    if (!snippet) return
    $('#try-py').value = snippet.code
    $('#try-inputs').value = snippet.inputs
    renderChips($('#try-chips'), TRY_SNIPPETS, snippet.id, 'data-try')
    paint()
    runTry()
  })
  $('#try-run').addEventListener('click', runTry)
  $('#try-stop').addEventListener('click', () => {
    stopRun()
    showOutput(runner.lines.length ? runner.lines.concat(['', 'Stopped.']) : ['Stopped.'])
  })
  $('#try-py').addEventListener('keydown', (event) => onPyEditorKey(event, paint))
}

function renderCompare() {
  const js = window.CSD_HIGHLIGHT.js
  $('#compare-rows').innerHTML = COMPARE.map((row) => {
    return `<tr><th>${escapeHtml(row.idea)}</th><td><pre>${js(row.js)}</pre></td><td><pre>${py(row.py)}</pre></td></tr>`
  }).join('')
}

initValues()
initVars()
initFns()
initIf()
initLists()
initDicts()
initLoops()
initQuiz()
initTry()
renderCompare()
