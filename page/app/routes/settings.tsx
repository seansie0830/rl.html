import { UnderConstruction } from "../components/under-construction";

export function meta() {
  return [{ title: "偏好與引擎設定 - RL.HTML" }];
}

export default function SettingsRoute() {
  return (
    <UnderConstruction
      dwgCode="DWG-SYS-CFG"
      title="偏好與引擎設定"
      category="System Configuration & Hardware"
      practicalValue="🎯 工業實戰對標：模擬器運行效能調校、隨機種子嚴格鎖定以符合實驗可重現性 (Reproducibility) 與科研發布標準。"
      mathNotes={[
        "\\text{PRNG (SplitMix32): } s_{n+1} = (s_n + \\text{0x9e3779b9}) \\pmod{2^{32}}",
        "\\text{Frame Clamp: } \\Delta t = \\min(\\text{actual\\_dt}, 1/60\\,\\text{s})",
        "\\text{Tensor Storage: } \\mathcal{T} \\in \\mathbb{R}^{|\\mathcal{S}| \\times |\\mathcal{A}|} \\quad (\\text{Float32 Precision})",
      ]}
      description="管理全局視覺化設定、動畫最高幀率 (FPS Limit)、隨機種子預設值、深色主題偏好與本地快取重設。"
      algorithms={["WASM Backend", "WebGPU Compute", "WebWorker Threading"]}
      plannedFeatures={[
        "運算後端切換 (CPU JavaScript vs WebAssembly vs WebGL Worker)",
        "預設訓練速度 (Instant Max Speed / Smoothed 60FPS)",
        "隨機種子 (Random Seed) 全局鎖定以保證實驗可復現",
        "藍圖風格與視覺化調色盤參數微調",
      ]}
    />
  );
}
