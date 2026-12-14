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

function Project({ name, credit, children, metric, result }: {
  name: string;
  credit: string;
  children: ReactNode;
  metric: ReactNode;
  result: string;
}) {
  return (
    <article className="resume-project">
      <div className="project-heading">
        <h3>{name}</h3>
        <p className="project-credit">{credit}</p>
      </div>
      <div className="project-body">
        <ul className="project-tasks">{children}</ul>
        <p className="project-result">
          <strong>{metric}</strong>
          {result}
        </p>
      </div>
    </article>
  );
}

export default function ChineseResume() {
  return (
    <CvDocument version="zh">
      <header className="resume-header">
        <h1>张鹏伟</h1>
        <div className="resume-role">
          <p>机器人学习与具身智能算法</p>
          <p>全职 / 实习</p>
        </div>
        <div className="resume-contact">
          <p>中国科学院自动化研究所 · 博士在读</p>
          <p className="resume-email">{contactEmail}</p>
        </div>
      </header>

      <section className="resume-experience" aria-labelledby="projects-heading">
        <h2 id="projects-heading">项目经历</h2>
        <Project
          name="ResTacVLA · 机器人视触觉操作"
          credit="第一作者 · IROS 2026"
          metric={<>28.2% <span>→</span> 62.8%</>}
          result="在插接、旋拧等 5 项真机任务中，平均成功率较纯视觉基线提升 34.6 个百分点。"
        >
          <li>为 Franka FR3 编写多模态采集脚本，同步记录 RealSense 图像、GelSight 指尖触觉和机械臂状态。</li>
          <li>参与设计触觉融合模块，将视觉预测与实际触觉的差值接入 π0.5 策略，让机械臂能在插头受阻时调整动作。</li>
        </Project>

        <Project
          name="FINEST · 亚毫米级机器人装配平台"
          credit="第一作者 · 开源项目 · arXiv 预印本，2026"
          metric={<>16.7% <span>→</span> 66.7%</>}
          result="ACT 在 3 项真机任务上的平均成功率。两组分别采用直接示范（无力反馈）和探索示范（有力反馈）。"
        >
          <li>在仿真中接入齿轮插入与啮合任务，适配 Flexiv 机械臂，统一各任务的观测、动作和腕部力反馈接口。</li>
          <li>整合数据转换、训练和评测流程，支持 5 种策略在相同条件下比较。项目开源了 10 项插装任务，生成 7,500 条示范轨迹。</li>
        </Project>

        <Project
          name="深度相机康复动作评估系统"
          credit="第一作者 · Science China Technological Sciences，2026"
          metric={<>21 <span>名脑卒中患者</span></>}
          result="系统评分与资深医师的手工评估高度一致，也能反映关节活动的细微改善。"
        >
          <li>参与开发康复动作采集系统，用 YOLOv8-Pose 提取人体关节点，结合深度相机数据记录运动轨迹。</li>
          <li>分别对运动轨迹、关节活动范围和动作平滑度评分，帮助医生区分活动范围扩大和动作更平稳等不同变化。</li>
        </Project>
      </section>

      <div className="resume-details">
        <section>
          <h2>教育背景</h2>
          <h3>中国科学院自动化研究所 · 博士在读</h3>
          <p>师从程龙研究员。在北京中关村学院联合培养，与郝策助理教授合作。</p>
          <h3>北京交通大学 · 自动化本科</h3>
          <p>前三年专业排名第一，均分 92.6。</p>
        </section>
        <section>
          <h2>技术技能</h2>
          <dl>
            <dt>开发与仿真</dt><dd>Python、MuJoCo、MJLab</dd>
            <dt>机器人策略</dt><dd>ACT、Diffusion Policy、π0.5</dd>
            <dt>机械臂</dt><dd>Franka FR3、Flexiv Rizon 4s</dd>
            <dt>传感器</dt><dd>GelSight Mini、RealSense</dd>
          </dl>
        </section>
      </div>

      <section className="resume-honors">
        <h2>荣誉与服务</h2>
        <dl>
          <dt>竞赛</dt><dd>CVPR 2026 ManiSkill-ViTac 挑战赛三等奖</dd>
          <dt>荣誉</dt><dd>知行奖学金、小米特等奖学金、北京交通大学“自强之星”</dd>
          <dt>审稿</dt><dd>IROS、ICRA 会议审稿人，IEEE RA-L 期刊审稿人</dd>
        </dl>
      </section>
    </CvDocument>
  );
}
