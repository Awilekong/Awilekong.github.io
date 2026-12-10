import type { Metadata } from "next";
import { CvDocument, CvEntry } from "../CvDocument";

const title = "张鹏伟 | 中文科研简历";
const description = "张鹏伟的教育背景、机器人操作研究项目、代表性成果与学术服务。";

export const metadata: Metadata = {
  title,
  description,
  formatDetection: { email: false, telephone: false, address: false },
  alternates: { canonical: "/cv/zh/" },
  openGraph: { title, description, url: "/cv/zh/", type: "profile", locale: "zh_CN", images: [] },
  twitter: { card: "summary", title, description, images: [] },
};

export default function ChineseResume() {
  return (
    <CvDocument
      version="zh"
      name="张鹏伟"
      position="中国科学院自动化研究所博士研究生 · 机器人学习与接触操作"
    >
      <section className="cv-section">
        <h2>教育背景</h2>
        <CvEntry title="中国科学院自动化研究所" date="博士在读">
          导师为程龙研究员。在北京中关村学院联合培养，与郝策助理教授合作开展机器人操作研究。
        </CvEntry>
        <CvEntry title="北京交通大学" date="本科">
          自动化专业。本科前三年综合平均分 92.6，专业排名第一。
        </CvEntry>
      </section>

      <section className="cv-section resume-projects">
        <h2>代表项目与成果</h2>
        <CvEntry title="ResTacVLA · 面向接触操作的视触觉策略">
          <span className="resume-credit">第一作者 · IROS 2026</span>
          从实际触觉表征中减去视觉预测值，用残差引导机器人识别意外接触。在插接、旋拧等五项真机任务中，平均成功率达 62.8%，纯视觉基线为 28.2%。
        </CvEntry>
        <CvEntry title="FINEST · 亚毫米级机器人插装基准">
          <span className="resume-credit">第一作者 · arXiv 预印本，2026</span>
          覆盖轴孔、连接器和齿轮等十项插装任务，生成 7,500 条示范轨迹，记录直接插入和接触纠偏两类行为。通过五种策略的对比实验与真机验证，分析探索示范与力反馈如何提高插装成功率。
        </CvEntry>
        <CvEntry title="基于深度相机的康复动作评估">
          <span className="resume-credit">第一作者 · Science China Technological Sciences，2026</span>
          结合深度相机与姿态估计，从动作轨迹、关节活动范围和运动平滑度三个方面量化康复进展。在 21 名脑卒中患者的测试中，系统评分与有经验医师的评估结果高度一致。
        </CvEntry>
      </section>

      <section className="cv-section">
        <h2>荣誉与学术服务</h2>
        <CvEntry title="竞赛与奖励">
          CVPR 2026 ManiSkill-ViTac 挑战赛三等奖。获北京交通大学知行奖学金、小米特等奖学金及校“自强之星”称号。
        </CvEntry>
        <CvEntry title="同行评审">
          担任 IROS、ICRA 会议及 IEEE Robotics and Automation Letters（RA-L）期刊审稿人。
        </CvEntry>
      </section>
    </CvDocument>
  );
}
