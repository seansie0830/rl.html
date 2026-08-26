import { Link } from "react-router";
import {
  ConstructionIcon,
  ChevronRightIcon,
  RulerIcon,
  CrosshairIcon,
  TerminalIcon,
  LayersIcon,
  ZapIcon,
} from "./icons";
import { Latex } from "./latex";

interface UnderConstructionProps {
  title: string;
  category: string;
  description: string;
  dwgCode?: string;
  practicalValue?: string;
  mathNotes?: string[];
  plannedFeatures?: string[];
  algorithms?: string[];
}

export function UnderConstruction({
  title,
  category,
  description,
  dwgCode = "DWG-SPEC-AUTO",
  practicalValue = "提供直覺且可量化的演算法決策過程，幫助深入理解狀態轉移機率與價值函數收斂機制，直接對標控制系統與最優決策問題。",
  mathNotes = [
    "P(S_{t+1} \\mid S_t, A_t) = P(S_{t+1} \\mid S_t, A_t, \\dots, S_0, A_0)",
    "V^*(s) = \\max_{a} \\left[ \\mathcal{R}(s, a) + \\gamma \\sum_{s'} \\mathcal{P}(s' \\mid s, a) V^*(s') \\right]",
    "Y_t = R_{t+1} + \\gamma \\max_{a} Q(S_{t+1}, a)",
  ],
  plannedFeatures = [
    "即時 60 FPS Canvas / WebGL 動態模擬畫布與軌跡追蹤",
    "超參數即時調校面板 (Learning Rate α, Discount Factor γ, Exploration ε)",
    "收斂曲線 (Episode Cumulative Reward / Loss Curve / TD-Error)",
    "Q-Table / Policy / Value Function 二維熱力圖矩陣可視化",
    "Step-by-Step 單步除錯模式與狀態轉移分析器",
  ],
  algorithms = [],
}: UnderConstructionProps) {
  return (
    <div className="space-y-10 max-w-7xl mx-auto font-sans">
      {/* Blueprint Header Banner with generous spacing */}
      <div className="blueprint-card blueprint-corners p-8 md:p-10 relative">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-[#38bdf8]">
              <span className="blueprint-stamp">{dwgCode}</span>
              <span className="text-[#183863]">//</span>
              <span className="text-[#7dd3fc]/70 uppercase">{category}</span>
              <ChevronRightIcon className="w-3.5 h-3.5 text-[#183863]" />
              <span className="text-slate-200 font-semibold">{title}</span>
            </div>

            <h1 className="font-serif font-[900] text-3xl md:text-5xl text-white tracking-tight flex flex-wrap items-center gap-4">
              {title}
              <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-mono font-medium bg-[#fbbf24]/10 text-[#fbbf24] border border-[#fbbf24]/30 rounded">
                <ConstructionIcon className="w-4 h-4" />
                SPEC_PROTOTYPING (規格建構中)
              </span>
            </h1>

            <p className="text-slate-300 text-base md:text-lg lg:text-xl leading-relaxed max-w-4xl pt-1 font-sans font-light">
              {description}
            </p>
          </div>

          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-mono text-[#7dd3fc] hover:text-white bg-[#0a1c33] hover:bg-[#0f2a4d] border border-[#183863] hover:border-[#38bdf8] rounded-lg transition self-start md:self-auto shrink-0 shadow-sm"
          >
            ← 返回規格索引 (Index)
          </Link>
        </div>
      </div>

      {/* Industrial & Pragmatic Impact Card (學有所用務實感) */}
      <div className="p-6 bg-[#0a1b32]/70 border-l-4 border-l-[#fbbf24] border border-[#183863] rounded-lg flex items-start gap-4 shadow-lg">
        <div className="p-2 rounded bg-[#fbbf24]/10 text-[#fbbf24] shrink-0 mt-0.5">
          <ZapIcon className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h4 className="text-sm font-mono font-bold text-[#fbbf24] uppercase tracking-wider">
            PRAGMATIC INDUSTRIAL VALUE // 學有所用・實務價值
          </h4>
          <p className="text-sm md:text-base text-slate-200 leading-relaxed font-sans">
            {practicalValue}
          </p>
        </div>
      </div>

      {/* Main Blueprint Canvas & Engineering Telemetry Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Canvas Schematic Viewport with greater height and breathability */}
        <div className="lg:col-span-2 blueprint-card blueprint-corners p-8 relative overflow-hidden min-h-[480px] flex flex-col justify-between blueprint-dots-bg">
          {/* Top Canvas Coordinates & Status */}
          <div className="flex items-center justify-between border-b border-[#183863] pb-4 font-mono text-xs">
            <span className="text-[#38bdf8] flex items-center gap-2.5 font-bold">
              <CrosshairIcon className="w-4 h-4 animate-spin" style={{ animationDuration: "16s" }} />
              VIEWPORT_TARGET // CANVAS_2D_RENDERER
            </span>
            <div className="flex items-center gap-4 text-slate-400 text-xs">
              <span>RES: 1920x1080 (HD)</span>
              <span className="text-[#34d399] font-bold">SYNC: 60 FPS</span>
            </div>
          </div>

          {/* Central Schematic Wireframe Display */}
          <div className="my-auto flex flex-col items-center justify-center text-center py-12 px-6">
            <div className="w-20 h-20 rounded-xl border border-[#38bdf8]/40 bg-[#0284c7]/15 flex items-center justify-center text-[#38bdf8] mb-5 shadow-[0_0_24px_rgba(56,189,248,0.2)] relative">
              <RulerIcon className="w-10 h-10 text-[#38bdf8]" />
              <div className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-[#fbbf24] animate-ping" />
            </div>
            
            <h3 className="text-xl font-mono font-bold text-white tracking-wide">
              互動式物理 / 矩陣畫布引擎建構中
            </h3>
            <p className="text-sm md:text-base text-slate-300 font-sans max-w-lg mt-3 leading-relaxed">
              即將推出即時狀態軌跡追蹤、Q-Value 策略動態熱力圖與參數即時反饋控件，讓演算法收斂歷程一目了然。
            </p>
          </div>

          {/* Canvas Bottom Interactive Control Bar Mockup */}
          <div className="bg-[#040a14]/90 border border-[#183863] rounded-lg p-4 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
            <div className="flex items-center gap-3">
              <div className="px-3 py-1 bg-[#0284c7]/20 border border-[#38bdf8]/40 text-[#38bdf8] text-xs rounded font-semibold">
                STEP: 0000
              </div>
              <div className="px-3 py-1 bg-[#34d399]/20 border border-[#34d399]/40 text-[#34d399] text-xs rounded font-semibold">
                EPISODE: 000
              </div>
              <div className="px-3 py-1 bg-slate-800 border border-slate-700 text-slate-300 text-xs rounded font-semibold">
                ε: 1.00 → 0.05
              </div>
            </div>
            <span className="text-xs text-[#7dd3fc]/70">
              SIMULATION_CONTROLS_READY
            </span>
          </div>
        </div>

        {/* Sidebar Specifications & Theoretical Formulations */}
        <div className="space-y-7">
          {/* Mathematical Formulations Box with KaTeX */}
          <div className="blueprint-card p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#183863] pb-3 font-mono">
              <span className="text-sm font-bold text-[#7dd3fc] flex items-center gap-2">
                <LayersIcon className="w-4 h-4 text-[#38bdf8]" />
                核心數學方程式 (LaTeX)
              </span>
            </div>
            <div className="space-y-3">
              {mathNotes.map((note, i) => (
                <div
                  key={i}
                  className="p-3 bg-[#040a14] border border-[#183863] border-l-2 border-l-[#38bdf8] rounded font-mono text-xs text-slate-200 leading-normal overflow-x-auto"
                >
                  <div className="text-[10px] text-[#38bdf8]/70 mb-1">// EQ-{i + 1}:</div>
                  <div className="py-1 text-slate-100 font-serif">
                    <Latex math={note} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Algorithms Under Spec */}
          {algorithms.length > 0 && (
            <div className="blueprint-card p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[#183863] pb-3 font-mono">
                <span className="text-sm font-bold text-[#38bdf8] flex items-center gap-2">
                  <TerminalIcon className="w-4 h-4" />
                  支援與基準演算法
                </span>
                <span className="text-xs text-[#7dd3fc]/60">
                  {algorithms.length} ALGORITHMS
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {algorithms.map((algo) => (
                  <span
                    key={algo}
                    className="px-2.5 py-1.5 text-xs font-mono rounded bg-[#08172c] text-slate-200 border border-[#183863]"
                  >
                    {algo}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Planned Features Checklist */}
          <div className="blueprint-card p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#183863] pb-3 font-mono">
              <span className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <ConstructionIcon className="w-4 h-4 text-[#fbbf24]" />
                工程規範規劃清單
              </span>
              <span className="text-xs text-[#fbbf24] font-semibold">IN_PROGRESS</span>
            </div>
            <ul className="space-y-2.5">
              {plannedFeatures.map((feat, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300 font-sans">
                  <span className="w-2 h-2 rounded-full bg-[#38bdf8] mt-1.5 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
