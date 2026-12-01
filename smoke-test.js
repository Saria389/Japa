"use strict";

const fs = require("fs");
const path = require("path");
const cp = require("child_process");
const os = require("os");

const root = __dirname;
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

const failures = [];
const check = (condition, message) => {
  if (!condition) failures.push(message);
};

check(/<html lang="ar" dir="rtl">/.test(html), "The page must use Arabic RTL as the default.");
check(/manifest\.json/.test(html), "The PWA manifest must be linked.");
check(/sw\.js/.test(html), "The service worker registration must remain present.");

const markup = html.replace(/<script\b[\s\S]*?<\/script>/gi, "");
const staticIds = [...markup.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
const duplicateIds = [...new Set(staticIds.filter((id, index) => staticIds.indexOf(id) !== index))];
check(duplicateIds.length === 0, `Duplicate static IDs: ${duplicateIds.join(", ")}`);

const externalScripts = [...html.matchAll(/<script\s+src="([^"]+)"/g)]
  .map(match => match[1].split("?")[0])
  .filter(src => !/^https?:/.test(src));
for (const src of externalScripts) {
  check(fs.existsSync(path.join(root, src)), `Missing script: ${src}`);
}

const cssFiles = [...html.matchAll(/<link\s+[^>]*rel="stylesheet"\s+[^>]*href="([^"]+)"/g)]
  .map(match => match[1]);
for (const src of cssFiles) {
  check(fs.existsSync(path.join(root, src)), `Missing stylesheet: ${src}`);
}

for (const file of fs.readdirSync(root).filter(file => file.endsWith(".js"))) {
  try {
    cp.execFileSync(process.execPath, ["--check", path.join(root, file)], { stdio: "ignore" });
  } catch (error) {
    failures.push(`JavaScript syntax failed: ${file}`);
  }
}

const inlineScripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
  .map(match => match[1])
  .filter(script => script.trim());
if (inlineScripts.length) {
  const tmp = path.join(os.tmpdir(), `japa-inline-${process.pid}.js`);
  try {
    fs.writeFileSync(tmp, inlineScripts.join("\n"));
    cp.execFileSync(process.execPath, ["--check", tmp], { stdio: "ignore" });
  } catch (error) {
    failures.push("Inline JavaScript syntax failed.");
  } finally {
    if (fs.existsSync(tmp)) fs.unlinkSync(tmp);
  }
}

const requiredSections = [
  "home", "letters", "curriculum", "conversations", "quiz", "diary",
  "bank", "kanji", "challenge", "lab", "grammar", "me", "about"
];
for (const id of requiredSections) {
  check(new RegExp(`id="${id}"`).test(html), `Missing core section: ${id}`);
}
check(/id="bSort"/.test(html),"Word bank sorting control is missing");
check(/all-sections\.js/.test(html),"All-section enhancement module is missing");

const dynamicScripts = [
  "practice.js", "exam.js", "phrases.js", "spot-mistake.js",
  "pronunciation.js", "culture.js", "langs-addon.js"
];
for (const src of dynamicScripts) {
  check(externalScripts.includes(src), `Dynamic section script is not loaded: ${src}`);
  check(fs.existsSync(path.join(root, src)), `Dynamic section script is missing: ${src}`);
}

const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
for (const src of externalScripts) {
  if (src && fs.existsSync(path.join(root, src))) {
    check(sw.includes(`./${src}`), `Service worker cache is missing: ${src}`);
  }
}

const interactiveChecks = [
  ["practice.js", /SARI_PRACTICE/, "Practice module export"],
  ["exam.js", /SARI_EXAM/, "Exam module export"],
  ["pronunciation.js", /SpeechRecognition|webkitSpeechRecognition/, "Pronunciation speech recognition support"],
  ["culture.js", /SARI_CULTURE/, "Culture module export"]
];
for (const [file, pattern, label] of interactiveChecks) {
  check(pattern.test(fs.readFileSync(path.join(root, file), "utf8")), `${label} is missing in ${file}`);
}
const audioSource = fs.readFileSync(path.join(root, "audio.js"), "utf8");
check(/ar-SA/.test(audioSource), "Arabic speech locale ar-SA is missing");
check(/Arabic|arabic|عربي/.test(audioSource), "Arabic voice ranking is missing");
check(/ar: \.68/.test(audioSource),"Arabic slow speech speed is missing");
const quizSource=fs.readFileSync(path.join(root,"quiz2.js"),"utf8");
check(/data-mode="order"/.test(quizSource),"Quiz order mode is missing");
check(/data-mode="grammar"/.test(quizSource),"Quiz grammar mode is missing");
check(/startStructured/.test(quizSource),"Structured quiz generator is missing");
const examSource=fs.readFileSync(path.join(root,"exam.js"),"utf8");
check(/unique\.slice\(0,20\)/.test(examSource),"Exam does not enforce 20 questions");
check(/sec: "rev"/.test(examSource),"Exam reverse translation section is missing");
check(/sec: "order"/.test(examSource),"Exam sentence ordering section is missing");
check(/exam_wrong_/.test(examSource),"Exam wrong-answer review storage is missing");
const stabilityChecks=[
 ["spot-mistake.js","spot_wrong_","Spot-mistake review storage"],
 ["cloud.js","window.addEventListener(\"online\"","Cloud reconnect sync"],
 ["assistant.js","tr-TR","Assistant language-aware microphone"],
 ["audio.js","ar-SA","Arabic speech locale"]
];
for(const [file,pattern,label] of stabilityChecks){
  check(fs.readFileSync(path.join(root,file),"utf8").includes(pattern),`${label} is missing in ${file}`);
}

const languageScripts = {
  en: "levels-en.js",
  tr: "levels-tr.js",
  ar: "levels-ar.js"
};
for (const [language, file] of Object.entries(languageScripts)) {
  check(fs.existsSync(path.join(root, file)), `Missing ${language} level data: ${file}`);
  if (fs.existsSync(path.join(root, file))) {
    const source = fs.readFileSync(path.join(root, file), "utf8");
    check(/SARI_MORE/.test(source), `${language} level data does not export SARI_MORE`);
    for (const level of ["B1", "B2", "C1", "C2"]) {
      check(source.includes(level), `${language} level data is missing ${level}`);
    }
  }
  check(fs.existsSync(path.join(root, "content-expansion.js")), "Missing shared content expansion module");
  if (fs.existsSync(path.join(root, "content-expansion.js"))) {
    const expansion = fs.readFileSync(path.join(root, "content-expansion.js"), "utf8");
    check(/window\.SARI_EXPANSION/.test(expansion), "Content expansion is not exported correctly");
    for (const language of ["ja", "en", "tr", "ar"]) {
      check(expansion.includes(language + ":"), `Content expansion is missing ${language}`);
    }
    check(/lesson\(/.test(expansion), "Content expansion is missing lesson definitions");
    check(/mergeExpandedLessons/.test(html), "Expanded lessons are not wired into the lesson renderer");
  }
}

if (failures.length) {
  console.error(`FAILED (${failures.length})`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`OK: ${staticIds.length} static IDs, ${requiredSections.length} core sections, ${externalScripts.length} local scripts.`);
