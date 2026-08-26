import { Link } from "react-router";
import {
  GridIcon,
  TargetIcon,
  ActivityIcon,
  CpuIcon,
  BookOpenIcon,
  ChevronRightIcon,
  ConstructionIcon,
  RulerIcon,
  CrosshairIcon,
  LayersIcon,
  ZapIcon,
} from "../components/icons";
import { Latex } from "../components/latex";

interface FeatureCard {
  id: string;
  dwgCode: string;
  title: string;
  category: string;
  practicalApp: string;
  latexFormula: string;
  description: string;
  to: string;
  icon: typeof GridIcon;
  engineeringTags: string[];
  status: string;
  specVersion: string;
}

const MODULES: FeatureCard[] = [
  {
    id: "gridworld",
    dwgCode: "DWG-RL-01",
    title: "GridWorld 網格世界",
    category: "Discrete State Space / Tabular RL",
    practicalApp: "🎯 務實應用：智慧倉儲無人搬運車 (AGV) 最優路徑規劃、晶圓廠無人機低空避障、印刷電路板 (PCB) 導線拓撲尋優。",
    latexFormula: "Q(s, a) \\leftarrow Q(s, a) + \\alpha \\left[ R + \\gamma \\max_{a'} Q(s', a') - Q(s, a) \\right]",
    description: "經典離散狀態空間實作。直觀可視化 Policy Iteration、Value Iteration、Q-Learning 及 SARSA 價值熱力圖與最優策略箭頭演化。",
    to: "/playground/gridworld",
    icon: GridIcon,
    engineeringTags: ["Q-Learning", "SARSA", "Dynamic Programming", "Heatmap Matrix"],
    status: "PROTOTYPING",
    specVersion: "SPEC-1.0",
  },
  {
    id: "bandit",
    dwgCode: "DWG-RL-02",
    title: "Multi-Armed Bandit 多臂老虎機",
    category: "Exploration vs Exploitation",
    practicalApp: "🎯 務實應用：大型電商推薦系統 A/B 測試動態流量切換、廣告點擊率 (CTR) 探索、高頻量化訂單最優執行。",
    latexFormula: "a_t = \\arg\\max_{a} \\left[ \\hat{Q}(a) + c \\sqrt{\\frac{\\ln t}{N_t(a)}} \\right]",
    description: "探索與利用平衡之經典工程問題，包含 ε-Greedy、UCB1 與 Thompson 貝氏抽樣累積後悔值 (Cumulative Regret) 橫向對比。",
    to: "/playground/bandit",
    icon: TargetIcon,
    engineeringTags: ["ε-Greedy", "UCB1", "Thompson Sampling", "Regret Bound"],
    status: "PROTOTYPING",
    specVersion: "SPEC-1.0",
  },
  {
    id: "cartpole",
    dwgCode: "DWG-RL-03",
    title: "CartPole 倒立擺小車",
    category: "Continuous Control & Deep RL",
    practicalApp: "🎯 務實應用：SpaceX 可重複使用火箭垂直著陸 (Vertical Landing Thrust Vectoring)、四足機器狗姿態平衡控制、自動駕駛車道維持。",
    latexFormula: "\\nabla_\\theta J(\\theta) = \\mathbb{E}_{\\tau \\sim \\pi_\\theta} \\left[ \\sum_{t=0}^T \\nabla_\\theta \\ln \\pi_\\theta(a_t | s_t) Q^\\pi(s_t, a_t) \\right]",
    description: "連續狀態空間經典控制問題，支援 Deep Q-Network (DQN) 與 Policy Gradient (REINFORCE) 的即時物理模擬與損失梯度回饋。",
    to: "/playground/cartpole",
    icon: ActivityIcon,
    engineeringTags: ["DQN", "Policy Gradient", "PID Comparison", "Physics Sim"],
    status: "PROTOTYPING",
    specVersion: "SPEC-1.2",
  },
  {
    id: "custom",
    dwgCode: "DWG-RL-04",
    title: "Custom Sandbox 自訂沙盒",
    category: "Dynamic Environment Engine",
    practicalApp: "🎯 務實應用：客製化智慧工廠產線動態調度、物流網格節點負載平衡、特定業務場景下的獎勵塑形 (Reward Engineering) 驗證。",
    latexFormula: "F(s, s') = \\gamma \\Phi(s') - \\Phi(s) \\implies \\pi^*_{M+F} = \\pi^*_M",
    description: "自訂障礙物、目標獎勵分布，即時調整折扣因子 γ 與學習率 α，觀察 Agent 在非標準環境下的決策收斂與行為演變。",
    to: "/playground/custom",
    icon: CpuIcon,
    engineeringTags: ["Custom Grid", "Reward Shaping", "Real-time Policy"],
    status: "PROTOTYPING",
    specVersion: "SPEC-0.9",
  },
  {
    id: "compare",
    dwgCode: "DWG-ANLYS-01",
    title: "Benchmark 收斂曲線對比",
    category: "Industrial Benchmarking & Analytics",
    practicalApp: "🎯 務實應用：演算法上線前選型評估、樣本利用效率 (Sample Efficiency) 與抗噪聲魯棒性 (Robustness) 壓測。",
    latexFormula: "\\mu_t = \\beta \\mu_{t-1} + (1 - \\beta) R_t, \\quad \\text{CI}_{95} = \\mu \\pm 1.96 \\frac{\\sigma}{\\sqrt{N}}",
    description: "多演算法橫向對比實驗室，同時運行並記錄 Episode Rewards、收斂步數、梯度變化與探索率衰減曲線。",
    to: "/compare",
    icon: LayersIcon,
    engineeringTags: ["Multi-run", "Moving Average", "Variance Band", "Sample Efficiency"],
    status: "PROTOTYPING",
    specVersion: "SPEC-1.0",
  },
  {
    id: "concepts",
    dwgCode: "DWG-MATH-01",
    title: "RL 核心公式與工程手冊",
    category: "Mathematical Foundations & Rigor",
    practicalApp: "🎯 務實應用：演算法工程師面試、科研論文復現與程式碼底層推導必備。徹底理解超參數背後的數學意義，杜絕盲目調參。",
    latexFormula: "V^*(s) = \\max_{a \\in \\mathcal{A}} \\left[ \\mathcal{R}(s, a) + \\gamma \\sum_{s' \\in \\mathcal{S}} \\mathcal{P}(s' | s, a) V^*(s') \\right]",
    description: "Bellman 方程、Markov 決策過程 (MDP)、Temporal Difference (TD) 誤差等核心數學概念配合簡明工程圖解。",
    to: "/concepts",
    icon: BookOpenIcon,
    engineeringTags: ["Bellman Equation", "MDP", "TD-Learning", "Hyperparameter Guide"],
    status: "PROTOTYPING",
    specVersion: "SPEC-1.0",
  },
];

export function meta() {
  return [
    { title: "RL.HTML - 工業藍圖與強化學習實驗室 (Engineering Lab)" },
    { name: "description", content: "強化學習 (Reinforcement Learning) 工業級藍圖與實踐可視化系統" },
  ];
}

export default function Home() {
  return (
    <div className="space-y-16 max-w-7xl mx-auto">
      {/* Blueprint Master Title Block Banner with Generous Margins & Academic Serif Heading */}
      <div className="blueprint-card blueprint-corners p-10 md:p-14 lg:p-16 relative overflow-hidden">
        {/* Artistic Background Drafting Circles & Watermark */}
        <div className="absolute right-8 -bottom-8 text-9xl font-serif italic text-[#38bdf8]/[0.03] pointer-events-none select-none">
          <Latex math="\mathbb{R}\mathbb{L}" />
        </div>

        <div className="relative z-10 space-y-8">
          {/* Schematic Header Tag */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#183863] pb-5">
            <div className="flex items-center gap-3">
              <span className="blueprint-stamp">
                SYSTEM SPEC // RL-ENG-2026
              </span>
              <span className="hidden sm:inline-block text-xs font-sans text-[#7dd3fc]/70 tracking-wider">
                // PRAGMATIC LEARNING & MATHEMATICAL MANUSCRIPT PLATFORM
              </span>
            </div>
            <div className="text-xs font-mono text-[#38bdf8] flex items-center gap-2">
              <CrosshairIcon className="w-4 h-4 text-[#38bdf8]" />
              <span>KaTeX LATEX RIGOR</span>
            </div>
          </div>

          {/* Banner Title: Classical Academic Serif */}
          <div className="space-y-4 max-w-4xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-[#38bdf8] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#38bdf8] animate-ping" />
              Interactive Reinforcement Learning Laboratory
            </div>
            <h1 className="font-serif font-[900] text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white tracking-tight leading-[1.15]">
              強化學習工程藍圖與手稿實驗室
            </h1>
            <p className="text-slate-300 text-base md:text-lg lg:text-xl font-sans leading-relaxed pt-2 text-slate-300/90 font-light">
              以嚴謹數學推導與工業圖紙為骨架，強調理論與實務接軌的 <span className="text-[#38bdf8] font-sans font-semibold">「學有所用」</span> 視野。透過直覺的狀態空間熱力圖、連續控制物理模擬與收斂基準測試，透視 Agent 在動態環境中求得全域最優決策的數理之美。
            </p>
          </div>

          {/* Practical Metrics Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-4">
            <div className="p-4 md:p-5 bg-[#040a14]/90 border border-[#183863] rounded-lg">
              <div className="text-xs font-sans text-[#7dd3fc]/70 uppercase tracking-wider">Core Engine</div>
              <div className="text-base md:text-lg font-serif font-[800] text-[#38bdf8] mt-1">Tabular & Deep RL</div>
            </div>
            <div className="p-4 md:p-5 bg-[#040a14]/90 border border-[#183863] rounded-lg">
              <div className="text-xs font-sans text-[#7dd3fc]/70 uppercase tracking-wider">Control Target</div>
              <div className="text-base md:text-lg font-serif font-[800] text-[#34d399] mt-1">Discrete / Continuous</div>
            </div>
            <div className="p-4 md:p-5 bg-[#040a14]/90 border border-[#183863] rounded-lg">
              <div className="text-xs font-sans text-[#7dd3fc]/70 uppercase tracking-wider">Formula Typography</div>
              <div className="text-base md:text-lg font-serif font-[800] text-[#fbbf24] mt-1">KaTeX LaTeX</div>
            </div>
            <div className="p-4 md:p-5 bg-[#040a14]/90 border border-[#183863] rounded-lg">
              <div className="text-xs font-sans text-[#7dd3fc]/70 uppercase tracking-wider">Engineering Spec</div>
              <div className="text-base md:text-lg font-serif font-[800] text-slate-200 mt-1">6 Active Blueprints</div>
            </div>
          </div>
        </div>
      </div>

      {/* Blueprint Grid of Modules with Extra Wide Margins & Breathing Room */}
      <div className="space-y-8">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-[#183863] pb-4">
          <div className="flex items-center gap-3">
            <RulerIcon className="w-5 h-5 text-[#38bdf8]" />
            <h2 className="text-xl md:text-2xl font-serif font-[900] text-white tracking-wide">
              Blueprint Specification Index // 工程模組索引
            </h2>
          </div>
          <span className="text-xs font-mono text-[#7dd3fc]/70">
            TOTAL: 6 MODULES [STATUS: ACTIVE_SPEC]
          </span>
        </div>

        {/* 6 Blueprint Cards with Extra Wide Margins (gap-10 md:gap-12 lg:gap-14) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-12 lg:gap-14 my-6">
          {MODULES.map((module) => {
            const Icon = module.icon;
            return (
              <Link
                key={module.to}
                to={module.to}
                className="blueprint-card blueprint-corners group flex flex-col justify-between p-8 md:p-10 lg:p-11 transition duration-300"
              >
                <div className="space-y-6">
                  {/* Card Header with DWG Code & Status */}
                  <div className="flex items-center justify-between border-b border-[#183863]/80 pb-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-lg border border-[#38bdf8]/40 bg-[#0284c7]/15 flex items-center justify-center text-[#38bdf8] group-hover:border-[#38bdf8] group-hover:bg-[#38bdf8]/25 transition shadow-[0_0_12px_rgba(56,189,248,0.15)]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-mono text-[#38bdf8] font-bold block tracking-wider">
                          {module.dwgCode}
                        </span>
                        <span className="text-xs font-sans text-[#7dd3fc]/60 tracking-wider">
                          {module.category}
                        </span>
                      </div>
                    </div>

                    <span className="text-xs font-mono px-3 py-1 rounded bg-[#fbbf24]/10 text-[#fbbf24] border border-[#fbbf24]/30 flex items-center gap-1.5 font-semibold">
                      <ConstructionIcon className="w-3.5 h-3.5" />
                      {module.status}
                    </span>
                  </div>

                  {/* Title: Serif Heading with font-[800] */}
                  <div>
                    <h3 className="text-2xl md:text-3xl font-serif font-[800] text-white group-hover:text-[#38bdf8] transition flex items-center justify-between tracking-normal">
                      <span>{module.title}</span>
                      <ChevronRightIcon className="w-5 h-5 text-slate-500 group-hover:text-[#38bdf8] group-hover:translate-x-1.5 transition" />
                    </h3>
                  </div>

                  {/* Practical Application Highlight: Sans font */}
                  <div className="p-4 bg-[#040a14] border border-[#183863] rounded-lg text-sm font-sans text-amber-200/90 leading-relaxed font-normal">
                    {module.practicalApp}
                  </div>

                  {/* LaTeX Mathematical Formula Preview */}
                  <div className="latex-box">
                    <div className="text-xs font-mono text-[#7dd3fc]/60 mb-2 flex items-center justify-between">
                      <span>// MATHEMATICAL FORMULATION:</span>
                      <span className="text-[#38bdf8]/70 text-xs">LaTeX (KaTeX)</span>
                    </div>
                    <div className="overflow-x-auto py-1 text-slate-100 font-serif">
                      <Latex math={module.latexFormula} />
                    </div>
                  </div>

                  {/* Description: Sans font */}
                  <p className="text-sm md:text-base text-slate-300 font-sans leading-relaxed font-light">
                    {module.description}
                  </p>
                </div>

                {/* Card Footer Tags */}
                <div className="pt-5 mt-6 border-t border-[#183863]/80 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap gap-2">
                    {module.engineeringTags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-xs font-sans rounded bg-[#08172c] text-slate-300 border border-[#183863]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-mono text-[#38bdf8]/80 font-semibold">
                    {module.specVersion}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
