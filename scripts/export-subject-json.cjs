const fs = require("fs");
const path = require("path");
const vm = require("vm");
const ts = require("typescript");
const { createRequire } = require("module");
const subject = process.argv[2];

if (!subject) {
  throw new Error("Dùng: node scripts/export-subject-json.cjs biology");
}

const root = path.resolve(__dirname, "..");
const sourcePath = path.join(root, "data", "questions", `${subject}.ts`);
const outputDir = path.join(root, "data", "questions", subject);

const exportName = `${subject}Questions`;

if (!fs.existsSync(sourcePath)) {
  throw new Error(`Không thấy file: ${sourcePath}`);
}

const source = fs.readFileSync(sourcePath, "utf8");

let runnableSource = source
  .replace(/import\s+type\s+[^;]+;\s*/g, "")
  .replace(
    new RegExp(`export\\s+const\\s+${exportName}\\s*:\\s*QuizQuestion\\[\\]\\s*=`),
    `const ${exportName} =`
  );

runnableSource += `\nexports.${exportName} = ${exportName};\n`;

const compiled = ts.transpileModule(runnableSource, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2019,
  },
}).outputText;

const localRequire = createRequire(sourcePath);

function loadTsModule(modulePath) {
  const moduleSource = fs.readFileSync(modulePath, "utf8");

  const moduleCompiled = ts.transpileModule(moduleSource, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2019,
    },
  }).outputText;

  const moduleSandbox = {
    exports: {},
    module: {
      exports: {},
    },
    console,
    Math,
    require: localRequire,
  };

  moduleSandbox.exports = moduleSandbox.module.exports;

  vm.createContext(moduleSandbox);
  vm.runInContext(moduleCompiled, moduleSandbox, {
    filename: modulePath,
  });

  return moduleSandbox.module.exports;
}

function sandboxRequire(request) {
  if (request === "../countries") {
    return loadTsModule(path.join(root, "data", "countries.ts"));
  }

  return localRequire(request);
}

const sandbox = {
  exports: {},
  module: {
    exports: {},
  },
  console,
  Math,
  require: sandboxRequire,
};

sandbox.exports = sandbox.module.exports;

vm.createContext(sandbox);
vm.runInContext(compiled, sandbox, {
  filename: `${subject}.ts`,
});

const questions = sandbox.exports[exportName];

if (!Array.isArray(questions)) {
  throw new Error(`Không đọc được ${exportName} từ ${subject}.ts`);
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

console.log(`Tổng ${subject}: ${questions.length} câu`);