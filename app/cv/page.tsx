import type { Metadata } from "next";
import type { ReactNode } from "react";
import { publicationGroups, type Publication } from "../publications";
import PrintCvButton from "./PrintCvButton";
import "./cv.css";

const cvTitle = "Curriculum Vitae | Pengwei Zhang";
const cvDescription =
  "Education, publications, research projects, and honors of Pengwei Zhang, a Ph.D. student at the Institute of Automation, Chinese Academy of Sciences.";

export const metadata: Metadata = {
  title: cvTitle,
  formatDetection: { email: false, telephone: false, address: false },
  description: cvDescription,
  alternates: {
    canonical: "/cv/",
  },
  openGraph: {
    title: cvTitle,
    description: cvDescription,
    url: "/cv/",
    type: "profile",
    images: [],
  },
  twitter: {
    card: "summary",
    title: cvTitle,
    description: cvDescription,
    images: [],
  },
};

const papers = publicationGroups.flatMap((group) => group.papers)
  .sort((a, b) => b.year - a.year);
const publicationSections: { title: string; kinds: Publication["kind"][] }[] = [
  { title: "Journal Articles", kinds: ["journal"] },
  { title: "Conference Papers", kinds: ["conference"] },
  { title: "Preprints & Technical Reports", kinds: ["preprint", "report"] },
];

function CvEntry({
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

export default function CVPage() {
  return (
    <main className="page-shell cv-page">
      <header className="cv-header">
        <div className="cv-heading-row">
          <p className="cv-label">Curriculum Vitae</p>
          <PrintCvButton />
        </div>
        <h1>Pengwei Zhang</h1>
        <p className="cv-position">Ph.D. Student · Institute of Automation, Chinese Academy of Sciences</p>
        <p className="cv-email">zhangpengwei2024@ia.ac.cn</p>
      </header>

      <section className="cv-section" id="research">
        <h2>Research Interests</h2>
        <p>
          I study how robots use vision, touch, and force feedback to align and
          assemble parts when contact is hard to see. My work focuses on
          imitation learning for precision insertion and on tactile representations
          for vision-language-action models.
        </p>
      </section>

      <section className="cv-section" id="education">
        <h2>Education &amp; Training</h2>
        <CvEntry title="Institute of Automation, Chinese Academy of Sciences" date="Present">
          Ph.D. student, supervised by Prof. Long Cheng.
        </CvEntry>
        <CvEntry title="Zhongguancun Academy" date="Present">
          Joint doctoral training with Prof. Ce Hao.
        </CvEntry>
        <CvEntry title="Beijing Jiaotong University">
          Bachelor’s degree in Automation. Ranked first in the major over the first three years.
        </CvEntry>
      </section>

      <section className="cv-section" id="publications">
        <h2>Publications</h2>
        {publicationSections.map(({ title, kinds }) => (
          <div className="cv-paper-group" key={title}>
            <h3>{title}</h3>
            <ul className="cv-papers">
              {papers.filter((paper) => kinds.includes(paper.kind)).map((paper) => (
                <li key={paper.id} id={paper.id}>
                  <time className="cv-date" dateTime={String(paper.year)}>{paper.year}</time>
                  <div>
                    <strong className="cv-paper-title">{paper.title}</strong>
                    <p className="cv-authors">{paper.authors}</p>
                    <p className="cv-venue"><cite>{paper.venue}</cite></p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="cv-section" id="projects">
        <h2>Research Projects</h2>
        <CvEntry title="FINEST" date="2026">
          A benchmark for submillimeter insertion. Across ten tasks, it tests
          how robots recover from misalignment using exploratory demonstrations
          and force feedback.
        </CvEntry>
        <CvEntry title="ResTacVLA" date="2026">
          A manipulation policy that compares the tactile signal a robot expects
          from vision with what it actually feels. The difference helps the robot
          detect contact that vision alone misses.
        </CvEntry>
      </section>

      <section className="cv-section" id="honors">
        <h2>Honors &amp; Awards</h2>
        <CvEntry title="Third Prize, ManiSkill-ViTac Challenge" date="2026">
          IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR).
        </CvEntry>
        <CvEntry title="Zhixing Scholarship and Xiaomi Special Scholarship" date="2024">
          Undergraduate scholarships, Beijing Jiaotong University.
        </CvEntry>
        <CvEntry title="Star of Self-Strengthening" date="2024">
          Beijing Jiaotong University.
        </CvEntry>
      </section>

      <section className="cv-section" id="media">
        <h2>Selected Media Coverage</h2>
        <CvEntry title="Robots Are Learning to Feel" date="Sep 2026">
          IEEE Spectrum · Coverage of ResTacVLA and its use of unexpected tactile signals.
        </CvEntry>
        <CvEntry title="Research spotlight on ResTacVLA" date="Jul 2026">
          Zhongguancun Academy · Research feature on combining vision and touch for manipulation.
        </CvEntry>
        <CvEntry title="Undergraduate research and service at Beijing Jiaotong University" date="Jul 2024">
          Beijing Daily · Student profile by Beijing Jiaotong University.
        </CvEntry>
      </section>

      <section className="cv-section" id="peer-review">
        <h2>Peer Review</h2>
        <CvEntry title="Conference reviewer">
          IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)<br />
          IEEE International Conference on Robotics and Automation (ICRA)
        </CvEntry>
        <CvEntry title="Journal reviewer">
          IEEE Robotics and Automation Letters (RA-L)
        </CvEntry>
      </section>

      <section className="cv-section" id="service">
        <h2>University Service</h2>
        <CvEntry title="Student volunteer team lead, Beijing Jiaotong University">
          Coordinated volunteers for Winter Olympics activities and alumni events.
          The team received the university’s second prize for volunteer service in 2022.
        </CvEntry>
      </section>
    </main>
  );
}
