import type { Metadata } from "next";
import type { ReactNode } from "react";
import { contactEmail, CvDocument } from "../CvDocument";
import "./resume.css";

const title = "张鹏伟 | 机器人学习算法求职简历";
const description = "面向具身智能和机器人学习算法岗位的中文简历，包含项目职责、真机评测结果、技术技能与教育经历。";

export const metadata: Metadata = {
  title,
  description,
  formatDetection: { email: false, telephone: false, address: false },
  alternates: { canonical: "/cv/zh/" },
  openGraph: { title, description, url: "/cv/zh/", type: "profile", locale: "zh_CN", images: [] },
  twitter: { card: "summary", title, description, images: [] },
};

function Project({ name, credit, children, result }: {
  name: string;
  credit: string;
  children: ReactNode;
  result: ReactNode;
}) {
  return (
    <article className="resume-project">
      <h3>{name}</h3>
      <p className="project-credit">{credit}</p>
      <ul className="project-tasks">{children}</ul>
      <p className="project-result"><strong>项目成果</strong> {result}</p>
    </article>
  );
}

export default function ChineseResume() {
  return (
    <CvDocument version="zh">
      <header className="resume-header">
        <div>
          <h1>张鹏伟</h1>
          <p className="resume-role">机器人学习与具身智能算法 <span>全职 / 实习</span></p>
        </div>
        <div className="resume-contact">
          <p>中国科学院自动化研究所 · 博士在读</p>
          <p className="resume-email">{contactEmail}</p>
        </div>
      </header>

      <div className="resume-columns">
        <section className="resume-experience" aria-labelledby="projects-heading">
          <h2 id="projects-heading">项目经历</h2>
          <Project
            name="ResTacVLA · 机器人视触觉操作"
            credit="第一作者 · IROS 2026"
            result={<>在插接、旋拧等 5 项真机任务中，平均成功率从纯视觉基线的 28.2% 提升至 <b>62.8%</b>。</>}
          >
            <li>编写 Franka 机械臂的多模态数据采集脚本，同步记录 RealSense 相机画面、GelSight 指尖触觉和机械臂状态，供操作策略训练使用。</li>
            <li>参与设计触觉融合模块，将视觉预测与实际触觉的差异接入 π0.5 策略，使机械臂能在插头受阻、螺纹咬合时调整动作。</li>
          </Project>

          <Project
            name="FINEST · 亚毫米级机器人装配平台"
            credit="第一作者 · 开源项目 · arXiv 预印本，2026"
            result={<>开源 <b>10 项</b>插装任务，生成 <b>7,500 条</b>示范轨迹。三项真机任务上，ACT 平均成功率从 16.7%（直接示范、无力反馈）升至 <b>66.7%</b>（探索示范、加入力反馈）。</>}
          >
            <li>在仿真环境中接入齿轮插入与啮合任务，适配 Flexiv 机械臂，统一不同任务的观测、动作和腕部力反馈接口。</li>
            <li>串联示范数据转换、策略训练和评测流程，让 ACT、Diffusion Policy 等 5 种策略能够在相同任务设置下比较。</li>
          </Project>

          <Project
            name="深度相机康复动作评估系统"
            credit="第一作者 · Science China Technological Sciences，2026"
            result={<>在 <b>21 名</b>脑卒中患者的测试中，系统评分与有经验医师的手工评估高度一致，并能反映关节运动的细微改善。</>}
          >
            <li>参与开发动作采集与评分流程，用 YOLOv8-Pose 提取关节点，结合深度相机记录运动轨迹。</li>
            <li>将一次康复动作拆为轨迹、关节活动范围和运动平滑度三项评分，让医生能够定位具体动作的变化。</li>
          </Project>
        </section>

        <div className="resume-details">
          <section>
            <h2>教育背景</h2>
            <h3>中国科学院自动化研究所</h3>
            <p className="resume-detail-key">博士研究生 · 在读</p>
            <p>师从程龙研究员。<br />在北京中关村学院联合培养，与郝策助理教授合作。</p>
            <h3>北京交通大学</h3>
            <p className="resume-detail-key">自动化 · 本科</p>
            <p>前三年专业第一，均分 <b>92.6</b>。</p>
          </section>
          <section>
            <h2>技术技能</h2>
            <dl className="resume-skills">
              <dt>开发与仿真</dt>
              <dd>Python、MuJoCo、MJLab</dd>
              <dt>机器人策略</dt>
              <dd>ACT、Diffusion Policy、π0.5</dd>
              <dt>真机与感知</dt>
              <dd>Franka FR3、Flexiv Rizon 4s、GelSight Mini、RealSense</dd>
            </dl>
          </section>
          <section>
            <h2>荣誉与服务</h2>
            <p><b>CVPR 2026</b><br />ManiSkill-ViTac 挑战赛三等奖</p>
            <p>知行奖学金、小米特等奖学金、北京交通大学“自强之星”</p>
            <p>会议与期刊审稿人<br />IROS、ICRA、IEEE RA-L</p>
          </section>
        </div>
      </div>
    </CvDocument>
  );
}
