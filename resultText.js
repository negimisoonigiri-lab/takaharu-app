const DESCRIPTION_DICT = {

  都:{
    strong:[
      "物事を始める力があります",
      "判断が速く流れを作るタイプです"
    ],
    weak:[
      "速すぎて周りがついてこない事があります"
    ],
    summary:"都タイプは流れを生む始まりの色です。"
  },

  町:{
    strong:[
      "人と人をつなぐ力があります",
      "状況に合わせて動けます"
    ],
    weak:[
      "周囲に合わせすぎる事があります"
    ],
    summary:"町タイプは内と外をつなぐ色です。"
  },

  里:{
    strong:[
      "内側で深く考える力があります",
      "安定した継続力があります"
    ],
    weak:[
      "慎重すぎて動きが遅れる事があります"
    ],
    summary:"里タイプは守り育てる色です。"
  }

}

function buildResultText(center){

  const data = DESCRIPTION_DICT[center]

  return{
    strong:data.strong,
    weak:data.weak,
    summary:data.summary
  }

}

module.exports = { buildResultText }