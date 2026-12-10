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
  title: ReactNode;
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
        <div className="cv-contacts">
          <a href="mailto:zhangpengwei2024@ia.ac.cn">zhangpengwei2024@ia.ac.cn</a>
          <a href="https://scholar.google.com/citations?user=Fb-JqDYAAAAJ&hl=en">Google Scholar</a>
          <a href="https://github.com/Awilekong">GitHub</a>
          <a href="https://www.xiaohongshu.com/user/profile/61112b75000000000101ca18">Xiaohongshu</a>
        </div>
      </header>

      <nav className="cv-contents" aria-label="CV sections">
        <a href="#education">Education</a>
        <a href="#publications">Publications</a>
        <a href="#projects">Projects</a>
        <a href="#honors">Honors</a>
        <a href="#peer-review">Peer Review</a>
        <a href="#media">Media</a>
        <a href="#service">University Service</a>
      </nav>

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
          Ph.D. student, supervised by <a href="https://people.ucas.ac.cn/~chenglong">Prof. Long Cheng</a>.
        </CvEntry>
        <CvEntry title="Zhongguancun Academy" date="Present">
          Joint doctoral training with <a href="https://cehao1.github.io/">Prof. Ce Hao</a>.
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
              {papers.filter((paper) => kinds.includes(paper.kind)).map((paper) => {
                const record = paper.links.find((link) => link.label === "DOI") ?? paper.links[0];
                return (
                  <li key={paper.id} id={paper.id}>
                    <time className="cv-date" dateTime={String(paper.year)}>{paper.year}</time>
                    <div>
                      <a className="cv-paper-title" href={record.href}>{paper.title}</a>
                      <p className="cv-authors">{paper.authors}</p>
                      <p className="cv-venue"><cite>{paper.venue}</cite></p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>

      <section className="cv-section" id="projects">
        <h2>Research Projects</h2>
        <CvEntry title={<a href="https://awilekong.github.io/FINEST-Paper/">FINEST</a>} date="2026">
          A benchmark for submillimeter insertion. Across ten tasks, it tests
          how robots recover from misalignment using exploratory demonstrations
          and force feedback. <a href="https://github.com/Awilekong/FINEST">Benchmark code</a>
        </CvEntry>
        <CvEntry title={<a href="https://awilekong.github.io/ResTacVLA/">ResTacVLA</a>} date="2026">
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
          Beijing Jiaotong University. <a href="https://mp.weixin.qq.com/s/JSoGWFeezXtnz1TpyoM3tw">University profile</a>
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

      <section className="cv-section" id="media">
        <h2>Selected Media Coverage</h2>
        <CvEntry title={<a href="https://spectrum.ieee.org/tactile-data-robots">Robots Are Learning to Feel</a>} date="Sep 2026">
          IEEE Spectrum · Coverage of ResTacVLA and its use of unexpected tactile signals.
        </CvEntry>
        <CvEntry title={<a href="https://mp.weixin.qq.com/s/Q_Q9xwdPnEaffNV-SNBlyQ">Research spotlight on ResTacVLA</a>} date="Jul 2026">
          Zhongguancun Academy · Research feature on combining vision and touch for manipulation.
        </CvEntry>
        <CvEntry title={<a href="https://peking.bjd.com.cn/content/s669a55f0e4b064178156eac7.html">Undergraduate research and service at Beijing Jiaotong University</a>} date="Jul 2024">
          Beijing Daily · Student profile by Beijing Jiaotong University.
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
