import { UnderConstruction } from "../../components/under-construction";

export function meta() {
  return [{ title: "Custom Sandbox 自訂沙盒 - RL.HTML" }];
}

export default function CustomSandboxRoute() {
  return (
    <UnderConstruction
      dwgCode="DWG-RL-04"
      title="Custom Sandbox 自訂沙盒"
      category="Dynamic Environment Engine"
      practicalValue="🎯 工業實戰對標：客製化智慧工廠產線動態調度、自訂物流網格節點負載平衡、特定業務場景下的獎勵塑形 (Reward Engineering) 快速原型驗證。"
      mathNotes={[
        "\\text{Reward Shaping: } F(s, s') = \\gamma \\Phi(s') - \\Phi(s)",
        "\\text{Policy Invariance: } \\pi^*_{M+F} = \\pi^*_M \\quad (\\text{最優策略保證不變})",
        "\\mathcal{P}(s' \\mid s, a) = (1 - \\epsilon_\\text{slip}) \\mathbf{1}_{s' = s + a} + \\epsilon_\\text{slip} \\cdot \\text{Uniform}(S)",
      ]}
      description="自由度極高的互動實驗室。您可以親自手繪地圖、擺放起點、陷阱、牆壁與終點獎勵，自定義 Reward Shaping 函數，並實時觀察 Agent 策略的收斂形變。"
      algorithms={[
        "自選 Tabular Q-Learning",
        "自選 SARSA",
        "自選 DQN",
      ]}
      plannedFeatures={[
        "畫筆模式：拖曳繪製障礙物、獎勵方塊與傳送門",
        "自訂獎勵公式編輯器（如 step_penalty, goal_reward, pit_penalty）",
        "匯出與匯入環境地圖設定 JSON 檔",
        "動態陷阱（隨時間週期開啟/關閉的障礙物）",
      ]}
    />
  );
}
