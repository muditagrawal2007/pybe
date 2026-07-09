const conceptRules = [
  {
    keywords: ['repeat', 'again', 'each', 'every', 'loop'],
    pattern: 'Repetition',
    pythonConcept: 'for / while loops',
    explanation: 'Your reasoning repeats an action — the same need that drove early automation. Loops turn that repetition into concise, executable code.'
  },
  {
    keywords: ['if', 'when', 'unless', 'decide', 'choose', 'condition'],
    pattern: 'Decision making',
    pythonConcept: 'if / elif / else',
    explanation: 'You are branching based on a condition, just like every decision-making system from ancient oracles to modern AI.'
  },
  {
    keywords: ['list', 'items', 'collection', 'group', 'many'],
    pattern: 'Collection handling',
    pythonConcept: 'lists and dictionaries',
    explanation: 'You grouped multiple values. Collections were invented the moment humans needed to manage more than one thing at a time.'
  },
  {
    keywords: ['calculate', 'total', 'average', 'sum', 'score', 'cost'],
    pattern: 'Computation',
    pythonConcept: 'variables and arithmetic expressions',
    explanation: 'You are transforming values into a result — the same computation that drove the invention of the abacus, the calculator, and every CPU since.'
  },
  {
    keywords: ['step', 'process', 'recipe', 'function', 'reuse'],
    pattern: 'Reusable procedure',
    pythonConcept: 'functions',
    explanation: 'You described a repeatable process. Functions are how we package wisdom into reusable units — from ancient cooking recipes to modern APIs.'
  },
  {
    keywords: ['compare', 'match', 'filter', 'find', 'search'],
    pattern: 'Selection and filtering',
    pythonConcept: 'comparisons and list comprehensions',
    explanation: 'You are narrowing options using rules. Selection is the foundation of every search engine, recommendation system, and database query.'
  },
  {
    keywords: ['class', 'blueprint', 'object', 'instance', 'attribute', 'self'],
    pattern: 'Object-oriented design',
    pythonConcept: 'classes and objects',
    explanation: 'You are modelling real-world entities as objects with attributes. OOP is how we represent complex systems — from library catalogues to game engines — by defining blueprints and creating instances.'
  },
  {
    keywords: ['inherit', 'extends', 'parent', 'child', 'is-a', 'subclass', 'base class'],
    pattern: 'Inheritance hierarchy',
    pythonConcept: 'inheritance',
    explanation: 'You are organising types into hierarchies where child types inherit parent behaviour. This is how biology classifies species, how tax codes categorise deductions, and how large codebases avoid repetition.'
  },
  {
    keywords: ['exception', 'error', 'try', 'catch', 'except', 'crash', 'protect', 'fail gracefully'],
    pattern: 'Error handling',
    pythonConcept: 'try / except / finally',
    explanation: 'You are anticipating and handling failure. Error handling is the difference between a brittle script and a robust system — from ancient irrigation overflow channels to modern circuit breakers in microservices.'
  },
  {
    keywords: ['file', 'read', 'write', 'save', 'load', 'persist', 'disk', 'open', 'close'],
    pattern: 'File persistence',
    pythonConcept: 'file input / output',
    explanation: 'You are making data outlast the program. File I/O is how everything permanent works — from cuneiform tablets recording grain stores to databases writing transactions to disk.'
  },
  {
    keywords: ['recursive', 'recurse', 'base case', 'self-similar', 'call itself', 'smaller'],
    pattern: 'Recursive decomposition',
    pythonConcept: 'recursion',
    explanation: 'You are solving a problem by reducing it to a smaller version of itself. Recursion is nature\'s favourite pattern — tree branches, Russian dolls, and the Fibonacci sequence all follow this fractal logic.'
  },
  {
    keywords: ['comprehension', 'inline', 'compact', 'transform.*list', 'map.*collection', 'generator expression'],
    pattern: 'Functional transformation',
    pythonConcept: 'list comprehensions and lambda',
    explanation: 'You are expressing a collection transformation in a single declarative line. Functional patterns emerged because the question "what result do I want?" is clearer than "how do I build it step by step?"'
  },
  {
    keywords: ['module', 'import', 'package', 'namespace', 'organise', 'separate file'],
    pattern: 'Modular architecture',
    pythonConcept: 'modules and imports',
    explanation: 'You are splitting code into separate, reusable files. Modularity is how civilisation scaled knowledge — from library catalogues classifying scrolls to microservices dividing cloud applications.'
  },
  {
    keywords: ['decorator', 'wrapper', 'wrap', 'before and after', 'middleware', 'cross-cutting'],
    pattern: 'Function decoration',
    pythonConcept: 'decorators',
    explanation: 'You are adding behaviour around a function without changing its core. Decorators solve cross-cutting concerns — logging, timing, permissions — the same way ancient scribes added marginal notes without altering the original text.'
  },
  {
    keywords: ['generator', 'yield', 'lazy', 'on demand', 'one at a time', 'stream', 'iterator'],
    pattern: 'Lazy evaluation',
    pythonConcept: 'generators and yield',
    explanation: 'You are producing values lazily, one at a time, instead of computing everything upfront. Lazy evaluation is how we handle infinite sequences and massive datasets — from ancient scribes unrolling scrolls to Netflix streaming video.'
  },
  {
    keywords: ['context manager', 'with block', 'with statement', 'auto close', 'cleanup', 'resource management'],
    pattern: 'Resource management',
    pythonConcept: 'context managers (with)',
    explanation: 'You are guaranteeing that resources are cleaned up automatically. Context managers prevent leaks of file handles, locks, and connections — from ancient aqueduct sluices that closed automatically to modern database connection pools.'
  }
];

function mapReasoning(reasoning = '') {
  const lower = reasoning.toLowerCase();
  const matches = conceptRules.filter((rule) => rule.keywords.some((keyword) => lower.includes(keyword)));
  return matches.length ? matches : [{
    pattern: 'Sequential thinking',
    pythonConcept: 'statements and variables',
    explanation: 'You described a step-by-step solution. Python starts by representing those steps as statements.'
  }];
}

function generateCode(scenario, maps) {
  const concepts = maps.map((item) => item.pythonConcept).join(', ');
  const hasLoop = concepts.includes('loop');
  const hasCondition = concepts.includes('if');
  const hasFunction = concepts.includes('function');
  const hasClass = concepts.includes('class');
  const hasInheritance = concepts.includes('inheritance');
  const hasException = concepts.includes('try') || concepts.includes('exception');
  const hasFile = concepts.includes('file') || concepts.includes('input / output');
  const hasRecursion = concepts.includes('recursion');
  const hasComprehension = concepts.includes('comprehension') || concepts.includes('lambda');
  const hasModule = concepts.includes('module');
  const hasDecorator = concepts.includes('decorator');
  const hasGenerator = concepts.includes('generator') || concepts.includes('yield');
  const hasContextManager = concepts.includes('context');
  const title = scenario.title.replace(/"/g, '\\"');

  if (hasClass && hasInheritance) {
    return 'class Staff:\n    def __init__(self, emp_id, department):\n        self.emp_id = emp_id\n        self.department = department\n\nclass Teacher(Staff):\n    def __init__(self, emp_id, department, subject):\n        super().__init__(emp_id, department)\n        self.subject = subject\n\n    def teach(self):\n        return f"Teaching {self.subject}"\n\nt = Teacher("T101", "Science", "Physics")\nprint(t.teach())  # Teaching Physics';
  }

  if (hasClass) {
    return 'class Student:\n    def __init__(self, name, grade):\n        self.name = name\n        self.grade = grade\n\n    def describe(self):\n        return f"{self.name} is in grade {self.grade}"\n\ns = Student("Kavya", 7)\nprint(s.describe())  # Kavya is in grade 7';
  }

  if (hasException) {
    return 'def safe_divide(a, b):\n    try:\n        result = a / b\n    except ZeroDivisionError:\n        return "Cannot divide by zero"\n    except TypeError:\n        return "Please provide numbers"\n    return result\n\nprint(safe_divide(10, 2))   # 5.0\nprint(safe_divide(10, 0))   # Cannot divide by zero';
  }

  if (hasFile) {
    return 'with open("diary.txt", "w") as f:\n    f.write("Today I learned about files!\\n")\n\nwith open("diary.txt", "r") as f:\n    saved = f.read()\n\nprint(saved)  # Today I learned about files!';
  }

  if (hasRecursion) {
    return 'def factorial(n):\n    if n <= 1:          # base case\n        return 1\n    return n * factorial(n - 1)  # recursive step\n\nprint(factorial(5))  # 120 (5*4*3*2*1)';
  }

  if (hasComprehension) {
    return 'numbers = [1, 2, 3, 4, 5]\nsquares = [x * x for x in numbers]\n# lambda: double = list(map(lambda x: x * 2, numbers))\n\nprint(squares)  # [1, 4, 9, 16, 25]';
  }

  if (hasModule) {
    return '# ---- helpers/greeter.py ----\ndef greet(name):\n    return f"Hello, {name}!"\n\n# ---- main.py ----\nfrom helpers.greeter import greet\n\nprint(greet("PyBe Learner"))  # Hello, PyBe Learner!';
  }

  if (hasDecorator) {
    return 'def log_calls(func):\n    def wrapper(*args, **kwargs):\n        print(f"Called: {func.__name__}")\n        result = func(*args, **kwargs)\n        print(f"Returned: {result}")\n        return result\n    return wrapper\n\n@log_calls\ndef add(a, b):\n    return a + b\n\nadd(3, 5)\n# Called: add  /  Returned: 8';
  }

  if (hasGenerator) {
    return 'def evens():\n    n = 0\n    while True:\n        yield n\n        n += 2\n\ngen = evens()\nfor _ in range(5):\n    print(next(gen))\n# 0, 2, 4, 6, 8 (produced on demand)';
  }

  if (hasContextManager) {
    return 'class ManagedFile:\n    def __init__(self, name):\n        self.name = name\n    def __enter__(self):\n        self.file = open(self.name, "w")\n        return self.file\n    def __exit__(self, exc_type, exc_val, exc_tb):\n        self.file.close()\n\nwith ManagedFile("notes.txt") as f:\n    f.write("Safe and auto-closed!")';
  }

  if (hasLoop && hasCondition) {
    return 'data = [12, 7, 19, 4]\nthreshold = 10\n\nfor item in data:\n    if item >= threshold:\n        print(f"{item} meets the criteria")\n    else:\n        print(f"{item} needs review")\n\n# Your need to filter and repeat is now Python code';
  }

  if (hasFunction) {
    return 'def solve(title, inputs):\n    """' + title + '"""\n    result = []\n    for value in inputs:\n        result.append(value)\n    return result\n\nprint(solve("' + title + '", [10, 20, 30]))';
  }

  if (hasLoop) {
    return 'items = ["' + title + '", "find pattern", "apply logic"]\n\nfor item in items:\n    print(f"Processing: {item}")\n\n# Repetition -> loop. Your reasoning follows the same path.';
  }

  if (hasCondition) {
    return 'value = 32\nthreshold = 25\n\nif value > threshold:\n    print("Condition met - take action")\nelse:\n    print("Condition not met - keep observing")\n\n# Your decision rule is now an if/else block';
  }

  return '# From your initial reasoning to Python\nscenario = "' + title + '"\nreasoning = "Break the situation into clear steps"\n\nprint(scenario)\nprint(reasoning)\n# Every algorithm starts with a human need';
}

function explainCode(maps) {
  return `Your natural thinking evolved into Python structure: ${maps.map((map) => `${map.pattern} → ${map.pythonConcept}`).join('; ')}. This is the same journey from initial human need to future algorithm — understanding why, not just how.`;
}

function evaluatePrompt({ reasoning = '', promptText = '', scenario }) {
  const feedback = [];
  const conceptKeywords = ['variable', 'loop', 'if', 'list', 'function', 'string', 'dictionary', 'condition', 'compare', 'filter', 'search', 'store', 'repeat', 'class', 'object', 'file', 'exception', 'recursion', 'comprehension', 'lambda', 'module', 'decorator', 'generator', 'context'];

  let score = 30;

  // Reasoning: depth and specificity
  if (reasoning.length > 30) score += 5;
  if (reasoning.length > 60) score += 5;
  if (reasoning.length > 100) score += 5;
  else if (reasoning.length < 40) feedback.push('Your reasoning is brief. Try tracing the full path from the initial need to the solution.');
  if (/step|first|then|next|finally/i.test(reasoning)) { score += 8; } else { feedback.push('Break your reasoning into steps — this mirrors how algorithms are structured.'); }
  const matchedConcepts = conceptKeywords.filter(k => reasoning.toLowerCase().includes(k));
  if (matchedConcepts.length > 0) score += Math.min(matchedConcepts.length * 4, 12);
  if (matchedConcepts.length === 0) feedback.push('Mention the Python concept you think applies (e.g. loop, variable, condition).');
  if (/because|so that|in order to|therefore/i.test(reasoning)) { score += 5; } else { feedback.push('Explain why your approach works — the reasoning behind the reasoning builds algorithmic thinking.'); }
  if (/example|like|such as|for instance/i.test(reasoning)) score += 5;

  // Prompt text: specificity and completeness
  if (promptText) {
    if (promptText.length > 30) score += 4;
    if (promptText.length > 60) score += 4;
    if (promptText.length > 100) score += 4;
    else if (promptText.length < 30) feedback.push('Your prompt is short. Add context about the situation and the expected output.');
    if (/step|explain|why|reason|guide|walk/i.test(promptText)) score += 6;
    else feedback.push('Ask the AI to explain its reasoning, not just produce code.');
    if (/example|input|output|data|sample/i.test(promptText)) score += 6;
    if (/python|code|implement|write|generate/i.test(promptText)) score += 5;
    if (matchedConcepts.some(k => promptText.toLowerCase().includes(k))) score += 5;
  }

  // Scenario relevance bonus
  if (scenario) {
    const scenarioWords = (scenario.title + ' ' + scenario.context).toLowerCase().split(/\s+/);
    const reasoningWords = reasoning.toLowerCase().split(/\s+/);
    const overlap = scenarioWords.filter(w => w.length > 3 && reasoningWords.includes(w)).length;
    if (overlap > 1) score += Math.min(overlap * 2, 10);
  }

  score = Math.min(Math.max(score, 10), 100);

  if (feedback.length === 0) {
    feedback.push('Strong response — you connected context, reasoning, and concepts. This is how every great algorithm started: with a clear question.');
  }

  return { score, feedback };
}

function detectMisconceptions(reasoning = '') {
  const misses = [];
  if (/always|never/i.test(reasoning)) misses.push('Watch for absolute rules. Programming logic often needs explicit edge cases.');
  if (reasoning.length < 60) misses.push('Reasoning is brief. Try naming the inputs, decision rule, and expected result.');
  return misses;
}

function masterySignals(maps, promptScore) {
  const signals = maps.map((map) => `Mapped: ${map.pattern.toLowerCase()} → ${map.pythonConcept}`);
  if (promptScore >= 70) signals.push('You are thinking like an engineer — connecting needs to abstractions');
  return signals;
}

module.exports = { mapReasoning, generateCode, explainCode, evaluatePrompt, detectMisconceptions, masterySignals };
