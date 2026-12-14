import type { ReactNode } from "react";
import { FiDownload, FiGlobe } from "react-icons/fi";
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
    pdf: undefined,
    downloadName: "张鹏伟-中文简历.pdf",
    downloadLabel: "下载 PDF",
    printLabel: "打印",
  },
};

export function CvDocument({
  version, children, downloadUrl, onLock,
}: {
  version: keyof typeof documents;
  children: ReactNode;
  downloadUrl?: string;
  onLock?: () => void;
}) {
  const doc = documents[version];
  const pdf = doc.pdf ?? downloadUrl;
  return (
    <div
      className={version === "zh" ? "page-shell cv-page resume-page" : "page-shell cv-page academic-cv-page"}
      lang={doc.lang}
    >
      <div className="cv-actions" role="group" aria-label={version === "en" ? "Document controls" : "简历操作"}>
        <a className="cv-control cv-switch" href={doc.alternate} lang={doc.alternateLang} hrefLang={doc.alternateLang}>
          <FiGlobe aria-hidden="true" />
          {doc.alternateLabel}
        </a>
        {pdf && (
          <>
            {onLock && <button type="button" className="cv-control" onClick={onLock}>锁定</button>}
            <PrintCvButton label={doc.printLabel} />
            <a className="cv-control cv-download" href={pdf} download={doc.downloadName}>
              <FiDownload aria-hidden="true" />
              {doc.downloadLabel}
            </a>
          </>
        )}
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
      <div className="cv-entry-body">
        <strong className="cv-entry-title">{title}</strong>
        {children && <p>{children}</p>}
      </div>
      {date && <span className="cv-date">{date}</span>}
    </div>
  );
}
