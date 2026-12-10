import { Fragment } from "react";
import { publicationGroups, type Publication } from "./publications";
import { FaEnvelope, FaGithub } from "react-icons/fa6";
import { SiGooglescholar, SiXiaohongshu } from "react-icons/si";
import AbstractDisclosure from "./AbstractDisclosure";
import CitationMenu from "./CitationMenu";
import LikeButton from "./LikeButton";
import ProfilePhoto from "./ProfilePhoto";
import ShareButton from "./ShareButton";
import RoamingCat from "./RoamingCat";

const news = [
  {
    date: "Dec 2026",
    dateTime: "2026-12-03",
    content: (
      <>
        <a
          href="https://awilekong.github.io/FINEST-Paper/"
          target="_blank"
          rel="noreferrer"
          data-analytics-event="news-finest"
        >
          FINEST
        </a>{" "}
        is now on arXiv: a benchmark for submillimeter robotic insertion with
        exploratory demonstrations and force feedback.
      </>
    ),
  },
  {
    date: "Oct 2026",
    dateTime: "2026-10",
    content: (
      <>
        <a
          href="https://aclanthology.org/2026.emnlp-main.1925/"
          target="_blank"
          rel="noreferrer"
          data-analytics-event="news-touchthinker-emnlp"
        >
          TouchThinker
        </a>{" "}
        was published in the proceedings of EMNLP 2026.
      </>
    ),
  },
  {
    date: "Sep 2026",
    dateTime: "2026-09-10",
    content: (
      <>
        <a
          href="https://spectrum.ieee.org/tactile-data-robots"
          target="_blank"
          rel="noreferrer"
          data-analytics-event="news-restacvla-ieee-spectrum"
        >
          IEEE Spectrum
        </a>{" "}
        featured ResTacVLA in “Robots Are Learning to Feel,” highlighting our
        surprise-aware approach to tactile intelligence for contact-rich
        manipulation.
      </>
    ),
  },
  {
    date: "Jul 2026",
    dateTime: "2026-07-29",
    content: (
      <>
        <a
          href="https://mp.weixin.qq.com/s/Q_Q9xwdPnEaffNV-SNBlyQ"
          target="_blank"
          rel="noreferrer"
          data-analytics-event="news-restacvla-zgca-feature"
        >
          Beijing Zhongguancun Academy
        </a>{" "}
        spotlighted our ResTacVLA work in an official feature on frontier
        advances in vision–tactile embodied intelligence.
      </>
    ),
  },
  {
    date: "Jul 2026",
    dateTime: "2026-07",
    content: (
      <>
        <a
          href="https://arxiv.org/abs/2607.03387"
          target="_blank"
          rel="noreferrer"
          data-analytics-event="news-restacvla"
        >
          ResTacVLA
        </a>{" "}
        was accepted to IROS 2026.
      </>
    ),
  },
  {
    date: "Jun 2026",
    dateTime: "2026-06",
    content: (
      <>
        Third Prize at the ManiSkill-ViTac 2026 Challenge at CVPR 2026.
      </>
    ),
  },
  {
    date: "May 2026",
    dateTime: "2026-05",
    content: (
      <>
        Our rehabilitation assessment work was published in{" "}
        <a
          href="https://doi.org/10.1007/s11431-026-3364-3"
          target="_blank"
          rel="noreferrer"
          data-analytics-event="news-rehabilitation-assessment"
        >
          SCIENCE CHINA Technological Sciences
        </a>
        .
      </>
    ),
  },
];

function PublicationCard({
  publication,
  revealDelay = 0,
}: {
  publication: Publication;
  revealDelay?: number;
}) {
  return (
    <li
      className="publication-card"
      data-reveal="up"
      data-reveal-delay={revealDelay}
    >
      <div className={`publication-row${publication.image ? "" : " publication-row-text"}`}>
        <div className="publication-preview">
          <a
            className="venue-badge"
            href={publication.links[0].href}
            style={{ backgroundColor: publication.badgeColor }}
            target="_blank"
            rel="noreferrer"
            data-analytics-event={`${publication.id}-badge`}
          >
            {publication.badge}
          </a>
          {publication.image ? <a
            className="publication-image-link"
            href={publication.links[0].href}
            target="_blank"
            rel="noreferrer"
            data-analytics-event={`${publication.id}-thumbnail`}
          >
            <img
              className={publication.imageFit === "contain" ? "publication-image-contain" : undefined}
              src={publication.image}
              alt={publication.imageAlt}
              width={publication.imageWidth}
              height={publication.imageHeight}
              loading="lazy"
              decoding="async"
            />
          </a> : null}
        </div>

        <div className="publication-details">
          <h4>{publication.title}</h4>
          <p className="authors">{publication.authors}</p>
          <p className="periodical">
            <em>{publication.venue}</em>
          </p>
          {"note" in publication && publication.note ? (
            <p className="periodical">{publication.note}</p>
          ) : null}
          <div className="paper-links">
            {publication.abstract ? <AbstractDisclosure
              text={publication.abstract}
              publicationId={publication.id}
            /> : null}
            {publication.links.map((link) => (
              <a
                href={link.href}
                key={link.label}
                target="_blank"
                rel="noreferrer"
                data-analytics-event={`${publication.id}-${link.label.toLowerCase()}`}
              >
                {link.label}
              </a>
            ))}
            <CitationMenu
              bibtex={publication.bibtex}
              citation={publication.citation}
              publicationId={publication.id}
            />
          </div>
        </div>
      </div>
    </li>
  );
}

export default function Home() {
  return (
    <main className="page-shell" id="about">
      <a className="skip-link" href="#publications">
        Skip to publications
      </a>

      <article className="about-page">
        <header className="profile-header" data-reveal="up">
          <h1>
            <span>
              <strong>Pengwei</strong> Zhang
            </span>
            <span className="chinese-name" lang="zh-CN">
              张鹏伟
            </span>
          </h1>
          <p>
            Ph.D. Student · Robot Learning &amp; Tactile Intelligence ·{" "}
            <a href="https://ia.cas.cn/" target="_blank" rel="noreferrer">
              CASIA
            </a>
          </p>
        </header>

        <div className="profile-overview">
          <ProfilePhoto />

          <div className="about-intro" data-reveal="up">
            <p>
              I am <strong>Pengwei Zhang (张鹏伟)</strong>, a Ph.D. student at the
              Institute of Automation, Chinese Academy of Sciences (
              <a href="https://ia.cas.cn/" target="_blank" rel="noreferrer">
                CASIA
              </a>
              ). I am fortunate to be supervised by{" "}
              <a
                href="https://people.ucas.ac.cn/~chenglong"
                target="_blank"
                rel="noreferrer"
              >
                Prof. Long Cheng
              </a>
              {" (IEEE Fellow)"}.
            </p>
            <p>
              I received my Bachelor&apos;s degree in Automation from{" "}
              <a
                href="https://en.bjtu.edu.cn/"
                target="_blank"
                rel="noreferrer"
              >
                Beijing Jiaotong University
              </a>
              . I am also a joint-training student at Zhongguancun Academy (
              <a
                href="https://www.bza.edu.cn/en"
                target="_blank"
                rel="noreferrer"
              >
                ZGCA
              </a>
              ), working with{" "}
              <a
                href="https://cehao1.github.io/"
                target="_blank"
                rel="noreferrer"
              >
                Prof. Ce Hao
              </a>
              .
            </p>
            <p>
              My research focuses on building{" "}
              <strong>
                tactile-aware learning systems for reliable real-world robotic
                interaction
              </strong>
              , with particular interests in contact-rich manipulation,
              vision-tactile multimodal learning, force-aware imitation
              learning, and precision assembly.
            </p>

            <p className="intro-contact">
              <strong>Email</strong>
              <a href="mailto:zhangpengwei2024@ia.ac.cn">
                zhangpengwei2024@ia.ac.cn
              </a>
              <span aria-hidden="true">/</span>
              <a href="mailto:pweiii@163.com">pweiii@163.com</a>
            </p>

            <div className="research-tags" aria-label="Research interests">
              <span>Contact-Rich Manipulation</span>
              <span>Vision-Tactile Learning</span>
              <span>Embodied Intelligence</span>
            </div>
          </div>
        </div>

        <section
          className="home-section news-section"
          id="news"
          aria-labelledby="news-title"
        >
          <div className="section-heading compact-heading" data-reveal="up">
            <div>
              <p className="section-kicker">Updates</p>
              <h2 id="news-title">News</h2>
            </div>
          </div>
          <ul className="news-list">
            {news.map((item, index) => (
              <li
                key={`${item.date}-${index}`}
                data-reveal="up"
                data-reveal-delay={index}
              >
                <time dateTime={item.dateTime}>{item.date}</time>
                <span>{item.content}</span>
              </li>
            ))}
          </ul>
        </section>

        <section
          className="home-section selected-publications"
          id="publications"
          aria-labelledby="selected-publications-title"
        >
          <div className="section-heading" data-reveal="up">
            <div>
              <p className="section-kicker">Research</p>
              <h2 id="selected-publications-title">Selected Publications</h2>
            </div>
          </div>

          {publicationGroups.map((group) => (
            <Fragment key={group.id}>
              <div className="publication-group-heading" data-reveal="up">
                <h3 id={group.id}>{group.title}</h3>
              </div>
              <ol className="bibliography" aria-labelledby={group.id}>
                {group.papers.map((publication, index) => (
                  <PublicationCard
                    publication={publication}
                    key={publication.id}
                    revealDelay={index}
                  />
                ))}
              </ol>
            </Fragment>
          ))}

          <div
            className="publication-group-heading recognition-heading"
            data-reveal="up"
          >
            <h3>Selected Recognition</h3>
          </div>
          <ul className="recognition-list">
            <li data-reveal="up">
              <span className="recognition-date">Media</span>
              <strong>
                <a
                  className="recognition-title-link"
                  href="https://spectrum.ieee.org/tactile-data-robots"
                  target="_blank"
                  rel="noreferrer"
                  data-analytics-event="recognition-restacvla-ieee-spectrum"
                >
                  IEEE Spectrum feature on ResTacVLA: Robots Are Learning to Feel
                </a>
              </strong>
              <time dateTime="2026">2026</time>
            </li>
            <li data-reveal="up" data-reveal-delay="1">
              <span className="recognition-date">Challenge</span>
              <strong>
                Third Prize Winner of the ManiSkill-ViTac 2026 Challenge at CVPR
                2026
              </strong>
              <time dateTime="2026">2026</time>
            </li>
            <li data-reveal="up" data-reveal-delay="2">
              <span className="recognition-date">Media</span>
              <strong>
                <a
                  className="recognition-title-link"
                  href="https://mp.weixin.qq.com/s/Q_Q9xwdPnEaffNV-SNBlyQ"
                  target="_blank"
                  rel="noreferrer"
                  data-analytics-event="recognition-restacvla-zgca"
                >
                  Zhongguancun Academy spotlight: ResTacVLA and More Reliable Vision–Tactile Embodied Intelligence
                </a>
              </strong>
              <time dateTime="2026">2026</time>
            </li>
            <li data-reveal="up" data-reveal-delay="3">
              <span className="recognition-date">Profile</span>
              <strong>
                <a
                  className="recognition-title-link"
                  href="https://mp.weixin.qq.com/s/JSoGWFeezXtnz1TpyoM3tw"
                  target="_blank"
                  rel="noreferrer"
                  data-analytics-event="recognition-bjtu-profile"
                >
                  Zhixing Scholarship · Xiaomi Special Scholarship · Beijing
                  Jiaotong University “Star of Self-Strengthening”
                </a>
              </strong>
              <time dateTime="2024">2024</time>
            </li>
            <li data-reveal="up" data-reveal-delay="4">
              <span className="recognition-date">Media</span>
              <strong>
                <a
                  className="recognition-title-link"
                  href="https://peking.bjd.com.cn/content/s669a55f0e4b064178156eac7.html"
                  target="_blank"
                  rel="noreferrer"
                  data-analytics-event="recognition-beijing-daily"
                >
                  Featured on Beijing Daily: Finding My Direction Through Learning and Growth
                </a>
              </strong>
              <time dateTime="2024">2024</time>
            </li>
          </ul>
        </section>

        <LikeButton />

        <div
          className="social-links"
          aria-label="Social profiles"
          data-reveal="up"
        >
          <a
            className="email-icon"
            href="mailto:zhangpengwei2024@ia.ac.cn"
            title="Email: zhangpengwei2024@ia.ac.cn / pweiii@163.com"
            aria-label="Email Pengwei Zhang at zhangpengwei2024@ia.ac.cn; alternate address pweiii@163.com"
            data-analytics-event="contact-email"
          >
            <FaEnvelope aria-hidden="true" />
          </a>
          <a
            className="scholar-icon"
            href="https://scholar.google.com/citations?user=Fb-JqDYAAAAJ&hl=zh-CN"
            target="_blank"
            rel="me noreferrer"
            title="Google Scholar"
            data-analytics-event="profile-google-scholar"
          >
            <SiGooglescholar aria-hidden="true" />
            <span className="sr-only">Google Scholar</span>
          </a>
          <a
            className="github-icon"
            href="https://github.com/Awilekong"
            target="_blank"
            rel="noreferrer"
            title="GitHub"
            data-analytics-event="profile-github"
          >
            <FaGithub aria-hidden="true" />
            <span className="sr-only">GitHub</span>
          </a>
          <a
            className="xiaohongshu-icon"
            href="https://www.xiaohongshu.com/user/profile/61112b75000000000101ca18"
            target="_blank"
            rel="noreferrer"
            title="Xiaohongshu"
            data-analytics-event="profile-xiaohongshu"
          >
            <SiXiaohongshu aria-hidden="true" />
            <span className="sr-only">Xiaohongshu</span>
          </a>
          <ShareButton />
        </div>
      </article>
      <RoamingCat />
    </main>
  );
}
