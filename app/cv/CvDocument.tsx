import type { ReactNode } from "react";
import PrintCvButton from "./PrintCvButton";
import "./cv.css";

export const contactEmail = "zhangpengwei2024@ia.ac.cn";

const documents = {
  en: {
    lang: "en",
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
  version, children,
}: {
  version: keyof typeof documents;
  children: ReactNode;
}) {
  const doc = documents[version];
  return (
    <div className={version === "zh" ? "page-shell cv-page resume-page" : "page-shell cv-page"} lang={doc.lang}>
      <div className="cv-actions" role="group" aria-label={version === "en" ? "Document controls" : "简历操作"}>
        <a className="cv-control" href={doc.alternate} lang={doc.alternateLang} hrefLang={doc.alternateLang}>
          {doc.alternateLabel}
        </a>
        <a className="cv-control cv-download" href={doc.pdf} download={doc.downloadName}>
          {doc.downloadLabel}
        </a>
        <PrintCvButton label={doc.printLabel} />
      </div>
      <main>{children}</main>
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
