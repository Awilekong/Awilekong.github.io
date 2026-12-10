import type { ReactNode } from "react";

export type Publication = {
  id: string;
  year: number;
  kind: "journal" | "conference" | "preprint" | "report";
  badge: string;
  badgeColor: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
  imageFit?: "contain";
  title: string;
  authors: ReactNode;
  venue: string;
  note?: string;
  abstract?: string;
  citation: string;
  bibtex: string;
  links: [{ label: string; href: string }, ...{ label: string; href: string }[]];
};

// Include only public arXiv or publisher records. Lead with first-author papers,
// then DM0, then collaborations ordered by author position and recency.
export const publicationGroups: { id: string; title: string; papers: Publication[] }[] = [
  {
    id: "first-author-papers",
    title: "First-author Papers",
    papers: [
      {
        id: "finest",
        year: 2026,
        kind: "preprint",
        badge: "arXiv 2026",
        badgeColor: "#345f8a",
        image: "/finest-overview.webp",
        imageWidth: 2600,
        imageHeight: 917,
        imageAlt: "FINEST paper Figure 1: benchmark tasks, exploratory demonstrations, policy comparisons, and real-world validation",
        title:
          "FINEST: A Benchmark for Submillimeter Robotic Insertion with Exploratory Demonstrations and Force Feedback",
        authors: (
          <>
            <strong>Pengwei Zhang</strong>, Weigang Xue, Shangxuan Zhang, Kailin
            Lyu, Mengyang Li, Yongwei Zhang, Yongen Zhao, Yiman Li, Jiazhe Wei,
            Xinpan Meng, Zhenghua Ma, Fang Deng, Hao Sun, Ce Hao, and Long Cheng
          </>
        ),
        venue: "arXiv preprint arXiv:2612.04960, 2026",
        abstract:
          "FINEST benchmarks submillimeter robotic insertion with controllable exploratory demonstrations and a unified force–torque interface. Across ten tasks and five policy baselines, exploratory demonstrations improve precision insertion, while force feedback provides complementary gains and reduces contact loads. Real-robot experiments confirm the same complementary effect.",
        citation:
          'Pengwei Zhang, Weigang Xue, Shangxuan Zhang, Kailin Lyu, Mengyang Li, Yongwei Zhang, Yongen Zhao, Yiman Li, Jiazhe Wei, Xinpan Meng, Zhenghua Ma, Fang Deng, Hao Sun, Ce Hao, and Long Cheng. "FINEST: A Benchmark for Submillimeter Robotic Insertion with Exploratory Demonstrations and Force Feedback." arXiv preprint arXiv:2612.04960, 2026. https://arxiv.org/abs/2612.04960.',
        bibtex: `@misc{zhang2026finestbenchmarksubmillimeterrobotic,
  title={FINEST: A Benchmark for Submillimeter Robotic Insertion with Exploratory Demonstrations and Force Feedback},
  author={Pengwei Zhang and Weigang Xue and Shangxuan Zhang and Kailin Lyu and Mengyang Li and Yongwei Zhang and Yongen Zhao and Yiman Li and Jiazhe Wei and Xinpan Meng and Zhenghua Ma and Fang Deng and Hao Sun and Ce Hao and Long Cheng},
  year={2026},
  eprint={2612.04960},
  archivePrefix={arXiv},
  primaryClass={cs.RO},
  url={https://arxiv.org/abs/2612.04960}
}`,
        links: [
          { label: "Paper", href: "https://arxiv.org/abs/2612.04960" },
          { label: "Project", href: "https://awilekong.github.io/FINEST-Paper/" },
          { label: "Code", href: "https://github.com/Awilekong/FINEST" },
          { label: "BibTeX", href: "https://arxiv.org/bibtex/2612.04960" },
        ],
      },
      {
        id: "restacvla",
        year: 2026,
        kind: "conference",
        badge: "IROS 2026",
        badgeColor: "#00369f",
        image: "/restacvla-architecture.webp",
        imageWidth: 1504,
        imageHeight: 678,
        imageAlt: "ResTacVLA paper Figure 2: residual tactile representation learning and surprise-aware tactile policy learning",
        title:
          "Feeling the Unexpected: ResTacVLA for Contact-Rich Manipulation via Residual Tactile Representation",
        authors: (
          <>
            <strong>Pengwei Zhang</strong>, Bin Xie, Xinpan Meng, Xinyu Guo, Ce
            Hao, Fang Deng, Long Cheng, and Tiancai Wang
          </>
        ),
        venue: "IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS), 2026",
        abstract:
          "ResTacVLA reformulates touch as the residual between visual expectation and physical sensation. Predictive-coding-inspired contact primitives and a surprise-aware gate help VLA policies prioritize tactile information during visually ambiguous contact phases.",
        citation:
          'Pengwei Zhang, Bin Xie, Xinpan Meng, Xinyu Guo, Ce Hao, Fang Deng, Long Cheng, and Tiancai Wang. "Feeling the Unexpected: ResTacVLA for Contact-Rich Manipulation via Residual Tactile Representation." 2026 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS), pp. 7145–7152. DOI: 10.1109/IROS61738.2026.11777310.',
        bibtex: `@inproceedings{zhang2026restacvla,
  title={Feeling the Unexpected: ResTacVLA for Contact-Rich Manipulation via Residual Tactile Representation},
  author={Zhang, Pengwei and Xie, Bin and Meng, Xinpan and Guo, Xinyu and Hao, Ce and Deng, Fang and Cheng, Long and Wang, Tiancai},
  booktitle={2026 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)},
  year={2026},
  pages={7145--7152},
  publisher={IEEE},
  doi={10.1109/IROS61738.2026.11777310},
  url={https://doi.org/10.1109/IROS61738.2026.11777310}
}`,
        links: [
          { label: "Paper", href: "https://arxiv.org/abs/2607.03387" },
          { label: "Project", href: "https://awilekong.github.io/ResTacVLA/" },
          { label: "DOI", href: "https://doi.org/10.1109/IROS61738.2026.11777310" },
        ],
      },
      {
        id: "rehabilitation-assessment",
        year: 2026,
        kind: "journal",
        badge: "SCTS 2026",
        badgeColor: "#00629b",
        image: "/rehab-assessment.webp",
        imageWidth: 1600,
        imageHeight: 744,
        imageAlt: "Rehabilitation assessment paper Figure 1, assessment panel: tracked poses, joint trajectories, and Trajectory-ROM-Smooth scores",
        title:
          "A Fine-Grained, Comprehensive, and Quantitative Rehabilitation Assessment System Based on Depth Camera",
        authors: (
          <>
            <strong>Pengwei Zhang</strong>, Long Cheng, and Yongxiang Zou
          </>
        ),
        venue: "SCIENCE CHINA Technological Sciences, 2026",
        abstract:
          "This work combines depth-camera motion capture with YOLOv8-Pose and an interpretable Trajectory-ROM-Smooth scoring algorithm. Evaluation with 21 stroke patients shows close agreement with experienced physicians while capturing subtle rehabilitation progress at a finer granularity.",
        citation:
          'Pengwei Zhang, Long Cheng, and Yongxiang Zou. "A Fine-Grained, Comprehensive, and Quantitative Rehabilitation Assessment System Based on Depth Camera." SCIENCE CHINA Technological Sciences, 2026. https://doi.org/10.1007/s11431-026-3364-3.',
        bibtex: `@article{zhang2026rehabilitation,
  title={A Fine-Grained, Comprehensive, and Quantitative Rehabilitation Assessment System Based on Depth Camera},
  author={Zhang, Pengwei and Cheng, Long and Zou, Yongxiang},
  journal={SCIENCE CHINA Technological Sciences},
  year={2026},
  doi={10.1007/s11431-026-3364-3}
}`,
        links: [
          {
            label: "Paper",
            href: "https://www.sciengine.com/SCTS/doi/10.1007/s11431-026-3364-3",
          },
          {
            label: "DOI",
            href: "https://doi.org/10.1007/s11431-026-3364-3",
          },
        ],
      },
      {
        id: "binocular-stereo-ranging",
        year: 2023,
        kind: "conference",
        badge: "ICMSP 2023",
        badgeColor: "#00629b",
        image: "/binocular-eca.webp",
        imageWidth: 1006,
        imageHeight: 316,
        imageAlt: "Binocular stereo ranging paper Figure 7: the ECA channel-attention network used to improve YOLOv5s",
        imageFit: "contain",
        title: "Research on Binocular Stereo Vision Ranging Based on Improved YOLOv5s",
        authors: (
          <>
            <strong>Pengwei Zhang</strong> and Zhenyu Liu
          </>
        ),
        venue: "5th International Conference on Intelligent Control, Measurement and Signal Processing (ICMSP), pp. 1242–1246, 2023",
        abstract:
          "This work combines an improved YOLOv5s detector with binocular stereo vision for target ranging. ECA attention enhances detection, while SGBM stereo matching supplies disparity information to estimate the distance of detected objects for low-cost, non-contact measurement.",
        citation:
          'Pengwei Zhang and Zhenyu Liu. "Research on Binocular Stereo Vision Ranging Based on Improved YOLOv5s." 2023 5th International Conference on Intelligent Control, Measurement and Signal Processing (ICMSP), pp. 1242–1246, 2023. https://doi.org/10.1109/ICMSP58539.2023.10170936.',
        bibtex: `@inproceedings{zhang2023binocular,
  title={Research on Binocular Stereo Vision Ranging Based on Improved {YOLOv5s}},
  author={Zhang, Pengwei and Liu, Zhenyu},
  booktitle={2023 5th International Conference on Intelligent Control, Measurement and Signal Processing (ICMSP)},
  pages={1242--1246},
  year={2023},
  publisher={IEEE},
  doi={10.1109/ICMSP58539.2023.10170936},
  url={https://doi.org/10.1109/ICMSP58539.2023.10170936}
}`,
        links: [
          { label: "Paper", href: "https://ieeexplore.ieee.org/document/10170936/" },
          { label: "DOI", href: "https://doi.org/10.1109/ICMSP58539.2023.10170936" },
        ],
      },
    ],
  },
  {
    id: "technical-reports",
    title: "Technical Report",
    papers: [
      {
        id: "dm0",
        year: 2026,
        kind: "report",
        badge: "Technical Report",
        badgeColor: "#64748b",
        image: "/dm0.webp",
        imageWidth: 1600,
        imageHeight: 528,
        imageAlt: "DM0 architecture connecting a vision-language backbone with a flow-matching action expert",
        title:
          "DM0: An Embodied-Native Vision-Language-Action Model towards Physical AI",
        authors: (
          <>
            En Yu, Haoran Lv, Jianjian Sun, …, <strong>Pengwei Zhang</strong>,
            …, Tiancai Wang
          </>
        ),
        venue: "Technical report · arXiv:2602.14974, 2026",
        abstract:
          "DM0 unifies robotic manipulation and navigation through joint learning from web, autonomous driving, and embodied data. A vision-language backbone, flow-matching action expert, and spatial reasoning strategy connect semantic understanding with continuous robot control.",
        citation:
          'En Yu, Haoran Lv, Jianjian Sun, Kangheng Lin, Ruitao Zhang, Yukang Shi, Yuyang Chen, Ze Chen, Ziheng Zhang, Fan Jia, Kaixin Liu, Meng Zhang, Ruitao Hao, Saike Huang, Songhan Xie, Yu Liu, Zhao Wu, Bin Xie, Pengwei Zhang, Qi Yang, Xianchi Deng, Yunfei Wei, Enwen Zhang, Hongyang Peng, Jie Zhao, Kai Liu, Wei Sun, Yajun Wei, Yi Yang, Yunqiao Zhang, Ziwei Yan, Haitao Yang, Hao Liu, Haoqiang Fan, Haowei Zhang, Junwen Huang, Yang Chen, Yunchao Ma, Yunhuan Yang, Zhengyuan Du, Ziming Liu, Jiahui Niu, Yucheng Zhao, Daxin Jiang, Wenbin Tang, Xiangyu Zhang, Zheng Ge, Erjin Zhou, and Tiancai Wang. "DM0: An Embodied-Native Vision-Language-Action Model towards Physical AI." Technical report, arXiv:2602.14974, 2026. https://arxiv.org/abs/2602.14974.',
        bibtex: `@misc{yu2026dm0,
  title={DM0: An Embodied-Native Vision-Language-Action Model towards Physical AI},
  author={Yu, En and Lv, Haoran and Sun, Jianjian and Lin, Kangheng and Zhang, Ruitao and Shi, Yukang and Chen, Yuyang and Chen, Ze and Zhang, Ziheng and Jia, Fan and Liu, Kaixin and Zhang, Meng and Hao, Ruitao and Huang, Saike and Xie, Songhan and Liu, Yu and Wu, Zhao and Xie, Bin and Zhang, Pengwei and Yang, Qi and Deng, Xianchi and Wei, Yunfei and Zhang, Enwen and Peng, Hongyang and Zhao, Jie and Liu, Kai and Sun, Wei and Wei, Yajun and Yang, Yi and Zhang, Yunqiao and Yan, Ziwei and Yang, Haitao and Liu, Hao and Fan, Haoqiang and Zhang, Haowei and Huang, Junwen and Chen, Yang and Ma, Yunchao and Yang, Yunhuan and Du, Zhengyuan and Liu, Ziming and Niu, Jiahui and Zhao, Yucheng and Jiang, Daxin and Tang, Wenbin and Zhang, Xiangyu and Ge, Zheng and Zhou, Erjin and Wang, Tiancai},
  year={2026},
  note={Technical report},
  eprint={2602.14974},
  archivePrefix={arXiv},
  primaryClass={cs.RO},
  url={https://arxiv.org/abs/2602.14974}
}`,
        links: [
          { label: "Paper", href: "https://arxiv.org/abs/2602.14974" },
          { label: "Code", href: "https://github.com/Dexmal/dexbotic" },
          { label: "BibTeX", href: "https://arxiv.org/bibtex/2602.14974" },
        ],
      },
    ],
  },
  {
    id: "co-authored-papers",
    title: "Co-authored Papers",
    papers: [
      {
        id: "touchthinker",
        year: 2026,
        kind: "conference",
        badge: "EMNLP 2026",
        badgeColor: "#7253a2",
        image: "/touchthinker-framework.webp",
        imageWidth: 971,
        imageHeight: 349,
        imageAlt: "TouchThinker paper Figure 3: action-aware tactile modeling and the two-stage training pipeline",
        title:
          "TouchThinker: Scaling Tactile Commonsense Reasoning to the Open World with Large-scale Data and Action-aware Representation",
        authors: (
          <>
            Kailin Lyu, Di Wu, <strong>Pengwei Zhang</strong>, Yuhang Zheng,
            Yingxin Lai, Long Xiao, Kangyi Wu, Pengna Li, Chen Gao, Lianyu Hu,
            Xiaobin Hu, Jie Hao, Ce Hao, Weihao Yuan, and Shuicheng Yan
          </>
        ),
        venue: "Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing (EMNLP)",
        abstract:
          "TouchThinker introduces a million-scale tactile reasoning dataset spanning 410 objects, eight scenarios, and seven sensor types. Its action-aware representation focuses reasoning on informative interaction segments and improves open-world tactile commonsense reasoning.",
        citation:
          'Kailin Lyu, Di Wu, Pengwei Zhang, Yuhang Zheng, Yingxin Lai, Long Xiao, Kangyi Wu, Pengna Li, Chen Gao, Lianyu Hu, Xiaobin Hu, Jie Hao, Ce Hao, Weihao Yuan, and Shuicheng Yan. "TouchThinker: Scaling Tactile Commonsense Reasoning to the Open World with Large-scale Data and Action-aware Representation." Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing, pages 43841–43858. Association for Computational Linguistics, 2026. https://doi.org/10.18653/2026.emnlp-main.1925.',
        bibtex: `@inproceedings{lyu-etal-2026-touchthinker,
  title={{T}ouch{T}hinker: Scaling Tactile Commonsense Reasoning to the Open World with Large-scale Data and Action-aware Representation},
  author={Lyu, Kailin and Wu, Di and Zhang, Pengwei and Zheng, Yuhang and Lai, Yingxin and Xiao, Long and Wu, Kangyi and Li, Pengna and Gao, Chen and Hu, Lianyu and Hu, Xiaobin and Hao, Jie and Hao, Ce and Yuan, Weihao and Yan, Shuicheng},
  booktitle={Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing},
  month=oct,
  year={2026},
  address={Budapest, Hungary},
  publisher={Association for Computational Linguistics},
  pages={43841--43858},
  url={https://aclanthology.org/2026.emnlp-main.1925/},
  doi={10.18653/2026.emnlp-main.1925}
}`,
        links: [
          {
            label: "Paper",
            href: "https://aclanthology.org/2026.emnlp-main.1925/",
          },
          { label: "arXiv", href: "https://arxiv.org/abs/2606.11637" },
          {
            label: "Code",
            href: "https://github.com/lvkailin0118/TouchThinker",
          },
          {
            label: "BibTeX",
            href: "https://aclanthology.org/2026.emnlp-main.1925.bib",
          },
        ],
      },
      {
        id: "monocular-depth-ranging",
        year: 2023,
        kind: "conference",
        badge: "ICCE-Taiwan 2023",
        badgeColor: "#00629b",
        image: "/monocular-architecture.webp",
        imageWidth: 690,
        imageHeight: 333,
        imageAlt: "Monocular depth ranging paper Figure 1: the hardware and software architecture connecting a Jetson Nano robot car with depth-model training and inference",
        imageFit: "contain",
        title: "Customized Training and Application of Monocular Depth Ranging for Assisted Driving",
        authors: (
          <>
            Jingwen Li, Chuhan Wang, <strong>Pengwei Zhang</strong>, Ruipeng Gao,
            and Dan Tao
          </>
        ),
        venue: "International Conference on Consumer Electronics – Taiwan (ICCE-Taiwan), pp. 391–392, 2023",
        abstract:
          "This work integrates monocular depth estimation with a Jetson Nano-based robot car. A depth model fine-tuned on KITTI converts camera images into depth maps, with experiments evaluating the combined hardware and software system for assisted driving.",
        citation:
          'Jingwen Li, Chuhan Wang, Pengwei Zhang, Ruipeng Gao, and Dan Tao. "Customized Training and Application of Monocular Depth Ranging for Assisted Driving." 2023 International Conference on Consumer Electronics - Taiwan (ICCE-Taiwan), pp. 391–392, 2023. https://doi.org/10.1109/ICCE-Taiwan58799.2023.10226619.',
        bibtex: `@inproceedings{li2023monocular,
  title={Customized Training and Application of Monocular Depth Ranging for Assisted Driving},
  author={Li, Jingwen and Wang, Chuhan and Zhang, Pengwei and Gao, Ruipeng and Tao, Dan},
  booktitle={2023 International Conference on Consumer Electronics - Taiwan (ICCE-Taiwan)},
  pages={391--392},
  year={2023},
  doi={10.1109/ICCE-Taiwan58799.2023.10226619},
  url={https://doi.org/10.1109/ICCE-Taiwan58799.2023.10226619}
}`,
        links: [
          { label: "Paper", href: "https://ieeexplore.ieee.org/document/10226619/" },
          { label: "DOI", href: "https://doi.org/10.1109/ICCE-Taiwan58799.2023.10226619" },
        ],
      },
      {
        id: "mipd",
        year: 2025,
        kind: "journal",
        badge: "T-ITS 2025",
        badgeColor: "#00629b",
        image: "/mipd-perception.webp",
        imageWidth: 1600,
        imageHeight: 669,
        imageAlt: "MIPD paper Figure 1(a): human multisensory perception and the vehicle's camera, LiDAR, radar, sound, light, and vibration sensors",
        title:
          "MIPD: A Multi-Sensory Interactive Perception Dataset for Embodied Intelligent Driving",
        authors: (
          <>
            Zhiwei Li, Tingzhen Zhang, Meihua Zhou, Dandan Tang,{" "}
            <strong>Pengwei Zhang</strong>, Wenzhuo Liu, Qiaoning Yang, Tianyu
            Shen, Kunfeng Wang, and Huaping Liu
          </>
        ),
        venue: "IEEE Transactions on Intelligent Transportation Systems, 26(11): 21320–21334, 2025",
        abstract:
          "MIPD combines camera, LiDAR, and 4D radar observations with sound, light intensity, vibration, and vehicle speed for embodied driving perception. The dataset contains 126 sequences and more than 8,500 synchronized, annotated frames covering challenging road and lighting conditions.",
        citation:
          'Zhiwei Li, Tingzhen Zhang, Meihua Zhou, Dandan Tang, Pengwei Zhang, Wenzhuo Liu, Qiaoning Yang, Tianyu Shen, Kunfeng Wang, and Huaping Liu. "MIPD: A Multi-Sensory Interactive Perception Dataset for Embodied Intelligent Driving." IEEE Transactions on Intelligent Transportation Systems, vol. 26, no. 11, pp. 21320–21334, 2025. https://doi.org/10.1109/TITS.2025.3593298.',
        bibtex: `@article{li2025mipd,
  title={{MIPD}: A Multi-Sensory Interactive Perception Dataset for Embodied Intelligent Driving},
  author={Li, Zhiwei and Zhang, Tingzhen and Zhou, Meihua and Tang, Dandan and Zhang, Pengwei and Liu, Wenzhuo and Yang, Qiaoning and Shen, Tianyu and Wang, Kunfeng and Liu, Huaping},
  journal={IEEE Transactions on Intelligent Transportation Systems},
  volume={26},
  number={11},
  pages={21320--21334},
  year={2025},
  doi={10.1109/TITS.2025.3593298},
  url={https://doi.org/10.1109/TITS.2025.3593298}
}`,
        links: [
          { label: "Paper", href: "https://ieeexplore.ieee.org/document/11112801/" },
          { label: "arXiv", href: "https://arxiv.org/abs/2411.05881" },
          { label: "Code", href: "https://github.com/BUCT-IUSRC/Dataset__MIPD" },
          { label: "DOI", href: "https://doi.org/10.1109/TITS.2025.3593298" },
        ],
      },
    ],
  },
];
