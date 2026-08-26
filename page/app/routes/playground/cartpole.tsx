import { UnderConstruction } from "../../components/under-construction";

export function meta() {
  return [{ title: "CartPole 倒立擺小車 - RL.HTML" }];
}

export default function CartPoleRoute() {
  return (
    <UnderConstruction
      dwgCode="DWG-RL-03"
      title="CartPole 倒立擺小車"
      category="Continuous Control & Deep RL"
      practicalValue="🎯 工業實戰對標：SpaceX 可重複使用火箭垂直著陸 (Vertical Landing Thrust Vectoring)、四足機器狗姿態平衡控制、自動駕駛車道維持。"
      mathNotes={[
        "\\mathcal{L}(\\theta) = \\mathbb{E} \\left[ \\left( r + \\gamma \\max_{a'} Q(s', a'; \\theta^-) - Q(s, a; \\theta) \\right)^2 \\right]",
        "\\nabla_\\theta J(\\theta) = \\mathbb{E}_{\\tau \\sim \\pi_\\theta} \\left[ \\sum_{t=0}^T \\nabla_\\theta \\ln \\pi_\\theta(a_t \\mid s_t) A^\\pi(s_t, a_t) \\right]",
        "A(s, a) = Q(s, a) - V(s) = r + \\gamma V(s') - V(s)",
      ]}
      description="連續狀態空間 (小車位置、速度、擺桿角度、角速度) 的控制基準測試。透過類神經網路逼近 Q 函數或直接學習最優動作機率分佈。"
      algorithms={[
        "Deep Q-Network (DQN)",
        "Double DQN (DDQN)",
        "Dueling DQN",
        "REINFORCE (Policy Gradient)",
        "Actor-Critic (A2C)",
      ]}
      plannedFeatures={[
        "60 FPS 物理碰撞與剛體動態引擎繪製",
        "Experience Replay 經驗回放緩衝區抽樣視覺化",
        "Target Network 延遲更新權重同步指示燈",
        "神經網路架構圖與隱藏層激勵值即時熱力圖",
      ]}
    />
  );
}
