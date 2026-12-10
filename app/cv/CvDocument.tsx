import type { ReactNode } from "react";
import PrintCvButton from "./PrintCvButton";
import "./cv.css";

const documents = {
  en: {
    lang: "en",
    label: "Curriculum Vitae",
    alternate: "/cv/zh/",
    alternateLabel: "中文简历",
    alternateLang: "zh-CN",
    pdf: "/downloads/Pengwei-Zhang-CV.pdf",
    downloadName: "Pengwei-Zhang-CV.pdf",
    downloadLabel: "Download PDF",
    printLabel: "Print",
  },
  zh: {
    lang: "zh-CN",
    label: "科研简历",
    alternate: "/cv/",
    alternateLabel: "English CV",
    alternateLang: "en",
    pdf: "/downloads/Zhang-Pengwei-Resume-ZH.pdf",
    downloadName: "张鹏伟-中文简历.pdf",
    downloadLabel: "下载 PDF",
    printLabel: "打印",
  },
};

export function CvDocument({
  version, name, position, children,
}: {
  version: keyof typeof documents;
  name: string;
  position: string;
  children: ReactNode;
}) {
  const doc = documents[version];
  return (
    <div className="page-shell cv-page" lang={doc.lang}>
      <div className="cv-actions" role="group" aria-label={version === "en" ? "Document controls" : "简历操作"}>
        <a className="cv-control" href={doc.alternate} lang={doc.alternateLang} hrefLang={doc.alternateLang}>
          {doc.alternateLabel}
        </a>
        <a className="cv-control cv-download" href={doc.pdf} download={doc.downloadName}>
          {doc.downloadLabel}
        </a>
        <PrintCvButton label={doc.printLabel} />
      </div>
      <main>
        <header className="cv-header">
          <p className="cv-label">{doc.label}</p>
          <h1>{name}</h1>
          <p className="cv-position">{position}</p>
          <p className="cv-email">zhangpengwei2024@ia.ac.cn</p>
        </header>
        {children}
      </main>
    </div>
  );
}

export function CvEntry({
  title, date, children,
}: {
  title: string;
  date?: string;
  children?: ReactNode;
}) {
  return (
    <div className="cv-entry">
      <div>
        <strong>{title}</strong>
        {children && <p>{children}</p>}
      </div>
      {date && <span className="cv-date">{date}</span>}
    </div>
  );
}
