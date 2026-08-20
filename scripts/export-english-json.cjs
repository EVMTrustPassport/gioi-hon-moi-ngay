const fs = require("fs");
const path = require("path");
const vm = require("vm");
const ts = require("typescript");

const root = path.resolve(__dirname, "..");
const sourcePath = path.join(root, "data", "questions", "english.ts");
const outputDir = path.join(root, "data", "questions", "english");

const source = fs.readFileSync(sourcePath, "utf8");

const runnableSource = source
  .replace(/import\s+type\s+[^;]+;\s*/g, "")
  .replace(
    /export\s+const\s+englishQuestions\s*:\s*QuizQuestion\[\]\s*=/,
    "exports.englishQuestions ="
  );

const compiled = ts.transpileModule(runnableSource, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2019,
  },
}).outputText;

const sandbox = {
  exports: {},
};

vm.createContext(sandbox);
vm.runInContext(compiled, sandbox, {
  filename: "english.ts",
});

const questions = sandbox.exports.englishQuestions;

if (!Array.isArray(questions)) {
  throw new Error("Không đọc được englishQuestions từ english.ts");
}

const byTopic = new Map();

for (const question of questions) {
  if (!byTopic.has(question.topic)) {
    byTopic.set(question.topic, []);
  }

  byTopic.get(question.topic).push(question);
}

fs.mkdirSync(outputDir, {
  recursive: true,
});

for (const [topic, topicQuestions] of byTopic) {
  const outputPath = path.join(outputDir, `${topic}.json`);

  fs.writeFileSync(
    outputPath,
    `${JSON.stringify(topicQuestions, null, 2)}\n`,
    "utf8"
  );

  console.log(`${topic}.json: ${topicQuestions.length} câu`);
}

console.log(`Tổng: ${questions.length} câu`);