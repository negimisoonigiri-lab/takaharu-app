const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function generateResultText(code5, typeName, clarityPercent) {
  const prompt = `
あなたは「都町里診断」の専属分析者です。
以下の5コードをもとに、診断結果を日本語で作成してください。

【5コードの意味】
- 1文字目：中心（本質）
- 2文字目：基調（思考の土台）
- 3文字目：自己（外への出し方）
- 4文字目：感情（男=外向 / 女=内向）
- 5文字目：行動（男=外向 / 女=内向）

【タイプの意味】
- 都：前へ進める・突破・始動・推進
- 町：整える・つなぐ・安定・調整
- 里：受け止める・感じ取る・蓄積・共鳴

【絶対ルール】
- 出力はJSONのみ
- 質問しない
- 確認しない
- 弱みを主役にしない
- 強みを主軸にする
- 抽象だけで終わらず、現実の言動に落とす
- ポップにしすぎない
- 論文調にしすぎない
- 都はやや硬派でストレート
- 町はわかりやすく現実感のある文体
- 里はやさしく包むような文体
- 「欠陥」「ダメ」などの否定断定は禁止
- ズレは「強みの向きが少しずれた状態」として書く
- 「codeDescription」では、1文字ずつ分解せず、5コード全体をひとつの流れとして説明する

【対象】
5コード: ${code5}
タイプ名: ${typeName}
明確度: ${clarityPercent}%

【出力してほしい内容】
1. 一撃要約
2. あなたの5コードの特徴
3. 総評
4. 出やすい言動（5つ）
5. 強み（4つ）
6. 弱み（2つ）
7. ズレ
8. 恋愛の傾向
9. 仕事での傾向
10. 友情での傾向
11. 結論
`.trim();

  const response = await client.responses.create({
    model: "gpt-5-mini",
    input: prompt,
    text: {
      format: {
        type: "json_schema",
        name: "result_text",
        strict: true,
        schema: {
          type: "object",
          additionalProperties: false,
          properties: {
            oneLine: { type: "string" },
            codeDescription: { type: "string" },
            summary: { type: "string" },
            behaviors: {
              type: "array",
              items: { type: "string" },
              minItems: 5,
              maxItems: 5
            },
            strengths: {
              type: "array",
              items: { type: "string" },
              minItems: 4,
              maxItems: 4
            },
            weaknesses: {
              type: "array",
              items: { type: "string" },
              minItems: 2,
              maxItems: 2
            },
            drift: { type: "string" },
            loveHint: { type: "string" },
            workHint: { type: "string" },
            friendshipHint: { type: "string" },
            conclusion: { type: "string" }
          },
          required: [
            "oneLine",
            "codeDescription",
            "summary",
            "behaviors",
            "strengths",
            "weaknesses",
            "drift",
            "loveHint",
            "workHint",
            "friendshipHint",
            "conclusion"
          ]
        }
      }
    }
  });

  return JSON.parse(response.output_text);
}

module.exports = { generateResultText };