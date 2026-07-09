const { resetData } = require('./data/store');
require('dotenv').config();

const PHASES = [
  { id: 1, title: 'First Steps',        desc: 'Storing and naming values' },
  { id: 2, title: 'Making Decisions',    desc: 'Conditionals and comparisons' },
  { id: 3, title: 'Working with Groups', desc: 'Collections and repetition' },
  { id: 4, title: 'Processing Data',     desc: 'Transforming collections' },
  { id: 5, title: 'Structured Data',     desc: 'Key-value pairs and functions' },
  { id: 6, title: 'Real Programs',       desc: 'Combining everything' },
  { id: 7, title: 'Advanced Python',     desc: 'OOP, files, and powerful patterns' }
];

const scenarios = [
  // ── Phase 1: First Steps (orders 1-4) ──
  {
    order: 1, phase: 1,
    title: 'Bag Weight Label',
    difficulty: 'Beginner',
    concepts: ['variables'],
    context: 'A student has one school bag with a weight written on a scale.',
    prompt: 'What single piece of information would you store so the computer can remember the bag weight?',
    objectives: ['Identify one value', 'Give the value a name', 'Connect naming to a variable'],
    sampleReasoning: 'I only need to remember the bag weight, so I would store it with a clear name.',
    effectivenessScore: 96,
    whyThisExists: 'Variables were born because humans needed to remember one value and refer to it later by name — from clay tablets tallying grain to Python storing a bag weight.'
  },
  {
    order: 2, phase: 1,
    title: 'Two Snack Prices',
    difficulty: 'Beginner',
    concepts: ['arithmetic', 'variables'],
    context: 'A learner buys one samosa and one juice from the canteen.',
    prompt: 'How would you figure out the total cost using just the two prices?',
    objectives: ['Store two values', 'Add values', 'Name the result'],
    sampleReasoning: 'I would keep the two prices separately and add them to get the total.',
    effectivenessScore: 94,
    whyThisExists: 'Arithmetic in code exists because trade and measurement are as old as civilisation — every calculator, budget app, and pricing engine still uses the same addition our ancestors used.'
  },
  {
    order: 3, phase: 1,
    title: 'Pocket Money Left',
    difficulty: 'Beginner',
    concepts: ['subtraction', 'variables'],
    context: 'A learner starts with pocket money and spends a small amount on stationery.',
    prompt: 'What two values matter, and how would you find the money left?',
    objectives: ['Name starting amount', 'Name spent amount', 'Subtract to find remaining value'],
    sampleReasoning: 'Start with the original money, subtract the spent amount, and store what remains.',
    effectivenessScore: 91,
    whyThisExists: 'Subtraction exists because tracking what remains is as old as trade itself — every inventory system and budget tracker still uses it.'
  },
  {
    order: 4, phase: 1,
    title: 'Greeting by Name',
    difficulty: 'Beginner',
    concepts: ['strings', 'variables'],
    context: 'A classroom screen should greet one learner by name.',
    prompt: 'What text should the computer remember, and how should it combine that text into a greeting?',
    objectives: ['Store text', 'Combine text', 'Recognize strings'],
    sampleReasoning: 'The computer should store the learner name and place it inside a greeting sentence.',
    effectivenessScore: 93,
    whyThisExists: 'Strings exist because text is how humans communicate — from ancient inscriptions to modern chatbots, every programming language needed to handle words.'
  },

  // ── Phase 2: Making Decisions (orders 5-8) ──
  {
    order: 5, phase: 2,
    title: 'Rainy Day Choice',
    difficulty: 'Beginner',
    concepts: ['conditionals'],
    context: 'Before leaving home, a learner checks whether it is raining.',
    prompt: 'What small decision rule would help the learner decide whether to carry an umbrella?',
    objectives: ['Notice one condition', 'Choose one action', 'Map the rule to if/else'],
    sampleReasoning: 'If it is raining, carry an umbrella. Otherwise, leave it at home.',
    effectivenessScore: 95,
    whyThisExists: 'Conditionals exist because every decision has a fork — ancient hunters chose paths based on weather, and computers make the same kind of binary choice today.'
  },
  {
    order: 6, phase: 2,
    title: 'Pass Mark Check',
    difficulty: 'Beginner',
    concepts: ['comparisons', 'conditionals'],
    context: 'A learner receives one test score and wants to know whether it is at least the pass mark.',
    prompt: 'What comparison would decide if the learner passed?',
    objectives: ['Compare two numbers', 'Create a yes/no result', 'Map comparison to condition'],
    sampleReasoning: 'I would compare the score with the pass mark and decide pass if it is high enough.',
    effectivenessScore: 92,
    whyThisExists: 'Comparisons exist because every threshold creates a yes/no boundary — from ancient pass/fail exams to modern grading algorithms, the same logic applies.'
  },
  {
    order: 7, phase: 2,
    title: 'Temperature Message',
    difficulty: 'Beginner',
    concepts: ['conditionals', 'comparisons'],
    context: 'A weather display has one temperature reading.',
    prompt: 'What simple rule would decide whether to show Hot or Comfortable?',
    objectives: ['Set a threshold', 'Compare one value', 'Choose one message'],
    sampleReasoning: 'If the temperature is above the threshold, show Hot; otherwise show Comfortable.',
    effectivenessScore: 87,
    whyThisExists: 'Threshold-based decisions are everywhere — from thermostats to spam filters — because the real world rarely fits clean categories.'
  },
  {
    order: 8, phase: 2,
    title: 'Favorite Color List',
    difficulty: 'Beginner',
    concepts: ['lists'],
    context: 'Three friends each say their favorite color.',
    prompt: 'How would you keep all three colors together instead of making separate notes?',
    objectives: ['Group related values', 'Recognize a collection', 'Map grouping to a list'],
    sampleReasoning: 'Since all values are colors, I would keep them together in one list.',
    effectivenessScore: 90,
    whyThisExists: 'Lists were born because a single variable can only hold one thing — the moment people needed to group items, collections became inevitable.'
  },

  // ── Phase 3: Working with Groups (orders 9-13) ──
  {
    order: 9, phase: 3,
    title: 'First Item in a Bag',
    difficulty: 'Beginner',
    concepts: ['lists', 'indexing'],
    context: 'A bag contains a pencil, eraser, and ruler in that order.',
    prompt: 'How would you ask for only the first item?',
    objectives: ['Notice order', 'Pick one position', 'Connect position to indexing'],
    sampleReasoning: 'The first item is based on its position in the ordered group.',
    effectivenessScore: 89,
    whyThisExists: 'Indexing exists because order matters — the first, second, or last position has meaning, from ancient queues to modern array access.'
  },
  {
    order: 10, phase: 3,
    title: 'Attendance Count',
    difficulty: 'Beginner',
    concepts: ['counting', 'lists'],
    context: 'A teacher has a short list of students present today.',
    prompt: 'What question would help you find how many students are present?',
    objectives: ['Recognize a group', 'Ask for its size', 'Connect size to length'],
    sampleReasoning: 'I would count how many names are in the present-students list.',
    effectivenessScore: 88,
    whyThisExists: 'Length and counting are the first questions we ask about any group — census takers 5000 years ago needed this just as much as Python developers do today.'
  },
  {
    order: 11, phase: 3,
    title: 'Water Bottle Reminder',
    difficulty: 'Explorer',
    concepts: ['loops'],
    context: 'A learner wants a reminder for each break in the school day.',
    prompt: 'How would you avoid writing the same reminder separately for every break?',
    objectives: ['Recognize repeated action', 'Identify each break', 'Map repetition to a loop'],
    sampleReasoning: 'For every break, show the same water reminder.',
    effectivenessScore: 96,
    whyThisExists: 'Loops exist because writing the same instruction ten times is wasteful — and computers never get tired of repetition, making them perfect for the job.'
  },
  {
    order: 12, phase: 3,
    title: 'Clean Chore Checklist',
    difficulty: 'Explorer',
    concepts: ['lists', 'loops'],
    context: 'A family has a checklist of small chores for Saturday morning.',
    prompt: 'How would you go through each chore and mark it as done?',
    objectives: ['Store chores in a list', 'Process one chore at a time', 'Repeat a simple action'],
    sampleReasoning: 'Put chores in a list and handle each chore one by one.',
    effectivenessScore: 94,
    whyThisExists: 'Processing every item in a collection is the foundation of batch data work — factory assembly lines and big data pipelines both use this same loop structure.'
  },
  {
    order: 13, phase: 3,
    title: 'Find the Longest Pencil',
    difficulty: 'Explorer',
    concepts: ['loops', 'comparisons'],
    context: 'A learner has several pencil lengths and wants to know which one is longest.',
    prompt: 'What small comparison would you repeat as you look through the lengths?',
    objectives: ['Keep current best', 'Compare one item at a time', 'Update when larger'],
    sampleReasoning: 'Start with one pencil as the longest, then compare each next pencil against it.',
    effectivenessScore: 95,
    whyThisExists: 'The "keep the best so far" pattern is the seed of every optimization algorithm — from finding the longest pencil to Google Maps finding the shortest route.'
  },

  // ── Phase 4: Processing Data (orders 14-18) ──
  {
    order: 14, phase: 4,
    title: 'Bus Stop Search',
    difficulty: 'Explorer',
    concepts: ['search', 'loops'],
    context: 'A route list contains several bus stops, and a learner wants to know if Library Stop is included.',
    prompt: 'How would you check the stops one at a time until you find the target?',
    objectives: ['Identify target', 'Scan a list', 'Stop when found'],
    sampleReasoning: 'Look at each stop and compare it with the stop I want.',
    effectivenessScore: 91,
    whyThisExists: 'Search is the oldest algorithmic problem — finding one thing among many is what turned linear scans into binary search, hash lookups, and Google\'s index.'
  },
  {
    order: 15, phase: 4,
    title: 'Average Practice Score',
    difficulty: 'Explorer',
    concepts: ['averages', 'loops'],
    context: 'A learner has five practice scores and wants one average score.',
    prompt: 'What two small steps are needed before dividing?',
    objectives: ['Add all scores', 'Count scores', 'Divide total by count'],
    sampleReasoning: 'Find the total of all scores, count how many scores there are, then divide.',
    effectivenessScore: 90,
    whyThisExists: 'Averages exist because a single summary number tells us more than a dozen raw values — statistics was born from this same need to reduce complexity.'
  },
  {
    order: 16, phase: 4,
    title: 'Movie Age Filter',
    difficulty: 'Explorer',
    concepts: ['filtering', 'conditionals'],
    context: 'A movie app has a list of films, each with a minimum age.',
    prompt: 'What rule would decide which movies a 12-year-old can see?',
    objectives: ['Check one item rule', 'Keep allowed items', 'Map rule to filtering'],
    sampleReasoning: 'For each movie, keep it only if the learner age is at least the minimum age.',
    effectivenessScore: 93,
    whyThisExists: 'Filtering exists because from any large group, we only want the ones that match a rule — it is how search engines, recommendation systems, and databases all work.'
  },
  {
    order: 17, phase: 4,
    title: 'Capitalize Name Tags',
    difficulty: 'Explorer',
    concepts: ['strings', 'loops'],
    context: 'A club has names typed in lowercase and wants neat name tags.',
    prompt: 'What same text-cleaning action should happen to every name?',
    objectives: ['Recognize repeated string change', 'Apply to each name', 'Create cleaned names'],
    sampleReasoning: 'For each name, convert it to title case before printing the tag.',
    effectivenessScore: 88,
    whyThisExists: 'Text transformation at scale is why every language has string methods — cleaning messy human input into structured data is a universal need.'
  },
  {
    order: 18, phase: 4,
    title: 'Separate Even Roll Numbers',
    difficulty: 'Explorer',
    concepts: ['modulo', 'filtering'],
    context: 'A class list has roll numbers, and the teacher wants only even-numbered students for Team A.',
    prompt: 'What small test tells you whether a roll number is even?',
    objectives: ['Test divisibility by two', 'Keep matching numbers', 'Connect remainder to modulo'],
    sampleReasoning: 'A roll number is even if dividing by two leaves no remainder.',
    effectivenessScore: 89,
    whyThisExists: 'Modulo exists because divisibility patterns reveal hidden structure in data — from ancient calendars (leap years) to modern load balancers (round-robin).'
  },

  // ── Phase 5: Structured Data (orders 19-23) ──
  {
    order: 19, phase: 5,
    title: 'Classroom Supply Lookup',
    difficulty: 'Explorer',
    concepts: ['dictionaries'],
    context: 'A class monitor tracks how many chalk pieces, markers, and notebooks are available.',
    prompt: 'How would you store each supply name with its count?',
    objectives: ['Pair names with values', 'Look up by name', 'Map pairs to a dictionary'],
    sampleReasoning: 'Each supply has a count, so I would store supply names as keys with counts as values.',
    effectivenessScore: 92,
    whyThisExists: 'Dictionaries were invented because looking up by name is far faster than scanning a list — from ancient library catalogs to modern Redis, key-value is universal.'
  },
  {
    order: 20, phase: 5,
    title: 'Find Missing Homework',
    difficulty: 'Explorer',
    concepts: ['sets', 'comparison'],
    context: 'A teacher has one list of all students and another list of students who submitted homework.',
    prompt: 'How would you reason about who is missing from the submitted list?',
    objectives: ['Compare two groups', 'Find difference', 'Map group difference to sets'],
    sampleReasoning: 'Take everyone in the class and remove the students who submitted.',
    effectivenessScore: 87,
    whyThisExists: 'Set operations exist because the difference between two groups often holds the answer — Venn diagrams, database joins, and anomaly detection all use this idea.'
  },
  {
    order: 21, phase: 5,
    title: 'Reusable Discount Rule',
    difficulty: 'Builder',
    concepts: ['functions', 'conditionals'],
    context: 'A shop gives the same discount rule to many different bills.',
    prompt: 'What inputs should a reusable discount helper receive?',
    objectives: ['Identify reusable rule', 'Choose inputs', 'Return discounted price'],
    sampleReasoning: 'The helper needs the bill amount and should return the final price after applying the rule.',
    effectivenessScore: 96,
    whyThisExists: 'Functions exist because repeating the same logic is error-prone — package it once, name it, and reuse it everywhere. This is how every software library was born.'
  },
  {
    order: 22, phase: 5,
    title: 'Mini Quiz Checker',
    difficulty: 'Builder',
    concepts: ['functions', 'comparisons'],
    context: 'A quiz app needs to check one answer against one correct answer.',
    prompt: 'How would you design a tiny reusable checker for one question?',
    objectives: ['Accept learner answer', 'Accept correct answer', 'Return right or wrong'],
    sampleReasoning: 'Compare the learner answer with the correct answer and return whether they match.',
    effectivenessScore: 95,
    whyThisExists: 'Encapsulation exists because a question + answer is a unit that should stand alone — this is the seed of every API, microservice, and modular system.'
  },
  {
    order: 23, phase: 5,
    title: 'Step Counter Function',
    difficulty: 'Builder',
    concepts: ['functions', 'lists'],
    context: 'A fitness note has a list of step counts from different walks.',
    prompt: 'How would you make a reusable helper that returns the total steps?',
    objectives: ['Accept a list', 'Add all values', 'Return total'],
    sampleReasoning: 'The function should take step counts, add them, and give back the total.',
    effectivenessScore: 94,
    whyThisExists: 'Aggregation functions exist because summing a list is a universal need — from ancient abacus calculations to modern MapReduce pipelines.'
  },

  // ── Phase 6: Real Programs (orders 24-30) ──
  {
    order: 24, phase: 6,
    title: 'Safe Username Maker',
    difficulty: 'Builder',
    concepts: ['functions', 'strings'],
    context: 'A classroom app needs to turn a full name into a simple username.',
    prompt: 'What small text transformations should a username function perform?',
    objectives: ['Accept a name', 'Normalize text', 'Return username'],
    sampleReasoning: 'Make the name lowercase and remove spaces so it can be used as a username.',
    effectivenessScore: 93,
    whyThisExists: 'Data normalization exists because messy human input must become clean, predictable output — every form, API, and database relies on this principle.'
  },
  {
    order: 25, phase: 6,
    title: 'Simple Score Report',
    difficulty: 'Builder',
    concepts: ['dictionaries', 'functions'],
    context: 'A tutor wants a small report showing a learner name and score together.',
    prompt: 'How would you package two related pieces of information in one result?',
    objectives: ['Create key-value structure', 'Return structured result', 'Connect structure to dictionary'],
    sampleReasoning: 'Return a dictionary with the learner name and score as labeled values.',
    effectivenessScore: 91,
    whyThisExists: 'Structured return values exist because one number rarely tells the whole story — this is why JSON, XML, and every data format labels its fields.'
  },
  {
    order: 26, phase: 6,
    title: 'Task Status Updater',
    difficulty: 'Builder',
    concepts: ['dictionaries', 'mutation'],
    context: 'A to-do app has tasks with statuses and needs to mark one task as done.',
    prompt: 'What exact value changes when a task is completed?',
    objectives: ['Find one task', 'Change one status', 'Understand updating data'],
    sampleReasoning: 'Find the task by name and change its status from pending to done.',
    effectivenessScore: 90,
    whyThisExists: 'Mutation exists because data is not static — updating state is how programs respond to the real world, from to-do apps to real-time trading systems.'
  },
  {
    order: 27, phase: 6,
    title: 'Retry Until Valid',
    difficulty: 'Builder',
    concepts: ['while loops', 'validation'],
    context: 'A form should keep asking until the learner enters a positive number.',
    prompt: 'What condition tells the program to keep asking?',
    objectives: ['Define valid input', 'Repeat while invalid', 'Stop after valid value'],
    sampleReasoning: 'Keep asking while the number is not positive, then stop once it is valid.',
    effectivenessScore: 92,
    whyThisExists: 'Validation loops exist because bad input is inevitable — robustness means asking again until you get what you need, from login prompts to sensor calibration.'
  },
  {
    order: 28, phase: 6,
    title: 'Small Receipt Builder',
    difficulty: 'Builder',
    concepts: ['functions', 'formatting'],
    context: 'A cafe wants a short text receipt for one item and its price.',
    prompt: 'What pieces should a receipt function combine into a readable line?',
    objectives: ['Accept item and price', 'Format text', 'Return one receipt line'],
    sampleReasoning: 'Combine the item name and price into one clear sentence.',
    effectivenessScore: 89,
    whyThisExists: 'Formatting exists because raw data and human-readable output are two different things — every UI, report, and invoice applies this same transformation.'
  },
  {
    order: 29, phase: 6,
    title: 'Reflection Keyword Finder',
    difficulty: 'Builder',
    concepts: ['strings', 'search'],
    context: 'PyBe reads a short reflection and checks whether the learner mentioned confusion.',
    prompt: 'What tiny search would detect that the reflection may need extra support?',
    objectives: ['Choose keywords', 'Search text', 'Return support signal'],
    sampleReasoning: 'Look for words like confused or stuck and flag the reflection if they appear.',
    effectivenessScore: 87,
    whyThisExists: 'Keyword detection exists because machines can scan what humans write and surface what matters — from spell-check to sentiment analysis, text search powers it all.'
  },
  {
    order: 30, phase: 6,
    title: 'Choose Next Scenario',
    difficulty: 'Builder',
    concepts: ['conditionals', 'adaptive logic'],
    context: 'PyBe wants to choose an easier or harder next scenario based on one score.',
    prompt: 'What simple score rule could decide the next difficulty?',
    objectives: ['Set score thresholds', 'Branch by score', 'Return next level'],
    sampleReasoning: 'If the score is high choose harder, if low choose easier, otherwise stay similar.',
    effectivenessScore: 88,
    whyThisExists: 'Adaptive logic exists because one-size-fits-all paths don\'t work — from personalized learning to Netflix recommendations, branching by user signals is everywhere.'
  },

  // ── Phase 7: Advanced Python (orders 31-40) ──
  {
    order: 31, phase: 7,
    title: 'Student Class Blueprint',
    difficulty: 'Builder',
    concepts: ['classes', 'objects', 'oop'],
    context: 'A school needs to store each student name and grade together as one logical unit.',
    prompt: 'How would you create a blueprint that describes what a student is — their name and grade — and then create specific students from it?',
    objectives: ['Define a class as a blueprint', 'Create instances (objects)', 'Access instance attributes'],
    sampleReasoning: 'A class defines the structure of a student, and each real student is an object created from that class with their own name and grade.',
    effectivenessScore: 95,
    whyThisExists: 'Classes exist because real-world things are not just scattered values — a student is not a name and a grade separately; they are a single entity with properties, just as ancient tax rolls recorded person and payment together.'
  },
  {
    order: 32, phase: 7,
    title: 'Teacher Inherits Staff Traits',
    difficulty: 'Builder',
    concepts: ['inheritance', 'classes', 'oop'],
    context: 'A school has staff members (all have an ID and department) and teachers are a special kind of staff who also have a subject.',
    prompt: 'How would you design this so you don\'t write the ID and department logic twice — once for staff and once for teachers?',
    objectives: ['Identify shared parent traits', 'Extend parent with child specifics', 'Model is-a relationship'],
    sampleReasoning: 'All staff share ID and department, so a base Staff class holds those. Teacher extends Staff to add subject without repeating what staff already defines.',
    effectivenessScore: 93,
    whyThisExists: 'Inheritance exists because the real world is hierarchical — a teacher is a staff member, a car is a vehicle — and repeating shared traits wastes effort and invites bugs.'
  },
  {
    order: 33, phase: 7,
    title: 'Divide By Zero Guard',
    difficulty: 'Builder',
    concepts: ['exception handling', 'try-except', 'validation'],
    context: 'A calculator app asks the user for two numbers and divides them — but the user might enter zero as the second number.',
    prompt: 'What could go wrong with division by zero, and how would you protect the program from crashing?',
    objectives: ['Identify risky operation', 'Use try/except to catch error', 'Provide fallback behaviour'],
    sampleReasoning: 'Division by zero crashes the program, so I wrap the division in a try block and catch the exception to show a friendly message instead.',
    effectivenessScore: 94,
    whyThisExists: 'Exception handling exists because programs cannot predict every possible input or failure — from ancient mechanical calculators jamming on bad input to modern servers catching 500 errors, graceful failure is essential.'
  },
  {
    order: 34, phase: 7,
    title: 'Diary Entry Saver',
    difficulty: 'Builder',
    concepts: ['file io', 'file input output', 'persistence'],
    context: 'A learner writes a short diary entry in PyBe and wants it saved so they can read it again tomorrow.',
    prompt: 'Where would the diary text live after the program ends, and what two operations would you need?',
    objectives: ['Write text to a file', 'Read text back from a file', 'Understand persistence beyond program run'],
    sampleReasoning: 'The diary text needs to be saved to a file on disk using write, then read back from that file using read when the learner returns.',
    effectivenessScore: 92,
    whyThisExists: 'File I/O exists because everything a program creates would vanish when power is lost — from clay tablets preserving Sumerian trade to SSDs storing today\'s databases, persistence is what makes data outlast the program.'
  },
  {
    order: 35, phase: 7,
    title: 'Countdown Puzzle',
    difficulty: 'Builder',
    concepts: ['recursion', 'functions'],
    context: 'A puzzle asks: "How many ways can you arrange 3 books on a shelf?" Each arrangement is built by placing one book, then arranging the remaining ones the same way.',
    prompt: 'What pattern do you notice about the problem? It asks for arrangements of 3 books, but solving it depends on arranging 2 books first. What solves the smallest case?',
    objectives: ['Spot self-similar pattern', 'Identify base case (smallest problem)', 'Define recursive step (call self with smaller input)'],
    sampleReasoning: 'Arranging 3 books means pick one and arrange the rest — which itself means pick one and arrange the rest — until zero books left, which has exactly one arrangement.',
    effectivenessScore: 91,
    whyThisExists: 'Recursion exists because many problems contain smaller versions of themselves — from Russian nesting dolls to tree structures to the Fibonacci sequence that appeared in ancient Indian mathematics.'
  },
  {
    order: 36, phase: 7,
    title: 'Compact Squares Generator',
    difficulty: 'Builder',
    concepts: ['list comprehensions', 'lambda', 'functional'],
    context: 'A learner has a list of numbers and wants the square of each one, written in one expressive line.',
    prompt: 'Instead of writing a loop that creates an empty list and appends to it, what shorter pattern would produce the squares in a single expression?',
    objectives: ['Transform items inline', 'Use comprehension syntax', 'Map input to output compactly'],
    sampleReasoning: 'I want to transform each number to its square and collect results — a list comprehension reads like the mathematical idea itself: [x*x for x in numbers].',
    effectivenessScore: 90,
    whyThisExists: 'List comprehensions exist because creating one collection from another is so common that Python made it a first-class expression — from ancient tally transformations to modern ETL pipelines, mapping is universal.'
  },
  {
    order: 37, phase: 7,
    title: 'PyBe Toolkit Module',
    difficulty: 'Builder',
    concepts: ['modules', 'imports', 'packages'],
    context: 'PyBe\'s helper functions (score calculator, feedback formatter, name normalizer) are all in one giant file. Different features need different helpers.',
    prompt: 'What would you create to organise these helpers into separate files so the welcome screen only loads the greeting helpers and not the score logic?',
    objectives: ['Split code into modules', 'Import specific functions', 'Understand namespace separation'],
    sampleReasoning: 'I would put each group of related helpers in its own file (module) and import only the ones I need in each part of the app.',
    effectivenessScore: 89,
    whyThisExists: 'Modules exist because a single file holding everything becomes unmanageable — from ancient libraries organising scrolls by topic to modern npm packages, modularity is how human-scale code stays navigable.'
  },
  {
    order: 38, phase: 7,
    title: 'Logging Every Call',
    difficulty: 'Builder',
    concepts: ['decorators', 'functions', 'wrappers'],
    context: 'A learner wants to know every time a certain function is called — without editing the function itself. They just need a log line before and after it runs.',
    prompt: 'How would you wrap the function so that logging happens automatically whenever it is used, without changing its original code?',
    objectives: ['Wrap a function with extra behaviour', 'Run code before and after target', 'Understand decorator as function transformer'],
    sampleReasoning: 'I would create a wrapper function that logs before and after calling the original function, and replace the original with the wrapped version.',
    effectivenessScore: 88,
    whyThisExists: 'Decorators exist because cross-cutting concerns like logging, timing, and permissions should not be mixed into every function — from ancient scribes adding marginal notes to modern middleware stacks, separation of concerns is timeless.'
  },
  {
    order: 39, phase: 7,
    title: 'Infinite Number Stream',
    difficulty: 'Builder',
    concepts: ['generators', 'iterators', 'yield'],
    context: 'A learner wants to generate even numbers on demand — but storing a million evens in memory is wasteful when they only need the first five right now.',
    prompt: 'How would you produce each even number one at a time only when asked, without precomputing the entire sequence?',
    objectives: ['Lazy production of values', 'Use yield instead of return', 'Iterate without storing all values'],
    sampleReasoning: 'I would use a generator that produces each even number on the fly using yield, so the caller gets values one at a time without storing the whole list.',
    effectivenessScore: 90,
    whyThisExists: 'Generators exist because not all data fits in memory — from ancient scribes reading scrolls one section at a time to modern streaming services handling petabytes, lazy evaluation is how we handle the infinite.'
  },
  {
    order: 40, phase: 7,
    title: 'Safe File Handler',
    difficulty: 'Builder',
    concepts: ['context managers', 'with statement', 'resource management'],
    context: 'A learner opens a file to write their project notes but sometimes forgets to close it, losing the last few lines of work.',
    prompt: 'What pattern would guarantee the file is always closed — even if the program crashes mid-write — without the learner remembering to close it manually?',
    objectives: ['Acquire a resource', 'Use it safely', 'Auto-cleanup regardless of errors'],
    sampleReasoning: 'Use a with block that opens the file, lets me write inside the block, and automatically closes it when the block ends — even if something goes wrong.',
    effectivenessScore: 91,
    whyThisExists: 'Context managers exist because manual resource cleanup is error-prone — from ancient aqueduct sluice gates that closed automatically to modern database connection pools, automatic cleanup prevents leaks.'
  }
];

async function run() {
  await resetData(scenarios);
  console.log(`Seeded ${scenarios.length} PyBe scenarios across ${PHASES.length} phases`);
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
