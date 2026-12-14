import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/source-serif-4";
import "@fontsource-variable/source-serif-4/wght-italic.css";
import { publicationGroups, type Publication } from "../../publications";
import { CvDocument } from "../CvDocument";
import "./resume.css";

const title = "张鹏伟 | 具身智能算法求职简历";
const description = "张鹏伟的中文求职简历，涵盖教育经历、机器人学习与视触觉操作相关论文、荣誉奖项、专业技能及学术服务。";

export const metadata: Metadata = {
  title,
  description,
  formatDetection: { email: false, telephone: false, address: false },
  alternates: { canonical: "/cv/zh/" },
  openGraph: { title, description, url: "/cv/zh/", type: "profile", locale: "zh_CN", images: [] },
  twitter: { card: "summary", title, description, images: [] },
};

// Keep the homepage's titles and publication status. Shorten only the author
// lists for the one-page résumé, retaining the original position of P. Zhang.
const me = <strong>P. Zhang</strong>;
const shortAuthors: Record<string, ReactNode> = {
  restacvla: <>{me}, B. Xie, et al.</>,
  "rehabilitation-assessment": <>{me}, L. Cheng, and Y. Zou.</>,
  "binocular-stereo-ranging": <>{me} and Z. Liu.</>,
  touchthinker: <>K. Lyu, D. Wu, {me}, et al.</>,
  mipd: <>Z. Li, T. Zhang, M. Zhou, D. Tang, {me}, et al.</>,
  "monocular-depth-ranging": <>J. Li, C. Wang, {me}, R. Gao, and D. Tao.</>,
  finest: <>{me}, W. Xue, et al.</>,
  dm0: <>E. Yu, H. Lv, J. Sun, …, {me}, …, T. Wang.</>,
};

const papers = publicationGroups.flatMap(({ papers }) =>
  [...papers].sort((a, b) => b.year - a.year)
);

function PaperList({ kinds }: { kinds: Publication["kind"][] }) {
  return (
    <ul className="resume-papers" lang="en">
      {papers.filter((paper) => kinds.includes(paper.kind)).map((paper) => (
        <li key={paper.id}>
          {shortAuthors[paper.id] ?? <>{paper.authors}.</>}{" "}
          <span>{paper.title}</span>.{" "}
          <cite>{paper.kind === "conference" ? paper.badge : paper.venue}</cite>.
        </li>
      ))}
    </ul>
  );
}

export default function ChineseResume() {
  return (
    <CvDocument version="zh">
      <header className="resume-heading">
        <div>
          <h1>张鹏伟</h1>
          <p className="resume-target">
            <span>具身智能算法（视触觉操作）</span>
            <span>全职 / 实习</span>
          </p>
          <p className="resume-contact">
            <span>18811560591</span>
            <span>pweiii@163.com</span>
          </p>
        </div>
        {/* The portrait is the original 4.7 KB JPEG embedded in the supplied résumé. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/resume-portrait.jpg" alt="张鹏伟" width="148" height="207" />
      </header>

      <section>
        <h2>教育经历</h2>
        <ul className="resume-education">
          <li>
            <div className="degree-line">
              <h3><span>中国科学院自动化研究所</span><span>北京中关村学院（联合培养）</span></h3>
              <span>2024.09 至今</span>
            </div>
            <p className="education-facts">
              <span>计算机应用技术 · 直博在读</span>
              <span><span>多模态人工智能系统</span><span>全国重点实验室</span></span>
            </p>
            <p>师从程龙研究员，与郝策助理教授合作，研究触觉增强的 VLA、模仿学习与机器人精密装配。</p>
          </li>
          <li>
            <div className="degree-line">
              <h3><span>北京交通大学</span><span>自动化与智能学院 · 自动化本科</span></h3>
              <span>2020.09 – 2024.07</span>
            </div>
            <p className="education-facts">
              <span>GPA 3.92/4.00</span>
              <span><span>本科前三年专业排名 1/258，</span><span>均分 92.6/100</span></span>
              <span>英语六级 578 分</span>
            </p>
          </li>
        </ul>
      </section>

      <section>
        <h2>发表论文</h2>
        <PaperList kinds={["journal", "conference"]} />
      </section>

      <section>
        <h2>预印本与技术报告</h2>
        <PaperList kinds={["preprint", "report"]} />
      </section>

      <section>
        <h2>荣誉奖项</h2>
        <dl>
          <dt>竞赛</dt><dd>CVPR 2026 ManiSkill-ViTac 挑战赛三等奖</dd>
          <dt>奖学金</dt><dd>国家奖学金（两次）、知行奖学金（本科生最高荣誉）、小米特等奖学金（全校 10 人）</dd>
          <dt>荣誉称号</dt><dd>北京市三好学生、北京市优秀毕业生、北京交通大学“自强之星”</dd>
        </dl>
      </section>

      <section>
        <h2>专业技能与学术服务</h2>
        <dl>
          <dt>开发与仿真</dt><dd>使用 Python、MuJoCo 和 MJLab 进行仿真与策略评测，熟悉 ACT、Diffusion Policy 和 π0.5。</dd>
          <dt>机器人平台</dt><dd>熟悉 Franka FR3、Flexiv Rizon 4s 和 ALOHA 双臂平台，具备遥操作与多模态数据采集经验。</dd>
          <dt>传感器</dt><dd>熟悉 GelSight Mini、千觉、帕西尼、纬钛等触觉传感器及 RealSense 深度相机。</dd>
          <dt>同行评审</dt><dd>IROS、ICRA 会议审稿人，IEEE Robotics and Automation Letters（RA-L）期刊审稿人。</dd>
        </dl>
      </section>
    </CvDocument>
  );
}
