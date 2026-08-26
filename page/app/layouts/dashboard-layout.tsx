import { NavLink, Outlet, useLocation } from "react-router";
import {
  GridIcon,
  TargetIcon,
  ActivityIcon,
  CpuIcon,
  SlidersIcon,
  BookOpenIcon,
  CompassIcon,
  TerminalIcon,
  RulerIcon,
  CrosshairIcon,
  LayersIcon,
} from "../components/icons";

interface NavItem {
  name: string;
  code: string;
  href: string;
  icon: typeof GridIcon;
  badge?: string;
}

interface NavSection {
  title: string;
  sectionCode: string;
  items: NavItem[];
}

const NAVIGATION: NavSection[] = [
  {
    title: "系統總覽",
    sectionCode: "SEC-01",
    items: [
      {
        name: "藍圖規格總覽 (Hub)",
        code: "OVERVIEW",
        href: "/",
        icon: CompassIcon,
      },
    ],
  },
  {
    title: "演算法實作環境 (Playground)",
    sectionCode: "SEC-02",
    items: [
      {
        name: "GridWorld 網格世界",
        code: "RL-MOD-01",
        href: "/playground/gridworld",
        icon: GridIcon,
      },
      {
        name: "Multi-Armed Bandit 老虎機",
        code: "RL-MOD-02",
        href: "/playground/bandit",
        icon: TargetIcon,
      },
      {
        name: "CartPole 倒立擺小車",
        code: "RL-MOD-03",
        href: "/playground/cartpole",
        icon: ActivityIcon,
      },
      {
        name: "Custom Env 自訂沙盒",
        code: "RL-MOD-04",
        href: "/playground/custom",
        icon: CpuIcon,
      },
    ],
  },
  {
    title: "評測與數學推導 (Analysis & Math)",
    sectionCode: "SEC-03",
    items: [
      {
        name: "收斂曲線與性能基準 (Benchmark)",
        code: "ANLYS-01",
        href: "/compare",
        icon: LayersIcon,
      },
      {
        name: "Bellman & MDP 理論手冊",
        code: "MATH-01",
        href: "/concepts",
        icon: BookOpenIcon,
      },
    ],
  },
  {
    title: "工程設定",
    sectionCode: "SEC-04",
    items: [
      {
        name: "引擎與超參數預設",
        code: "SYS-CFG",
        href: "/settings",
        icon: SlidersIcon,
      },
    ],
  },
];

export function DashboardLayout() {
  const location = useLocation();
  const pathSegments = location.pathname.split("/").filter(Boolean);

  return (
    <div className="flex min-h-screen blueprint-grid-bg drafting-rings-bg text-[#e2f1fd]">
      {/* Blueprint Sidebar */}
      <aside className="w-80 border-r border-[#183863] bg-[#071324]/90 backdrop-blur-md flex flex-col shrink-0 z-20">
        {/* Engineering Title Block Header */}
        <div className="p-5 border-b border-[#183863] bg-[#0a1b32]/70 relative">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded border border-[#38bdf8] bg-[#0284c7]/20 flex items-center justify-center text-[#38bdf8] font-mono font-bold text-sm shadow-[0_0_12px_rgba(56,189,248,0.25)]">
                RL
              </div>
              <div>
                <span className="font-bold tracking-wider text-white text-base font-mono uppercase block">
                  RL.HTML LAB
                </span>
                <span className="text-xs text-[#7dd3fc]/70 font-mono">
                  Reinforcement Lab
                </span>
              </div>
            </div>
            <span className="blueprint-stamp">
              DWG #2026
            </span>
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-[#7dd3fc]/80 border-t border-[#183863]/80 pt-2.5 mt-2.5">
            <span>SCALE: 1:1</span>
            <span>REV: 0.2-LATEX</span>
            <span className="text-[#38bdf8] flex items-center gap-1.5 font-semibold">
              <CrosshairIcon className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "14s" }} />
              ACTIVE
            </span>
          </div>
        </div>

        {/* Navigation Section with Generous Padding */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-7">
          {NAVIGATION.map((section) => (
            <div key={section.title} className="space-y-2">
              <div className="px-3 flex items-center justify-between text-xs font-mono text-[#7dd3fc]/60 tracking-wider">
                <span className="uppercase">{section.title}</span>
                <span className="text-[#38bdf8]/40">{section.sectionCode}</span>
              </div>
              <div className="space-y-1.5 pt-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.href}
                      to={item.href}
                      end={item.href === "/"}
                      className={({ isActive }) =>
                        `group flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm font-mono rounded-lg transition relative ${
                          isActive
                            ? "bg-[#0c2445] text-[#38bdf8] border border-[#38bdf8]/60 shadow-[0_0_16px_rgba(56,189,248,0.18)] font-semibold"
                            : "text-slate-300 hover:text-white hover:bg-[#0c2342]/60 border border-transparent hover:border-[#183863]"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <div className="flex items-center gap-3 min-w-0">
                            <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-[#38bdf8]" : "text-[#7dd3fc]/60 group-hover:text-[#38bdf8]"}`} />
                            <span className="truncate">{item.name}</span>
                          </div>
                          <span className={`text-[10px] font-mono shrink-0 px-1.5 py-0.5 border rounded ${
                            isActive 
                              ? "border-[#38bdf8]/40 bg-[#38bdf8]/10 text-[#38bdf8]" 
                              : "border-[#183863] text-slate-500 group-hover:text-slate-400"
                          }`}>
                            {item.code}
                          </span>
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Blueprint Specification Telemetry Box */}
        <div className="p-4 m-4 bg-[#040a14] border border-[#183863] rounded-lg text-xs space-y-2.5 relative">
          <div className="flex items-center justify-between border-b border-[#183863] pb-2">
            <span className="text-xs font-mono text-[#7dd3fc]/90 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#34d399] animate-pulse" />
              SYSTEM_TELEMETRY
            </span>
            <span className="text-[10px] font-mono text-[#34d399] bg-[#34d399]/10 px-1.5 py-0.5 border border-[#34d399]/30 rounded">
              VERIFIED
            </span>
          </div>
          <div className="text-xs font-mono text-slate-400 space-y-1.5">
            <div className="flex justify-between">
              <span>MATH RIGOR:</span>
              <span className="text-[#38bdf8]">KaTeX LaTeX</span>
            </div>
            <div className="flex justify-between">
              <span>PHILOSOPHY:</span>
              <span className="text-[#fbbf24]">學有所用</span>
            </div>
            <div className="flex justify-between">
              <span>RENDER TARGET:</span>
              <span className="text-slate-300">CANVAS / 60FPS</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Blueprint Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Engineering Schematic Topbar */}
        <header className="h-16 border-b border-[#183863] bg-[#071324]/70 backdrop-blur flex items-center justify-between px-8 shrink-0 z-10">
          {/* Breadcrumb & Coordinates */}
          <div className="flex items-center gap-3 text-sm font-mono text-slate-400">
            <NavLink to="/" className="hover:text-[#38bdf8] transition flex items-center gap-1 text-[#7dd3fc]">
              <span>[ROOT]</span>
            </NavLink>
            {pathSegments.length === 0 ? (
              <span className="text-slate-500">// BLUEPRINT_SPECIFICATION_INDEX</span>
            ) : (
              pathSegments.map((segment, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="text-[#183863]">//</span>
                  <span className="text-[#e2f1fd] uppercase font-semibold">
                    {segment}
                  </span>
                </div>
              ))
            )}
          </div>

          {/* Right Engineering Badges */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-[#08172c] border border-[#183863] rounded text-xs font-mono text-[#7dd3fc]">
              <RulerIcon className="w-4 h-4 text-[#38bdf8]" />
              <span>SPEC: ISO/IEEE-RL-STD</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-[#38bdf8]/10 border border-[#38bdf8]/30 rounded text-xs font-mono text-[#38bdf8]">
              <TerminalIcon className="w-4 h-4" />
              <span>ENG_LAB_V0.2</span>
            </div>
          </div>
        </header>

        {/* Page Content Viewport with generous padding and breathable layout */}
        <main className="flex-1 p-8 md:p-12 lg:p-14 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
