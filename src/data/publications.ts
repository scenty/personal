// 论文数据 - 每篇论文都有独立的详细信息
export interface Publication {
  id: string;
  authors: string;
  authorsEn?: string; // 英文作者，用于引用信息
  year: number;
  title: string;
  journal: string;
  volume?: string;
  issue?: string;
  pages?: string;
  status?: string; // 出版状态，如 "in press"
  doi?: string;
  doiLink?: string;
  pdfLink?: string;
  highlights?: string[];
  citations?: number;
  isFirstAuthor: boolean;
  isCorrespondingAuthor: boolean;
  quartile?: string;
  isCasZone2Above?: boolean; // 中科院二区及以上，未标注时回退至 JCR Q1/Q2 判断
  impactFactor?: number;
  abstract?: string;
  abstractEn?: string; // 英文摘要
  keywords?: string[];
  keywordsEn?: string[]; // 英文关键词
  highlightsEn?: string[]; // 英文亮点
  dataLink?: string;
  codeLink?: string;
  newsCoverage?: { title: string; link: string }[];
  figures?: { image: string; caption: string; captionEn?: string }[];
  firstAuthorId?: string; // 第一作者的学生ID，用于链接到学生详情页
}

export const publications: Publication[] = [
  {
    id: "yang-2026-sciadv",
    authors: "杨光宇†，蒋浩宇†，卢文芳*，王栋",
    authorsEn: "Yang, G.†, Jiang, H.†, Lu, W.*, & Wang, D.",
    year: 2026,
    title: "Physics-embedded Neural Spectral Wave Model",
    journal: "Science Advances",
<<<<<<< Updated upstream
=======
    volume: "12",
    issue: "48",
    doi: "10.1126/sciadv.aei3813",
    doiLink: "https://doi.org/10.1126/sciadv.aei3813",
>>>>>>> Stashed changes
    isFirstAuthor: false,
    isCorrespondingAuthor: true,
    doi: "10.1126/sciadv.aei3813",
    doiLink: "https://www.science.org/doi/10.1126/sciadv.aei3813",
    firstAuthorId: "yang-guangyu",
    quartile: "Q1",
    isCasZone2Above: true,
    impactFactor: 13.9,
    keywords: ["神经谱海浪模式", "物理嵌入神经网络", "方向波谱", "零样本迁移", "可微数值模式", "地球系统模式"],
    keywordsEn: ["Neural spectral wave model", "Physics-embedded neural network", "Directional wave spectrum", "Zero-shot transfer", "Differentiable numerical model", "Earth system model"],
    abstract: "海面海浪模拟对理解地球气候与海洋环境至关重要，但通过求解方向波谱的数值海浪模式在气候应用中计算代价过高；而纯数据驱动的深度学习方法难以刻画高维海浪物理过程，且无法泛化到训练域之外。为弥合这一鸿沟，我们提出物理-人工智能混合框架——神经谱海浪模式（NeuralSWM）：将可微数值求解器嵌入模式以刻画普适的波能传播，同时用神经网络学习复杂的能量源汇项，从而高效模拟完整的方向波谱。该模式展现出真正的零样本迁移能力：仅在风浪主导的半封闭南海训练，即可模拟涌浪主导的东热带太平洋以及高风速、长风区的南印度洋的海浪动力过程。经卫星高度计验证，NeuralSWM 以传统模式极小部分的计算成本保持了约 96% 的精度。该架构将物理规律与数据驱动效率无缝融合，为把显式海浪动力过程纳入全球地球系统模式提供了可扩展的基础。",
    abstractEn: "Simulating ocean surface waves is essential for understanding Earth's climate and marine environments, but numerical wave models solving directional wave spectrum remain computationally prohibitive for climate applications. Conversely, data-driven deep learning approaches struggle to capture wave physics with high dimensionality, failing to generalize beyond their specific training domains. To bridge this divide, we present the Neural Spectral Wave Model (NeuralSWM), a hybrid physics-AI framework. By embedding a differentiable numerical solver to govern universal wave propagation alongside a neural network that learns complex energy source terms, NeuralSWM efficiently simulates full directional wave spectra. Remarkably, the model demonstrates true zero-shot transferability: trained exclusively on wind-sea dominated semi-enclosed South China Sea, it demonstrates the capacity to simulate wave dynamics across the swell-dominated Eastern Tropical Pacific and the high-wind, long-fetch regimes of the Southern Indian Ocean. Validated against satellite altimetry, NeuralSWM maintains high accuracy (~96% of the performance) at a fraction of traditional computational costs. By seamlessly fusing physical laws with data-driven efficiency, this architecture provides a scalable foundation for integrating explicit wave dynamics into global Earth system models.",
    highlights: [
      "开发了国际上首个数值-智能混合的神经谱海浪模式 NeuralSWM：可微数值求解器负责波能传播，神经网络学习能量源汇项",
      "仅用南海 2022 年 ERA5 数据训练，有效波高 RMSE 为 0.144 m、相关系数 0.991",
      "零样本迁移至东热带太平洋与南印度洋，经卫星高度计验证保持约 96% 的性能",
      "多区域联合训练可消除跨域偏差，为海浪动力过程耦合进地球系统模式提供可扩展方案"
    ],
    highlightsEn: [
      "Proposed NeuralSWM, a hybrid physics-AI spectral wave model: a differentiable numerical solver handles wave propagation while a neural network learns the energy source terms",
      "Trained only on 2022 ERA5 data over the South China Sea, achieving an SWH RMSE of 0.144 m and a correlation coefficient of 0.991",
      "Zero-shot transfer to the Eastern Tropical Pacific and Southern Indian Ocean retains ~96% of the performance when validated against satellite altimetry",
      "Multi-region joint training removes cross-domain biases, offering a scalable path to coupling explicit wave dynamics into Earth system models"
    ],
    figures: [
      {
        image: "images/yang-2026-sciadv-figure1.jpg",
        caption:
          "神经谱海浪模式（NeuralSWM）示意图。模式在 10 m 风矢量与水深等环境强迫下演化波作用量谱 N(x, θ, k)：传播核心（Propagation Core）依据频散关系重算群速度 cg 等量，并用守恒输运算子 𝒯 推进状态；神经参数化（Neural Parameterizations）将状态与强迫投影为随频率变化的特征图，交由逐点网络 StotNet 推断总源汇项倾向 Stot；时间积分结合输运与源汇更新，得到下一时刻的波作用量谱 Nn+1。",
        captionEn:
          "Schematic of the Neural Spectral Wave Model (NeuralSWM). The model evolves the wave action state N(x, θ, k) under environmental forcings (10-m wind vectors and bathymetry). The Propagation Core recomputes dispersion-derived quantities (including the group velocity cg) and advances the state via conservative transport operators 𝒯. In the Neural Parameterizations, the state and forcings are projected into spectral-dependent feature maps and passed to a point-wise StotNet that infers the total source-term tendency Stot. Time integration combines transport and source updates to obtain the next-step state Nn+1."
      }
    ],
    newsCoverage: [
      {
        title: "海院科研动态（186）公众号",
        link: "https://mp.weixin.qq.com/s/FFDVIso1cosS-n_Eb5S0MQ",
      },
      {
        title: "海洋知圈报道",
        link: "https://mp.weixin.qq.com/s/80IWzBMvG2p_Z4A350z3Aw",
      },
      {
        title: "AI海气报道",
        link: "https://mp.weixin.qq.com/s/L2W7QJb7DCIp__q4kV0c2A",
      },
      {
        title: "ControlRun报道",
        link: "https://mp.weixin.qq.com/s/OKlrbnL_MmdIUJWZNA9_ww",
      },
      {
        title: "张嘉川的AI星球报道",
        link: "https://mp.weixin.qq.com/s/7EpGsnSvJvblw57vxLQr5g",
      },
      {
        title: "EarthAi报道",
        link: "https://mp.weixin.qq.com/s/qTTbGFBAwRXFLpnL6UFNBQ",
      },
    ],
    codeLink: "https://github.com/GaryYang77/Physics-embedded-Neural-Spectral-Wave-Model",
  },
  {
    id: "huang-2026-grl",
    authors: "黄南翔，何江南，卢文芳*，Jo Young-Heon",
    authorsEn: "Huang, N., He, J., Lu, W.*, & Jo, Y.-H.",
    year: 2026,
    title: "Achieve Medium-Range SST Forecast by Rolling 1-Day Deep Learning",
    journal: "Geophysical Research Letters",
    volume: "53",
    issue: "18",
    pages: "e2026GL123584",
    doi: "10.1029/2026GL123584",
    doiLink: "https://doi.org/10.1029/2026GL123584",
    isFirstAuthor: false,
    isCorrespondingAuthor: true,
    firstAuthorId: "huang-nanxiang",
    quartile: "Q1",
    isCasZone2Above: true,
    impactFactor: 4.6,
    keywords: ["海表温度", "中期预报", "滚动训练", "多步训练", "Earthformer", "自回归预报"],
    keywordsEn: ["sea surface temperature", "medium-range forecast", "rolling training", "multistep training", "Earthformer", "autoregressive forecast"],
    highlights: [
      "提出滚动训练与多步训练，在 Earthformer 中实现逐日滚动的中期海表温度预报",
      "固定 1 日滚动推断，消除传统 Seq2Seq 的时间不连续与预报歧义",
      "以 OISST 训练、独立 Argo 现场观测检验，15 天以上预报技巧明显提高",
      "抑制季节系统性偏差，误差近似线性增长，以轻量模型衔接天气尺度与次季节变化"
    ],
    highlightsEn: [
      "Introduced rolling and multistep training so Earthformer produces a continuous 1-day rolling medium-range SST forecast",
      "A fixed 1-day rolling inference removes the temporal jumps and forecast ambiguity of conventional Seq2Seq models",
      "Trained on OISST and checked against independent Argo observations, with clear skill gains beyond 15-day leads",
      "Suppresses seasonal systematic bias and keeps quasi-linear error growth, linking synoptic variability to subseasonal evolution in a lightweight model"
    ],
    abstract: "深度学习已显著提升短期海表温度预报能力，但在中期预报中仍易出现误差累积，业务应用也较复杂。为得到轻量、时间连续的海表温度预报，本研究在 Earthformer 中引入滚动训练与多步训练两种策略，优化自回归预报。通过一致的 1 日滚动推断，该框架消除了传统序列到序列模型的时间不连续和预报歧义。优化后的 Multi-Earthformer 以 OISST 资料验证，并对照独立的 Argo 现场观测。结果表明，模式在 15 天以上预报时效的技巧明显提高，季节系统性偏差受到抑制，误差增长保持稳定、近似线性。该方法以较低计算成本，把逐日天气尺度变率与次季节至季节演变衔接起来。",
    abstractEn: "Deep learning has revolutionized short-term sea surface temperature forecasting, but often struggles with cumulative error propagation and operational complexity in medium-range predictions. This study introduces rolling training and multistep training to optimize autoregressive forecasting within an Earthformer neural network. A consistent 1-day rolling inference removes the temporal discontinuities and forecast ambiguity of traditional sequence-to-sequence models. The resulting Multi-Earthformer is validated with OISST data and independent Argo observations. It improves skill beyond 15-day lead times, suppresses seasonal systematic biases, and maintains stable, quasi-linear error growth, linking daily synoptic variability to subseasonal-to-seasonal evolution without multi-model ensembles.",
    codeLink: "https://doi.org/10.5281/zenodo.19480774",
    newsCoverage: [
      {
        title: "海院科研动态（180）公众号",
        link: "https://mp.weixin.qq.com/s/u3amdftGHHmze_lbkcjLFg"
      }
    ]
  },
  {
    id: "yang-2026-oe",
    authors: "杨光宇，卢文芳*，蒋浩宇，王栋，何江南，董昌明*，陈大可",
    authorsEn: "Yang, G., Lu, W.*, Jiang, H., Wang, D., He, J., Dong, C.*, & Chen, D.",
    year: 2026,
    title: "Hybrid numerical-AI modeling of directional wave spectra on an idealized one-dimensional nearshore slope",
    journal: "Ocean Engineering",
    volume: "366",
    pages: "127556",
    doi: "10.1016/j.oceaneng.2026.127556",
    doiLink: "https://doi.org/10.1016/j.oceaneng.2026.127556",
    isFirstAuthor: false,
    isCorrespondingAuthor: true,
    firstAuthorId: "yang-guangyu",
    quartile: "Q1",
    isCasZone2Above: true,
    impactFactor: 5.5,
    keywords: ["神经海浪模式", "混合模式", "可微编程", "少样本学习", "近岸海浪预报", "物理嵌入神经网络"],
    keywordsEn: ["Neural wave model", "Hybrid model", "Differentiable programming", "Data-limited learning", "Nearshore wave forecasting", "Physics-embedded neural network"],
    highlights: [
      "提出可微混合框架 Neural Wave Model，耦合波谱物理核心与神经网络参数化",
      "少样本条件下仅用 bulk 波参数，有效波高误差较纯数据驱动网络降低超 84%",
      "嵌入波作用守恒方程，提升多步预报稳定性，并可用粗输入重建完整方向谱",
      "概念验证表明可微混合建模是物理约束波谱模拟的可行方向"
    ],
    highlightsEn: [
      "Proposed a fully differentiable hybrid Neural Wave Model coupling a wave-spectrum physics core with neural parameterizations",
      "In data-limited experiments using only bulk wave parameters, reduced significant wave height error by over 84% versus pure data-driven networks",
      "Embedding the wave-action balance equation improves multi-step forecast stability and enables directional-spectrum reconstruction from coarse inputs",
      "Proof-of-concept results indicate differentiable hybrid modeling as a promising path for physically constrained wave-spectrum simulation"
    ],
    dataLink: "https://doi.org/10.5281/zenodo.16533479",
    codeLink: "https://github.com/GaryYang77/NeuralWave-Mini",
    figures: [
      {
        image: "images/yang-2026-oe-figure1.png",
        caption:
          "神经波浪模型（NWM）的人工智能与数值模式混合框架。波作用量谱 Nt 经谱内/空间动力传播得到 Dt，神经网络根据状态与强迫 Ft 预测源汇项 St，时间积分得到下一时刻方向谱及有效波高、波向等 bulk 参数。",
        captionEn:
          "Hybrid AI–numerical framework of the Neural Wave Model (NWM). Wave action spectrum Nt is dynamically propagated (intra-spectral and spatial) to Dt; a neural network predicts source–sink terms St from the state and forcings Ft; time integration yields the next-step directional spectrum and bulk wave parameters.",
      },
    ],
    newsCoverage: [
      {
        title: "海院科研动态（175）公众号",
        link: "https://mp.weixin.qq.com/s/oUT3uL43K4dvXj0h9WN5Kg"
      },
      {
        title: "学院官网科研动态（175）",
        link: "https://marine.sysu.edu.cn/article/10910"
      },
      {
        title: "海洋知圈报道",
        link: "https://mp.weixin.qq.com/s/H6et6892yKizVcq7bR-TRw",
      },
    ],
  },
  {
    id: "he-2026-jms",
    authors: "何江南，姜佑捷，卢文芳*，张丽，郭东浩，肖灿博，来志刚*",
    authorsEn: "He, J., Jiang, Y., Lu, W.*, Zhang, L., Guo, D., Xiao, C., & Lai, Z.*",
    year: 2026,
    title: "Climate projection of near-future water quality in a typical estuary system based on an explainable machine learning method",
    journal: "Journal of Marine Systems",
    volume: "257",
    pages: "104278",
    doi: "10.1016/j.jmarsys.2026.104278",
    doiLink: "https://doi.org/10.1016/j.jmarsys.2026.104278",
    isFirstAuthor: false,
    isCorrespondingAuthor: true,
    firstAuthorId: "he-jiangnan",
    quartile: "Q2",
    isCasZone2Above: false,
    impactFactor: 2.5,
    keywords: ["水质", "珠江口", "多源数据", "迁移学习", "模型可解释性"],
    keywordsEn: ["Water quality", "Pearl River Estuary", "Multiple source data", "Transfer learning", "Model interpretation"],
    highlights: [
      "构建可解释机器学习框架，预测珠江口近未来水质与优良水质覆盖率 Aq",
      "采用数值模式预训练 + 现场观测微调的迁移学习，IN/RP 预测精度达 86.8%/80.76%",
      "结合气候降尺度预估，2023–2029 年 Aq 总体改善后于 2030 回落",
      "用 SHAP 解析关键驱动因子，支撑分区差异化的河口环境管理"
    ],
    highlightsEn: [
      "Developed an explainable ML framework to project near-future water quality and good-quality coverage (Aq) in the Pearl River Estuary",
      "Transfer learning with numerical pre-training and in-situ fine-tuning achieved 86.8%/80.76% accuracy for IN/RP prediction",
      "Climate downscaling projects Aq improvement from 2023 to 2029, followed by a decline in 2030",
      "SHAP analysis identifies key drivers and supports spatially differentiated estuarine management"
    ],
    dataLink: "https://doi.org/10.5281/zenodo.15671291",
    codeLink: "https://doi.org/10.5281/zenodo.15671291"
  },
  {
    id: "wang-2026-grs",
    authors: "王天浩，卢文芳，李忠平，余小龙，商少凌，林供",
    authorsEn: "Wang, T., Lu, W., Lee, Z., Yu, X., Shang, S., & Lin, G.",
    year: 2026,
    title: "Reconstructing remote sensing reflectance from MODIS-Aqua for enhanced ocean color applications",
    journal: "GIScience & Remote Sensing",
    volume: "63",
    issue: "1",
    pages: "2681367",
    doi: "10.1080/15481603.2026.2681367",
    doiLink: "https://doi.org/10.1080/15481603.2026.2681367",
    pdfLink: "https://www.tandfonline.com/doi/pdf/10.1080/15481603.2026.2681367",
    isFirstAuthor: true,
    isCorrespondingAuthor: false,
    firstAuthorId: "wang-tianhao",
    quartile: "Q1",
    abstract: "卫星海洋水色产品常因云污染、太阳耀斑和传感器限制而存在大量数据缺失，制约了长期环境监测。本研究采用离散余弦变换惩罚最小二乘法（DCT-PLS），对2010–2020年南海MODIS-Aqua逐日遥感反射率（Rrs）进行光谱一致的重建。重建Rrs与现场观测高度吻合（多数波段R²>0.70），有效卫星–现场匹配点增加四倍以上。由重建Rrs反演的叶绿素a精度优于直接重建叶绿素a（MAPD由49.1%降至36.4%），并提升了数据稀疏海域的长期趋势检测能力。结果表明，重建无缺失Rrs数据集不仅弥补数据损失，还可支撑一致的下游生物光学产品生成。",
    abstractEn: "Satellite-derived ocean color products are frequently affected by substantial data gaps due to cloud contamination, sun glint, and sensor-related limitations, posing a major challenge for long-term environmental monitoring. To address this, most existing gap-filling efforts have focused on reconstructing inverted variables including chlorophyll-a concentration (CHL) and sea surface temperature. However, this practice is limited by the inflexibility of reconstructing each variable separately. Since CHL and other bio-optical variables are derived from the remote sensing reflectance (Rrs) spectrum, reconstructing Rrs offers a more general solution. In this study, we propose a spectrally-consistent reconstruction of Rrs using the Discrete Cosine Transform with Penalized Least Squares (DCT-PLS) method, applied to MODIS-Aqua daily data over the South China Sea (SCS) for the period of 2010–2020. The reconstructed Rrs dataset shows high agreement with in-situ measurements (R2 > 0.70 for most bands) and expands the number of valid satellite–in-situ matchups by more than four times, especially in persistently cloudy offshore areas. Compared with direct CHL reconstruction (RMSD = 0.63, MAPD = 49.1%), CHL retrieved from reconstructed Rrs shows improved accuracy (RMSD = 0.50, MAPD = 36.4%) based on validation with more than 400 in-situ samples. The reconstructed Rrs also enhances long-term trend detectability and signal-to-noise ratios in data-sparse regions. Furthermore, derived bio-optical parameters (e.g. phytoplankton absorption, detrital and gelbstoff absorption, and diffuse attenuation coefficients) exhibit consistent trends, reinforcing the reliability of the reconstructed Rrs. Our results demonstrate that reconstructing gap-free Rrs datasets not only address data loss but also support the generation of consistent downstream products, enabling reliable long-term monitoring in data-sparse marine environments.",
    keywords: ["遥感反射率", "数据重建", "DCT-PLS", "MODIS", "南海", "海洋水色"],
    keywordsEn: ["remote sensing reflectance", "gap-filling", "DCT-PLS", "MODIS", "South China Sea", "ocean color"],
    highlights: [
      "提出基于DCT-PLS的MODIS-Aqua Rrs光谱一致重建方法",
      "有效卫星–现场匹配点增加四倍以上，尤其改善持续多云近海区域的数据覆盖",
      "由重建Rrs反演叶绿素a的精度优于直接重建叶绿素a",
      "重建Rrs可支撑多种生物光学参数的一致反演与长期趋势分析"
    ],
    highlightsEn: [
      "Proposed a spectrally-consistent DCT-PLS reconstruction method for MODIS-Aqua Rrs",
      "Expanded valid satellite–in-situ matchups by more than four times, especially in persistently cloudy offshore areas",
      "CHL retrieved from reconstructed Rrs outperformed direct CHL reconstruction",
      "Reconstructed Rrs supports consistent retrieval of bio-optical parameters and long-term trend analysis"
    ],
    dataLink: "https://doi.org/10.5281/zenodo.18084640"
  },
  {
    id: "he-2026-olar",
    authors: "何江南，卢文芳*，刘勇，杨光宇，Jo Young-Heon，来志刚",
    authorsEn: "He, J., Lu, W.*, Liu, Y., Yang, G., Jo, Y.-H., & Lai, Z.",
    year: 2026,
    title: "Accurate Sea Level Anomaly Forecast over North Pacific with Improved AI Training Strategies",
    journal: "Ocean-Land-Atmosphere Research",
    volume: "5",
    pages: "Article 0128",
    doi: "10.34133/olar.0128",
    doiLink: "https://doi.org/10.34133/olar.0128",
    isFirstAuthor: false,
    isCorrespondingAuthor: true,
    firstAuthorId: "he-jiangnan",
    quartile: "Q1",
    isCasZone2Above: false,
    abstract: "及时准确的海平面异常（SLA）预报对于监测海洋环境和指导海岸管理至关重要。利用多卫星高度计产品可以有效满足这些预报需求。本研究报告了一个基于人工智能的SLA预报模型，专门针对北太平洋，使用高度计产品和先前应用的基于Transformer的网络（即Earthformer）来实现短期（<7天）和中长期（7至30天）预报。在基线性能的基础上，当考虑优化的训练策略时，中长期预测精度可以显著提高。两种创新的训练策略包括：将预测目标改为SLA时间趋势（以解决SLA的缓慢变化），以及通过滚动和多步训练来弥合训练-预报差距（仅训练下一天，而预报更长时间范围）。因此，正式训练的模型Multistep-Earthformer超越了持续性预报（在1至30个预测提前期的测试中，均方根误差降低21%至58%）和最先进的数值产品GLO12v4（在1至10个预测提前期的预报中，均方根误差降低10%至77%）。结果突出了Multistep-Earthformer在提供准确的短期至中长期SLA预报方面的强大能力。此外，采用的两种训练策略是模型无关的，具有增强各种地球科学预测任务的潜力。",
    abstractEn: "Timely and accurate sea level anomaly (SLA) forecasts are essential for monitoring the ocean environment and guiding coastal management. Utilizing multi-satellite altimetry products is effective for meeting these forecast demands. Here, we report an artificial intelligence-based SLA forecast model tailored for the North Pacific Ocean using altimetry products and a previously applied transformer-based network (i.e., Earthformer) to achieve short-range (<7d) and medium-range (7 to 30 d) forecasts. Building upon the high baseline performance, when optimized training strategies are considered, medium-range prediction accuracy can be markedly improved. The 2 innovative training strategies include changing the prediction target to the SLA temporal tendency (to address the slow variation of the SLA) and bridging the training-forecast gap (training only for the next day, while forecasting for longer horizons) through rolling and multi-step training. Consequently, the formally trained model Multistep-Earthformer surpassed the persistence forecast (21% to 58% root mean square error reduction in the test over 1 to 30 prediction lead days) and state-of-the-art numerical product GLO12v4 (10% to 77% root mean square error reduction in the forecast over 1 to 10 prediction lead days). The results highlight the strong capability of Multistep-Earthformer in delivering accurate short- to medium-range SLA forecasts. Moreover, the 2 training strategies employed are model-agnostic and hold potential for enhancing various geoscientific prediction tasks.",
    keywords: ["sea level anomaly", "forecast", "Earthformer", "North Pacific", "AI training strategies", "transformer", "deep learning"],
    highlights: [
      "提出了基于Earthformer架构的SLA预报模型，实现短期和中长期预报",
      "创新性地采用两种训练策略显著提升中长期预报精度",
      "Multistep-Earthformer在测试中超越持续性预报21%-58%，在预报中超越GLO12v4产品10%-77%",
      "训练策略具有模型无关性，可应用于其他地球科学预测任务"
    ],
    highlightsEn: [
      "Proposed an SLA forecast model based on Earthformer architecture for short- and medium-range forecasts",
      "Innovatively employed two training strategies to significantly improve medium-range forecast accuracy",
      "Multistep-Earthformer outperformed persistence forecast by 21%-58% in tests and GLO12v4 product by 10%-77% in forecasts",
      "Training strategies are model-agnostic and applicable to other geoscientific prediction tasks"
    ],
    figures: [
      {
        image: "images/he-2026-olar-figure2.png",
        caption: "SLA预报框架示意图。(A) 数据时间线和产品类型：展示了训练数据（2006-2020）、测试数据（2021）和预报数据（2024-2025）的时间线。(B) Earthformer架构用于SLA预测：展示了从观测SLA输入到预测SLA输出的编码器-解码器结构，包括Cuboid attention机制。(C) 输入SLA和预测策略：展示了如何使用观测序列进行多步预测。(D) 训练策略：比较了常规训练、多步训练和滚动训练三种方法。",
        captionEn: "Framework for SLA forecasting. (A) Data timeline and product types: Timeline showing training data (2006-2020), test data (2021), and forecast data (2024-2025). (B) Earthformer architecture for SLA prediction: Encoder-decoder structure from observed SLA input to predicted SLA output, including Cuboid attention mechanism. (C) Input SLA and prediction strategy: How to use observed sequences for multi-step prediction. (D) Training strategies: Comparison of conventional training, multi-step training, and rolling training methods."
      }
    ],
    newsCoverage: [
      {
        title: "海院科研动态（180）公众号",
        link: "https://mp.weixin.qq.com/s/u3amdftGHHmze_lbkcjLFg"
      },
      { title: "公众号报道", link: "https://mp.weixin.qq.com/s/WAtv69cG5ugXWJJDgyHv7w" },
      { title: "EurekAlert! 科学新闻", link: "https://www.eurekalert.org/news-releases/1117961" }
    ]
  },
  {
    id: "wu-2025-essd",
    authors: "吴泽伦，卢文芳*，Alizée Roobaert，宋鲁平，严晓海，蔡卫君",
    authorsEn: "Wu, Z., Lu, W.*, Roobaert, A., Song, L., Yan, X. H., & Cai, W. J.",
    year: 2025,
    title: "A machine-learning reconstruction of sea surface pCO₂ in the North American Atlantic Coastal Ocean Margin from 1993 to 2021",
    journal: "Earth System Science Data",
    volume: "17",
    pages: "43-61",
    doi: "10.5194/essd-17-43-2025",
    doiLink: "https://doi.org/10.5194/essd-17-43-2025",
    isFirstAuthor: false,
    isCorrespondingAuthor: true,
    quartile: "Q1",
    impactFactor: 11.2,
    abstract: "海岸带海洋是重要的碳汇区域，准确估算其碳通量对于理解全球碳循环至关重要。然而，由于观测数据稀疏，海岸带海洋表层二氧化碳分压（pCO₂）的长期变化特征仍不清楚。本研究利用机器学习方法重建了北美大西洋海岸带海洋（1993-2021年）的pCO₂数据集。该数据集结合了多种环境变量（海表温度、盐度、叶绿素等）和机器学习模型，填补了观测空白，为海岸带碳循环研究提供了重要的数据支撑。重建结果显示，该区域pCO₂存在明显的季节变化和长期趋势，为理解海岸带碳循环的动态变化提供了新的认识。",
    abstractEn: "Coastal oceans are important carbon sink regions, and accurate estimation of their carbon fluxes is crucial for understanding the global carbon cycle. However, due to sparse observational data, the long-term variability of sea surface partial pressure of CO₂ (pCO₂) in coastal oceans remains unclear. This study uses machine learning methods to reconstruct a pCO₂ dataset for the North American Atlantic Coastal Ocean Margin from 1993 to 2021. The dataset combines various environmental variables (sea surface temperature, salinity, chlorophyll, etc.) with machine learning models to fill observational gaps, providing important data support for coastal carbon cycle research. The reconstruction results show significant seasonal variations and long-term trends in pCO₂ in this region, providing new insights into the dynamic changes of the coastal carbon cycle.",
    keywords: ["二氧化碳分压重建", "机器学习", "海岸带海洋", "碳循环", "北大西洋"],
    keywordsEn: ["pCO₂ reconstruction", "machine learning", "coastal ocean", "carbon cycle", "North Atlantic"],
    highlights: [
      "利用机器学习方法重建了北美大西洋海岸带海洋pCO₂数据集（1993-2021）",
      "填补了海岸带海洋pCO₂观测数据的空白，为碳循环研究提供重要数据支撑",
      "揭示了该区域pCO₂的季节变化和长期趋势特征",
      "数据集已公开发布，支持海岸带碳循环相关研究"
    ],
    highlightsEn: [
      "Reconstructed pCO₂ dataset for the North American Atlantic Coastal Ocean Margin (1993-2021) using machine learning methods",
      "Filled observational gaps in coastal ocean pCO₂ data, providing important data support for carbon cycle research",
      "Revealed seasonal variations and long-term trends in pCO₂ in this region",
      "Dataset is publicly available, supporting coastal carbon cycle research"
    ],
    dataLink: "https://doi.org/10.5281/zenodo.14038561"
  },
  {
    id: "ren-2024-po",
    authors: "任姮烨，卢文芳*，肖武鹏，朱庆，肖灿博，来志刚",
    authorsEn: "Ren, H., Lu, W.*, Xiao, W., Zhu, Q., Xiao, C., & Lai, Z.",
    year: 2024,
    title: "Intraseasonal response of marine planktonic ecosystem to summertime Madden-Julian Oscillation in the South China Sea: A model study",
    journal: "Progress in Oceanography",
    doi: "10.1016/j.pocean.2024.103251",
    doiLink: "https://doi.org/10.1016/j.pocean.2024.103251",
    isFirstAuthor: false,
    isCorrespondingAuthor: true,
    firstAuthorId: "ren-hengye",
    quartile: "Q1",
    impactFactor: 4.1,
    abstract: "本研究通过数值模拟探讨了南海海洋浮游生物生态系统对夏季Madden-Julian振荡的季节内响应机制。",
    keywords: ["Madden-Julian Oscillation", "plankton ecosystem", "South China Sea", "numerical modeling"]
  },
  {
    id: "yang-2024-stoten",
    authors: "杨光宇，王启硕，冯家成，何乐驰，李荣祖，卢文芳*，廖恩惠，来志刚",
    authorsEn: "Yang, G., Wang, Q., Feng, J., He, L., Li, R., Lu, W.*, Liao, E., Lai, Z.",
    year: 2024,
    title: "Can Three-dimensional Nitrate Structure be Reconstructed from Surface Information with Artificial Intelligence? – A Proof-of-concept Study",
    journal: "Science of The Total Environment",
    volume: "933",
    pages: "171365",
    doi: "10.1016/j.scitotenv.2024.171365",
    doiLink: "https://doi.org/10.1016/j.scitotenv.2024.171365",
    isFirstAuthor: false,
    isCorrespondingAuthor: true,
    firstAuthorId: "yang-guangyu",
    quartile: "Q1",
    impactFactor: 9.8,
    abstract: "海洋营养盐（如硝酸盐）的垂直分布结构对于理解海洋生物地球化学循环和生态系统动态至关重要。然而，传统的观测方法成本高昂且空间覆盖有限，难以获得大范围的三维营养盐分布。本研究探索了利用人工智能方法从海面信息重建海洋三维硝酸盐结构的可行性。通过结合海表温度、盐度、叶绿素等遥感观测数据和机器学习模型，本研究证明了从海面信息推断次表层硝酸盐垂直分布的可能性。这一概念验证研究为海洋营养盐观测提供了新的技术途径，有望降低观测成本并提高空间覆盖范围。",
    abstractEn: "The vertical distribution structure of ocean nutrients (such as nitrate) is crucial for understanding marine biogeochemical cycles and ecosystem dynamics. However, traditional observation methods are costly and have limited spatial coverage, making it difficult to obtain large-scale three-dimensional nutrient distributions. This study explores the feasibility of reconstructing three-dimensional nitrate structures in the ocean from surface information using artificial intelligence methods. By combining remote sensing observations such as sea surface temperature, salinity, and chlorophyll with machine learning models, this study demonstrates the possibility of inferring subsurface nitrate vertical distributions from surface information. This proof-of-concept study provides a new technical approach for ocean nutrient observations, potentially reducing observation costs and improving spatial coverage.",
    keywords: ["硝酸盐重建", "人工智能", "海洋营养盐", "遥感", "三维结构"],
    keywordsEn: ["nitrate reconstruction", "artificial intelligence", "ocean nutrients", "remote sensing", "three-dimensional structure"],
    highlights: [
      "探索了利用人工智能从海面信息重建海洋三维硝酸盐结构的可行性",
      "为海洋营养盐观测提供了新的技术途径，有望降低观测成本并提高空间覆盖",
      "本文第一作者为本科生，体现了本科生科研创新能力",
      "研究得到中大海洋科学学院和中大教务部报道"
    ],
    highlightsEn: [
      "Explored the feasibility of reconstructing three-dimensional nitrate structures in the ocean from surface information using artificial intelligence",
      "Provided a new technical approach for ocean nutrient observations, potentially reducing observation costs and improving spatial coverage",
      "First author is an undergraduate student, demonstrating undergraduate research innovation capability",
      "Research was reported by Sun Yat-sen University School of Marine Sciences and Academic Affairs Office"
    ],
    newsCoverage: [
      { title: "中大海洋科学学院报道", link: "https://marine.sysu.edu.cn/article/9954" },
      { title: "中大教务部报道", link: "" }
    ]
  },
  {
    id: "liu-2024-om",
    authors: "刘勇，卢文芳*，王栋，来志刚，应超，韩莹，王智峰，董昌明",
    authorsEn: "Liu, Y., Lu, W.*, Wang, D., Lai, Z., Ying, C., Han, Y., Wang, Z., & Dong, C.",
    year: 2024,
    title: "Spatiotemporal wave forecast with transformer-based network: A case study for the northwestern Pacific Ocean",
    journal: "Ocean Modelling",
    doi: "10.1016/j.ocemod.2024.102323",
    doiLink: "https://doi.org/10.1016/j.ocemod.2024.102323",
    isFirstAuthor: false,
    isCorrespondingAuthor: true,
    quartile: "Q1",
    impactFactor: 3.5,
    abstract: "本研究基于Transformer神经网络开发了西北太平洋海浪时空预报模型，为海浪预报提供了新的技术方法。",
    keywords: ["wave forecast", "transformer", "deep learning", "North Pacific", "ocean modeling"]
  },
  {
    id: "wang-2022-aos",
    authors: "王天浩，孙玉，苏华，卢文芳*",
    authorsEn: "Wang, T., Sun, Y., Su, H., & Lu, W.*",
    year: 2022,
    title: "Declined trends of chlorophyll-a in the South China Sea over 2005-2019 from remote sensing reconstruction",
    journal: "Acta Oceanologica Sinica",
    doi: "10.1007/s13131-022-2097-y",
    doiLink: "http://www.aosocean.com/article/doi/10.1007/s13131-022-2097-y",
    isFirstAuthor: false,
    isCorrespondingAuthor: true,
    firstAuthorId: "wang-tianhao",
    quartile: "Q2",
    isCasZone2Above: false,
    impactFactor: 1.8,
    abstract: "本研究基于遥感重建数据分析了南海叶绿素a的长期变化趋势，发现2005-2019年间呈现下降趋势。",
    keywords: ["chlorophyll-a", "South China Sea", "remote sensing", "long-term trend"]
  },
  {
    id: "lu-2022-rs-bloom",
    authors: "卢文芳，高心雨，吴泽伦，王天浩，林少文，肖灿博，来志刚*",
    authorsEn: "Lu, W., Gao, X., Wu, Z., Wang, T., Lin, S., Xiao, C., & Lai, Z.*",
    year: 2022,
    title: "Framework to Extract Extreme Phytoplankton Bloom Events with Remote Sensing Datasets: A Case Study",
    journal: "Remote Sensing",
    volume: "14",
    issue: "15",
    pages: "3557",
    doi: "10.3390/rs14153557",
    doiLink: "https://www.mdpi.com/2072-4292/14/15/3557",
    isFirstAuthor: true,
    isCorrespondingAuthor: false,
    quartile: "Q1",
    impactFactor: 5.349,
    abstract: "本研究首次构建了海洋藻华事件系统性提取分析的技术框架，为认识全球变化下的多种极端海洋事件提供了技术方法和认识基础。",
    keywords: ["phytoplankton bloom", "remote sensing", "extreme events", "extraction framework"],
    highlights: ["首次应用于藻华事件分析的技术方法框架"],
    newsCoverage: [
      { title: "中山大学海洋科学学院报道", link: "https://marine.sysu.edu.cn/article/9192" },
      { title: "南方海洋实验室报道", link: "https://sml-zhuhai.cn/info/307.html" }
    ]
  },
  {
    id: "lu-2022-jgr",
    authors: "卢文芳，王建，江毓武，陈佐旗，吴文挺，刘勇*",
    authorsEn: "Lu, W., Wang, J., Jiang, Y., Chen, Z., Wu, W., & Liu, Y.*",
    year: 2022,
    title: "Data-Driven Method with Numerical Model: A Combining Framework for Predicting Subtropical River Plumes",
    journal: "Journal of Geophysical Research: Oceans",
    doi: "10.1029/2021JC017925",
    doiLink: "https://doi.org/10.1029/2021JC017925",
    isFirstAuthor: true,
    isCorrespondingAuthor: false,
    quartile: "Q1",
    impactFactor: 3.4,
    abstract: "本研究提出了数据驱动方法与数值模型相结合的亚热带河流羽流预测框架。",
    keywords: ["river plume", "data-driven", "numerical model", "machine learning", "coastal ocean"]
  },
  {
    id: "yu-2022-rs-sar",
    authors: "Yu, P., Xu, W., Zhong, X., Johannessen, J. A., Yan, X.-H., Geng, X., He, Y., & Lu, W.*",
    year: 2022,
    title: "A Neural Network Method for Retrieving Sea Surface Wind Speed for C-Band SAR",
    journal: "Remote Sensing",
    volume: "14",
    issue: "9",
    pages: "2269",
    doi: "10.3390/rs14092269",
    doiLink: "https://doi.org/10.3390/rs14092269",
    isFirstAuthor: false,
    isCorrespondingAuthor: true,
    quartile: "Q1",
    impactFactor: 5.349,
    abstract: "本研究提出了基于神经网络从C波段SAR数据反演海面风速的方法。",
    keywords: ["SAR", "wind speed", "neural network", "remote sensing", "C-band"]
  },
  {
    id: "su-2021-rse",
    authors: "苏华，张天一，林梦婧，卢文芳*，严晓海*",
    authorsEn: "Su, H., Zhang, T., Lin, M., Lu, W.*, & Yan, X.H.*",
    year: 2021,
    title: "Predicting Subsurface Thermohaline Structure from Remote Sensing Data Based on Long Short-Term Memory Neural Networks",
    journal: "Remote Sensing of Environment",
    doi: "10.1016/j.rse.2021.112465",
    doiLink: "https://doi.org/10.1016/j.rse.2021.112465",
    isFirstAuthor: false,
    isCorrespondingAuthor: true,
    quartile: "Q1",
    impactFactor: 9.085,
    abstract: "本研究基于长短期记忆神经网络（LSTM）从遥感数据预测海洋次表层温盐结构。",
    abstractEn: "This study predicts subsurface thermohaline structure from remote sensing data based on Long Short-Term Memory (LSTM) neural networks.",
    keywords: ["次表层温度", "盐度", "LSTM", "神经网络", "遥感"],
    keywordsEn: ["subsurface temperature", "salinity", "LSTM", "neural network", "remote sensing"],
    highlights: ["本文章得到IPCC第六次评估报告的引用"],
    highlightsEn: ["This article was cited in the IPCC Sixth Assessment Report"],
    dataLink: "https://www.scidb.cn/en/detail?dataSetId=636322132f92407b84dda14821c18329"
  },
  {
    id: "wang-2021-tgrs",
    authors: "王天浩，于鹏，吴泽伦，卢文芳*，柳欣，李芊，黄邦钦",
    authorsEn: "Wang, T., Yu, P., Wu, Z.L., Lu, W.*, Liu, X., Li, Q., & Huang, B.",
    year: 2021,
    title: "Revisiting the Intraseasonal Variability of Chlorophyll-a in the Adjacent Luzon Strait With a New Gap-Filled Remote Sensing Data Set",
    journal: "IEEE Transactions on Geoscience and Remote Sensing",
    volume: "60",
    pages: "1-11",
    doi: "10.1109/tgrs.2021.3067646",
    doiLink: "https://doi.org/10.1109/tgrs.2021.3067646",
    isFirstAuthor: false,
    isCorrespondingAuthor: true,
    firstAuthorId: "wang-tianhao",
    quartile: "Q1",
    impactFactor: 5.858,
    abstract: "本研究利用新的填补缺失遥感数据集重新审视了吕宋海峡邻近海域叶绿素a的季节内变化。",
    abstractEn: "This study revisits the intraseasonal variability of chlorophyll-a in the adjacent Luzon Strait with a new gap-filled remote sensing data set.",
    keywords: ["叶绿素a", "吕宋海峡", "季节内变化", "数据填补", "遥感"],
    keywordsEn: ["chlorophyll-a", "Luzon Strait", "intrasseasonal variability", "gap-filling", "remote sensing"],
    dataLink: "https://www.scidb.cn/en/detail?dataSetId=1387ffe83af54f0fb574d60e97b206b2",
    codeLink: "https://github.com/Yotill/SCS_CHL_2005-2019",
    newsCoverage: [
      { title: "广东省海洋遥感重点实验室新闻", link: "https://mp.weixin.qq.com/s/LKrqYa7zDSSB2mCOZIzvpA" },
      { title: "福州大学数研院新闻", link: "http://adcfj.cn/sirc/adc_door/project/ResearchProgressItem?id=12" }
    ]
  },
  {
    id: "ding-2021-ae",
    authors: "丁宇，陈佐旗，卢文芳*，王小钦*",
    authorsEn: "Ding, Y., Chen, Z., Lu, W.*, & Wang, X.*",
    year: 2021,
    title: "A CatBoost approach with wavelet decomposition to improve satellite-derived high-resolution PM2.5 estimates in Beijing-Tianjin-Hebei",
    journal: "Atmospheric Environment",
    doi: "10.1016/j.atmosenv.2021.118212",
    doiLink: "https://doi.org/10.1016/j.atmosenv.2021.118212",
    isFirstAuthor: false,
    isCorrespondingAuthor: true,
    quartile: "Q2",
    impactFactor: 4.039,
    abstract: "本研究提出了结合CatBoost算法和小波分解的PM2.5遥感估算方法，应用于京津冀地区。",
    abstractEn: "This study proposes a CatBoost approach with wavelet decomposition to improve satellite-derived high-resolution PM2.5 estimates in Beijing-Tianjin-Hebei region.",
    keywords: ["PM2.5", "CatBoost", "小波分解", "空气质量", "遥感"],
    keywordsEn: ["PM2.5", "CatBoost", "wavelet decomposition", "air quality", "remote sensing"]
  },
  {
    id: "su-2020-rs-open",
    authors: "苏华，张浩杰，耿旭朴，秦天，卢文芳*，严晓海",
    authorsEn: "Su, H., Zhang, H., Geng, X., Qin, T., Lu, W.*, & Yan, X-H.",
    year: 2020,
    title: "OPEN: A New Estimation of Global Ocean Heat Content for Upper 2000 Meters from Remote Sensing Data",
    journal: "Remote Sensing",
    doi: "10.3390/rs12142294",
    doiLink: "https://www.mdpi.com/2072-4292/12/14/2294",
    isFirstAuthor: false,
    isCorrespondingAuthor: true,
    quartile: "Q1",
    impactFactor: 4.509,
    abstract: "本研究提出了OPEN（Ocean Projection and Extension Neural network）方法，利用遥感数据估算全球海洋0-2000米热含量。",
    abstractEn: "This study proposes OPEN (Ocean Projection and Extension Neural network) method to estimate global ocean heat content for upper 2000 meters from remote sensing data.",
    keywords: ["海洋热含量", "神经网络", "遥感", "气候变化", "OPEN"],
    keywordsEn: ["ocean heat content", "neural network", "remote sensing", "climate change", "OPEN"],
    highlights: ["本文章得到IPCC第六次评估报告的引用，并在图2.26作为其中一套全球海洋热含量数据集", "得到《地球大数据支撑联合国可持续发展目标报告》的采纳"],
    highlightsEn: ["This article was cited in the IPCC Sixth Assessment Report and included as one of the global ocean heat content datasets in Figure 2.26", "Adopted in the 'Big Earth Data in Support of the Sustainable Development Goals' report"],
    newsCoverage: [
      { title: "福州大学新闻网", link: "https://news.fzu.edu.cn/info/1011/1863.htm" }
    ],
    dataLink: "https://www.scidb.cn/en/detail?dataSetId=8f8a64729f2b44229052dfdf20fcbbe3",
    codeLink: "https://github.com/scenty/OPEN-OHC",
    pdfLink: "https://www.mdpi.com/2072-4292/12/14/2294/pdf"
  },
  {
    id: "lu-2019-rse",
    authors: "卢文芳，苏华，杨欣，严晓海",
    authorsEn: "Lu, W., Su, H., Yang, X., & Yan, X.H.",
    year: 2019,
    title: "Subsurface temperature estimation from remote sensing data using a clustering-neural network method",
    journal: "Remote Sensing of Environment",
    volume: "229",
    pages: "213-222",
    doi: "10.1016/j.rse.2019.04.009",
    doiLink: "https://doi.org/10.1016/j.rse.2019.04.009",
    isFirstAuthor: true,
    isCorrespondingAuthor: true,
    quartile: "Q1",
    impactFactor: 9.085,
    abstract: "本研究提出了结合聚类分析和神经网络的次表层温度估算方法。",
    abstractEn: "This study proposes a clustering-neural network method for subsurface temperature estimation from remote sensing data.",
    keywords: ["次表层温度", "聚类分析", "神经网络", "遥感"],
    keywordsEn: ["subsurface temperature", "clustering", "neural network", "remote sensing"],
    newsCoverage: [
      { title: "福州大学新闻网", link: "https://news.fzu.edu.cn/info/1011/4413.htm" },
      { title: "厦门大学国家重点实验室新闻", link: "https://mel.xmu.edu.cn/supervisefile.asp?id=881" }
    ]
  },
  {
    id: "lu-2018-sces",
    authors: "卢文芳，罗亚威，严晓海，江毓武*",
    authorsEn: "Lu, W., Luo, Y-W., Yan, X., & Jiang, Y.*",
    year: 2018,
    title: "Modeling the Contribution of the Microbial Carbon Pump to Carbon Sequestration in the South China Sea",
    journal: "Science China Earth Sciences",
    volume: "61",
    pages: "1594-1604",
    doi: "10.1007/s11430-017-9180-y",
    doiLink: "https://doi.org/10.1007/s11430-017-9180-y",
    isFirstAuthor: true,
    isCorrespondingAuthor: true,
    quartile: "Q2",
    impactFactor: 3.242,
    abstract: "本研究模拟了微型生物碳泵对南海碳储量的贡献。",
    abstractEn: "This study models the contribution of the Microbial Carbon Pump to carbon sequestration in the South China Sea.",
    keywords: ["微型生物碳泵", "碳储量", "南海", "生物地球化学模拟"],
    keywordsEn: ["microbial carbon pump", "carbon sequestration", "South China Sea", "biogeochemical modeling"],
    newsCoverage: [
      { title: "Science旗下媒体EurekAlert报道", link: "https://www.eurekalert.org/pub_releases_ml/2018-09/scp-5090318.php" }
    ]
  },
  {
    id: "lu-2018-os",
    authors: "卢文芳，Oey, L-Y.，廖恩惠，庄伟，严晓海，江毓武",
    authorsEn: "Lu, W., Oey, L-Y., Liao, E., Zhuang, W., Yan, X.H., & Jiang, Y.*",
    year: 2018,
    title: "Physical modulation to the biological productivity in the summer Vietnam upwelling system",
    journal: "Ocean Science",
    volume: "14",
    pages: "1303-1320",
    doi: "10.5194/os-14-1303-2018",
    doiLink: "https://doi.org/10.5194/os-14-1303-2018",
    isFirstAuthor: true,
    isCorrespondingAuthor: true,
    quartile: "Q2",
    isCasZone2Above: false,
    impactFactor: 4.0,
    abstract: "本研究探讨了夏季越南上升流系统中物理过程对生物生产力的调控作用。",
    abstractEn: "This study investigates the physical modulation to the biological productivity in the summer Vietnam upwelling system.",
    keywords: ["越南上升流", "生物生产力", "物理-生物耦合", "海洋模拟"],
    keywordsEn: ["Vietnam upwelling", "biological productivity", "physical-biological coupling", "ocean modeling"]
  },
  {
    id: "lu-2017-od",
    authors: "卢文芳，严晓海，韩璐，江毓武*",
    authorsEn: "Lu, W., Yan, X-H., Han, L., & Jiang, Y.*",
    year: 2017,
    title: "One-dimensional ocean model with three types of vertical velocities: a case study in the South China Sea",
    journal: "Ocean Dynamics",
    volume: "67",
    pages: "253-262",
    doi: "10.1007/s10236-016-1029-9",
    doiLink: "https://doi.org/10.1007/s10236-016-1029-9",
    isFirstAuthor: true,
    isCorrespondingAuthor: true,
    quartile: "Q2",
    isCasZone2Above: false,
    impactFactor: 2.5,
    abstract: "本研究开发了包含三种垂直速度的一维海洋模型，并在南海进行了案例研究。",
    abstractEn: "This study develops a one-dimensional ocean model with three types of vertical velocities and conducts a case study in the South China Sea.",
    keywords: ["一维模型", "垂直速度", "南海", "海洋动力学"],
    keywordsEn: ["one-dimensional model", "vertical velocity", "South China Sea", "ocean dynamics"]
  },
  {
    id: "lu-2015-jgr",
    authors: "卢文芳，严晓海，江毓武*",
    authorsEn: "Lu, W., Yan, X-H., & Jiang, Y.*",
    year: 2015,
    title: "Winter bloom and associated upwelling northwest of the Luzon Island: A coupled physical-biological modeling approach",
    journal: "Journal of Geophysical Research: Oceans",
    volume: "120",
    issue: "1",
    pages: "533-546",
    doi: "10.1002/2014JC010218",
    doiLink: "https://doi.org/10.1002/2014JC010218",
    isFirstAuthor: true,
    isCorrespondingAuthor: true,
    quartile: "Q1",
    impactFactor: 3.559,
    abstract: "本研究采用物理-生物耦合模型方法研究了吕宋岛西北部冬季藻华及相关上升流现象。",
    abstractEn: "This study investigates the winter bloom and associated upwelling northwest of the Luzon Island using a coupled physical-biological modeling approach.",
    keywords: ["冬季藻华", "上升流", "吕宋岛", "耦合模拟", "浮游植物"],
    keywordsEn: ["winter bloom", "upwelling", "Luzon Island", "coupled modeling", "phytoplankton"]
  },
  {
    id: "lu-2013-eacfm",
    authors: "卢文芳，江毓武*，林间",
    authorsEn: "Lu, W., Jiang, Y.*, & Lin, J.",
    year: 2013,
    title: "Modeling Propagation of 2011 Honshu Tsunami",
    journal: "Engineering Applications of Computational Fluid Mechanics",
    volume: "7",
    issue: "4",
    pages: "507-518",
    doi: "10.1080/19942060.2013.11015489",
    doiLink: "https://doi.org/10.1080/19942060.2013.11015489",
    isFirstAuthor: true,
    isCorrespondingAuthor: true,
    quartile: "Q1",
    impactFactor: 5.800,
    abstract: "本研究模拟了2011年日本本州海啸的传播过程。",
    abstractEn: "This study models the propagation of the 2011 Honshu Tsunami.",
    keywords: ["海啸", "数值模拟", "本州", "计算流体力学", "自然灾害"],
    keywordsEn: ["tsunami", "numerical modeling", "Honshu", "CFD", "natural disaster"]
  }
];

// 按年份分组
export const publicationsByYear = publications.reduce((acc, pub) => {
  if (!acc[pub.year]) {
    acc[pub.year] = [];
  }
  acc[pub.year].push(pub);
  return acc;
}, {} as Record<number, Publication[]>);

// 获取最新论文
export const getLatestPublications = (count: number = 5) => {
  return [...publications].sort((a, b) => b.year - a.year).slice(0, count);
};

// 获取第一作者论文
export const getFirstAuthorPublications = () => {
  return publications.filter(pub => pub.isFirstAuthor);
};

// 获取通讯作者论文（基于作者字段中的星号标记，共同通讯只算一次）
export const getCorrespondingAuthorPublications = () => {
  return publications.filter(pub => {
    const authors = pub.authors || '';
    const authorsEn = pub.authorsEn || '';
    // 检查中文或英文作者字段中是否包含星号标记
    return authors.includes('卢文芳*') || authors.includes('Lu, W.*') || authorsEn.includes('Lu, W.*');
  });
};

// 判断是否为通讯作者（基于作者字段中的星号标记）
const isCorrespondingAuthorByMark = (pub: Publication) => {
  const authors = pub.authors || '';
  const authorsEn = pub.authorsEn || '';
  // 检查中文或英文作者字段中是否包含星号标记
  return authors.includes('卢文芳*') || authors.includes('Lu, W.*') || authorsEn.includes('Lu, W.*');
};

// 获取第一/通讯作者论文总数（去重）
export const getFirstOrCorrespondingAuthorPublications = () => {
  return publications.filter(pub => pub.isFirstAuthor || isCorrespondingAuthorByMark(pub));
};

// 获取中科院二区以上论文（第一/通讯作者）
export const getQ2AbovePublications = () => {
  return getFirstOrCorrespondingAuthorPublications().filter(pub => {
    if (pub.isCasZone2Above !== undefined) return pub.isCasZone2Above;
    return pub.quartile === 'Q1' || pub.quartile === 'Q2';
  });
};

// 根据ID获取论文
export const getPublicationById = (id: string): Publication | undefined => {
  return publications.find(pub => pub.id === id);
};

export default publications;
