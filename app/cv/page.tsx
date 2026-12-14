import type { Metadata } from "next";
import { contactEmail, CvDocument, CvEntry } from "./CvDocument";
import { publicationGroups, type Publication } from "../publications";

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

function Reference({ paper }: { paper: Publication }) {
  const published = paper.kind === "journal" || paper.kind === "conference";
  // Keep commas inside conference names, but leave pages, volume and year in roman type.
  const [venue, details] = paper.venue.split(/, (pp\. .*|\d+\(.*|\d{4})$/);
  const separator = details === String(paper.year) ? ",\u00a0" : ", ";
  return (
    <li id={paper.id}>
      {paper.authors}, “<span className="cv-paper-title">{paper.title}</span>,”{" "}
      {published ? <cite>{venue}</cite> : venue}
      {details && <>{separator}<span className="cv-details">{details}</span></>}.
    </li>
  );
}

export default function CVPage() {
  return (
    <CvDocument version="en">
      <header className="cv-header">
        <h1>Curriculum Vitae—Pengwei Zhang</h1>
        <h2>Basic Information</h2>
        <div className="cv-contact">
          <p><strong>Position</strong>: Ph.D. Student</p>
          <p><strong>Affiliation</strong>: Institute of Automation, Chinese Academy of Sciences</p>
          <p><strong>Email</strong>: {contactEmail}</p>
        </div>
      </header>

      <section className="cv-section" id="research">
        <h2>Research Interests</h2>
        <ul className="cv-interests">
          <li>Tactile sensing in vision-language-action models</li>
          <li>Imitation learning with force feedback for precision assembly</li>
        </ul>
      </section>

      <section className="cv-section" id="education">
        <h2>Education &amp; Training</h2>
        <CvEntry title="Doctoral Studies">
          Institute of Automation, Chinese Academy of Sciences<br />
          Advisor: Prof. Long Cheng
        </CvEntry>
        <CvEntry title="Joint Doctoral Training">
          Zhongguancun Academy<br />
          Collaborator: Prof. Ce Hao
        </CvEntry>
        <CvEntry title="Bachelor’s Degree in Automation">
          Beijing Jiaotong University<br />
          Ranked first in the major over the first three years (average 92.6/100).
        </CvEntry>
      </section>

      <section className="cv-section" id="publications">
        <h2>Publications</h2>
        {publicationSections.map(({ title, kinds }) => (
          <div className="cv-paper-group" key={title}>
            <h3>{title}</h3>
            <ol className="cv-papers">
              {papers.filter((paper) => kinds.includes(paper.kind)).map((paper) => (
                <Reference key={paper.id} paper={paper} />
              ))}
            </ol>
          </div>
        ))}
      </section>

      <section className="cv-section" id="projects">
        <h2>Research Projects</h2>
        <CvEntry title="FINEST · Submillimeter robotic insertion" date="2026">
          We built a benchmark of 10 insertion tasks with 7,500 demonstrations and compared five
          policies to study how exploratory motions and wrist force feedback help robots
          recover from misalignment.
        </CvEntry>
        <CvEntry title="ResTacVLA · Vision and touch for contact-rich manipulation" date="2026">
          We used the difference between predicted and measured touch to detect unexpected
          contact. Across five real-world tasks, mean success rose from 28.2% with vision alone
          to 62.8% with ResTacVLA.
        </CvEntry>
      </section>

      <section className="cv-section" id="honors">
        <h2>Honors &amp; Awards</h2>
        <CvEntry title="Third Prize, ManiSkill-ViTac Challenge" date="2026">
          IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR).
        </CvEntry>
        <CvEntry title="Zhixing Scholarship and Xiaomi Special Scholarship" date="2024">
          Beijing Jiaotong University.
        </CvEntry>
        <CvEntry title="Star of Self-Strengthening" date="2024">
          Beijing Jiaotong University.
        </CvEntry>
      </section>

      <section className="cv-section" id="media">
        <h2>Selected Media Coverage</h2>
        <CvEntry title="IEEE Spectrum" date="Sep 2026">
          “Robots Are Learning to Feel” featured ResTacVLA and its use of unexpected tactile signals.
        </CvEntry>
        <CvEntry title="Zhongguancun Academy" date="Jul 2026">
          Research spotlight on how ResTacVLA combines vision and touch for robotic manipulation.
        </CvEntry>
        <CvEntry title="Beijing Daily" date="Jul 2024">
          Profile of my undergraduate research and volunteer work, written by Beijing Jiaotong University.
        </CvEntry>
      </section>

      <section className="cv-section" id="peer-review">
        <h2>Peer Review</h2>
        <CvEntry title="Conference reviewer">
          IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)<br />
          IEEE International Conference on Robotics and Automation (ICRA)
        </CvEntry>
        <CvEntry title="Journal reviewer">IEEE Robotics and Automation Letters (RA-L)</CvEntry>
      </section>

      <section className="cv-section" id="service">
        <h2>University Service</h2>
        <CvEntry title="Student volunteer team lead, Beijing Jiaotong University">
          Coordinated volunteers for Winter Olympics activities and alumni events.
          Our team received the university’s second prize for volunteer service in 2022.
        </CvEntry>
      </section>
    </CvDocument>
  );
}
