import { UnderConstruction } from "../components/under-construction";

export function meta() {
  return [{ title: "Benchmark 對比分析 - RL.HTML" }];
}

export default function CompareRoute() {
  return (
    <UnderConstruction
      dwgCode="DWG-ANLYS-01"
      title="Benchmark 演算法橫向對比"
      category="Industrial Benchmarking & Analytics"
      practicalValue="🎯 工業實戰對標：在企業級演算法部署與選型前，評估演算法的「樣本利用效率 (Sample Efficiency)」、「抗噪聲魯棒性 (Robustness)」與「最差情況保證 (Worst-case bounds)」。"
      mathNotes={[
        "\\text{EMA Reward: } \\mu_t = \\beta \\mu_{t-1} + (1 - \\beta) r_t",
        "\\text{Confidence Band: } \\text{CI}_{95} = \\hat{\\mu} \\pm 1.96 \\cdot \\frac{\\hat{\\sigma}}{\\sqrt{N_\\text{seeds}}}",
        "\\text{Sample Efficiency: } \\tau = \\min \\{ t \\mid \\mathbb{E}[R_t] \\ge R^* \\}",
      ]}
      description="在相同的環境與隨機種子 (Random Seed) 下，同時並行多個演算法進行訓練評測，即時繪製 Reward、收斂速度、穩定性與方差帶 (Variance Band) 的比較圖表。"
      algorithms={[
        "Q-Learning vs SARSA",
        "ε-Greedy vs UCB vs Thompson",
        "DQN vs Double DQN vs Dueling DQN",
      ]}
      plannedFeatures={[
        "多演算法並行 Web Worker 異步計算引擎",
        "自選對比指標：Episode Return, Steps to Goal, Loss, Epsilon Decay",
        "多 Seed 蒙地卡羅平均值與 95% 信賴區間陰影帶 (Confidence Band)",
        "實驗結果 CSV / JSON / 圖表 PNG 匯出",
      ]}
    />
  );
}
