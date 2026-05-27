'use client';

import { useState, useEffect, useRef } from 'react';
import renderMathInElement from 'katex/contrib/auto-render';

// ---------------------------------------------------------------------------
// KaTeX inline/block renderer
// ---------------------------------------------------------------------------
const Latex = ({ text, block = false }) => {
  const containerRef = useRef(null);
  useEffect(() => {
    if (containerRef.current) {
      try {
        containerRef.current.innerHTML = text;
        renderMathInElement(containerRef.current, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
          ],
          throwOnError: false,
        });
      } catch (e) {
        containerRef.current.textContent = text;
      }
    }
  }, [text, block]);
  return <span ref={containerRef} className={block ? 'block my-2' : 'inline'} />;
};

// ---------------------------------------------------------------------------
// Translations Dictionary
// ---------------------------------------------------------------------------
const t = {
  en: {
    title: "Fleming's Left-Hand Rule",
    subtitle: 'HKDSE Physics Interactive Learning & Drilling Platform',
    toggleLang: '中文',
    tabTheory: 'Theory Notes',
    tabSim: 'Interactive Sandbox',
    tabMisconceptions: 'Exam Pitfalls',
    tabExercise: 'Drill & Exercises',
    tabConsolidation: 'Summary Table',

    theoryTitle: 'Magnetic Force on a Current-carrying Conductor',
    theorySubtitle:
      'When a current-carrying conductor is placed in a magnetic field, it experiences a magnetic force. The direction of this force is determined by Fleming\'s Left-Hand Rule.',
    formulaTitle: 'The Governing Formula',
    formulaDesc:
      'The magnetic force experienced by a straight wire of length $L$ carrying a current $I$ in a uniform magnetic field $B$ is given by:',
    varsTitle: 'Where:',
    varF: '$F$: Magnetic force (Newtons, $\\text{N}$)',
    varB: '$B$: Magnetic field strength (Teslas, $\\text{T}$)',
    varI: '$I$: Conventional current (Amperes, $\\text{A}$)',
    varL: '$L$: Length of the wire inside the field (meters, $\\text{m}$)',
    varTheta: '$\\theta$: Angle between the direction of the magnetic field and the current flow',
    ruleTitle: "Fleming's Left-Hand Rule Alignment",
    ruleF: 'Thumb = Force (F / Motion)',
    ruleB: 'First Finger = Magnetic Field (B, North to South)',
    ruleI: 'SeCond Finger = Current (I, positive charge flow)',
    ruleTip:
      '💡 HKDSE Tip: Ensure your thumb, index finger, and middle finger are mutually perpendicular to each other!',

    up: 'Up (↑)',
    down: 'Down (↓)',
    left: 'Left (←)',
    right: 'Right (→)',
    intoPage: 'Into Page (⊗)',
    outOfPage: 'Out of Page (⊙)',
    noForce: 'No Force (Parallel / 0 N)',

    sandboxTitle: '3D Interactive Vector Sandbox',
    sandboxDesc:
      "Choose the directions of the Magnetic Field (B) and Current (I) to see the resulting Magnetic Force (F) dynamically calculated using Fleming's Left-Hand Rule.",
    selectB: '1. Magnetic Field Direction (B)',
    selectI: '2. Conventional Current Direction (I)',
    forceResult: 'Calculated Force Direction (F):',
    interactiveModel: '3D Orthogonal Model Projection',

    drillTitle: 'Continuous Diagnostic Drilling',
    drillDesc:
      'Master the 3D mental rotation needed for HKDSE questions. Interact with the 3D projection directly to find the correct force direction!',
    score: 'Score',
    streak: 'Streak',
    correctStreak: 'Current Streak 🔥',
    highestStreak: 'Best Streak 🏆',
    generateQuestion: 'Next Question',
    submitAnswer: 'Submit Answer',
    checkAnswer: 'Check',
    question: 'Question',
    drillsDescription: {
      q1: 'A conventional current flows **{I}** in a magnetic field pointing **{B}**. What is the direction of the magnetic force?',
      q2: 'A beam of protons (positive charges) moves **{I}** in a uniform magnetic field pointing **{B}**. What is the direction of the magnetic force?',
      q3: 'A beam of electrons (negative charges) moves **{I}** in a uniform magnetic field pointing **{B}**. What is the direction of the magnetic force?',
    },
    correct: 'Correct! 🎉 Well done.',
    incorrect: "Incorrect. Let's look at the hand alignment:",
    drillExplainTitle: 'Step-by-step Alignment Tutorial:',
    drillStep1:
      '1. Identify Current (I): Remember that conventional current flows opposite to electron motion. Current flows **{I_dir}**.',
    drillStep2: '2. First Finger (B): Point your index finger **{B_dir}**.',
    drillStep3:
      '3. SeCond Finger (I): Point your middle finger **{I_dir}** without changing your first finger.',
    drillStep4: '4. Thumb (F): Your thumb naturally points **{F_dir}**. That is the force direction!',
    interactivePrompt:
      'Click directly on any 3D target node in the model, or use the buttons below to select the force direction:',

    misTitle: 'Common HKDSE Misconceptions & Pitfalls',
    misSubtitle:
      'Avoid these common errors that cost candidates precious marks in the public exam.',
    myths: [
      {
        myth: "Using the Right Hand for Fleming's Rule",
        reality:
          "Fleming's LEFT-hand rule is used for electrical energy converting into mechanical energy (motors, current causing force). Fleming's RIGHT-hand rule is for generating electricity (generators, electromagnetic induction). Always use your left hand when calculating motor force!",
      },
      {
        myth: 'Directly aligning Current with Electron flow direction',
        reality:
          'Conventional current ($I$) is defined as the flow of POSITIVE charges. If an electron (negative charge) travels Left, the current direction is actually RIGHT. Always invert the direction for negative charges before applying the left-hand rule.',
      },
      {
        myth: 'Assuming force always exists regardless of angle',
        reality:
          'The magnetic force formula is $F = BIL \\sin\\theta$. If the current flows parallel (or anti-parallel) to the magnetic field ($\\theta = 0^\\circ$ or $180^\\circ$), $\\sin\\theta = 0$, resulting in ZERO magnetic force!',
      },
    ],

    exTitle: 'HKDSE-Style Multiple Choice Exam Questions',
    exSubtitle:
      'Test your understanding with exam-simulated questions curated by expert DSE tutors.',
    questions: [
      {
        id: 1,
        text: 'A copper rod is suspended horizontally between the poles of a U-shaped magnet. When a current is switched on from left to right, the rod swings outwards away from the magnet. Which of the following changes would make the rod swing inwards?',
        options: [
          'Reverse the direction of the current only.',
          'Reverse the magnetic poles only.',
          'Double the current and reverse the magnetic poles.',
          'Either reverse the current direction OR reverse the magnetic poles.',
        ],
        ans: 3,
        hint: 'To reverse the direction of the force, you must reverse either B or I. Reversing both simultaneously will cancel out the change.',
        explain:
          'Reversing one of the factors (either B or I) reverses the force (outward to inward). Reversing both (Option C) leaves the force direction unchanged. Therefore, Option D is correct.',
      },
      {
        id: 2,
        text: 'An alpha particle (helium nucleus, positive charge) and a beta particle (high-speed electron, negative charge) enter a uniform magnetic field pointing vertically into the paper. Both particles enter horizontally from left to right. What are their deflection directions?',
        options: [
          'Alpha deflects Upwards, Beta deflects Downwards',
          'Alpha deflects Downwards, Beta deflects Upwards',
          'Alpha deflects Upwards, Beta deflects Upwards',
          'Alpha deflects Downwards, Beta deflects Downwards',
        ],
        ans: 0,
        hint: 'Alpha particles are positive ($I$ is Left-to-Right). Beta particles are negative ($I$ is Right-to-Left). The magnetic field $B$ is Into the Page.',
        explain:
          'For Alpha (+): $B$ is Into Page, $I$ is Right $\\rightarrow$ Thumb points Up. For Beta (-): $B$ is Into Page, $I$ is Left (opposite of motion) $\\rightarrow$ Thumb points Down. Thus, Alpha deflects Upwards and Beta deflects Downwards.',
      },
      {
        id: 3,
        text: 'A rectangular coil carrying a clockwise current is placed in a horizontal magnetic field pointing to the right. What is the magnetic force acting on the top and bottom sides of the coil?',
        options: [
          'Top: Upwards force; Bottom: Downwards force.',
          'Top: Downwards force; Bottom: Upwards force.',
          'Both sides experience zero magnetic force.',
          'Top: Into page force; Bottom: Out of page force.',
        ],
        ans: 2,
        hint: 'Look at the direction of the current on the top and bottom sides. Are they parallel to the magnetic field?',
        explain:
          'The magnetic field points horizontally to the right. On the top side, the current flows to the right (parallel to B). On the bottom side, the current flows to the left (anti-parallel to B). Since the angle $\\theta = 0^\\circ$ or $180^\\circ$, the force is zero on both sides.',
      },
    ],

    conTitle: 'Revision Consolidation & Checklist',
    conSubtitle:
      'Quick reference tools to ensure you score full marks in HKDSE Paper 1B electromagnetism questions.',
    colCriteria: 'Criteria',
    colLeft: "Fleming's Left-Hand Rule",
    colRight: 'Right-Hand Grip Rule',
    checklistTitle: 'DSE Exam Readiness Checklist',
    checklist: [
      'I can correctly identify the conventional current direction for moving positive and negative charges.',
      'I know how to orient my left hand with mutually perpendicular fingers.',
      'I remember that parallel magnetic fields and current lines generate zero magnetic force.',
      "I know the difference between Fleming's Left-Hand Rule (Motor Effect) and Fleming's Right-Hand Rule (Generator Effect).",
    ],
  },

  zh: {
    title: '弗萊明左手定則',
    subtitle: 'HKDSE 物理科互動學習與精準操題平台',
    toggleLang: 'English',
    tabTheory: '考點筆記',
    tabSim: '互動向量沙盒',
    tabMisconceptions: '常犯錯誤',
    tabExercise: '精準操題',
    tabConsolidation: '知識整合',

    theoryTitle: '載流導體在磁場中所受的磁力',
    theorySubtitle:
      '當載流導體置於磁場中時，它會受到磁力作用。此力的方向由弗萊明左手定則（Fleming\'s Left-Hand Rule）決定。',
    formulaTitle: '物理公式',
    formulaDesc: '在均勻磁場 $B$ 中，一根長度為 $L$ 且通有電流 $I$ 的直導線所受的磁力大小為：',
    varsTitle: '公式各項代表：',
    varF: '$F$: 磁力（單位：牛頓，$\\text{N}$）',
    varB: '$B$: 磁場強度（單位：特斯拉，$\\text{T}$）',
    varI: '$I$: 傳統電流（單位：安培，$\\text{A}$）',
    varL: '$L$: 在磁場中的導線長度（單位：米，$\\text{m}$）',
    varTheta: '$\\theta$: 磁場方向與電流方向之間的夾角',
    ruleTitle: '弗萊明左手定則之手指對齊',
    ruleF: '大拇指（Thumb）= 磁力方向（F / Motion）',
    ruleB: '食指（First Finger）= 磁場方向（B, 北極 N 指向南極 S）',
    ruleI: '中指（SeCond Finger）= 電流方向（I, 正電荷流動方向）',
    ruleTip: '💡 DSE 應試貼士：請確保大拇指、食指和中指互相垂直！',

    up: '向上 (↑)',
    down: '向下 (↓)',
    left: '向左 (←)',
    right: '向右 (→)',
    intoPage: '入紙面 (⊗)',
    outOfPage: '出紙面 (⊙)',
    noForce: '無磁力（平行 / 0 N）',

    sandboxTitle: '3D 互動向量沙盒',
    sandboxDesc:
      '自由選擇磁場方向（B）和電流方向（I），即時透過弗萊明左手定則計算出磁力（F）的立體方向。',
    selectB: '1. 選擇磁場方向 (B)',
    selectI: '2. 選擇電流方向 (I)',
    forceResult: '計算所得之磁力方向 (F):',
    interactiveModel: '3D 正交坐標模型投影',

    drillTitle: '弗萊明左手定則・即時腦力操練',
    drillDesc:
      'DSE 物理極度考驗考生的三維空間能力。您可以直接點擊 3D 立體模型中的發光靶點，或是使用按鈕來作答！',
    score: '得分',
    streak: '連續答對',
    correctStreak: '目前連勝 🔥',
    highestStreak: '最高連勝 🏆',
    generateQuestion: '下一題',
    submitAnswer: '提交答案',
    checkAnswer: '檢查答案',
    question: '題目',
    drillsDescription: {
      q1: '一條載有傳統電流的導線方向為 **{I}**，置於磁場方向為 **{B}** 的均勻磁場中。導線受到的磁力方向為何？',
      q2: '一束質子（帶正電）的運動方向為 **{I}**，進入磁場方向為 **{B}** 的均勻磁場。質子受到的磁力方向為何？',
      q3: '一束電子（帶負電）的運動方向為 **{I}**，進入磁場方向為 **{B}** 的均勻磁場。電子受到的磁力方向為何？',
    },
    correct: '答對了！🎉 太棒了。',
    incorrect: '答案錯誤。讓我們來看看左手對齊步驟：',
    drillExplainTitle: '逐步手勢對齊教學：',
    drillStep1: '1. 確定電流方向 (I)：傳統電流方向與電子運動方向相反。因此電流方向為 **{I_dir}**。',
    drillStep2: '2. 定位食指 (B)：將你的食指指向 **{B_dir}**。',
    drillStep3: '3. 定位中指 (I)：保持食指不動，旋轉手腕將中指指向 **{I_dir}**。',
    drillStep4: '4. 大拇指 (F)：此時大拇指自然指向的 **{F_dir}** 就是磁力方向！',
    interactivePrompt: '直接點擊 3D 立體投影中的發光靶點 (F)，或使用下方按鈕選擇受力方向：',

    misTitle: 'HKDSE 物理科常犯錯誤與陷阱',
    misSubtitle: '避免這些在公開考試中使無數考生痛失分數的典型錯誤。',
    myths: [
      {
        myth: '用錯右手（混淆左右手定則）',
        reality:
          '弗萊明左手定則用於「電能轉化為動能」（電動機/馬達，因電流與磁場而受力）。弗萊明右手定則用於「動能轉化為電能」（發電機/電磁感應）。計算馬達或載流導線受力時，必定要使用「左」手！',
      },
      {
        myth: '直接將電子的運動方向當作電流方向',
        reality:
          '傳統電流（$I$）的定義是「正電荷」的流動方向。如果電子（負電荷）向左運動，其產生的傳統電流方向實際上是「向右」。在應用左手定則前，必須先把負電荷運動方向反轉！',
      },
      {
        myth: '以為只要有電流和磁場就必然會產生磁力',
        reality:
          '磁力公式為 $F = BIL \\sin\\theta$。如果電流方向與磁場方向平行（或反平行，$\\theta = 0^\\circ$ 或 $180^\\circ$），$\\sin\\theta = 0$，此時導體受到的磁力為零！',
      },
    ],

    exTitle: 'HKDSE 模擬多項選擇題',
    exSubtitle: '由專業 DSE 物理導師設計，測試你在真實試題中的應用能力。',
    questions: [
      {
        id: 1,
        text: '一根銅棒水平懸掛在 U 形磁鐵的磁極之間。當電流由左向右接通時，銅棒向外擺動離開磁鐵。以下哪項改動會使銅棒向內擺動？',
        options: [
          '僅將電流方向反向。',
          '僅將磁極對調。',
          '將電流加倍並將磁極對調。',
          '僅將電流反向 或 僅將磁極對調。',
        ],
        ans: 3,
        hint: '若要改變磁力方向，必須改變 B 或 I 的其中之一。如果同時改變兩者，產生的效果會互相抵消。',
        explain:
          '改變其中一個變量（電流或磁場方向）都會令力反向（由向外變向內）。若兩者同時改變（選項 C），力方向保持不變。因此，答案是選項 D。',
      },
      {
        id: 2,
        text: '一個甲種粒子（帶正電的氦核）及一個乙種粒子（高速電子，帶負電）射入一個垂直指向紙面的均勻磁場中。兩者均水平自左向右射入，它們的偏轉方向分別為何？',
        options: [
          '甲種粒子向上偏轉，乙種粒子向下偏轉',
          '甲種粒子向下偏轉，乙種粒子向上偏轉',
          '兩者皆向上偏轉',
          '兩者皆向下偏轉',
        ],
        ans: 0,
        hint: '甲種粒子為正電（電流向右）。乙種粒子為負電（電流向左）。磁場 B 均為指向紙面（入紙面）。',
        explain:
          '對甲種粒子（+）：B指向紙面，I向右 $\\rightarrow$ 大拇指向上。對乙種粒子（-）：B指向紙面，I向左（與運動方向相反）$\\rightarrow$ 大拇指向下。因此甲向上偏轉，乙向下偏轉。',
      },
      {
        id: 3,
        text: '一個通有順時針電流的矩形線圈放置在水平向右的均勻磁場中。線圈頂邊和底邊所受的磁力分別為何？',
        options: [
          '頂邊：受向上力；底邊：受向下力。',
          '頂邊：受向下力；底邊：受向上力。',
          '兩邊均不受磁力作用。',
          '頂邊：受入紙面力；底邊：受出紙面力。',
        ],
        ans: 2,
        hint: '注意線圈頂邊和底邊的電流方向，它們是否與水平向右的磁場平行？',
        explain:
          '磁場方向水平向右。頂邊電流向右（與 B 平行），底邊電流向左（與 B 反平行）。因為夾角 $\\theta = 0^\\circ$ 或 $180^\\circ$，$\\sin\\theta = 0$，故兩邊受力均為零。',
      },
    ],

    conTitle: '知識整合與複習清單',
    conSubtitle: '快速對照工具，確保你在 HKDSE 電磁學考題中奪取滿分。',
    colCriteria: '比較維度',
    colLeft: '弗萊明左手定則',
    colRight: '右手螺旋定則',
    checklistTitle: 'DSE 物理科合格/奪星自我檢測',
    checklist: [
      '我能正確判斷正、負電荷運動時所對應的傳統電流（I）方向。',
      '我能靈活擺出左手互相垂直的三根手指，並配合題目旋轉手腕。',
      '我明白當電流與磁場線平行時，所受的磁力為零。',
      '我清楚知道弗萊明左手定則（電動機效應）與右手定則（電磁感應）的應用區別。',
    ],
  },
};

// ---------------------------------------------------------------------------
// Vector directions and 3D projection rendering coordinates
// ---------------------------------------------------------------------------
const directions = {
  up: { vec: [0, 1, 0], labelKey: 'up', coords: { x: 100, y: 35 } },
  down: { vec: [0, -1, 0], labelKey: 'down', coords: { x: 100, y: 165 } },
  left: { vec: [-1, 0, 0], labelKey: 'left', coords: { x: 35, y: 100 } },
  right: { vec: [1, 0, 0], labelKey: 'right', coords: { x: 165, y: 100 } },
  intoPage: { vec: [0, 0, -1], labelKey: 'intoPage', coords: { x: 140, y: 60 } },
  outOfPage: { vec: [0, 0, 1], labelKey: 'outOfPage', coords: { x: 60, y: 140 } },
};

const calculateForce = (bKey, iKey) => {
  const bVec = directions[bKey].vec;
  const iVec = directions[iKey].vec;
  const fx = iVec[1] * bVec[2] - iVec[2] * bVec[1];
  const fy = iVec[2] * bVec[0] - iVec[0] * bVec[2];
  const fz = iVec[0] * bVec[1] - iVec[1] * bVec[0];
  const magnitude = Math.sqrt(fx * fx + fy * fy + fz * fz);
  if (magnitude < 0.1) return 'noForce';
  const nfx = Math.round(fx / magnitude);
  const nfy = Math.round(fy / magnitude);
  const nfz = Math.round(fz / magnitude);
  for (const [key, dir] of Object.entries(directions)) {
    if (dir.vec[0] === nfx && dir.vec[1] === nfy && dir.vec[2] === nfz) return key;
  }
  return 'noForce';
};

// ---------------------------------------------------------------------------
// Main App Component
// ---------------------------------------------------------------------------
export default function App() {
  const [lang, setLang] = useState('en');
  const [activeTab, setActiveTab] = useState('theory');

  // Sandbox state
  const [sandboxB, setSandboxB] = useState('right');
  const [sandboxI, setSandboxI] = useState('up');
  const [sandboxF, setSandboxF] = useState('intoPage');

  // Drilling state
  const [drillScore, setDrillScore] = useState(0);
  const [drillStreak, setDrillStreak] = useState(0);
  const [highestStreak, setHighestStreak] = useState(0);
  const [drillQuestion, setDrillQuestion] = useState(null);
  const [selectedDrillAns, setSelectedDrillAns] = useState(null);
  const [isDrillAnswered, setIsDrillAnswered] = useState(false);
  const [isDrillCorrect, setIsDrillCorrect] = useState(false);
  const [drillHoveredForce, setDrillHoveredForce] = useState(null);

  // Exercise state
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showExHints, setShowExHints] = useState({});
  const [checkedAnswers, setCheckedAnswers] = useState({});

  useEffect(() => {
    setSandboxF(calculateForce(sandboxB, sandboxI));
  }, [sandboxB, sandboxI]);

  const generateNewDrill = () => {
    const qTypes = ['q1', 'q2', 'q3'];
    const randomType = qTypes[Math.floor(Math.random() * qTypes.length)];
    let bKey, iKey, fKey;
    let tries = 0;
    do {
      const keys = Object.keys(directions);
      bKey = keys[Math.floor(Math.random() * keys.length)];
      iKey = keys[Math.floor(Math.random() * keys.length)];
      fKey = calculateForce(bKey, iKey);
      tries++;
    } while ((fKey === 'noForce' || bKey === iKey) && tries < 100);

    let conventionalIKey = iKey;
    if (randomType === 'q3') {
      const originalVec = directions[iKey].vec;
      const reversedVec = originalVec.map((v) => -v);
      conventionalIKey = Object.keys(directions).find(
        (k) =>
          directions[k].vec[0] === reversedVec[0] &&
          directions[k].vec[1] === reversedVec[1] &&
          directions[k].vec[2] === reversedVec[2]
      );
    }

    const correctForce = calculateForce(bKey, conventionalIKey);

    setDrillQuestion({ type: randomType, b: bKey, i: iKey, conventionalI: conventionalIKey, correctForce });
    setSelectedDrillAns(null);
    setIsDrillAnswered(false);
    setDrillHoveredForce(null);
  };

  useEffect(() => {
    generateNewDrill();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDrillSubmit = (chosenDirection) => {
    if (isDrillAnswered) return;
    setSelectedDrillAns(chosenDirection);
    const isCorrect = chosenDirection === drillQuestion.correctForce;
    setIsDrillCorrect(isCorrect);
    setIsDrillAnswered(true);
    if (isCorrect) {
      const newStreak = drillStreak + 1;
      setDrillStreak(newStreak);
      setDrillScore(drillScore + 10);
      if (newStreak > highestStreak) setHighestStreak(newStreak);
    } else {
      setDrillStreak(0);
    }
  };

  const toggleLanguage = () => setLang(lang === 'en' ? 'zh' : 'en');

  return (
    <div className="min-h-screen flex flex-col justify-between text-slate-100 pb-12 bg-[#0b0f19]">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-50 transition-colors">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-tr from-blue-600 to-emerald-500 rounded-xl shadow-lg shadow-blue-500/10">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-extrabold tracking-tight text-white">{t[lang].title}</h1>
              <p className="text-xs md:text-sm text-slate-400 font-medium">{t[lang].subtitle}</p>
            </div>
          </div>
          <button
            onClick={toggleLanguage}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-sm font-semibold text-slate-200 border border-slate-700 rounded-lg transition duration-200 shadow-sm"
          >
            {t[lang].toggleLang}
          </button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <main className="max-w-6xl w-full mx-auto px-4 mt-6 flex-grow">
        <div className="flex overflow-x-auto bg-slate-900 p-1.5 rounded-xl border border-slate-800 mb-8 gap-1">
          {[
            {
              id: 'theory',
              label: t[lang].tabTheory,
              icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
            },
            {
              id: 'sim',
              label: t[lang].tabSim,
              icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
            },
            {
              id: 'misconceptions',
              label: t[lang].tabMisconceptions,
              icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
            },
            {
              id: 'exercise',
              label: t[lang].tabExercise,
              icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4',
            },
            { id: 'consolidation', label: t[lang].tabConsolidation, icon: 'M4 6h16M4 12h16M4 18h7' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d={tab.icon} />
              </svg>
              {tab.label}
            </button>
          ))}
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* TAB 1: Theory                                                       */}
        {/* ------------------------------------------------------------------ */}
        {activeTab === 'theory' && (
          <div className="space-y-8">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-3 flex items-center gap-3">
                <span className="w-1.5 h-6 bg-blue-500 rounded-full"></span>
                {t[lang].theoryTitle}
              </h2>
              <p className="text-slate-300 leading-relaxed mb-8">{t[lang].theorySubtitle}</p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Formula Card */}
                <div className="bg-slate-950 rounded-xl p-6 border border-slate-800">
                  <h3 className="text-lg font-bold text-emerald-400 mb-3">{t[lang].formulaTitle}</h3>
                  <p className="text-sm text-slate-400 mb-6">{t[lang].formulaDesc}</p>
                  <div className="text-center py-6 bg-slate-900/50 rounded-lg border border-slate-800 mb-6">
                    <Latex text="$$F = B I L \sin\theta$$" block />
                  </div>
                  <h4 className="text-sm font-bold text-slate-300 mb-3">{t[lang].varsTitle}</h4>
                  <ul className="space-y-3.5 text-sm text-slate-300">
                    {[
                      { color: 'bg-blue-500', key: 'varF' },
                      { color: 'bg-emerald-500', key: 'varB' },
                      { color: 'bg-red-500', key: 'varI' },
                      { color: 'bg-purple-500', key: 'varL' },
                      { color: 'bg-yellow-500', key: 'varTheta' },
                    ].map(({ color, key }) => (
                      <li key={key} className="flex items-start gap-3">
                        <span className={`w-1.5 h-1.5 rounded-full ${color} mt-2`}></span>
                        <span>
                          <Latex text={t[lang][key]} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Hand Description */}
                <div className="bg-slate-950 rounded-xl p-6 border border-slate-800 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-blue-400 mb-5">{t[lang].ruleTitle}</h3>
                    <div className="space-y-5">
                      {[
                        {
                          label: 'F',
                          sub: 'Thumb / 大拇指',
                          text: t[lang].ruleF,
                          bg: 'bg-red-950/20',
                          border: 'border-red-900/40',
                          iconBg: 'bg-red-500/20',
                          iconColor: 'text-red-500',
                        },
                        {
                          label: 'B',
                          sub: 'First Finger / 食指',
                          text: t[lang].ruleB,
                          bg: 'bg-blue-950/20',
                          border: 'border-blue-900/40',
                          iconBg: 'bg-blue-500/20',
                          iconColor: 'text-blue-500',
                        },
                        {
                          label: 'I',
                          sub: 'SeCond Finger / 中指',
                          text: t[lang].ruleI,
                          bg: 'bg-emerald-950/20',
                          border: 'border-emerald-900/40',
                          iconBg: 'bg-emerald-500/20',
                          iconColor: 'text-emerald-500',
                        },
                      ].map(({ label, sub, text, bg, border, iconBg, iconColor }) => (
                        <div key={label} className={`flex items-center gap-4 ${bg} border ${border} p-3.5 rounded-xl`}>
                          <div className={`w-10 h-10 rounded-lg ${iconBg} flex items-center justify-center ${iconColor} font-extrabold text-lg`}>
                            {label}
                          </div>
                          <div>
                            <div className="text-xs text-slate-400">{sub}</div>
                            <div className="font-bold text-slate-200">{text}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6 bg-blue-900/10 border border-blue-800/30 p-4 rounded-xl text-sm text-blue-300 font-medium">
                    {t[lang].ruleTip}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB 2: Sandbox                                                      */}
        {/* ------------------------------------------------------------------ */}
        {activeTab === 'sim' && (
          <div className="space-y-8">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-3 flex items-center gap-3">
                <span className="w-1.5 h-6 bg-indigo-500 rounded-full"></span>
                {t[lang].sandboxTitle}
              </h2>
              <p className="text-slate-300 leading-relaxed mb-8">{t[lang].sandboxDesc}</p>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Controls */}
                <div className="lg:col-span-5 space-y-6">
                  {/* B Field */}
                  <div className="bg-slate-950 p-5 rounded-xl border border-slate-800">
                    <label className="block text-sm font-bold text-blue-400 mb-3">{t[lang].selectB}</label>
                    <div className="grid grid-cols-2 gap-2">
                      {Object.keys(directions).map((dir) => (
                        <button
                          key={`B-${dir}`}
                          onClick={() => setSandboxB(dir)}
                          className={`py-2.5 px-3 rounded-lg text-xs font-semibold border transition duration-200 flex items-center justify-center gap-2 ${
                            sandboxB === dir
                              ? 'bg-blue-600/25 text-blue-300 border-blue-500/80 shadow-inner'
                              : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-slate-200'
                          }`}
                        >
                          {t[lang][dir]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Current */}
                  <div className="bg-slate-950 p-5 rounded-xl border border-slate-800">
                    <label className="block text-sm font-bold text-emerald-400 mb-3">{t[lang].selectI}</label>
                    <div className="grid grid-cols-2 gap-2">
                      {Object.keys(directions).map((dir) => (
                        <button
                          key={`I-${dir}`}
                          onClick={() => setSandboxI(dir)}
                          className={`py-2.5 px-3 rounded-lg text-xs font-semibold border transition duration-200 flex items-center justify-center gap-2 ${
                            sandboxI === dir
                              ? 'bg-emerald-600/25 text-emerald-300 border-emerald-500/80 shadow-inner'
                              : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-slate-200'
                          }`}
                        >
                          {t[lang][dir]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Force result */}
                  <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 border-t-2 border-t-red-500">
                    <label className="block text-xs uppercase tracking-wider font-extrabold text-slate-400 mb-2">
                      {t[lang].forceResult}
                    </label>
                    <div className="text-xl font-black text-red-500 flex items-center gap-2">
                      <span className="p-1.5 bg-red-950/30 rounded-lg text-red-400">
                        <svg className="w-5 h-5 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </span>
                      {t[lang][sandboxF]}
                    </div>
                  </div>
                </div>

                {/* SVG Model */}
                <div className="lg:col-span-7 bg-slate-950 rounded-xl p-6 border border-slate-800 flex flex-col justify-between items-center min-h-[400px]">
                  <span className="text-xs uppercase tracking-wider font-extrabold text-slate-500 self-start">
                    {t[lang].interactiveModel}
                  </span>
                  <div className="relative w-full max-w-[320px] h-[280px] flex items-center justify-center">
                    <svg width="100%" height="100%" viewBox="0 0 200 200" className="overflow-visible">
                      <defs>
                        {['b', 'i', 'f'].map((id) => (
                          <marker
                            key={id}
                            id={`arrow-${id}`}
                            viewBox="0 0 10 10"
                            refX="6"
                            refY="5"
                            markerWidth="6"
                            markerHeight="6"
                            orient="auto-start-reverse"
                          >
                            <path
                              d="M 0 2 L 10 5 L 0 8 z"
                              fill={id === 'b' ? '#3b82f6' : id === 'i' ? '#10b981' : '#ef4444'}
                            />
                          </marker>
                        ))}
                      </defs>
                      <circle cx="100" cy="100" r="2" fill="#475569" />
                      <circle cx="100" cy="100" r="70" fill="none" stroke="#1e293b" strokeDasharray="3 3" />
                      <SandboxVector dir={sandboxB} color="#3b82f6" markerId="arrow-b" />
                      <SandboxVector dir={sandboxI} color="#10b981" markerId="arrow-i" />
                      <SandboxVector dir={sandboxF} color="#ef4444" markerId="arrow-f" />
                      <text x="180" y="105" fill="#64748b" fontSize="10" fontWeight="bold">X</text>
                      <text x="100" y="20" fill="#64748b" fontSize="10" fontWeight="bold">Y</text>
                      <text x="40" y="150" fill="#64748b" fontSize="10" fontWeight="bold">Z</text>
                    </svg>
                    <div className="absolute bottom-1 left-2 flex flex-col gap-1.5 text-xs text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded bg-blue-500 inline-block"></span>
                        <span>B-Field ({t[lang][sandboxB]})</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded bg-emerald-500 inline-block"></span>
                        <span>Current ({t[lang][sandboxI]})</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded bg-red-500 inline-block"></span>
                        <span>Force ({t[lang][sandboxF]})</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-center w-full bg-slate-900 border border-slate-800 rounded-lg p-3 text-xs text-slate-400 leading-normal">
                    💡 Change directions using left-hand panels. Standard vector math cross product{' '}
                    <Latex text="$\vec{F} = \vec{I} \times \vec{B}$" /> applies.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB 3: Misconceptions                                               */}
        {/* ------------------------------------------------------------------ */}
        {activeTab === 'misconceptions' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-3 flex items-center gap-3">
                <span className="w-1.5 h-6 bg-red-500 rounded-full"></span>
                {t[lang].misTitle}
              </h2>
              <p className="text-slate-300 leading-relaxed mb-8">{t[lang].misSubtitle}</p>
              <div className="space-y-6">
                {t[lang].myths.map((item, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-1 md:grid-cols-12 border border-slate-800 rounded-xl overflow-hidden shadow-lg"
                  >
                    <div className="md:col-span-4 bg-red-950/20 p-5 border-b md:border-b-0 md:border-r border-slate-800 flex flex-col justify-start">
                      <span className="text-red-500 text-xs font-black tracking-widest uppercase bg-red-500/10 px-2 py-0.5 rounded self-start mb-2">
                        MYTH / 常犯錯誤
                      </span>
                      <h4 className="font-extrabold text-slate-200 text-base">{item.myth}</h4>
                    </div>
                    <div className="md:col-span-8 bg-slate-950/50 p-5 flex flex-col justify-center">
                      <span className="text-emerald-400 text-xs font-black tracking-widest uppercase bg-emerald-500/10 px-2 py-0.5 rounded self-start mb-2">
                        REALITY / 正確觀念
                      </span>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        <Latex text={item.reality} />
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB 4: Drill & Exercises                                            */}
        {/* ------------------------------------------------------------------ */}
        {activeTab === 'exercise' && (
          <div className="space-y-10">
            {/* Section A: Continuous Drilling */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                    <span className="w-1.5 h-6 bg-indigo-500 rounded-full"></span>
                    {t[lang].drillTitle}
                  </h2>
                  <p className="text-sm text-slate-400">{t[lang].drillDesc}</p>
                </div>
                {/* Score Dashboard */}
                <div className="flex items-center gap-4 bg-slate-950 px-4 py-2.5 rounded-xl border border-slate-800 self-start">
                  <div className="text-center">
                    <div className="text-[10px] uppercase font-bold text-slate-500">{t[lang].score}</div>
                    <div className="text-lg font-black text-emerald-400">{drillScore}</div>
                  </div>
                  <div className="w-px h-8 bg-slate-800"></div>
                  <div className="text-center">
                    <div className="text-[10px] uppercase font-bold text-slate-400">{t[lang].correctStreak}</div>
                    <div className="text-lg font-black text-amber-500">{drillStreak}</div>
                  </div>
                  <div className="w-px h-8 bg-slate-800"></div>
                  <div className="text-center">
                    <div className="text-[10px] uppercase font-bold text-slate-400">{t[lang].highestStreak}</div>
                    <div className="text-lg font-black text-blue-400">{highestStreak}</div>
                  </div>
                </div>
              </div>

              {drillQuestion && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  {/* Left: Question & Buttons */}
                  <div className="lg:col-span-6 bg-slate-950 p-6 rounded-xl border border-slate-800 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 px-3 py-1 rounded-full">
                          {t[lang].question}
                        </span>
                        <span className="text-xs text-slate-500 font-mono">
                          {drillQuestion.type === 'q1' && 'Conductor Motor Effect / 導體受力'}
                          {drillQuestion.type === 'q2' && 'Positive Ions Deflection / 正電偏轉'}
                          {drillQuestion.type === 'q3' && 'Electron Deflection / 負電偏轉'}
                        </span>
                      </div>
                      <h3 className="text-lg font-medium text-slate-200 mb-6 leading-relaxed">
                        {t[lang].drillsDescription[drillQuestion.type]
                          .replace('{I}', t[lang][drillQuestion.i])
                          .replace('{B}', t[lang][drillQuestion.b])}
                      </h3>
                      <p className="text-xs text-slate-400 mb-4 font-medium flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                        </svg>
                        {t[lang].interactivePrompt}
                      </p>
                      {/* Direction Buttons */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-6">
                        {Object.keys(directions).map((dirKey) => {
                          const isSelected = selectedDrillAns === dirKey;
                          const isCorrectAns = dirKey === drillQuestion.correctForce;
                          let btnStyle = 'bg-slate-900 border-slate-800 hover:bg-slate-800 hover:text-slate-200 text-slate-400';
                          if (isDrillAnswered) {
                            if (isCorrectAns) btnStyle = 'bg-emerald-950/40 border-emerald-500 text-emerald-300 font-extrabold';
                            else if (isSelected) btnStyle = 'bg-red-950/40 border-red-500 text-red-300 font-extrabold';
                            else btnStyle = 'bg-slate-900/30 border-slate-900/50 text-slate-600 cursor-not-allowed';
                          } else if (isSelected) {
                            btnStyle = 'bg-indigo-950/40 border-indigo-500 text-indigo-300 font-extrabold shadow-lg';
                          } else if (drillHoveredForce === dirKey) {
                            btnStyle = 'bg-slate-800 border-indigo-500/40 text-slate-200';
                          }
                          return (
                            <button
                              key={`drill-btn-${dirKey}`}
                              disabled={isDrillAnswered}
                              onClick={() => handleDrillSubmit(dirKey)}
                              onMouseEnter={() => !isDrillAnswered && setDrillHoveredForce(dirKey)}
                              onMouseLeave={() => setDrillHoveredForce(null)}
                              className={`py-3 px-3 rounded-lg text-xs font-semibold border transition-all duration-200 active:scale-95 flex flex-col items-center justify-center gap-1 ${btnStyle}`}
                            >
                              <span className="font-medium text-xs">{t[lang][dirKey]}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Result Banner */}
                    {isDrillAnswered && (
                      <div
                        className={`p-4 rounded-xl border ${
                          isDrillCorrect
                            ? 'bg-emerald-950/15 border-emerald-900/50 text-emerald-300'
                            : 'bg-red-950/15 border-red-900/50 text-red-300'
                        }`}
                      >
                        <div className="flex items-center gap-2 font-bold mb-3">
                          <span className="text-lg">{isDrillCorrect ? '✓' : '✗'}</span>
                          <span className="text-sm">{isDrillCorrect ? t[lang].correct : t[lang].incorrect}</span>
                        </div>
                        <div className="bg-slate-900/60 p-4 rounded-lg text-xs text-slate-300 leading-relaxed border border-slate-800 space-y-2">
                          <h4 className="font-bold text-indigo-400 text-sm mb-1">{t[lang].drillExplainTitle}</h4>
                          <p>{t[lang].drillStep1.replace('{I_dir}', t[lang][drillQuestion.conventionalI])}</p>
                          <p>{t[lang].drillStep2.replace('{B_dir}', t[lang][drillQuestion.b])}</p>
                          <p>{t[lang].drillStep3.replace('{I_dir}', t[lang][drillQuestion.conventionalI])}</p>
                          <p className="font-semibold text-slate-100">
                            {t[lang].drillStep4.replace('{F_dir}', t[lang][drillQuestion.correctForce])}
                          </p>
                        </div>
                        <button
                          onClick={generateNewDrill}
                          className="mt-4 w-full px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg text-sm transition shadow-md shadow-indigo-600/25"
                        >
                          {t[lang].generateQuestion}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Right: Interactive 3D Model */}
                  <div className="lg:col-span-6 bg-slate-950 rounded-xl p-6 border border-slate-800 flex flex-col justify-between items-center min-h-[380px]">
                    <div className="w-full flex justify-between items-center mb-2">
                      <span className="text-xs uppercase tracking-wider font-extrabold text-slate-500">
                        {t[lang].interactiveModel}
                      </span>
                      {!isDrillAnswered && (
                        <span className="text-[10px] bg-red-500/10 text-red-400 px-2 py-0.5 rounded-full font-bold animate-pulse">
                          🎯 Select Force Direction Directly in 3D / 直接在立體模型選擇力方向
                        </span>
                      )}
                    </div>

                    <div className="relative w-full max-w-[320px] h-[280px] flex items-center justify-center">
                      <svg width="100%" height="100%" viewBox="0 0 200 200" className="overflow-visible">
                        <defs>
                          <marker id="drill-arrow-b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 2 L 10 5 L 0 8 z" fill="#3b82f6" />
                          </marker>
                          <marker id="drill-arrow-i" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 2 L 10 5 L 0 8 z" fill="#10b981" />
                          </marker>
                          <marker id="drill-arrow-f-correct" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 2 L 10 5 L 0 8 z" fill="#ef4444" />
                          </marker>
                          <marker id="drill-arrow-f-wrong" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 2 L 10 5 L 0 8 z" fill="#f43f5e" />
                          </marker>
                        </defs>
                        <circle cx="100" cy="100" r="2" fill="#475569" />
                        <circle cx="100" cy="100" r="70" fill="none" stroke="#1e293b" strokeDasharray="3 3" />

                        {/* B field vector */}
                        <DrillVector dir={drillQuestion.b} color="#3b82f6" markerId="drill-arrow-b" />

                        {/* Current / motion vector */}
                        {drillQuestion.type === 'q3' ? (
                          <g>
                            <DrillVectorDashed dir={drillQuestion.i} color="#10b981" />
                            <DrillVector dir={drillQuestion.conventionalI} color="#10b981" markerId="drill-arrow-i" />
                          </g>
                        ) : (
                          <DrillVector dir={drillQuestion.i} color="#10b981" markerId="drill-arrow-i" />
                        )}

                        {/* Clickable force targets OR solution reveals */}
                        {Object.entries(directions).map(([dirKey, dirData]) => {
                          const isCorrect = dirKey === drillQuestion.correctForce;
                          const isSelected = selectedDrillAns === dirKey;
                          const isParallelToBOrI =
                            dirKey === drillQuestion.b ||
                            dirKey === drillQuestion.conventionalI ||
                            directions[dirKey].vec.map((v) => -v).every((v, i) => v === directions[drillQuestion.b].vec[i]) ||
                            directions[dirKey].vec.map((v) => -v).every((v, i) => v === directions[drillQuestion.conventionalI].vec[i]);
                          if (isParallelToBOrI) return null;

                          if (isDrillAnswered) {
                            if (isCorrect) {
                              return (
                                <g key={`3d-f-cor-${dirKey}`}>
                                  <DrillVector dir={dirKey} color="#ef4444" markerId="drill-arrow-f-correct" strokeWidth={5} />
                                  <circle cx={dirData.coords.x} cy={dirData.coords.y} r="10" fill="#10b981" className="animate-ping opacity-25" />
                                </g>
                              );
                            } else if (isSelected) {
                              return (
                                <g key={`3d-f-wrong-${dirKey}`}>
                                  <DrillVector dir={dirKey} color="#f43f5e" dashed markerId="drill-arrow-f-wrong" />
                                </g>
                              );
                            }
                            return null;
                          }

                          // Unanswered: clickable pads
                          const isHovered = drillHoveredForce === dirKey;
                          return (
                            <g
                              key={`clickable-target-${dirKey}`}
                              className="cursor-pointer"
                              onClick={() => handleDrillSubmit(dirKey)}
                              onMouseEnter={() => setDrillHoveredForce(dirKey)}
                              onMouseLeave={() => setDrillHoveredForce(null)}
                            >
                              <DrillDashedLine dir={dirKey} hovered={isHovered} />
                              <circle
                                cx={dirData.coords.x}
                                cy={dirData.coords.y}
                                r={isHovered ? 11 : 8}
                                fill={isHovered ? 'rgba(239,68,68,0.45)' : 'rgba(71,85,105,0.25)'}
                                stroke={isHovered ? '#ef4444' : '#64748b'}
                                strokeWidth="2"
                              />
                              {dirKey === 'intoPage' && (
                                <g stroke={isHovered ? '#ef4444' : '#64748b'} strokeWidth="1.5">
                                  <line x1={dirData.coords.x - 3} y1={dirData.coords.y - 3} x2={dirData.coords.x + 3} y2={dirData.coords.y + 3} />
                                  <line x1={dirData.coords.x + 3} y1={dirData.coords.y - 3} x2={dirData.coords.x - 3} y2={dirData.coords.y + 3} />
                                </g>
                              )}
                              {dirKey === 'outOfPage' && (
                                <circle cx={dirData.coords.x} cy={dirData.coords.y} r="2.5" fill={isHovered ? '#ef4444' : '#64748b'} />
                              )}
                            </g>
                          );
                        })}

                        <text x="180" y="105" fill="#64748b" fontSize="10" fontWeight="bold">X</text>
                        <text x="100" y="20" fill="#64748b" fontSize="10" fontWeight="bold">Y</text>
                        <text x="40" y="150" fill="#64748b" fontSize="10" fontWeight="bold">Z</text>
                      </svg>

                      {!isDrillAnswered && (
                        <div className="absolute inset-0 m-auto w-12 h-12 bg-slate-900/90 border border-indigo-500/30 rounded-full flex items-center justify-center pointer-events-none shadow-xl">
                          <span className="text-indigo-400 font-extrabold text-lg animate-pulse">?</span>
                        </div>
                      )}

                      <div className="absolute bottom-1 left-2 flex flex-col gap-1 text-[11px] text-slate-400">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded bg-blue-500 inline-block"></span>
                          <span>B-Field ({t[lang][drillQuestion.b]})</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded bg-emerald-500 inline-block"></span>
                          <span>
                            {drillQuestion.type === 'q3'
                              ? `Current I (${t[lang][drillQuestion.conventionalI]})`
                              : `Current I (${t[lang][drillQuestion.i]})`}
                          </span>
                        </div>
                        {isDrillAnswered && (
                          <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded bg-red-500 inline-block"></span>
                            <span>Force F ({t[lang][drillQuestion.correctForce]})</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="text-center w-full bg-slate-900 border border-slate-800 rounded-lg p-3 text-xs text-slate-400 leading-relaxed">
                      {drillQuestion.type === 'q3' ? (
                        <span className="text-amber-400 font-medium">
                          ⚠️ Electron Challenge: Dash-line shows physical movement direction, solid-green arrow represents conventional current (opposite).
                        </span>
                      ) : (
                        <span>💡 Mutually perpendicular axes: Blue is Field, Green is Current. Find Red (Force).</span>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Section B: HKDSE MC Questions */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                <span className="w-1.5 h-6 bg-emerald-500 rounded-full"></span>
                {t[lang].exTitle}
              </h2>
              <p className="text-sm text-slate-400 mb-8">{t[lang].exSubtitle}</p>
              <div className="space-y-8">
                {t[lang].questions.map((q, idx) => {
                  const isChecked = checkedAnswers[q.id];
                  const selectedOpt = selectedAnswers[q.id];
                  const isCorrect = selectedOpt === q.ans;
                  return (
                    <div key={q.id} className="bg-slate-950 p-6 rounded-xl border border-slate-800">
                      <h3 className="font-bold text-slate-200 text-sm md:text-base leading-relaxed mb-4">
                        Q{idx + 1}. {q.text}
                      </h3>
                      <div className="space-y-2.5 mb-5">
                        {q.options.map((opt, optIdx) => {
                          let optStyle = 'bg-slate-900 border-slate-800 hover:bg-slate-800 hover:text-slate-200 text-slate-300';
                          if (selectedOpt === optIdx) optStyle = 'bg-indigo-950/40 border-indigo-500 text-indigo-300 font-semibold';
                          if (isChecked) {
                            if (optIdx === q.ans) optStyle = 'bg-emerald-950/40 border-emerald-500 text-emerald-300 font-semibold';
                            else if (selectedOpt === optIdx) optStyle = 'bg-red-950/40 border-red-500 text-red-300 font-semibold';
                            else optStyle = 'bg-slate-900/30 border-slate-900/50 text-slate-600 cursor-not-allowed';
                          }
                          return (
                            <button
                              key={optIdx}
                              disabled={isChecked}
                              onClick={() => setSelectedAnswers({ ...selectedAnswers, [q.id]: optIdx })}
                              className={`w-full text-left py-3 px-4 rounded-lg text-xs md:text-sm border transition duration-150 flex items-start gap-3 ${optStyle}`}
                            >
                              <span className="bg-slate-950 px-2 py-0.5 rounded text-xs font-bold font-mono text-indigo-400">
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          disabled={selectedOpt === undefined || isChecked}
                          onClick={() => setCheckedAnswers({ ...checkedAnswers, [q.id]: true })}
                          className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold rounded-lg transition"
                        >
                          {t[lang].checkAnswer}
                        </button>
                        <button
                          onClick={() => setShowExHints({ ...showExHints, [q.id]: !showExHints[q.id] })}
                          className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-lg transition border border-slate-700"
                        >
                          Hint / 提示
                        </button>
                      </div>
                      {showExHints[q.id] && (
                        <div className="mt-4 p-4 bg-slate-900 border border-indigo-900/40 text-xs text-indigo-300 rounded-lg">
                          💡 <strong>Hint:</strong> {q.hint}
                        </div>
                      )}
                      {isChecked && (
                        <div
                          className={`mt-4 p-4 rounded-lg text-xs leading-relaxed border ${
                            isCorrect
                              ? 'bg-emerald-950/15 border-emerald-900/40 text-emerald-300'
                              : 'bg-red-950/15 border-red-900/40 text-red-300'
                          }`}
                        >
                          <div className="font-bold text-sm mb-1.5">{isCorrect ? '✓ Correct' : '✗ Incorrect'}</div>
                          <p>
                            <Latex text={q.explain} />
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB 5: Consolidation                                                */}
        {/* ------------------------------------------------------------------ */}
        {activeTab === 'consolidation' && (
          <div className="space-y-8">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-3 flex items-center gap-3">
                <span className="w-1.5 h-6 bg-blue-500 rounded-full"></span>
                {t[lang].conTitle}
              </h2>
              <p className="text-slate-300 leading-relaxed mb-8">{t[lang].conSubtitle}</p>

              {/* Comparison Table */}
              <div className="overflow-x-auto rounded-xl border border-slate-800 mb-8 shadow-lg">
                <table className="w-full text-left text-sm text-slate-300">
                  <thead className="bg-slate-950 text-xs uppercase tracking-wider text-slate-400 font-bold border-b border-slate-800">
                    <tr>
                      <th className="px-6 py-4">{t[lang].colCriteria}</th>
                      <th className="px-6 py-4 text-blue-400">{t[lang].colLeft}</th>
                      <th className="px-6 py-4 text-emerald-400">{t[lang].colRight}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 bg-slate-900/50">
                    <tr>
                      <td className="px-6 py-4 font-bold text-slate-200">Usage / 主要用途</td>
                      <td className="px-6 py-4">
                        To find the direction of magnetic force on a carrying conductor (Motor Effect). / 判斷載流導體在磁場中所受磁力的方向（電動機效應）。
                      </td>
                      <td className="px-6 py-4">
                        To find the direction of magnetic field produced by current. / 判斷電流所產生的磁場繞行方向。
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 font-bold text-slate-200">Hand / 使用哪隻手</td>
                      <td className="px-6 py-4 text-blue-300 font-semibold">Left Hand / 左手</td>
                      <td className="px-6 py-4 text-emerald-300 font-semibold">Right Hand / 右手</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 font-bold text-slate-200">Fingers Definition / 指標對應</td>
                      <td className="px-6 py-4">
                        Thumb: Force (<Latex text="$F$" />)<br />
                        First: Field (<Latex text="$B$" />)<br />
                        Second: Current (<Latex text="$I$" />)
                      </td>
                      <td className="px-6 py-4">
                        Thumb: Current direction / Solenoid axial Field
                        <br />
                        Other Fingers: Circular Field lines / Solenoid current loops
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Checklist */}
              <div className="bg-slate-950 p-6 rounded-xl border border-slate-800">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <span className="p-1 bg-emerald-500/10 text-emerald-400 rounded-lg font-bold">✓</span>
                  {t[lang].checklistTitle}
                </h3>
                <ul className="space-y-3">
                  {t[lang].checklist.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-300 leading-normal">
                      <input type="checkbox" className="mt-1 accent-indigo-500 w-4 h-4 cursor-pointer" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 text-center text-xs text-slate-500 max-w-6xl mx-auto px-4 w-full">
        <div className="border-t border-slate-800 pt-6">
          © 2026 Gemini Physics &amp; Web Edu Platform. Tailored for HKDSE Physics Syllabus.
        </div>
      </footer>
    </div>
  );
}

// ---------------------------------------------------------------------------
// SVG helper sub-components (reduce repeated inline conditionals)
// ---------------------------------------------------------------------------
function SandboxVector({ dir, color, markerId }) {
  const w = 4;
  switch (dir) {
    case 'right': return <line x1="100" y1="100" x2="165" y2="100" stroke={color} strokeWidth={w} markerEnd={`url(#${markerId})`} />;
    case 'left':  return <line x1="100" y1="100" x2="35"  y2="100" stroke={color} strokeWidth={w} markerEnd={`url(#${markerId})`} />;
    case 'up':    return <line x1="100" y1="100" x2="100" y2="35"  stroke={color} strokeWidth={w} markerEnd={`url(#${markerId})`} />;
    case 'down':  return <line x1="100" y1="100" x2="100" y2="165" stroke={color} strokeWidth={w} markerEnd={`url(#${markerId})`} />;
    case 'outOfPage':
      return (
        <g>
          <line x1="100" y1="100" x2="65" y2="135" stroke={color} strokeWidth={w} markerEnd={`url(#${markerId})`} />
          <circle cx="65" cy="135" r="12" fill="#0f172a" stroke={color} strokeWidth="2" />
          <circle cx="65" cy="135" r="3" fill={color} />
        </g>
      );
    case 'intoPage':
      return (
        <g>
          <line x1="100" y1="100" x2="135" y2="65" stroke={color} strokeWidth={w} markerEnd={`url(#${markerId})`} />
          <circle cx="135" cy="65" r="12" fill="#0f172a" stroke={color} strokeWidth="2" />
          <line x1="127" y1="57" x2="143" y2="73" stroke={color} strokeWidth="2" />
          <line x1="143" y1="57" x2="127" y2="73" stroke={color} strokeWidth="2" />
        </g>
      );
    default: return null;
  }
}

function DrillVector({ dir, color, markerId, strokeWidth = 4, dashed = false }) {
  const dash = dashed ? '4 2' : undefined;
  switch (dir) {
    case 'right': return <line x1="100" y1="100" x2="165" y2="100" stroke={color} strokeWidth={strokeWidth} strokeDasharray={dash} markerEnd={`url(#${markerId})`} />;
    case 'left':  return <line x1="100" y1="100" x2="35"  y2="100" stroke={color} strokeWidth={strokeWidth} strokeDasharray={dash} markerEnd={`url(#${markerId})`} />;
    case 'up':    return <line x1="100" y1="100" x2="100" y2="35"  stroke={color} strokeWidth={strokeWidth} strokeDasharray={dash} markerEnd={`url(#${markerId})`} />;
    case 'down':  return <line x1="100" y1="100" x2="100" y2="165" stroke={color} strokeWidth={strokeWidth} strokeDasharray={dash} markerEnd={`url(#${markerId})`} />;
    case 'outOfPage':
      return (
        <g>
          <line x1="100" y1="100" x2="65" y2="135" stroke={color} strokeWidth={strokeWidth} strokeDasharray={dash} />
          <circle cx="65" cy="135" r="12" fill="#0f172a" stroke={color} strokeWidth="2" />
          <circle cx="65" cy="135" r="3" fill={color} />
        </g>
      );
    case 'intoPage':
      return (
        <g>
          <line x1="100" y1="100" x2="135" y2="65" stroke={color} strokeWidth={strokeWidth} strokeDasharray={dash} />
          <circle cx="135" cy="65" r="12" fill="#0f172a" stroke={color} strokeWidth="2" />
          <line x1="127" y1="57" x2="143" y2="73" stroke={color} strokeWidth="2" />
          <line x1="143" y1="57" x2="127" y2="73" stroke={color} strokeWidth="2" />
        </g>
      );
    default: return null;
  }
}

function DrillVectorDashed({ dir, color }) {
  const w = 2, dash = '3 3';
  switch (dir) {
    case 'right': return <line x1="100" y1="100" x2="160" y2="100" stroke={color} strokeWidth={w} strokeDasharray={dash} />;
    case 'left':  return <line x1="100" y1="100" x2="40"  y2="100" stroke={color} strokeWidth={w} strokeDasharray={dash} />;
    case 'up':    return <line x1="100" y1="100" x2="100" y2="40"  stroke={color} strokeWidth={w} strokeDasharray={dash} />;
    case 'down':  return <line x1="100" y1="100" x2="100" y2="160" stroke={color} strokeWidth={w} strokeDasharray={dash} />;
    case 'outOfPage':
      return (
        <g>
          <line x1="100" y1="100" x2="65" y2="135" stroke={color} strokeWidth={w} strokeDasharray={dash} />
          <circle cx="65" cy="135" r="10" fill="none" stroke={color} strokeWidth="1.5" strokeDasharray="2 2" />
        </g>
      );
    case 'intoPage':
      return (
        <g>
          <line x1="100" y1="100" x2="135" y2="65" stroke={color} strokeWidth={w} strokeDasharray={dash} />
          <circle cx="135" cy="65" r="10" fill="none" stroke={color} strokeWidth="1.5" strokeDasharray="2 2" />
        </g>
      );
    default: return null;
  }
}

function DrillDashedLine({ dir, hovered }) {
  const stroke = hovered ? '#ef4444' : '#475569';
  const sw = hovered ? 2.5 : 1.5;
  switch (dir) {
    case 'right':    return <line x1="100" y1="100" x2="160" y2="100" stroke={stroke} strokeWidth={sw} strokeDasharray="2 2" />;
    case 'left':     return <line x1="100" y1="100" x2="40"  y2="100" stroke={stroke} strokeWidth={sw} strokeDasharray="2 2" />;
    case 'up':       return <line x1="100" y1="100" x2="100" y2="40"  stroke={stroke} strokeWidth={sw} strokeDasharray="2 2" />;
    case 'down':     return <line x1="100" y1="100" x2="100" y2="160" stroke={stroke} strokeWidth={sw} strokeDasharray="2 2" />;
    case 'outOfPage':  return <line x1="100" y1="100" x2="68"  y2="132" stroke={stroke} strokeWidth={sw} strokeDasharray="2 2" />;
    case 'intoPage': return <line x1="100" y1="100" x2="132" y2="68"  stroke={stroke} strokeWidth={sw} strokeDasharray="2 2" />;
    default: return null;
  }
}
