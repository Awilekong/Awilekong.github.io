"use client";

import { useEffect, useState, type FormEvent } from "react";
import { FiLock } from "react-icons/fi";
import { CvDocument } from "../CvDocument";
import { unseal } from "./lock";
import { ResumeContent, type ResumeBundle } from "./ResumeContent";

type OpenDocument = { resume: ResumeBundle["resume"]; url: string };

export default function LockedResume() {
  const [opened, setOpened] = useState<OpenDocument | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!opened) return;
    const lock = () => setOpened(null);
    window.addEventListener("pagehide", lock);
    return () => {
      URL.revokeObjectURL(opened.url);
      window.removeEventListener("pagehide", lock);
    };
  }, [opened]);

  async function unlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const input = event.currentTarget.querySelector("input")!;
    const password = input.value;
    input.value = "";
    setBusy(true);
    setError("");
    try {
      const file = await fetch("/downloads/resume.bin", { cache: "no-store" });
      if (!file.ok) throw new Error("Unavailable");
      const bytes = new Uint8Array(await file.arrayBuffer());
      const data: ResumeBundle = JSON.parse(await unseal(password, bytes));
      const pdf = Uint8Array.from(atob(data.pdf), (char) => char.charCodeAt(0));
      const url = URL.createObjectURL(new Blob([pdf], { type: "application/pdf" }));
      setOpened({ resume: data.resume, url });
    } catch (err) {
      setError(err instanceof DOMException && err.name === "OperationError"
        ? "密码不正确，请重新输入。"
        : "暂时无法打开简历，请刷新页面后重试。");
      input.focus();
    } finally {
      setBusy(false);
    }
  }

  return (
    <CvDocument version="zh" downloadUrl={opened?.url} onLock={() => setOpened(null)}>
      {opened ? <ResumeContent resume={opened.resume} /> : (
        <form className="resume-gate" onSubmit={unlock} autoComplete="off">
          <FiLock aria-hidden="true" />
          <h1>中文简历</h1>
          <label htmlFor="resume-password">请输入访问密码</label>
          <div className="gate-controls">
            <input id="resume-password" type="password" inputMode="numeric" required
              readOnly={busy} aria-invalid={!!error} aria-describedby="resume-error" />
            <button type="submit" className="cv-control" disabled={busy}>
              {busy ? "验证中" : "查看简历"}
            </button>
          </div>
          <p id="resume-error" role="alert">{error}</p>
          <noscript>请启用 JavaScript 后查看简历。</noscript>
        </form>
      )}
    </CvDocument>
  );
}
