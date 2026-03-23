const express = require("express");
const path = require("path");
const questions = require("./questions");
const { resultDictionary } = require("./dictionary");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(express.static(path.join(__dirname, "public")));

const LAYER_LABEL = {
  center: "中心",
  base: "基調",
  self: "自己",
  emotion: "感情",
  action: "行動",
};

const TYPE_ALIAS = {
  都: "始動型",
  町: "調和型",
  里: "受容型",
};

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function parseAns(ansStr) {
  if (!ansStr) return [];
  return ansStr
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
    .map((s) => Number(s))
    .map((n) => (Number.isFinite(n) ? n : NaN));
}

function ansToStr(arr) {
  return arr
    .map((v) => (Number.isFinite(v) ? String(v) : ""))
    .filter((s) => s !== "")
    .join(",");
}

function isAnsweredIndex(v) {
  return Number.isInteger(v) && v >= 0 && v <= 4;
}

function pickTri(tri) {
  const [m, c, s] = tri;
  const max = Math.max(m, c, s);
  if (max === m) return "都";
  if (max === c) return "町";
  return "里";
}

function clarityOfTri(tri) {
  const sorted = [...tri].sort((a, b) => b - a);
  const top = sorted[0] ?? 0;
  const second = sorted[1] ?? 0;
  const sum = tri.reduce((a, b) => a + b, 0) || 1;
  const ratio = (top - second) / sum;
  if (ratio >= 0.18) return { label: "高", ratio };
  if (ratio >= 0.1) return { label: "中", ratio };
  return { label: "低", ratio };
}

function triToMF(tri) {
  const [m, c, s] = tri;
  const outward = m + c * 0.5;
  const inward = s + c * 0.5;
  return outward >= inward ? "男" : "女";
}

function ignitionFlag(ignitionTotal) {
  return ignitionTotal >= 1 ? "ON" : "OFF";
}

function computeResult(ansArr) {
  const layerScores = {
    center: [0, 0, 0],
    base: [0, 0, 0],
    self: [0, 0, 0],
    emotion: [0, 0, 0],
    action: [0, 0, 0],
  };

  let ignitionTotal = 0;

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    const choice = ansArr[i];
    if (!isAnsweredIndex(choice)) continue;

    if (q.layer === "ignition") {
      if (Array.isArray(q.ignition)) {
        ignitionTotal += q.ignition[choice] ?? 0;
      }
      continue;
    }

    const scores = q.scores?.[choice];
    if (scores && layerScores[q.layer]) {
      layerScores[q.layer][0] += scores[0] ?? 0;
      layerScores[q.layer][1] += scores[1] ?? 0;
      layerScores[q.layer][2] += scores[2] ?? 0;
    }
  }

  const centerChar = pickTri(layerScores.center);
  const baseChar = pickTri(layerScores.base);
  const selfChar = pickTri(layerScores.self);
  const emotionMF = triToMF(layerScores.emotion);
  const actionMF = triToMF(layerScores.action);

  const code5 = `${centerChar}${baseChar}${selfChar}${emotionMF}${actionMF}`;

  const clarity = {
    center: clarityOfTri(layerScores.center),
    base: clarityOfTri(layerScores.base),
    self: clarityOfTri(layerScores.self),
    emotion: clarityOfTri(layerScores.emotion),
    action: clarityOfTri(layerScores.action),
  };

  const avgRatio =
    (clarity.center.ratio +
      clarity.base.ratio +
      clarity.self.ratio +
      clarity.emotion.ratio +
      clarity.action.ratio) / 5;

  const overallClarity = avgRatio >= 0.18 ? "高" : avgRatio >= 0.1 ? "中" : "低";

  return {
    ignitionTotal,
    ignition: ignitionFlag(ignitionTotal),
    layerScores,
    code5,
    overallClarity,
    clarity,
  };
}

function renderLayout(title, bodyHtml, extraScript = "") {
  return `<!doctype html>
<html lang="ja">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <style>
    body{
      font-family:
        "Yu Gothic",
        "Yu Gothic UI",
        "Hiragino Kaku Gothic ProN",
        "Noto Sans JP",
        sans-serif;
      margin:0;
      background:#f5f6f8;
      color:#111;
    }
    .wrap{
      max-width:760px;
      margin:0 auto;
      padding:32px 24px 56px;
    }
    h1{
      font-size:44px;
      margin:0 0 28px;
      text-align:center;
      font-weight:900;
    }
    h2{
      font-size:30px;
      margin:0 0 12px;
      font-weight:900;
    }
    .muted{
      color:#666;
      font-size:14px;
      line-height:1.7;
    }
    .card{
      border:1px solid #e5e7eb;
      border-radius:18px;
      padding:18px;
      background:#fff;
      box-shadow:0 4px 16px rgba(0,0,0,0.06);
    }
    .qno{
      font-weight:700;
      font-size:14px;
      color:#333;
      margin-bottom:6px;
    }
    .qtext{
      font-size:18px;
      font-weight:700;
      margin:6px 0 16px;
      line-height:1.8;
    }
    .opt{
      display:block;
      border:1px solid #e5e7eb;
      border-radius:12px;
      padding:14px 16px;
      margin-bottom:10px;
      cursor:pointer;
      transition:background .15s,border-color .15s,transform .08s;
      line-height:1.7;
      background:#fff;
    }
    .opt:hover{
      background:#f9fafb;
      border-color:#111;
    }
    .opt:active{
      transform:scale(0.995);
    }
    .btnrow{
      display:flex;
      gap:10px;
      margin-top:14px;
      flex-wrap:wrap;
    }
    button,.btn{
      appearance:none;
      border:1px solid #111;
      background:#111;
      color:#fff;
      padding:10px 14px;
      border-radius:10px;
      font-weight:700;
      cursor:pointer;
      text-decoration:none;
      display:inline-block;
    }
    .ghost{
      background:#fff;
      color:#111;
    }
    .bar{
      display:flex;
      justify-content:space-between;
      align-items:center;
      margin:0 0 14px;
    }
    .progress{
      font-weight:700;
    }
    .tag{
      display:inline-block;
      border:1px solid #ddd;
      border-radius:999px;
      padding:4px 10px;
      font-size:12px;
      margin-left:8px;
      color:#333;
      background:#fff;
    }

    .result-shell{
      max-width:760px;
      margin:0 auto;
    }
    .result-hero{
      background:#ffffff;
      border-radius:20px;
      padding:28px 24px;
      box-shadow:0 4px 16px rgba(0,0,0,0.06);
      margin-bottom:18px;
      text-align:center;
    }
    .result-hero-sub{
      font-size:14px;
      color:#666;
      margin-bottom:10px;
    }
    .result-hero-code{
      font-size:42px;
      font-weight:900;
      letter-spacing:3px;
      line-height:1.4;
      margin-bottom:10px;
    }
    .result-hero-meta{
      font-size:24px;
      font-weight:800;
      line-height:1.5;
    }
    .result-card{
      background:#fff;
      border-radius:18px;
      padding:22px 20px;
      box-shadow:0 4px 16px rgba(0,0,0,0.06);
      margin-bottom:16px;
    }
    .result-card-title{
      font-size:20px;
      font-weight:900;
      margin-bottom:12px;
    }
    .result-card-text{
      font-size:16px;
      line-height:1.9;
      color:#222;
      white-space:pre-wrap;
    }
    .result-chip-row{
      display:flex;
      flex-wrap:wrap;
      gap:10px;
      margin-top:14px;
    }
    .result-chip{
      display:inline-block;
      background:#f1f3f5;
      border-radius:999px;
      padding:8px 12px;
      font-size:13px;
      color:#444;
    }
    .result-list-clean{
      margin:0;
      padding-left:20px;
      line-height:1.9;
      font-size:16px;
    }
    .result-btns{
      display:flex;
      gap:10px;
      flex-wrap:wrap;
      margin-top:20px;
    }

    @media (max-width: 640px){
      .wrap{
        padding:24px 18px 40px;
      }
      h1{
        font-size:34px;
      }
      h2{
        font-size:24px;
      }
      .result-hero-code{
        font-size:34px;
        letter-spacing:2px;
      }
      .result-hero-meta{
        font-size:22px;
      }
      .result-card-text,
      .result-list-clean{
        font-size:15px;
      }
    }
  </style>
</head>
<body>
  <div class="wrap">
    ${bodyHtml}
  </div>
  ${extraScript}
</body>
</html>`;
}

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/start", (req, res) => {
  res.redirect("/q/1?ans=");
});

app.get("/q/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1 || id > questions.length) {
    return res.redirect("/");
  }

  const ansArr = parseAns(req.query.ans);
  const q = questions[id - 1];

  const answeredCount = ansArr.filter(isAnsweredIndex).length;
  const total = questions.length;
  const backLink =
    id > 1 ? `/q/${id - 1}?ans=${encodeURIComponent(ansToStr(ansArr))}` : `/`;

  const header = `<div class="bar">
      <div class="progress">Q${id} <span class="tag">${answeredCount}/${total}</span></div>
      <div class="muted">${escapeHtml(LAYER_LABEL[q.layer] || "")}</div>
    </div>`;

  const optionsHtml = q.options
    .map((opt, idx) => {
      return `<div class="opt" onclick="goNext(${idx})">${escapeHtml(opt)}</div>`;
    })
    .join("");

  const body = `
    <h1>診断</h1>
    ${header}
    <div class="card">
      <div class="qno">Q${id}</div>
      <div class="qtext">${escapeHtml(q.question)}</div>

      ${optionsHtml}

      <div class="btnrow">
        <a class="btn ghost" href="${backLink}">戻る</a>
        <a class="btn ghost" href="/">トップへ</a>
      </div>
    </div>
  `;

  const extraScript = `
    <script>
      function goNext(choice){
        const currentId = ${id};
        const totalQuestions = ${questions.length};
        const url = new URL(window.location.href);
        const ans = url.searchParams.get("ans") || "";
        const arr = ans ? ans.split(",") : [];

        arr[currentId - 1] = String(choice);

        const nextId = currentId + 1;
        const nextAns = arr.join(",");

        if(nextId > totalQuestions){
          window.location.href = "/result?ans=" + encodeURIComponent(nextAns);
        } else {
          window.location.href = "/q/" + nextId + "?ans=" + encodeURIComponent(nextAns);
        }
      }
    </script>
  `;

  res.send(renderLayout(`Q${id}`, body, extraScript));
});

app.get("/result", (req, res) => {
  try {
    const ansArr = parseAns(req.query.ans);

    const firstMissing = questions.findIndex((_, i) => !isAnsweredIndex(ansArr[i]));
    if (firstMissing !== -1) {
      const backTo = firstMissing + 1;
      return res.redirect(`/q/${backTo}?ans=${encodeURIComponent(ansToStr(ansArr))}`);
    }

    const r = computeResult(ansArr);

    const centerChar = r.code5[0];
    const codeFormatted = r.code5.split("").join(" / ");
    const defaultTypeName = TYPE_ALIAS[centerChar] || "不明";

    const clarityPercent = Math.round(
      ((r.clarity.center.ratio +
        r.clarity.base.ratio +
        r.clarity.self.ratio +
        r.clarity.emotion.ratio +
        r.clarity.action.ratio) / 5) * 100
    );

    const dict = resultDictionary[r.code5] || {
      type: defaultTypeName,
      oneLine: "現在このタイプの説明は準備中やで",
      codeDescription: "このコードの詳細説明はこれから追加されます。",
      summary: "今は辞書を整備中です。",
      behaviors: ["準備中"],
      strengths: ["準備中"],
      weaknesses: ["準備中"],
      drift: "準備中",
      loveHint: "準備中",
      workHint: "準備中",
      friendshipHint: "準備中",
      conclusion: "準備中"
    };

    const typeName = dict.type || defaultTypeName;

    const body = `
      <div class="result-shell">

        <div class="result-hero">
          <div class="result-hero-sub">あなたの診断結果</div>
          <div class="result-hero-code">${escapeHtml(codeFormatted)}</div>
          <div class="result-hero-meta">${escapeHtml(typeName)}・明確度 ${clarityPercent}%</div>

          <div class="result-chip-row" style="justify-content:center;">
            <span class="result-chip">中心: ${escapeHtml(r.code5[0])}</span>
            <span class="result-chip">基調: ${escapeHtml(r.code5[1])}</span>
            <span class="result-chip">自己: ${escapeHtml(r.code5[2])}</span>
            <span class="result-chip">感情: ${escapeHtml(r.code5[3])}</span>
            <span class="result-chip">行動: ${escapeHtml(r.code5[4])}</span>
          </div>
        </div>

        <div class="result-card">
          <div class="result-card-title">要点</div>
          <div class="result-card-text">${escapeHtml(dict.oneLine)}</div>
        </div>

        <div class="result-card">
          <div class="result-card-title">性格分析</div>
          <div class="result-card-text">${escapeHtml(dict.summary)}</div>
        </div>

        <div class="result-card">
          <div class="result-card-title">5コードの特徴</div>
          <div class="result-card-text">${escapeHtml(dict.codeDescription)}</div>
        </div>

        <div class="result-card">
          <div class="result-card-title">出やすい言動</div>
          <ul class="result-list-clean">
            ${dict.behaviors.map(v => `<li>${escapeHtml(v)}</li>`).join("")}
          </ul>
        </div>

        <div class="result-card">
          <div class="result-card-title">強み</div>
          <ul class="result-list-clean">
            ${dict.strengths.map(v => `<li>${escapeHtml(v)}</li>`).join("")}
          </ul>
        </div>

        <div class="result-card">
          <div class="result-card-title">成長ポイント</div>
          <ul class="result-list-clean">
            ${dict.weaknesses.map(v => `<li>${escapeHtml(v)}</li>`).join("")}
          </ul>
        </div>

        <div class="result-card">
          <div class="result-card-title">ズレ</div>
          <div class="result-card-text">${escapeHtml(dict.drift)}</div>
        </div>

        <div class="result-card">
          <div class="result-card-title">恋愛の傾向</div>
          <div class="result-card-text">${escapeHtml(dict.loveHint)}</div>
        </div>

        <div class="result-card">
          <div class="result-card-title">仕事での傾向</div>
          <div class="result-card-text">${escapeHtml(dict.workHint)}</div>
        </div>

        <div class="result-card">
          <div class="result-card-title">友情での傾向</div>
          <div class="result-card-text">${escapeHtml(dict.friendshipHint)}</div>
        </div>

        <div class="result-card">
          <div class="result-card-title">結論</div>
          <div class="result-card-text">${escapeHtml(dict.conclusion)}</div>

          <div class="result-btns">
            <button type="button" class="btn" onclick="saveCurrentResult()">この結果を保存</button>
            <a class="btn ghost" href="/history.html">過去の結果</a>
            <a class="btn ghost" href="/">トップへ</a>
            <a class="btn" href="/q/1?ans=">もう一度やる</a>
          </div>
        </div>

      </div>
    `;

    const extraScript = `
      <script>
        const STORAGE_KEY = "takaharu_results";

        const currentResult = {
          code: ${JSON.stringify(r.code5)},
          codeFormatted: ${JSON.stringify(codeFormatted)},
          typeName: ${JSON.stringify(typeName)},
          clarity: ${JSON.stringify(clarityPercent)},
          summary: ${JSON.stringify(dict.summary)},
          createdAt: new Date().toISOString()
        };

        function saveCurrentResult() {
          try {
            const raw = localStorage.getItem(STORAGE_KEY);
            const list = raw ? JSON.parse(raw) : [];

            const item = {
              id: Date.now().toString(),
              code: currentResult.code,
              codeFormatted: currentResult.codeFormatted,
              typeName: currentResult.typeName,
              clarity: currentResult.clarity,
              summary: currentResult.summary,
              createdAt: currentResult.createdAt
            };

            list.unshift(item);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
            alert("保存したで");
          } catch (e) {
            alert("保存に失敗した");
          }
        }
      </script>
    `;

    res.send(renderLayout("診断結果", body, extraScript));
  } catch (err) {
    console.error(err);
    res.status(500).send(`
      <pre style="white-space:pre-wrap;font-family:monospace;padding:16px;">
辞書結果生成でエラーが出た

message:
${escapeHtml(err?.message || "no message")}

stack:
${escapeHtml(err?.stack || "no stack")}
      </pre>
    `);
  }
});

app.listen(PORT, () => {
  console.log("Server running on http://localhost:" + PORT);
});