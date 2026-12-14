import { execFileSync } from "node:child_process";
import React from "react";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { publicationGroups, type Publication } from "../app/publications";
import { seal, unseal } from "../app/cv/zh/lock";
import { ResumeContent, type ResumeBundle, type ResumePaper } from "../app/cv/zh/ResumeContent";

const directory = "work/resume";
const file = "downloads/resume.bin";
const shortAuthors: Record<string, string> = {
  restacvla: "P. Zhang, B. Xie, et al.",
  "rehabilitation-assessment": "P. Zhang, L. Cheng, and Y. Zou.",
  "binocular-stereo-ranging": "P. Zhang and Z. Liu.",
  touchthinker: "K. Lyu, D. Wu, P. Zhang, et al.",
  mipd: "Z. Li, T. Zhang, M. Zhou, D. Tang, P. Zhang, et al.",
  "monocular-depth-ranging": "J. Li, C. Wang, P. Zhang, R. Gao, and D. Tao.",
  finest: "P. Zhang, W. Xue, et al.",
  dm0: "E. Yu, H. Lv, J. Sun, …, P. Zhang, …, T. Wang.",
};

function citation(paper: Publication): ResumePaper {
  const authors = shortAuthors[paper.id];
  if (!authors) throw new Error("Add a short author list for " + paper.id);
  const { title, kind, year } = paper;
  if (kind === "conference") {
    return { title, authors, venue: paper.badge.replace(/ \d{4}$/, ""), details: " " + year };
  }
  if (kind === "journal") {
    const [venue, ...details] = paper.venue.split(", ");
    return { title, authors, venue, details: ", " + details.join(", ") };
  }
  return { title, authors, venue: "", details: paper.venue.replace(/^(arXiv preprint |Technical report · )/, "") };
}

function render(resume: ResumeBundle["resume"]) {
  const page = readFileSync("out/cv/zh/index.html", "utf8");
  const styles = page.match(/<link [^>]*rel="stylesheet"[^>]*>/g);
  if (!styles?.length) throw new Error("Missing résumé styles");
  const content = renderToStaticMarkup(
    <div className="page-shell cv-page resume-page" lang="zh-CN">
      <main><ResumeContent resume={resume} /></main>
    </div>
  );
  const html = '<!doctype html><html lang="zh-CN" data-theme="light"><head><meta charset="utf-8"><title>中文简历</title>'
    + styles.join("") + "</head><body>" + content + "</body></html>";
  return execFileSync("python3", ["build/export-cv-pdfs.py", "--private"], {
    input: html, maxBuffer: 10 * 1024 * 1024,
  });
}

const command = process.argv[2];
if (!["edit", "pack"].includes(command)) throw new Error("Expected edit or pack");
// Never accept a password in argv, the public application, or a Next.js environment file.
const password = process.stdin.isTTY
  ? execFileSync("python3", ["-c", 'import getpass;print(getpass.getpass("Resume password: "))'],
    { stdio: ["inherit", "pipe", "inherit"], encoding: "utf8" }).trimEnd()
  : readFileSync(0, "utf8").trimEnd();
if (!password) throw new Error("Missing password");
mkdirSync(directory, { recursive: true, mode: 0o700 });

if (command === "edit") {
  const bytes = readFileSync("public/" + file);
  const { resume }: ResumeBundle = JSON.parse(await unseal(password, bytes));
  writeFileSync(directory + "/profile.json", JSON.stringify(resume.profile, null, 2) + "\n",
    { mode: 0o600, flag: "wx" });
  writeFileSync(directory + "/portrait.jpg", Buffer.from(resume.portrait.split(",")[1], "base64"),
    { mode: 0o600, flag: "wx" });
} else {
  const resume = {
    profile: JSON.parse(readFileSync(directory + "/profile.json", "utf8")),
    portrait: "data:image/jpeg;base64," + readFileSync(directory + "/portrait.jpg").toString("base64"),
    papers: publicationGroups.flatMap((g) => g.papers).sort((a, b) => b.year - a.year).map(citation),
  };
  const pdf = render(resume);
  const bundle: ResumeBundle = { resume, pdf: pdf.toString("base64") };
  const encrypted = await seal(password, JSON.stringify(bundle));
  writeFileSync(directory + "/resume.pdf", pdf, { mode: 0o600 });
  for (const folder of ["public/", "out/"]) {
    mkdirSync(folder + "downloads", { recursive: true });
    writeFileSync(folder + file, encrypted);
  }
}
