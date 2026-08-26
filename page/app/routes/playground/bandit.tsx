import { UnderConstruction } from "../../components/under-construction";

export function meta() {
  return [{ title: "Multi-Armed Bandit 多臂老虎機 - RL.HTML" }];
}

export default function BanditRoute() {
  return (
    <UnderConstruction
      dwgCode="DWG-RL-02"
      title="Multi-Armed Bandit 多臂老虎機"
      category="Exploration vs Exploitation"
      practicalValue="🎯 工業實戰對標：大型電商推薦系統 A/B 測試動態流量切換、廣告點擊率 (CTR) 探索、高頻量化訂單最優執行通道選擇。"
      mathNotes={[
        "\\text{UCB1: } A_t = \\arg\\max_{a} \\left[ \\hat{Q}(a) + c \\sqrt{\\frac{\\ln t}{N_t(a)}} \\right]",
        "\\text{Thompson Sampling: } \\theta_a \\sim \\text{Beta}(\\alpha_a, \\beta_a), \\quad a_t = \\arg\\max_a \\theta_a",
        "\\text{Regret Bound: } R_T = T \\cdot \\mu^* - \\sum_{t=1}^T \\mathbb{E}[r_t] = O(\\ln T)",
      ]}
      description="深入探索強化學習核心矛盾——『探索 (Exploration) 與利用 (Exploitation)』的經典模型。模擬多台未知機率分佈的老虎機，比較不同策略的累積後悔值 (Cumulative Regret)。"
      algorithms={[
        "ε-Greedy (Epsilon-Greedy)",
        "Decaying ε-Greedy",
        "UCB1 (Upper Confidence Bound)",
        "Thompson Sampling (Bayesian)",
        "Gradient Bandit",
      ]}
      plannedFeatures={[
        "多臂機率分佈 (高斯分佈 / 伯努利分佈) 即時拉霸模擬動畫",
        "累積獎勵 (Cumulative Reward) 與累積後悔值 (Regret) 雙圖表即時繪製",
        "動態機率設定 (非平穩分佈 Non-stationary Bandit 測試)",
        "千次蒙地卡羅 (Monte Carlo) 模擬平均曲線對比",
      ]}
    />
  );
}
