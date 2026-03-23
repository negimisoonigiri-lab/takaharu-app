function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const DESCRIPTION_DICT = {
  都: {
    strengths: [
      "自分が火をつけた流れを前に進めやすいです",
      "勢いを実行に乗せやすいです"
    ],
    cautions: [
      "速さが先に出すぎると、周囲との噛み合わせに差が出ることがあります"
    ],
    oneLine: "都タイプは流れを生む始まりの色です。"
  },

  町: {
    strengths: [
      "人と人をつなぐ力があります",
      "状況に合わせて動けます"
    ],
    cautions: [
      "周囲に合わせすぎることがあります"
    ],
    oneLine: "町タイプは内と外をつなぐ色です。"
  },

  里: {
    strengths: [
      "内側で深く考える力があります",
      "安定した継続力があります"
    ],
    cautions: [
      "慎重さが強いと、動き出しが遅れることがあります"
    ],
    oneLine: "里タイプは守り育てる色です。"
  }
};

const miyakoIntroPool = [
  "このタイプは、自分の内側にある基準から動き出す力がはっきりしています。",
  "このタイプは、外の空気より先に自分の中の判断から流れを起こしやすいです。",
  "このタイプは、周囲に合わせて整うより、自分の軸から始めることで本来の力が出ます。"
];

const miyakoMotionPool = [
  "動き方にも迷いの少なさがあり、流れを自分から作る側に回りやすいです",
  "受け身で待つより、自分から方向を決めて進める動きが出やすいです",
  "場面によっては先頭に立ち、流れそのものを作る動きになります"
];

const miyakoValuePool = [
  "停滞した場面でも空気を切り替える力になります",
  "曖昧な場面でも方向を生み出せる強さがあります",
  "周囲が止まりやすい場面ほど価値が出やすいです"
];

const miyakoClosingPool = [
  "周囲に合わせるために熱量を落とすより、自分の軸を保ったまま動いたほうがこのタイプは活きます。",
  "遠慮して始まりの力を弱めるより、自分の判断を活かしたほうが全体の流れも動きやすくなります。",
  "自分の中にある始まりの力をそのまま使えたとき、このタイプの強さはかなりはっきり出ます。"
];

const miyakoBridgePool = [
  "そのため、",
  "だからこそ、",
  "この性質があるため、"
];

const overviewTemplateMap = {
  "都都": ({ intro, motion, value, closing, bridge }) =>
    `${intro} ${motion}。周囲の反応を待って形を整えるより、自分の判断から先に流れを起こすことで持ち味が強く出ます。${bridge}${value}。${closing}`,

  "都町": ({ intro, motion, value, closing, bridge }) =>
    `${intro} ${motion}。自分から始める力が核にありつつ、周囲との接続を通したときにその強さがより安定して形になります。${bridge}${value}。${closing}`,

  "都里": ({ intro, motion, value, closing, bridge }) =>
    `${intro} ${motion}。ただ、内側の感受性も土台にあるため、強く押し切るだけではない静かな深さを持っています。${bridge}${value}。${closing}`
};

function buildOverview(code5) {
  const center = code5[0];
  const base = code5[1];

  if (center !== "都") {
    return "現在は都タイプの総評生成のみ対応しています。";
  }

  const template = overviewTemplateMap[`${center}${base}`];
  if (!template) {
    return "現在はこの組み合わせの総評生成に未対応です。";
  }

  return template({
    intro: pick(miyakoIntroPool),
    motion: pick(miyakoMotionPool),
    value: pick(miyakoValuePool),
    closing: pick(miyakoClosingPool),
    bridge: pick(miyakoBridgePool)
  });
}

function buildResult(code5, clarity) {
  const center = typeof code5 === "string" ? code5[0] : "";
  const data = DESCRIPTION_DICT[center] || {
    oneLine: "結果の読み込み中です。",
    strengths: [],
    cautions: []
  };

  return {
    typeName: `${center || "不明"}タイプ`,
    oneLine: data.oneLine || "",
    overview: buildOverview(code5 || ""),
    strengths: Array.isArray(data.strengths) ? data.strengths : [],
    cautions: Array.isArray(data.cautions) ? data.cautions : [],

    drift: "このタイプは、勢いが先に立ちすぎると周囲との噛み合わせに差が出やすくなります。",
    loveHint: "恋愛では、自分から流れを作れる強さがあります。相手の速度も少し見ると、関係が安定しやすくなります。",
    workHint: "仕事では、起点を作って前へ進める力が強みです。周囲との接続が噛むほど、持ち味が形になりやすいです。",
    friendshipHint: "友情では、自分から動いて関係を前に進める役になりやすいです。勢いだけで押さず、間を取るとさらに活きます。",
    conclusion: "今の動き方を無理に抑える必要はありません。そこに少しだけ噛み合わせが入るだけで、速さだけでなく通り方まで強い動きに変わっていきます。"
  };
}

module.exports = { buildResult };