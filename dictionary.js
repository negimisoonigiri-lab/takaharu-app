const TYPE_ALIAS = {
  都: "始動型",
  町: "調和型",
  里: "受容型",
};

const oneLinePool = [
  { text: "考える前に動き、流れそのものを切り替えていくタイプです。", tags: ["center:都"] },
  { text: "止まっている空気に対して、自分から最初の一歩を入れやすいタイプです。", tags: ["center:都"] },
  { text: "全体の流れを整えながら、自然に場を成立させていくタイプです。", tags: ["center:町"] },
  { text: "極端に振れず、つなぎながら安定を作っていくタイプです。", tags: ["center:町"] },
  { text: "受け取り、育て、深めながら価値を形にしていくタイプです。", tags: ["center:里"] },
  { text: "表面よりも本質を感じ取り、内側から流れを支えていくタイプです。", tags: ["center:里"] },
];
const overviewMotionPool = [
  {
    text:
      "様子を見るより先に動いたほうが早いと感じやすいところがあります。実際、外から考え続けるより中に入って動かしたときに、流れごと前へ進みやすくなります。",
    tags: ["center:都"]
  },
  {
    text:
      "一度整えてから通したほうがしっくり来やすいところがあります。ズレたまま進めるより、全体が無理なく回る形を作るほうが自然に出やすいです。",
    tags: ["center:町"]
  },
  {
    text:
      "一度内側を通してから動くほうがしっくり来やすいところがあります。すぐに外へ出すより、意味を通してから流す形が自然に出やすいです。",
    tags: ["center:里"]
  }
];
const overviewValuePool = [
  {
    text:
      "そのため、このタイプの強さは速さそのものより、止まっているものに起点を作れるところに出やすいです。動きながら形を合わせていくほど、本来の精度も上がっていきます。",
    tags: ["center:都"]
  },
  {
    text:
      "そのため、このタイプの強さは目立つ動きではなく、全体を崩さず回し続けられるところに出やすいです。気づけば場の安定役になっていることも多いです。",
    tags: ["center:町"]
  },
  {
    text:
      "そのため、このタイプの強さは表に出る速さではなく、内側で深めたものに厚みを持たせて出せるところに出やすいです。",
    tags: ["center:里"]
  }
];
const overviewClosingPool = [
  {
    text:
      "今の動き方を無理に抑える必要はありません。そこに少しだけ噛み合わせが入るだけで、速さだけでなく通り方まで強い動きに変わっていきます。",
    tags: ["center:都"]
  },
  {
    text:
      "今の整え方を無理に変える必要はありません。そこにほんの少しだけ自分の意思を乗せるだけで、流れそのものを引き上げる側へ自然と回っていきます。",
    tags: ["center:町"]
  },
  {
    text:
      "今の感じ方を無理に変える必要はありません。そこに少しだけ外へ流す線が入るだけで、周りを静かに支える力として自然に伝わっていきます。",
    tags: ["center:里"]
  }
];

const overviewIntroPool = [
  {
    text:
      "あなたは、止まっている流れに最初の一歩を入れていくタイプです。\n" +
      "様子を見るより先に動くことで、場そのものを前へ進めやすいです。",
    tags: ["center:都"]
  },
  {
    text:
      "あなたは、流れを崩さずに前へ通していくタイプです。\n" +
      "強く押し出すわけでもなく、止めるわけでもなく、気づけば全体が噛み合う位置に立っています。",
    tags: ["center:町"]
  },
  {
    text:
      "あなたは、表に出る前にしっかり受け取り、内側で深めていくタイプです。\n" +
      "すぐに押し出すより、ちゃんと通してから動くことで本来の良さが出やすいです。",
    tags: ["center:里"]
  }
];
const overviewFlowPool = [
  // ====================
  // 都 10（接続型）
  // ====================
  {
    text:
      "そのまま様子を見るより、まず一歩を入れたほうが早いと感じやすいです。\n" +
      "止まっている流れに対して外から考えるより、中に入って動かすほうが自然に出やすいです。\n" +
      "その一歩がそのまま全体の流れを動かす起点になりやすいです。",
    tags: ["center:都"]
  },
  {
    text:
      "そこで止まるより、迷いがあっても先に進めてしまいやすいです。\n" +
      "整ってから動くより、動きながら形を合わせていくほうがしっくり来やすいです。\n" +
      "結果として、流れの先頭に立つ形になりやすいです。",
    tags: ["center:都"]
  },
  {
    text:
      "そのため、停滞している状態をそのまま維持するほうが違和感になりやすいです。\n" +
      "一度流れを切り替えることで、全体が前へ進む形を選びやすいです。\n" +
      "その選択がそのまま場の転換点になりやすいです。",
    tags: ["center:都"]
  },
  {
    text:
      "ここで誰かを待つより、自分が先に入るほうが早いと感じやすいです。\n" +
      "全員が揃うのを待つより、動き出したあとに噛み合わせる形が自然に出やすいです。\n" +
      "そのまま流れの起点に立つことが多くなります。",
    tags: ["center:都"]
  },
  {
    text:
      "何も起こらない状態より、一度動かしたほうが流れが見えると感じやすいです。\n" +
      "静止よりも変化を選びやすく、その一歩が周囲の動きを引き出しやすいです。\n" +
      "結果として全体が一気に動き出すことも少なくありません。",
    tags: ["center:都"]
  },
  {
    text:
      "違和感がある流れには、そのまま乗り続けるより切り替えたくなりやすいです。\n" +
      "途中でも方向を変えることで、全体が通りやすくなる感覚があるはずです。\n" +
      "その判断が流れそのものを変えることにつながりやすいです。",
    tags: ["center:都"]
  },
  {
    text:
      "精度を揃えてから進むより、まず進んだほうが結果的に早いと感じやすいです。\n" +
      "動きながら整えていくほうが自然に回りやすく、そのまま流れが加速しやすいです。\n" +
      "そのスピードが場全体の推進力になります。",
    tags: ["center:都"]
  },
  {
    text:
      "何かが起きたとき、考える前に反応が出やすいです。\n" +
      "そのまま動きが入ることで、流れがその場で変わることも多いです。\n" +
      "判断と行動が同時に立ち上がる形になりやすいです。",
    tags: ["center:都"]
  },
  {
    text:
      "安全を待つより、見えた時点で踏み込むほうがしっくり来やすいです。\n" +
      "動かないリスクより、動いて形を作るほうを選びやすいです。\n" +
      "その選択が流れを前へ押し出します。",
    tags: ["center:都"]
  },
  {
    text:
      "流れが動き出すとき、その起点が自分になることが多いです。\n" +
      "誰かに任せるより、自分が最初に入るほうが自然に出やすいです。\n" +
      "そのまま全体のスタートを作る位置に立ちやすいです。",
    tags: ["center:都"]
  },

  // ====================
  // 町 10（接続型）
  // ====================
  {
    text:
      "そのまま押し切るより、一度整えたほうがしっくり来やすいです。\n" +
      "ズレたまま進めるより、噛み合わせを戻してから流す形が自然に出やすいです。\n" +
      "その結果、全体が無理なく回る状態になりやすいです。",
    tags: ["center:町"]
  },
  {
    text:
      "その流れで、強く出るより全体が通る形を選びやすいです。\n" +
      "一部を優先するより、全体のバランスを保ちながら進めるほうがしっくり来やすいです。\n" +
      "そのまま自然に整った流れが続きやすいです。",
    tags: ["center:町"]
  },
  {
    text:
      "そこから、前に出るというより間に入る動きが出やすいです。\n" +
      "人と人のあいだでズレを減らしながら流れをつなぐ形が自然に選ばれやすいです。\n" +
      "結果として場全体が安定したまま進みやすいです。",
    tags: ["center:町"]
  },
  {
    text:
      "衝突しそうな流れでは、そのままぶつけるより和らげる方向に動きやすいです。\n" +
      "止めるのではなく通し直す形がしっくり来やすいです。\n" +
      "その結果、流れが崩れずに続きやすいです。",
    tags: ["center:町"]
  },
  {
    text:
      "速さで押すより、全体がついて来られる形を保つほうが自然に出やすいです。\n" +
      "早すぎず遅すぎず、その場に合った速度に整えやすいです。\n" +
      "無理のない進み方で流れを維持しやすいです。",
    tags: ["center:町"]
  },
  {
    text:
      "そのため、温度差やズレを見ながら調整する動きが重なりやすいです。\n" +
      "大きく変えるより、今の流れを整え直して通す形が噛みやすいです。\n" +
      "結果として安定した状態が続きやすいです。",
    tags: ["center:町"]
  },
  {
    text:
      "会話や関係が途切れそうなとき、そのままにせずつなぐ動きが出やすいです。\n" +
      "主役になるより、全体が回り続ける形を保つほうが自然に出やすいです。\n" +
      "そのまま場の土台を支える位置に立ちやすいです。",
    tags: ["center:町"]
  },
  {
    text:
      "一人だけが進むより、全体が揃って動く形を選びやすいです。\n" +
      "偏りを戻しながら進めることで、無理のない流れを作りやすいです。\n" +
      "その結果、崩れにくい状態が続きやすいです。",
    tags: ["center:町"]
  },
  {
    text:
      "何かを壊して変えるより、今ある流れを通し直すほうがしっくり来やすいです。\n" +
      "噛み合わせを整えながら前へ進める形が自然に出やすいです。\n" +
      "そのまま全体の回り方がきれいになりやすいです。",
    tags: ["center:町"]
  },
  {
    text:
      "強く引っ張るより、自然に回る形を保つほうが噛みやすいです。\n" +
      "無理に動かさなくても、整えることで流れが通りやすくなります。\n" +
      "結果として場が安定したまま進みやすいです。",
    tags: ["center:町"]
  },

  // ====================
  // 里 10（接続型）
  // ====================
  {
    text:
      "そのまま外へ出すより、一度内側を通したほうがしっくり来やすいです。\n" +
      "受け取ったものをそのまま扱うより、自分の中で意味を通してから動く形が自然に出やすいです。\n" +
      "そのぶん出たものに深さが残りやすいです。",
    tags: ["center:里"]
  },
  {
    text:
      "すぐに反応するより、一度抱えてから出すほうが噛みやすいです。\n" +
      "勢いで返すより、納得したものだけ外へ流す形が自然に出やすいです。\n" +
      "結果として軽く流れにくくなります。",
    tags: ["center:里"]
  },
  {
    text:
      "表に見える動きより、その奥にあるものを先に受け取るほうに意識が向きやすいです。\n" +
      "そのまま外へ出すより、一度内側で整える流れが自然に出やすいです。\n" +
      "そのぶん出力に厚みが残りやすいです。",
    tags: ["center:里"]
  },
  {
    text:
      "その場で処理するより、少し時間を通したほうがしっくり来やすいです。\n" +
      "内側で意味が通ってから動くことで、無理のない形になりやすいです。\n" +
      "結果として深く残る流れになります。",
    tags: ["center:里"]
  },
  {
    text:
      "気持ちや空気をそのまま流さず、一度受け止めたくなりやすいです。\n" +
      "そのまま返すより、内側で整えてから出す形が自然に出やすいです。\n" +
      "そのぶん安定した出方になります。",
    tags: ["center:里"]
  },
  {
    text:
      "早く決めるより、ちゃんと通ることのほうが重要になりやすいです。\n" +
      "内側で納得したものを外へ出す形がしっくり来やすいです。\n" +
      "その結果、揺れにくい流れになります。",
    tags: ["center:里"]
  },
  {
    text:
      "見落とされやすい部分を自然に拾いやすいです。\n" +
      "それをそのまま外へ出すより、内側で整える流れが先に立ちやすいです。\n" +
      "そのまま見えにくい部分を支える形になります。",
    tags: ["center:里"]
  },
  {
    text:
      "外の刺激をそのまま通すより、一度静かに受け止める形が自然に出やすいです。\n" +
      "強く返すより、通ったものだけを外へ流すほうがしっくり来やすいです。\n" +
      "そのぶん深く残る流れになります。",
    tags: ["center:里"]
  },
  {
    text:
      "場が騒がしいほど、内側で整理してから動くほうが噛みやすいです。\n" +
      "勢いに乗るより、通ったものだけを扱う形が自然に出やすいです。\n" +
      "結果として精度の高い動きになります。",
    tags: ["center:里"]
  },
  {
    text:
      "すぐに完結させるより、少し熟してから動くほうがしっくり来やすいです。\n" +
      "内側で通ったものを外へ流す形が自然に出やすいです。\n" +
      "そのまま静かでも確かな流れを作りやすいです。",
    tags: ["center:里"]
  }
];const overviewCorePool = [
  {
    text:
      "動きながら形を合わせていくほうがしっくり来やすいです。\n" +
      "進むことで流れを作り、その中で精度が上がっていくタイプです。",
    tags: ["center:都"]
  },
  {
    text:
      "全体が無理なく進む形を作るほうが自然に出やすいです。\n" +
      "崩さずに回し続けられることがこのタイプの核です。",
    tags: ["center:町"]
  },
  {
    text:
      "一度内側を通してから外へ出す形がしっくり来やすいです。\n" +
      "深く受け取ってから流せるのがこのタイプの核です。",
    tags: ["center:里"]
  }
];
const overviewEndingPool = [
  {
    text:
      "今の動き方を無理に抑える必要はありません。\n" +
      "そのままでも十分に流れは前へ進みます。\n\n" +
      "そこに少しだけ噛み合わせが入ると、\n" +
      "速さだけでなく、通り方まで強い動きに変わっていきます。",
    tags: ["center:都"]
  },
  {
    text:
      "今の整え方を変える必要はありません。\n" +
      "そのままでも十分に流れは通っています。\n\n" +
      "そこにほんの少しだけ自分の意思を乗せると、\n" +
      "整えるだけでなく、流れそのものを引き上げる側に自然と回っていきます。",
    tags: ["center:町"]
  },
  {
    text:
      "今の感じ方を無理に変える必要はありません。\n" +
      "そのままでも、ちゃんと内側では形になっています。\n\n" +
      "そこに少しだけ外へ流す線が入ると、\n" +
      "抱えるだけでなく、周りを静かに支える力として自然に伝わっていきます。",
    tags: ["center:里"]
  }
];

const strengthsPool = [
  { text: "初動が速い", tags: ["center:都"] },
  { text: "決断の立ち上がりが早い", tags: ["center:都"] },
  { text: "停滞に対して動きを作れる", tags: ["center:都"] },
  { text: "変化を恐れず前へ出やすい", tags: ["self:都"] },
  { text: "流れを切り替える起点になれる", tags: ["base:都"] },
  { text: "突破口を作りやすい", tags: ["base:都"] },
  { text: "勢いを実行に乗せやすい", tags: ["center:都", "self:都"] },

  { text: "安定した判断ができる", tags: ["center:町"] },
  { text: "全体のバランスを見やすい", tags: ["center:町"] },
  { text: "場を整える力が高い", tags: ["base:町"] },
  { text: "調整力が高い", tags: ["base:町"] },
  { text: "人と人のあいだをつなぎやすい", tags: ["base:町"] },
  { text: "無理のない対人運用ができる", tags: ["self:町"] },
  { text: "極端に崩れにくい", tags: ["center:町", "self:町"] },

  { text: "受け取る力が強い", tags: ["center:里"] },
  { text: "深く考えてから動ける", tags: ["center:里"] },
  { text: "支える力が高い", tags: ["base:里"] },
  { text: "継続力がある", tags: ["base:里"] },
  { text: "内面の厚みがある", tags: ["self:里"] },
  { text: "空気の変化に気づきやすい", tags: ["center:里", "self:里"] },
  { text: "安心感を作りやすい", tags: ["base:里"] },

  { text: "状況に合わせて出力の形を選びやすい", tags: ["base:町", "self:町"] },
  { text: "一度納得したことを長く保ちやすい", tags: ["center:里", "self:里"] },
  { text: "自分が火をつけた流れを前に進めやすい", tags: ["center:都", "base:都"] },
];

const weaknessesPool = [
  { text: "速さが先に立つと確認が薄くなりやすい", tags: ["center:都"] },
  { text: "勢いが強いぶん温度差が出やすい", tags: ["center:都", "base:都"] },
  { text: "一人で先に進みすぎやすい", tags: ["self:都"] },
  { text: "良かれと思って前に出た力が強く伝わりすぎることがある", tags: ["base:都"] },

  { text: "整えることを優先すると自分の意思が後ろに下がりやすい", tags: ["center:町"] },
  { text: "周囲を見すぎると判断がぼやけやすい", tags: ["center:町", "base:町"] },
  { text: "本音を後回しにしやすい", tags: ["self:町"] },
  { text: "バランスを取ろうとするほど疲れを抱えやすい", tags: ["base:町", "self:町"] },

  { text: "十分に納得するまで動き出しが重くなりやすい", tags: ["center:里"] },
  { text: "受け止める力が強いぶん抱え込みやすい", tags: ["self:里"] },
  { text: "表に出す前に内側で完結しやすい", tags: ["self:里", "center:里"] },
  { text: "支える役に回り続けると負荷が偏りやすい", tags: ["base:里"] },
];

const driftPool = [
  {
    text:
      "今のズレは、動く力そのものが悪いのではなく、速さに対して噛み合わせが追いついていない状態です。\n" +
      "本来の強みは流れを作ることにあります。そこへ確認や共有が少し入るだけで、出力は一段上に安定します。",
    tags: ["center:都"]
  },
  {
    text:
      "今のズレは、整える力そのものが悪いのではなく、周囲への配慮が自分の意思を後ろへ下げている状態です。\n" +
      "本来の強みはつなぎ続けることにあります。そこへ自分の判断を少しだけ前に出すだけで、流れはよりはっきり整います。",
    tags: ["center:町"]
  },
  {
    text:
      "今のズレは、感じ取る力そのものが悪いのではなく、受け取ったものが内側に溜まりすぎている状態です。\n" +
      "本来の強みは深く理解できることにあります。そこへ外へ流す線が少し入るだけで、重さは価値へ変わっていきます。",
    tags: ["center:里"]
  }
];

const conclusionIntroPool = [
  {
    text:
      "あなたは“動くことで流れを変える側”の人です。\n" +
      "誰も踏み出さない場面でも、一歩を出せること自体がすでに価値になっています。",
    tags: ["center:都"]
  },
  {
    text:
      "あなたは“流れを整え続けることで全体を成立させる側”の人です。\n" +
      "極端に振れない安定感と、場を自然に回す力はそれ自体が強い価値になっています。",
    tags: ["center:町"]
  },
  {
    text:
      "あなたは“受け取り、育て、深めることで価値を生む側”の人です。\n" +
      "見えにくい部分まで感じ取れること自体が、大きな価値になっています。",
    tags: ["center:里"]
  }
];

const conclusionMiddlePool = [
  {
    text:
      "その動きに、ほんの少しだけ周囲との噛み合わせが加わるだけで、\n" +
      "個人の行動ではなく“流れそのものを変える力”に変わります。",
    tags: ["center:都"]
  },
  {
    text:
      "そこにほんの少し、自分の意思を前に出すだけで、\n" +
      "ただ整えるだけでなく“流れの質を引き上げる存在”に変わります。",
    tags: ["center:町"]
  },
  {
    text:
      "その内側で深めたものを少しずつ外に流すだけで、\n" +
      "周囲との関係や流れは自然に広がっていきます。",
    tags: ["center:里"]
  }
];

const conclusionEndingPool = [
  {
    text:
      "速さも、決断も、そのままでいい。\n" +
      "すでに持っている出力を削る必要はありません。\n\n" +
      "あなたは止まって整うタイプではなく、\n" +
      "動きながら精度を上げていくことで完成していくタイプです。",
    tags: ["center:都"]
  },
  {
    text:
      "無理に変わる必要はありません。\n" +
      "今のままでもすでに機能しています。\n\n" +
      "整えながら進めること、その積み重ねがそのまま強さになっています。",
    tags: ["center:町"]
  },
  {
    text:
      "無理に前に出る必要はありません。\n" +
      "今の感じ方そのものがすでに強みです。\n\n" +
      "あなたのペースで流すことで、必要な分だけきちんと伝わっていきます。",
    tags: ["center:里"]
  }
];

const loveIntroPool = [
  {
    text:
      "恋愛では関係を前に進める力が強く出やすいです。\n" +
      "曖昧なまま止まるより、自分から流れを作ろうとしやすいです。",
    tags: ["center:都"]
  },
  {
    text:
      "恋愛では距離感を整える力が自然に働きます。\n" +
      "相手の反応を見ながら関係を無理なく進めやすく、安心感を与えやすいです。",
    tags: ["center:町"]
  },
  {
    text:
      "恋愛では深く受け取りながら丁寧に向き合う力が出やすいです。\n" +
      "表面的なやり取りより、安心感や心の通い方を大事にしやすいです。",
    tags: ["center:里"]
  }
];

const loveSelfPool = [
  {
    text:
      "自分の気持ちが固まると、動きはかなりはっきり出やすいです。\n" +
      "好意を内側だけに留めず、外へ出して関係を進める方向に寄りやすいです。",
    tags: ["self:都"]
  },
  {
    text:
      "自分の中でもバランスを取りながら進めるため、無理のない関係を作りやすいです。\n" +
      "気持ちと現実の両方を見ながら関係を整えやすいです。",
    tags: ["self:町"]
  },
  {
    text:
      "気持ちを内側で深めていくため、思いの密度が高くなりやすいです。\n" +
      "一度大切だと感じた相手には、長く丁寧に向き合いやすいです。",
    tags: ["self:里"]
  }
];

const loveEndingPool = [
  {
    text:
      "進める力はそのままで大丈夫です。\n" +
      "相手の反応を一拍受け取るだけで、関係の安定感はかなり変わります。",
    tags: ["center:都"]
  },
  {
    text:
      "合わせる力はそのまま強みです。\n" +
      "そこに少しだけ自分の気持ちを前に出すと、関係はもっと自然になります。",
    tags: ["center:町"]
  },
  {
    text:
      "深く思えること自体が強みです。\n" +
      "少しずつ言葉や行動に出すことで、関係はより育ちやすくなります。",
    tags: ["center:里"]
  }
];

const workIntroPool = [
  {
    text:
      "仕事では立ち上げ、突破、変化が必要な場面で力が出やすいです。\n" +
      "止まっているものを前に進める役割で強みが出ます。",
    tags: ["center:都"]
  },
  {
    text:
      "仕事では調整、連携、運用の場面で安定した強みが出やすいです。\n" +
      "全体を崩さず回し続ける力が、そのまま信頼になります。",
    tags: ["center:町"]
  },
  {
    text:
      "仕事では支援、継続、育成の場面で力が出やすいです。\n" +
      "土台を支える動きが、そのまま価値として積み上がりやすいです。",
    tags: ["center:里"]
  }
];

const workBasePool = [
  {
    text:
      "社会の中では、自分から起点を作る動きがそのまま武器になります。\n" +
      "誰も踏み出さない場面で一歩を出せることが強みです。",
    tags: ["base:都"]
  },
  {
    text:
      "社会の中では、つなぐ・整える・回す力がそのまま機能します。\n" +
      "役割や情報のあいだに入って流れを良くする力があります。",
    tags: ["base:町"]
  },
  {
    text:
      "社会の中では、支える・受け止める・持続させる力がそのまま強みになります。\n" +
      "見えにくい部分まで丁寧に扱えることが仕事の厚みになります。",
    tags: ["base:里"]
  }
];

const workEndingPool = [
  {
    text:
      "動かす力はそのままで十分です。\n" +
      "接続だけ丁寧にすると、出力はかなり安定します。",
    tags: ["center:都"]
  },
  {
    text:
      "整える力はすでにあります。\n" +
      "そこに自分の判断を少し前に出すだけで、さらに強く機能します。",
    tags: ["center:町"]
  },
  {
    text:
      "支える力はそのままで価値があります。\n" +
      "自分の負荷を一方向に集めすぎないだけで、さらに安定します。",
    tags: ["center:里"]
  }
];

const friendshipIntroPool = [
  {
    text:
      "友情では自然と引っ張る立場になりやすいです。\n" +
      "場を動かしたり、空気を切り替えたりする力が出やすいです。",
    tags: ["center:都"]
  },
  {
    text:
      "友情では関係を保ち、場を回す力が出やすいです。\n" +
      "複数人のあいだでも自然にバランスを取ることができます。",
    tags: ["center:町"]
  },
  {
    text:
      "友情では安心感を与えやすく、深く信頼されやすいです。\n" +
      "派手さよりも、じわじわ関係を育てる形で強みが出ます。",
    tags: ["center:里"]
  }
];

const friendshipSelfPool = [
  {
    text:
      "自分のテンポがそのまま場の流れを作ることが多いです。\n" +
      "前に出ることに抵抗が少なく、関係の起点になりやすいです。",
    tags: ["self:都"]
  },
  {
    text:
      "無理のない距離感を作るのがうまく、長く安定した関係を築きやすいです。\n" +
      "自分も相手も崩しすぎない形で付き合いやすいです。",
    tags: ["self:町"]
  },
  {
    text:
      "関係の密度を大事にするため、少人数でも深い信頼を作りやすいです。\n" +
      "表面的に広げるより、じっくり育てる友情に強さがあります。",
    tags: ["self:里"]
  }
];

const friendshipEndingPool = [
  {
    text:
      "引っ張る力はそのままで大丈夫です。\n" +
      "相手の反応を少し拾うだけで、関係の噛み合わせはさらに良くなります。",
    tags: ["center:都"]
  },
  {
    text:
      "整える力はそのまま強みです。\n" +
      "自分が楽な距離感も守ることで、もっと長く安定します。",
    tags: ["center:町"]
  },
  {
    text:
      "深く関われること自体が価値です。\n" +
      "自分の余白も残しておくことで、その良さがさらに活きます。",
    tags: ["center:里"]
  }
];

function clarityWeight(label) {
  if (label === "高") return 1.25;
  if (label === "中") return 1.0;
  return 0.8;
}

function scoreCandidate(item, code5, clarity) {
  const center = code5[0];
  const base = code5[1];
  const self = code5[2];

  let score = 0;

  if (item.tags.includes(`center:${center}`)) {
    score += 4 * clarityWeight(clarity.center.label);
  }
  if (item.tags.includes(`base:${base}`)) {
    score += 3 * clarityWeight(clarity.base.label);
  }
  if (item.tags.includes(`self:${self}`)) {
    score += 2.5 * clarityWeight(clarity.self.label);
  }

  return score;
}

function pickTopCandidates(pool, code5, clarity, limit = 1) {
  return pool
    .map((item, index) => ({
      text: item.text,
      score: scoreCandidate(item, code5, clarity),
      index,
    }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.index - b.index;
    })
    .slice(0, limit)
    .map((item) => item.text);
}

function applyTone(text, center) {
  if (center === "都") return text;

  if (center === "町") {
    return text
      .replace(/性質を持っています。/g, "タイプです。")
      .replace(/出やすいです。/g, "出やすいです。")
      .replace(/しやすいです。/g, "しやすいです。")
      .replace(/できます。/g, "できます。")
      .replace(/あります。/g, "あります。")
      .replace(/ですね。/g, "です。");
  }

  if (center === "里") {
    return text;
  }

  return text;
}

function buildOneLine(code5, clarity) {
  const center = code5[0];
  const line = pickTopCandidates(oneLinePool, code5, clarity, 1)[0];
  return applyTone(line, center);
}

function buildOverview(code5, clarity) {
  const center = code5[0];

  const intro = pickTopCandidates(overviewIntroPool, code5, clarity, 1)[0];
  const motion = pickTopCandidates(overviewMotionPool, code5, clarity, 1)[0];
  const value = pickTopCandidates(overviewValuePool, code5, clarity, 1)[0];
  const closing = pickTopCandidates(overviewClosingPool, code5, clarity, 1)[0];

  const text =
    `${intro}\n\n` +
    `${motion}\n\n` +
    `${value}\n\n` +
    `${closing}`;

  return applyTone(text, center);
}

function buildStrengths(code5, clarity) {
  return pickTopCandidates(strengthsPool, code5, clarity, 5);
}

function buildWeaknesses(code5, clarity) {
  return pickTopCandidates(weaknessesPool, code5, clarity, 3);
}

function buildDrift(code5, clarity) {
  const center = code5[0];
  return applyTone(pickTopCandidates(driftPool, code5, clarity, 1)[0], center);
}

function buildConclusion(code5, clarity) {
  const center = code5[0];
  return [
    pickTopCandidates(conclusionIntroPool, code5, clarity, 1)[0],
    pickTopCandidates(conclusionMiddlePool, code5, clarity, 1)[0],
    pickTopCandidates(conclusionEndingPool, code5, clarity, 1)[0],
  ]
    .map((text) => applyTone(text, center))
    .join("\n\n");
}

function buildLove(code5, clarity) {
  const center = code5[0];
  return [
    pickTopCandidates(loveIntroPool, code5, clarity, 1)[0],
    pickTopCandidates(loveSelfPool, code5, clarity, 1)[0],
    pickTopCandidates(loveEndingPool, code5, clarity, 1)[0],
  ]
    .map((text) => applyTone(text, center))
    .join("\n\n");
}

function buildWork(code5, clarity) {
  const center = code5[0];
  return [
    pickTopCandidates(workIntroPool, code5, clarity, 1)[0],
    pickTopCandidates(workBasePool, code5, clarity, 1)[0],
    pickTopCandidates(workEndingPool, code5, clarity, 1)[0],
  ]
    .map((text) => applyTone(text, center))
    .join("\n\n");
}

function buildFriendship(code5, clarity) {
  const center = code5[0];
  return [
    pickTopCandidates(friendshipIntroPool, code5, clarity, 1)[0],
    pickTopCandidates(friendshipSelfPool, code5, clarity, 1)[0],
    pickTopCandidates(friendshipEndingPool, code5, clarity, 1)[0],
  ]
    .map((text) => applyTone(text, center))
    .join("\n\n");
}

function buildResult(code5, clarity) {
  const center = code5[0];

  return {
    type: TYPE_ALIAS[center] || "不明",
    oneLine: buildOneLine(code5, clarity),
    overview: buildOverview(code5, clarity),
    strengths: buildStrengths(code5, clarity),
    weaknesses: buildWeaknesses(code5, clarity),
    drift: buildDrift(code5, clarity),
    loveHint: buildLove(code5, clarity),
    workHint: buildWork(code5, clarity),
    friendshipHint: buildFriendship(code5, clarity),
    conclusion: buildConclusion(code5, clarity),
  };
}

module.exports = { buildResult };