import { UnderConstruction } from "../components/under-construction";

export function meta() {
  return [{ title: "RL 核心概念與公式 - RL.HTML" }];
}

export default function ConceptsRoute() {
  return (
    <UnderConstruction
      dwgCode="DWG-MATH-01"
      title="RL 核心概念與工程公式手冊"
      category="Mathematical Foundations & Rigor"
      practicalValue="🎯 工業實戰對標：演算法工程師面試、科研論文復現與程式碼底層推導必備。徹底理解超參數（γ, α, ε, λ）背後的數學意義，杜絕盲目調參。"
      mathNotes={[
        "\\text{MDP 5-Tuple: } \\mathcal{M} = \\langle \\mathcal{S}, \\mathcal{A}, \\mathcal{P}, \\mathcal{R}, \\gamma \\rangle",
        "V_\\pi(s) = \\sum_{a \\in \\mathcal{A}} \\pi(a \\mid s) \\sum_{s'} \\mathcal{P}(s' \\mid s, a) \\left[ \\mathcal{R}(s, a, s') + \\gamma V_\\pi(s') \\right]",
        "\\delta_t = R_{t+1} + \\gamma V(S_{t+1}) - V(S_t) \\quad (\\text{TD Error})",
        "\\nabla_\\theta J(\\theta) = \\mathbb{E}_{\\pi_\\theta} \\left[ \\nabla_\\theta \\ln \\pi_\\theta(a \\mid s) Q^{\\pi_\\theta}(s, a) \\right]",
      ]}
      description="將強化學習複雜的數學公式轉化為直覺圖解。從馬可夫決策過程 (MDP) 到 Bellman 方程，搭配小型即時數值交互示範，協助快速掌握理論基礎。"
      algorithms={[
        "Markov Decision Process (MDP)",
        "Bellman Expectation Equation",
        "Bellman Optimality Equation",
        "Temporal Difference (TD) Error",
        "Policy Gradient Theorem",
      ]}
      plannedFeatures={[
        "LaTeX 公式排版配合即時變數拖曳數值反饋",
        "Agent-Environment 狀態轉移循環動態流程圖",
        "On-Policy 與 Off-Policy 核心差異互動比較表",
        "名詞字典速查 (Discount Factor γ, Exploration Rate ε, Learning Rate α)",
      ]}
    />
  );
}
