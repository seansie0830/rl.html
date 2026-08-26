import { UnderConstruction } from "../../components/under-construction";

export function meta() {
  return [{ title: "GridWorld 網格世界 - RL.HTML" }];
}

export default function GridWorldRoute() {
  return (
    <UnderConstruction
      dwgCode="DWG-RL-01"
      title="GridWorld 網格世界"
      category="Discrete State Space / Tabular RL"
      practicalValue="🎯 工業實戰對標：智慧倉儲無人搬運車 (AGV) 最優路徑規劃、晶圓廠無人機低空避障、印刷電路板 (PCB) 導線拓撲尋優。透過離散狀態轉移與收斂保證，打下強化學習最底層的數學基石。"
      mathNotes={[
        "V^*(s) = \\max_{a \\in \\mathcal{A}} \\sum_{s'} \\mathcal{P}(s' \\mid s, a) \\left[ \\mathcal{R}(s, a, s') + \\gamma V^*(s') \\right]",
        "Q(s, a) \\leftarrow Q(s, a) + \\alpha \\left[ r + \\gamma \\max_{a'} Q(s', a') - Q(s, a) \\right]",
        "\\text{SARSA: } Q(s, a) \\leftarrow Q(s, a) + \\alpha \\left[ r + \\gamma Q(s', a') - Q(s, a) \\right]",
      ]}
      description="經典的離散狀態與動作空間環境。包含迷宮、懸崖漫步 (Cliff Walking) 與冰凍湖泊 (Frozen Lake)，支援即時展示價值函數 (Value Function) 熱力圖與最優策略箭頭。"
      algorithms={[
        "Value Iteration",
        "Policy Iteration",
        "Q-Learning (Off-policy)",
        "SARSA (On-policy)",
        "Expected SARSA",
      ]}
      plannedFeatures={[
        "4x4 / 8x8 / 16x16 經典地圖切換與自訂迷宮生成",
        "Q-Table 即時視覺化（滑鼠 hover 狀態自動高亮四方向 Q 值）",
        "探索率 ε (Epsilon) 與學習率 α (Alpha) 動態即時調整滑桿",
        "單步執行 (Step-by-step) 觀察 Bellman Update 更新過程",
      ]}
    />
  );
}
