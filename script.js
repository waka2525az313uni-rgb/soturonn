// Define study
const study = lab.util.fromObject({
  "title": "root",
  "type": "lab.flow.Sequence",
  "parameters": {},
  "plugins": [
    {
      "type": "lab.plugins.Metadata",
      "path": undefined
    }
  ],
  "metadata": {
    "title": "",
    "description": "",
    "repository": "",
    "contributors": ""
  },
  "files": {},
  "responses": {},
  "content": [
    {
      "type": "lab.html.Page",
      "items": [
        {
          "type": "text",
          "title": "",
          "content": "この度は、調査にご協力いただきありがとうございます。調査に関する以下の内容をご確認ください。"
        },
        {
          "required": true,
          "type": "text",
          "title": "【調査内容】",
          "content": "本調査では、複数の作品について、あらすじを読んでいただいたり、関連する映像を視聴していただいたりしたうえで、それぞれの作品や映像に対する印象や感じたことなどについて、いくつかの質問に回答していただきます。"
        },
        {
          "required": true,
          "type": "text",
          "title": "【所要時間】",
          "content": "約7～10分程度"
        },
        {
          "required": true,
          "type": "text",
          "title": "【回答について】",
          "content": "・回答は匿名で行い、氏名や連絡先など、個人を直接特定できる情報は収集いたしません。"
        },
        {
          "required": true,
          "type": "text",
          "title": "",
          "content": "・回答結果は統計的に処理し、個人が特定される形で公表することはありません。"
        },
        {
          "required": true,
          "type": "text",
          "content": "・本調査への参加は任意です。参加しないことや、回答を途中で中止することによって、不利益が生じることはありません。",
          "title": ""
        },
        {
          "required": true,
          "type": "text",
          "content": "・収集したデータは、卒業論文の研究目的のみに使用いたします。",
          "title": ""
        },
        {
          "required": true,
          "type": "text",
          "title": "【お問い合わせ先】",
          "content": "慶應義塾大学　文学部　李光鎬研究会"
        },
        {
          "required": true,
          "type": "checkbox",
          "label": "以上の内容をご確認いただき、本調査への参加に同意いただける場合は、「同意する」にチェックを入れ、「次へ」を押してください。",
          "options": [
            {
              "label": "同意する",
              "coding": "同意"
            }
          ],
          "name": "agree"
        }
      ],
      "scrollTop": true,
      "submitButtonText": "次へ →",
      "submitButtonPosition": "right",
      "files": {},
      "responses": {
        "": ""
      },
      "parameters": {},
      "messageHandlers": {
        "before:prepare": function anonymous(
) {
const digits = 10;
const participantID = this.random.range(10**digits, 10**(digits+1));
this.state.participantID = participantID;

}
      },
      "title": "同意チェック"
    },
    {
      "type": "lab.html.Page",
      "items": [
        {
          "type": "text",
          "title": "参加に同意いただきありがとうございます。それでは、調査を開始します。",
          "content": "なお、本調査は全部で2種類あります。\n"
        },
        {
          "required": true,
          "type": "text",
          "title": "調査➀説明",
          "content": "これから、いくつかの物語の簡単なあらすじを順に提示します。"
        },
        {
          "required": true,
          "type": "text",
          "content": "それぞれのあらすじを最後までよく読んだうえで、その下に続く質問に回答してください。"
        },
        {
          "required": true,
          "type": "text",
          "title": "【回答にあたっての注意事項】 ",
          "content": "・各質問について、ご自身の考えに最も近い選択肢をお選びください。"
        },
        {
          "required": true,
          "type": "text",
          "content": "・あまり考えすぎず、できる限り直感的にお答えください。"
        },
        {
          "required": true,
          "type": "text",
          "content": "・一度次のページに進むと、前のページに戻って回答を修正することはできません。各ページの回答内容をご確認のうえ、次へ進んでください。"
        },
        {
          "required": true,
          "type": "text",
          "title": "【本調査における「アニメ化」「実写化」の定義について】",
          "content": "本調査では、「アニメ化」とは、物語をアニメーション作品として映像化することを指します。"
        },
        {
          "required": true,
          "type": "text",
          "content": "また、「実写化」とは、実際の人間が登場人物を演じ、撮影することで、映画やドラマなどの映像作品として映像化することを指します。なお、CGや特殊効果などを使用した作品も、実際の人間が演じて撮影された映像を中心とするものは実写作品に含みます。",
          "title": ""
        },
        {
          "required": true,
          "type": "text",
          "title": "次のページから、調査➀を開始します！（「次へ」を押してください）",
          "content": ""
        }
      ],
      "scrollTop": true,
      "submitButtonText": "次へ→",
      "submitButtonPosition": "right",
      "files": {},
      "responses": {
        "": ""
      },
      "parameters": {},
      "messageHandlers": {},
      "title": "調査説明"
    },
    {
      "type": "lab.flow.Sequence",
      "files": {},
      "responses": {
        "": ""
      },
      "parameters": {},
      "messageHandlers": {},
      "title": "random1",
      "shuffle": true,
      "content": [
        {
          "type": "lab.flow.Sequence",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {
            "before:prepare": function anonymous(
) {
// 0か1をランダムに選び、選ばれなかった方を削除する
const dropIndex = Math.floor(Math.random() * 2);
this.options.content.splice(dropIndex, 1);
}
          },
          "title": "set1",
          "content": [
            {
              "type": "lab.html.Page",
              "items": [
                {
                  "type": "text",
                  "content": "大学の放送サークルで番組制作を担当する女性は、ある日、差出人の名前が書かれていない一通の手紙を受け取る。そこには、数年前に伝えられなかった感謝の気持ちと、ある曲を流してほしいという願いが記されていた。興味を持った女性は、同じサークルに所属する男性と協力し、手紙に書かれた内容を手がかりに差出人を探し始める。調べていくうちに、手紙に込められた思いや、送り主と受け取る相手の意外な関係が少しずつ明らかになっていく。手紙の真相を追う中で、二人自身の関係にも変化が生まれ始める。最後に明らかになる手紙の本当の意味とは――。",
                  "title": "あらすじ"
                },
                {
                  "required": true,
                  "type": "radio",
                  "options": [
                    {
                      "coding": "5",
                      "label": "非常にそう思う"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "label": "この物語が\"アニメ化\"されたら、見てみたいと思う。",
                  "name": "story1 anime expectation"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語が\"実写化\"されたら、見てみたいと思う。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story1 Live-action expectation"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語の\"アニメ化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story1  anime resistance"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語の\"実写化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story1 Live-action resistance"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語は、アニメと実写のどちらでより見たいと思いますか。",
                  "options": [
                    {
                      "label": "アニメ",
                      "coding": "1"
                    },
                    {
                      "label": "実写",
                      "coding": "2"
                    }
                  ],
                  "name": "story1 anime or Live-action"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この作品の設定（世界観）や出来事（ストーリー）は、現実の世界でも起こり得ると思いますか。（ご自身の考えに近い方を選択してください。）",
                  "options": [
                    {
                      "label": "そう思う",
                      "coding": "yes"
                    },
                    {
                      "label": "そう思わない",
                      "coding": "no"
                    }
                  ],
                  "name": "story1 reality1"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この作品で描かれている登場人物の動きや物体の動きは、現実の人間の身体能力や物理法則に照らして、実際に起こり得ると思いますか？ （ご自身の考えに近い方を選択してください。）",
                  "options": [
                    {
                      "label": "そう思う",
                      "coding": "yes"
                    },
                    {
                      "label": "そう思わない",
                      "coding": "no"
                    }
                  ],
                  "name": "story1 reality2"
                }
              ],
              "scrollTop": true,
              "submitButtonText": "次へ →",
              "submitButtonPosition": "right",
              "files": {},
              "responses": {
                "": ""
              },
              "parameters": {},
              "messageHandlers": {},
              "title": "質問１"
            },
            {
              "type": "lab.html.Page",
              "items": [
                {
                  "type": "text",
                  "content": "長年、地元の商店街で写真館を営んできた男性は、ある日、店を閉めることを決意する。そんな中、店の整理をしていた彼は、古いアルバムの中から、見覚えのない一枚の写真を見つける。そこには、かつて商店街で暮らしていた人々の姿が写っていた。写真に写る人々を訪ねるうちに、男性は自分が知らなかった店の歴史や、地域の人々の思いを知っていく。しかし、写真の中には、どうしても行方が分からない人物が一人だけいた――。",
                  "title": "あらすじ"
                },
                {
                  "required": true,
                  "type": "radio",
                  "options": [
                    {
                      "coding": "5",
                      "label": "非常にそう思う"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "label": "この物語が\"アニメ化\"されたら、見てみたいと思う。",
                  "name": "story2 anime expectation"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語が\"実写化\"されたら、見てみたいと思う。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story2 Live-action expectation"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語の\"アニメ化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story2  anime resistance"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語の\"実写化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story2 Live-action resistance"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語は、アニメと実写のどちらでより見たいと思いますか。",
                  "options": [
                    {
                      "label": "アニメ",
                      "coding": "1"
                    },
                    {
                      "label": "実写",
                      "coding": "2"
                    }
                  ],
                  "name": "story2 anime or Live-action"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この作品の設定（世界観）や出来事（ストーリー）は、現実の世界でも起こり得ると思いますか。（ご自身の考えに近い方を選択してください。）",
                  "options": [
                    {
                      "label": "そう思う",
                      "coding": "yes"
                    },
                    {
                      "label": "そう思わない",
                      "coding": "no"
                    }
                  ],
                  "name": "story2 reality1"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この作品で描かれている登場人物の動きや物体の動きは、現実の人間の身体能力や物理法則に照らして、実際に起こり得ると思いますか？ （ご自身の考えに近い方を選択してください。）",
                  "options": [
                    {
                      "label": "そう思う",
                      "coding": "yes"
                    },
                    {
                      "label": "そう思わない",
                      "coding": "no"
                    }
                  ],
                  "name": "story2 reality2"
                }
              ],
              "scrollTop": true,
              "submitButtonText": "次へ →",
              "submitButtonPosition": "right",
              "files": {},
              "responses": {
                "": ""
              },
              "parameters": {},
              "messageHandlers": {},
              "title": "質問２"
            }
          ]
        },
        {
          "type": "lab.flow.Sequence",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {
            "before:prepare": function anonymous(
) {
// 0か1をランダムに選び、選ばれなかった方を削除する
const dropIndex = Math.floor(Math.random() * 2);
this.options.content.splice(dropIndex, 1);
}
          },
          "title": "set2",
          "content": [
            {
              "type": "lab.html.Page",
              "items": [
                {
                  "type": "text",
                  "content": "大学生の女性は、ある日から毎晩、同じ場所で同じ男性と出会う不思議な夢を見るようになる。夢の中で何度も顔を合わせるうちに、二人は少しずつ親しくなり、互いのことを話すようになっていった。そんなある日、女性は大学で、夢の中の男性と同じ名前の学生を見かける。思い切って声をかけると、彼もまた、以前の夢で交わした会話を覚えていることがわかる。しかし、夢の中ではあれほど親しく話していた彼は、現実ではなぜか女性と距離を置こうとする。二人の夢に隠された秘密と、彼の本当の気持ちとは――。",
                  "title": "あらすじ"
                },
                {
                  "required": true,
                  "type": "radio",
                  "options": [
                    {
                      "coding": "5",
                      "label": "非常にそう思う"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "label": "この物語が\"アニメ化\"されたら、見てみたいと思う。",
                  "name": "story3 anime expectation"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語が\"実写化\"されたら、見てみたいと思う。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story3 Live-action expectation"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語の\"アニメ化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story3  anime resistance"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語の\"実写化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story3 Live-action resistance"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語は、アニメと実写のどちらでより見たいと思いますか。",
                  "options": [
                    {
                      "label": "アニメ",
                      "coding": "1"
                    },
                    {
                      "label": "実写",
                      "coding": "2"
                    }
                  ],
                  "name": "story3 anime or Live-action"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この作品の設定（世界観）や出来事（ストーリー）は、現実の世界でも起こり得ると思いますか。（ご自身の考えに近い方を選択してください。）",
                  "options": [
                    {
                      "label": "そう思う",
                      "coding": "yes"
                    },
                    {
                      "label": "そう思わない",
                      "coding": "no"
                    }
                  ],
                  "name": "story3 reality1"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この作品で描かれている登場人物の動きや物体の動きは、現実の人間の身体能力や物理法則に照らして、実際に起こり得ると思いますか？ （ご自身の考えに近い方を選択してください。）",
                  "options": [
                    {
                      "label": "そう思う",
                      "coding": "yes"
                    },
                    {
                      "label": "そう思わない",
                      "coding": "no"
                    }
                  ],
                  "name": "story3 reality2"
                }
              ],
              "scrollTop": true,
              "submitButtonText": "次へ →",
              "submitButtonPosition": "right",
              "files": {},
              "responses": {
                "": ""
              },
              "parameters": {},
              "messageHandlers": {},
              "title": "質問３"
            },
            {
              "type": "lab.html.Page",
              "items": [
                {
                  "type": "text",
                  "content": "この世界では、すべての人が生まれ変わる前の記憶を持って生まれてくる。しかし、前世について他人に話すことは固く禁じられていた。ある日、女性は職場で出会った青年が、自分の前世の記憶に登場する人物の名前を口にしたことに気づく。不思議に思った女性は、禁じられていると知りながらも、青年に前世のことを聞き出そうとする。やがて二人は、前世で深い関わりを持っていたことを知る。二人の前世に隠された秘密とは――。そして、この世界で前世について語ることが禁じられている理由とは――。",
                  "title": "あらすじ"
                },
                {
                  "required": true,
                  "type": "radio",
                  "options": [
                    {
                      "coding": "5",
                      "label": "非常にそう思う"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "label": "この物語が\"アニメ化\"されたら、見てみたいと思う。",
                  "name": "story4 anime expectation"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語が\"実写化\"されたら、見てみたいと思う。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story4 Live-action expectation"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語の\"アニメ化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story4  anime resistance"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語の\"実写化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story4 Live-action resistance"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語は、アニメと実写のどちらでより見たいと思いますか。",
                  "options": [
                    {
                      "label": "アニメ",
                      "coding": "1"
                    },
                    {
                      "label": "実写",
                      "coding": "2"
                    }
                  ],
                  "name": "story4 anime or Live-action"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この作品の設定（世界観）や出来事（ストーリー）は、現実の世界でも起こり得ると思いますか。（ご自身の考えに近い方を選択してください。）",
                  "options": [
                    {
                      "label": "そう思う",
                      "coding": "yes"
                    },
                    {
                      "label": "そう思わない",
                      "coding": "no"
                    }
                  ],
                  "name": "story4 reality1"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この作品で描かれている登場人物の動きや物体の動きは、現実の人間の身体能力や物理法則に照らして、実際に起こり得ると思いますか？ （ご自身の考えに近い方を選択してください。）",
                  "options": [
                    {
                      "label": "そう思う",
                      "coding": "yes"
                    },
                    {
                      "label": "そう思わない",
                      "coding": "no"
                    }
                  ],
                  "name": "story4 reality2"
                }
              ],
              "scrollTop": true,
              "submitButtonText": "次へ →",
              "submitButtonPosition": "right",
              "files": {},
              "responses": {
                "": ""
              },
              "parameters": {},
              "messageHandlers": {},
              "title": "質問４"
            }
          ]
        },
        {
          "type": "lab.flow.Sequence",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {
            "before:prepare": function anonymous(
) {
// 0か1をランダムに選び、選ばれなかった方を削除する
const dropIndex = Math.floor(Math.random() * 2);
this.options.content.splice(dropIndex, 1);
}
          },
          "title": "set3",
          "content": [
            {
              "type": "lab.html.Page",
              "items": [
                {
                  "type": "text",
                  "content": "剣術道場を営む家に生まれた女性は、幼い頃から剣術に親しんできた。ある日、道場に一人の青年が訪れる。彼は、目にも止まらない速さで動き、一度の跳躍で人の背丈を大きく超える高さまで跳び上がるなど、常人離れした身体能力を持っていた。彼の剣術に興味を持った女性は、稽古を通して交流を深め、次第に互いに惹かれ合うようになる。しかし、そんなある日、青年は突然道場に姿を見せなくなり、剣を握ることさえやめてしまう。何も告げずに去った青年の真意とは――。",
                  "title": "あらすじ"
                },
                {
                  "required": true,
                  "type": "radio",
                  "options": [
                    {
                      "coding": "5",
                      "label": "非常にそう思う"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "label": "この物語が\"アニメ化\"されたら、見てみたいと思う。",
                  "name": "story5 anime expectation"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語が\"実写化\"されたら、見てみたいと思う。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story5 Live-action expectation"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語の\"アニメ化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story5  anime resistance"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語の\"実写化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story5 Live-action resistance"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語は、アニメと実写のどちらでより見たいと思いますか。",
                  "options": [
                    {
                      "label": "アニメ",
                      "coding": "1"
                    },
                    {
                      "label": "実写",
                      "coding": "2"
                    }
                  ],
                  "name": "story5 anime or Live-action"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この作品の設定（世界観）や出来事（ストーリー）は、現実の世界でも起こり得ると思いますか。（ご自身の考えに近い方を選択してください。）",
                  "options": [
                    {
                      "label": "そう思う",
                      "coding": "yes"
                    },
                    {
                      "label": "そう思わない",
                      "coding": "no"
                    }
                  ],
                  "name": "story5 reality1"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この作品で描かれている登場人物の動きや物体の動きは、現実の人間の身体能力や物理法則に照らして、実際に起こり得ると思いますか？ （ご自身の考えに近い方を選択してください。）",
                  "options": [
                    {
                      "label": "そう思う",
                      "coding": "yes"
                    },
                    {
                      "label": "そう思わない",
                      "coding": "no"
                    }
                  ],
                  "name": "story5 reality2"
                }
              ],
              "scrollTop": true,
              "submitButtonText": "次へ →",
              "submitButtonPosition": "right",
              "files": {},
              "responses": {
                "": ""
              },
              "parameters": {},
              "messageHandlers": {},
              "title": "質問５"
            },
            {
              "type": "lab.html.Page",
              "items": [
                {
                  "type": "text",
                  "content": "江戸時代、飛脚として働いていた父親が行方不明になり、父を探すため自らも飛脚となった青年。彼は、切り立った崖を駆け上がり、深い谷を一息に飛び越えるなど、常人離れした身体能力をもっていた。 ある日、遠く離れた山奥の村まで荷物を届けてほしいという依頼を受け、青年は旅立つ。道中、かつて父とともに飛脚として働いていたという人物を助け、父が行方不明になる直前に向かっていた場所を知らされる。父の足取りを追う青年が、旅の先でたどり着くものとは――。",
                  "title": "あらすじ"
                },
                {
                  "required": true,
                  "type": "radio",
                  "options": [
                    {
                      "coding": "5",
                      "label": "非常にそう思う"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "label": "この物語が\"アニメ化\"されたら、見てみたいと思う。",
                  "name": "story6 anime expectation"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語が\"実写化\"されたら、見てみたいと思う。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story6 Live-action expectation"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語の\"アニメ化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story6  anime resistance"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語の\"実写化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story6 Live-action resistance"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語は、アニメと実写のどちらでより見たいと思いますか。",
                  "options": [
                    {
                      "label": "アニメ",
                      "coding": "1"
                    },
                    {
                      "label": "実写",
                      "coding": "2"
                    }
                  ],
                  "name": "story6 anime or Live-action"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この作品の設定（世界観）や出来事（ストーリー）は、現実の世界でも起こり得ると思いますか。（ご自身の考えに近い方を選択してください。）",
                  "options": [
                    {
                      "label": "そう思う",
                      "coding": "yes"
                    },
                    {
                      "label": "そう思わない",
                      "coding": "no"
                    }
                  ],
                  "name": "story6 reality1"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この作品で描かれている登場人物の動きや物体の動きは、現実の人間の身体能力や物理法則に照らして、実際に起こり得ると思いますか？ （ご自身の考えに近い方を選択してください。）",
                  "options": [
                    {
                      "label": "そう思う",
                      "coding": "yes"
                    },
                    {
                      "label": "そう思わない",
                      "coding": "no"
                    }
                  ],
                  "name": "story6 reality2"
                }
              ],
              "scrollTop": true,
              "submitButtonText": "次へ →",
              "submitButtonPosition": "right",
              "files": {},
              "responses": {
                "": ""
              },
              "parameters": {},
              "messageHandlers": {},
              "title": "質問６"
            }
          ]
        },
        {
          "type": "lab.flow.Sequence",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {
            "before:prepare": function anonymous(
) {
// 0か1をランダムに選び、選ばれなかった方を削除する
const dropIndex = Math.floor(Math.random() * 2);
this.options.content.splice(dropIndex, 1);
}
          },
          "title": "set4",
          "content": [
            {
              "type": "lab.html.Page",
              "items": [
                {
                  "type": "text",
                  "content": "人間と竜が共に暮らし、魔法が存在する世界。魔法学園で首席の成績を誇る女性は、長年人間との交流を拒んできた竜の住む山を訪れることになる。同行する青年は、魔法こそ苦手だったものの、何十メートルもの高さまで跳び上がり、空中で体勢を変えながら遠くの足場へ飛び移るなど、常人離れした身体能力を持っていた。二人が山に到着すると、竜たちが大切に育てていた幼い竜が突然姿を消していた。竜たちが人間を疑い始める中、二人は幼い竜の行方を追うことになる――。",
                  "title": "あらすじ"
                },
                {
                  "required": true,
                  "type": "radio",
                  "options": [
                    {
                      "coding": "5",
                      "label": "非常にそう思う"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "label": "この物語が\"アニメ化\"されたら、見てみたいと思う。",
                  "name": "story8 anime expectation"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語が\"実写化\"されたら、見てみたいと思う。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story8 Live-action expectation"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語の\"アニメ化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story8  anime resistance"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語の\"実写化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story8 Live-action resistance"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語は、アニメと実写のどちらでより見たいと思いますか。",
                  "options": [
                    {
                      "label": "アニメ",
                      "coding": "1"
                    },
                    {
                      "label": "実写",
                      "coding": "2"
                    }
                  ],
                  "name": "story8 anime or Live-action"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この作品の設定（世界観）や出来事（ストーリー）は、現実の世界でも起こり得ると思いますか。（ご自身の考えに近い方を選択してください。）",
                  "options": [
                    {
                      "label": "そう思う",
                      "coding": "yes"
                    },
                    {
                      "label": "そう思わない",
                      "coding": "no"
                    }
                  ],
                  "name": "story8 reality1"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この作品で描かれている登場人物の動きや物体の動きは、現実の人間の身体能力や物理法則に照らして、実際に起こり得ると思いますか？ （ご自身の考えに近い方を選択してください。）",
                  "options": [
                    {
                      "label": "そう思う",
                      "coding": "yes"
                    },
                    {
                      "label": "そう思わない",
                      "coding": "no"
                    }
                  ],
                  "name": "story8 reality2"
                }
              ],
              "scrollTop": true,
              "submitButtonText": "次へ →",
              "submitButtonPosition": "right",
              "files": {},
              "responses": {
                "": ""
              },
              "parameters": {},
              "messageHandlers": {},
              "title": "質問８"
            },
            {
              "type": "lab.html.Page",
              "items": [
                {
                  "type": "text",
                  "content": "月に浮かぶ不思議な街で暮らす女性は、ある日、空から降ってきた一人の青年と出会う。その街では、人々が空中を自由に歩き、建物が宙に浮かぶなど、地球とはまったく異なる光景が広がっていた。女性は、地球からやってきたという青年に興味を持ち、街を案内するうちに次第に惹かれ合っていく。しかし、ある日、青年は突然、地球へ帰る方法を探し始める。彼がこの街にやってきた本当の理由とは――。",
                  "title": "あらすじ"
                },
                {
                  "required": true,
                  "type": "radio",
                  "options": [
                    {
                      "coding": "5",
                      "label": "非常にそう思う"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "label": "この物語が\"アニメ化\"されたら、見てみたいと思う。",
                  "name": "story7 anime expectation"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語が\"実写化\"されたら、見てみたいと思う。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story7 Live-action expectation"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語の\"アニメ化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story7  anime resistance"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語の\"実写化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
                  "options": [
                    {
                      "label": "非常にそう思う",
                      "coding": "5"
                    },
                    {
                      "label": "ややそう思う",
                      "coding": "4"
                    },
                    {
                      "label": "どちらともいえない",
                      "coding": "3"
                    },
                    {
                      "label": "あまりそう思わない",
                      "coding": "2"
                    },
                    {
                      "label": "全くそう思わない",
                      "coding": "1"
                    }
                  ],
                  "name": "story7 Live-action resistance"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この物語は、アニメと実写のどちらでより見たいと思いますか。",
                  "options": [
                    {
                      "label": "アニメ",
                      "coding": "1"
                    },
                    {
                      "label": "実写",
                      "coding": "2"
                    }
                  ],
                  "name": "story7 anime or Live-action"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この作品の設定（世界観）や出来事（ストーリー）は、現実の世界でも起こり得ると思いますか。（ご自身の考えに近い方を選択してください。）",
                  "options": [
                    {
                      "label": "そう思う",
                      "coding": "yes"
                    },
                    {
                      "label": "そう思わない",
                      "coding": "no"
                    }
                  ],
                  "name": "story7 reality1"
                },
                {
                  "required": true,
                  "type": "radio",
                  "label": "この作品で描かれている登場人物の動きや物体の動きは、現実の人間の身体能力や物理法則に照らして、実際に起こり得ると思いますか？ （ご自身の考えに近い方を選択してください。）",
                  "options": [
                    {
                      "label": "そう思う",
                      "coding": "yes"
                    },
                    {
                      "label": "そう思わない",
                      "coding": "no"
                    }
                  ],
                  "name": "story7 reality2"
                }
              ],
              "scrollTop": true,
              "submitButtonText": "次へ →",
              "submitButtonPosition": "right",
              "files": {},
              "responses": {
                "": ""
              },
              "parameters": {},
              "messageHandlers": {},
              "title": "質問７"
            }
          ]
        }
      ]
    },
    {
      "type": "lab.html.Page",
      "items": [
        {
          "type": "text",
          "title": "調査①へのご回答、ありがとうございました。続いて、調査②に進みます。"
        },
        {
          "required": true,
          "type": "text",
          "title": "調査➁説明",
          "content": "最初に、調査①と同様に、ある作品のあらすじを読んでいただき、それに関する質問に回答していただきます。"
        },
        {
          "required": true,
          "type": "text",
          "content": "その後、1本の動画を視聴していただき、動画を見たうえで、作品や映像に関する質問に回答していただきます。"
        },
        {
          "required": true,
          "type": "text",
          "content": "なお、実験の都合上、動画は\"無音\"で再生されます。",
          "title": ""
        },
        {
          "required": true,
          "type": "text",
          "title": "【回答にあたっての注意事項】",
          "content": "・各質問について、ご自身の考えに最も近い選択肢をお選びください。"
        },
        {
          "required": true,
          "type": "text",
          "content": "・あまり考えすぎず、できる限り直感的にお答えください。"
        },
        {
          "required": true,
          "type": "text",
          "content": "・一度次のページに進むと、前のページに戻って回答を修正することはできません。各ページの回答内容をご確認のうえ、次へ進んでください。",
          "title": ""
        },
        {
          "required": true,
          "type": "text",
          "content": "・動画を最後まで視聴したうえで、各質問にお答えください。",
          "title": ""
        },
        {
          "required": true,
          "type": "text",
          "title": "次のページから、調査➁を開始します！（「次へ」を押してください）",
          "content": ""
        }
      ],
      "scrollTop": true,
      "submitButtonText": "次へ →",
      "submitButtonPosition": "right",
      "files": {},
      "responses": {
        "": ""
      },
      "parameters": {},
      "messageHandlers": {},
      "title": "実験説明"
    },
    {
      "type": "lab.flow.Sequence",
      "files": {},
      "responses": {
        "": ""
      },
      "parameters": {},
      "messageHandlers": {},
      "title": "storytype1",
      "skip": "${this.state.participantID % 4 !== 0}",
      "content": [
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "content": "進学校での受験に失敗し、北海道の農業高校へ入学した少年。農業とは縁のない家庭で育った彼は、夢や目標を持つ同級生たちに囲まれ、慣れない学校生活に戸惑う日々を送っていた。馬術部での活動や、子豚を育てる実習など、初めての経験に向き合う中で、仲間との交流を深め、命を育てることの難しさや責任にも直面していく。さまざまな経験を重ねる中で、彼がこの学校で見つけるものとは――。",
              "title": "あらすじ"
            },
            {
              "required": true,
              "type": "radio",
              "options": [
                {
                  "coding": "5",
                  "label": "非常にそう思う"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "label": "この物語が\"アニメ化\"されたら、見てみたいと思う。",
              "name": "storytype1 anime expectation"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この物語が\"実写化\"されたら、見てみたいと思う。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype1 Live-action expectation"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この物語の\"アニメ化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype1  anime resistance"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この物語の\"実写化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype1 Live-action resistance"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この物語は、アニメと実写のどちらでより見たいと思いますか。",
              "options": [
                {
                  "label": "アニメ",
                  "coding": "1"
                },
                {
                  "label": "実写",
                  "coding": "2"
                }
              ],
              "name": "storytype1 anime or Live-action"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この作品の設定（世界観）や出来事（ストーリー）は、現実の世界でも起こり得ると思いますか。（ご自身の考えに近い方を選択してください。）",
              "options": [
                {
                  "label": "そう思う",
                  "coding": "yes"
                },
                {
                  "label": "そう思わない",
                  "coding": "no"
                }
              ],
              "name": "storytype1 reality1"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この作品で描かれている登場人物の動きや物体の動きは、現実の人間の身体能力や物理法則に照らして、実際に起こり得ると思いますか？ （ご自身の考えに近い方を選択してください。）",
              "options": [
                {
                  "label": "そう思う",
                  "coding": "yes"
                },
                {
                  "label": "そう思わない",
                  "coding": "no"
                }
              ],
              "name": "storytype1 reality2"
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ →",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "質問type1"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "動画を最後までご視聴いただいたうえで、下の質問にそれぞれお答えください。",
              "content": "動画は自動で再生されます。"
            },
            {
              "required": true,
              "type": "html",
              "content": "\u003Cdiv style=\"position: relative; width: min(85vw, 640px); height: calc(min(85vw, 640px) * 0.5625); margin: 0 auto 24px auto; display: block; overflow: hidden;\"\u003E\r\n  \u003Ciframe src=\"https:\u002F\u002Fdrive.google.com\u002Ffile\u002Fd\u002F1TYEYURIeXQ3lPebmWLFWRCvulccTGR1g\u002Fpreview?autoplay=1&mute=1\" style=\"position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;\"\r\n          allow=\"autoplay\"\u003E\u003C\u002Fiframe\u003E\r\n          \r\n 　\u003C!-- ① 右上の「Driveへ飛ぶボタン」をブロック --\u003E\r\n  \u003Cdiv style=\"position: absolute; top: 0; right: 0; width: 80px; height: 80px; background: transparent; z-index: 9999;\"\u003E\u003C\u002Fdiv\u003E\r\n\r\n  \u003C!-- ② 下の「再生バー（シークバー）」の操作をブロック --\u003E\r\n  \u003Cdiv style=\"position: absolute; bottom: 0; left: 0; width: 100%; height: 50px; background: transparent; z-index: 9999;\"\u003E\u003C\u002Fdiv\u003E\r\n\r\n\u003C\u002Fdiv\u003E",
              "name": ""
            },
            {
              "required": true,
              "type": "html",
              "content": "\u003Cdiv style=\"display: block; width: 100%; height: 500px; clear: both;\"\u003E\u003C\u002Fdiv\u003E",
              "name": ""
            },
            {
              "required": true,
              "type": "radio",
              "label": "この作品の本編を見てみたいと思った。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype1 movie expectation"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この作品に対して、抵抗（否定的な印象や受け入れにくさ）を感じた。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype1 movie resistance"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この映像に、不自然さや違和感を感じた。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype1  movie feel strange"
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ→",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "動画１"
        }
      ]
    },
    {
      "type": "lab.flow.Sequence",
      "files": {},
      "responses": {
        "": ""
      },
      "parameters": {},
      "messageHandlers": {},
      "title": "storytype2",
      "skip": "${this.state.participantID % 4 !== 1}",
      "content": [
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "content": "新卒で入社した会社を短期間で退職し、その後の就職活動もうまくいかず、将来に悩む青年。そんなある日、彼はある研究機関の職員から、特殊な薬により身体を17歳の状態に戻し、1年間高校生活を送るという不思議な実験への参加を提案される。戸惑いながらも実験を引き受けた彼は、再び高校生として学校に通い始める。クラスメイトとの交流や学校生活を通して、忘れかけていた感情や人との関わり方に向き合っていく彼が、この1年間で見つけるものとは――。",
              "title": "あらすじ"
            },
            {
              "required": true,
              "type": "radio",
              "options": [
                {
                  "coding": "5",
                  "label": "非常にそう思う"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "label": "この物語が\"アニメ化\"されたら、見てみたいと思う。",
              "name": "storytype2 anime expectation"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この物語が\"実写化\"されたら、見てみたいと思う。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype2 Live-action expectation"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この物語の\"アニメ化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype2  anime resistance"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この物語の\"実写化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype2 Live-action resistance"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この物語は、アニメと実写のどちらでより見たいと思いますか。",
              "options": [
                {
                  "label": "アニメ",
                  "coding": "1"
                },
                {
                  "label": "実写",
                  "coding": "2"
                }
              ],
              "name": "storytype2 anime or Live-action"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この作品の設定（世界観）や出来事（ストーリー）は、現実の世界でも起こり得ると思いますか。（ご自身の考えに近い方を選択してください。）",
              "options": [
                {
                  "label": "そう思う",
                  "coding": "yes"
                },
                {
                  "label": "そう思わない",
                  "coding": "no"
                }
              ],
              "name": "storytype2 reality1"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この作品で描かれている登場人物の動きや物体の動きは、現実の人間の身体能力や物理法則に照らして、実際に起こり得ると思いますか？ （ご自身の考えに近い方を選択してください。）",
              "options": [
                {
                  "label": "そう思う",
                  "coding": "yes"
                },
                {
                  "label": "そう思わない",
                  "coding": "no"
                }
              ],
              "name": "storytype2 reality2"
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ →",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "質問type2"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "動画を最後までご視聴いただいたうえで、下の質問にそれぞれお答えください。",
              "content": "動画は自動で再生されます。"
            },
            {
              "required": true,
              "type": "html",
              "content": "\u003Cdiv style=\"position: relative; width: min(85vw, 640px); height: calc(min(85vw, 640px) * 0.5625); margin: 0 auto 24px auto; display: block; overflow: hidden;\"\u003E\r\n  \u003Ciframe src=\"https:\u002F\u002Fdrive.google.com\u002Ffile\u002Fd\u002F1CM5jaYweogPi7GsLvZdCQBp5icaW83OC\u002Fpreview?autoplay=1&mute=1\" style=\"position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;\"\r\n          allow=\"autoplay\"\u003E\u003C\u002Fiframe\u003E\r\n          \r\n  \u003C!-- ① 右上の「Driveへ飛ぶボタン」をブロック --\u003E\r\n  \u003Cdiv style=\"position: absolute; top: 0; right: 0; width: 60px; height: 60px; background: transparent; z-index: 10;\"\u003E\u003C\u002Fdiv\u003E\r\n\r\n  \u003C!-- ② 下の「再生バー（早送りなど）」の操作をブロック --\u003E\r\n  \u003Cdiv style=\"position: absolute; bottom: 0; left: 0; width: 100%; height: 45px; background: transparent; z-index: 10;\"\u003E\u003C\u002Fdiv\u003E\r\n\r\n\u003C\u002Fdiv\u003E",
              "name": ""
            },
            {
              "required": true,
              "type": "html",
              "content": "\u003Cdiv style=\"display: block; width: 100%; height: 500px; clear: both;\"\u003E\u003C\u002Fdiv\u003E",
              "name": ""
            },
            {
              "required": true,
              "type": "radio",
              "label": "この作品の本編を見てみたいと思った。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype2 movie expectation"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この作品に対して、抵抗（否定的な印象や受け入れにくさ）を感じた。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype2 movie resistance"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この映像に、不自然さや違和感を感じた。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype2 movie feel strange"
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ →",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "動画２"
        }
      ]
    },
    {
      "type": "lab.flow.Sequence",
      "files": {},
      "responses": {
        "": ""
      },
      "parameters": {},
      "messageHandlers": {},
      "title": "storytype3",
      "skip": "${this.state.participantID % 4 !== 2}",
      "content": [
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "content": "戦国時代、織田信長が天下統一に向けて勢力を広げる中、その近くの地域には、独自の集団を形成する忍びたちが暮らしていた。その中に、普段は気ままに暮らしながらも、高い塀を軽々と飛び越え、離れた屋根から屋根へも一度の跳躍で飛び移るなど、超人的な身体能力を持つ一人の忍びがいた。ある日、信長の次男が忍びたちの住む地域への侵攻を決意する。織田軍と忍びたちの対立が深まる中、彼もまた大きな戦いに巻き込まれていく。圧倒的な軍勢を前に、彼らが迎える運命とは――。",
              "title": "あらすじ"
            },
            {
              "required": true,
              "type": "radio",
              "options": [
                {
                  "coding": "5",
                  "label": "非常にそう思う"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "label": "この物語が\"アニメ化\"されたら、見てみたいと思う。",
              "name": "storytype3 anime expectation"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この物語が\"実写化\"されたら、見てみたいと思う。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype3 Live-action expectation"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この物語の\"アニメ化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype3  anime resistance"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この物語の\"実写化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype3 Live-action resistance"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この物語は、アニメと実写のどちらでより見たいと思いますか。",
              "options": [
                {
                  "label": "アニメ",
                  "coding": "1"
                },
                {
                  "label": "実写",
                  "coding": "2"
                }
              ],
              "name": "storytype3 anime or Live-action"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この作品の設定（世界観）や出来事（ストーリー）は、現実の世界でも起こり得ると思いますか。（ご自身の考えに近い方を選択してください。）",
              "options": [
                {
                  "label": "そう思う",
                  "coding": "yes"
                },
                {
                  "label": "そう思わない",
                  "coding": "no"
                }
              ],
              "name": "storytype3 reality1"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この作品で描かれている登場人物の動きや物体の動きは、現実の人間の身体能力や物理法則に照らして、実際に起こり得ると思いますか？ （ご自身の考えに近い方を選択してください。）",
              "options": [
                {
                  "label": "そう思う",
                  "coding": "yes"
                },
                {
                  "label": "そう思わない",
                  "coding": "no"
                }
              ],
              "name": "storytype3 reality2"
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ →",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "質問type3"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "動画を最後までご視聴いただいたうえで、下の質問にそれぞれお答えください。",
              "content": "動画は自動で再生されます。"
            },
            {
              "required": true,
              "type": "html",
              "content": "\u003Cdiv style=\"position: relative; width: min(85vw, 640px); height: calc(min(85vw, 640px) * 0.5625); margin: 0 auto 24px auto; display: block; overflow: hidden;\"\u003E\r\n  \u003Ciframe src=\"https:\u002F\u002Fdrive.google.com\u002Ffile\u002Fd\u002F16XqNI4qkDFeFau2mT7nJvwa9L0KqYc6f\u002Fpreview?autoplay=1&mute=1\" style=\"position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;\"\r\n          allow=\"autoplay\"\u003E\u003C\u002Fiframe\u003E\r\n          \r\n  \u003C!-- ① 右上の「Driveへ飛ぶボタン」をブロック --\u003E\r\n  \u003Cdiv style=\"position: absolute; top: 0; right: 0; width: 60px; height: 60px; background: transparent; z-index: 10;\"\u003E\u003C\u002Fdiv\u003E\r\n\r\n  \u003C!-- ② 下の「再生バー（早送りなど）」の操作をブロック --\u003E\r\n  \u003Cdiv style=\"position: absolute; bottom: 0; left: 0; width: 100%; height: 45px; background: transparent; z-index: 10;\"\u003E\u003C\u002Fdiv\u003E\r\n\r\n\u003C\u002Fdiv\u003E",
              "name": ""
            },
            {
              "required": true,
              "type": "html",
              "content": "\u003Cdiv style=\"display: block; width: 100%; height: 500px; clear: both;\"\u003E\u003C\u002Fdiv\u003E",
              "name": ""
            },
            {
              "required": true,
              "type": "radio",
              "label": "この作品の本編を見てみたいと思った。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype3 movie expectation"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この作品に対して、抵抗（否定的な印象や受け入れにくさ）を感じた。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype3 movie resistance"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この映像に、不自然さや違和感を感じた。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype3 movie feel strange"
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ →",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "動画３"
        }
      ]
    },
    {
      "type": "lab.flow.Sequence",
      "files": {},
      "responses": {
        "": ""
      },
      "parameters": {},
      "messageHandlers": {},
      "title": "storytype4",
      "skip": "${this.state.participantID % 4 !== 3}",
      "content": [
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "content": "鎌倉に暮らす一組の夫婦。そこは、古くからの街並みが残る一方で、人間だけでなく、幽霊や妖怪、魔物なども共存する不思議な町だった。空を飛び回る魔物や、突然姿を現す死者など、現実では起こり得ない出来事も日常的に起こっていた。そんな町で、ある日、妻が突然姿を消してしまう。妻を取り戻すため、夫は死者たちが暮らす黄泉の国へと向かう。そこには、現実の世界とは異なる不思議な光景が広がっていた。さまざまな存在や出来事に直面しながら、彼がたどり着く先とは――。",
              "title": "あらすじ"
            },
            {
              "required": true,
              "type": "radio",
              "options": [
                {
                  "coding": "5",
                  "label": "非常にそう思う"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "label": "この物語が\"アニメ化\"されたら、見てみたいと思う。",
              "name": "storytype4 anime expectation"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この物語が\"実写化\"されたら、見てみたいと思う。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype4 Live-action expectation"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この物語の\"アニメ化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype4  anime resistance"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この物語の\"実写化\"に対して、抵抗（否定的な印象や受け入れにくさ）を感じる。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype4 Live-action resistance"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この物語は、アニメと実写のどちらでより見たいと思いますか。",
              "options": [
                {
                  "label": "アニメ",
                  "coding": "1"
                },
                {
                  "label": "実写",
                  "coding": "2"
                }
              ],
              "name": "storytype4 anime or Live-action"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この作品の設定（世界観）や出来事（ストーリー）は、現実の世界でも起こり得ると思いますか。（ご自身の考えに近い方を選択してください。）",
              "options": [
                {
                  "label": "そう思う",
                  "coding": "yes"
                },
                {
                  "label": "そう思わない",
                  "coding": "no"
                }
              ],
              "name": "storytype4 reality1"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この作品で描かれている登場人物の動きや物体の動きは、現実の人間の身体能力や物理法則に照らして、実際に起こり得ると思いますか？ （ご自身の考えに近い方を選択してください。）",
              "options": [
                {
                  "label": "そう思う",
                  "coding": "yes"
                },
                {
                  "label": "そう思わない",
                  "coding": "no"
                }
              ],
              "name": "storytype4 reality2"
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ →",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "質問type4"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": " 動画を最後までご視聴いただいたうえで、下の質問にそれぞれお答えください。",
              "content": "動画は自動で再生されます。"
            },
            {
              "required": true,
              "type": "html",
              "content": "\u003Cdiv style=\"position: relative; width: min(85vw, 640px); height: calc(min(85vw, 640px) * 0.5625); margin: 0 auto 24px auto; display: block; overflow: hidden;\"\u003E\r\n  \u003Ciframe src=\"https:\u002F\u002Fdrive.google.com\u002Ffile\u002Fd\u002F1H4gGbciLBOHuvIXnIduHVSLlk-k2ffUr\u002Fpreview?autoplay=1&mute=1\" style=\"position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;\"\r\n          allow=\"autoplay\"\u003E\u003C\u002Fiframe\u003E\r\n          \r\n　\u003C!-- ① 右上の「Driveへ飛ぶボタン」をブロック --\u003E\r\n 　\u003Cdiv style=\"position: absolute; top: 0; right: 0; width: 60px; height: 60px; background: transparent; z-index: 10;\"\u003E\u003C\u002Fdiv\u003E\r\n\r\n  \u003C!-- ② 下の「再生バー（早送りなど）」の操作をブロック --\u003E\r\n  \u003Cdiv style=\"position: absolute; bottom: 0; left: 0; width: 100%; height: 45px; background: transparent; z-index: 10;\"\u003E\u003C\u002Fdiv\u003E\r\n\r\n\u003C\u002Fdiv\u003E",
              "name": ""
            },
            {
              "required": true,
              "type": "html",
              "content": "\u003C!-- 質問を強制的に下へ押し下げる余白（380pxの部分で高さを微調整できます） --\u003E\r\n\u003Cdiv style=\"display: block; width: 100%; height: 500px; clear: both;\"\u003E\u003C\u002Fdiv\u003E",
              "name": ""
            },
            {
              "required": true,
              "type": "radio",
              "label": "この作品の本編を見てみたいと思った。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype4 movie expectation"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この作品に対して、抵抗（否定的な印象や受け入れにくさ）を感じた。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype4 movie resistance"
            },
            {
              "required": true,
              "type": "radio",
              "label": "この映像に、不自然さや違和感を感じた。",
              "options": [
                {
                  "label": "非常にそう思う",
                  "coding": "5"
                },
                {
                  "label": "ややそう思う",
                  "coding": "4"
                },
                {
                  "label": "どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "あまりそう思わない",
                  "coding": "2"
                },
                {
                  "label": "全くそう思わない",
                  "coding": "1"
                }
              ],
              "name": "storytype4 movie feel strange"
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ →",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "動画４"
        }
      ]
    },
    {
      "type": "lab.html.Page",
      "items": [
        {
          "type": "text",
          "title": "調査②へのご回答、ありがとうございました。",
          "content": "最後に、あなたご自身について、いくつか質問させていただきます。"
        },
        {
          "required": true,
          "type": "input",
          "attributes": {
            "type": "number",
            "min": "15",
            "max": "99"
          },
          "label": "あなたの年齢を教えてください。",
          "help": "年齢を半角数字で入力してください",
          "name": "Age"
        },
        {
          "required": true,
          "type": "radio",
          "label": "あなたの性別を教えてください。",
          "options": [
            {
              "label": "男性",
              "coding": "man"
            },
            {
              "label": "女性",
              "coding": "woman"
            },
            {
              "label": "その他",
              "coding": "other"
            },
            {
              "label": "答えたくない",
              "coding": "no answer"
            }
          ],
          "name": "gender"
        },
        {
          "required": true,
          "type": "text",
          "content": "ここでいう「作品」とは、アニメ・映画・ドラマ・漫画・小説などの、\"創作された物語作品\"を指します。ニュースやドキュメンタリー、バラエティ番組などは含みません。",
          "title": "ここからの質問では、普段の視聴傾向や物語作品に関する好みについてお尋ねします。  "
        },
        {
          "required": true,
          "type": "text",
          "content": "また、作品を視聴する媒体（テレビ、スマートフォン、映画館等）や1回あたりの視聴時間は問いません。普段のご自身の視聴状況や感覚に基づいてお答えください。"
        },
        {
          "required": true,
          "type": "radio",
          "label": "あなたは普段、映像作品をどのくらいの頻度で視聴しますか。",
          "options": [
            {
              "label": "ほぼ毎日",
              "coding": "7"
            },
            {
              "label": "週に2～3日程度",
              "coding": "6"
            },
            {
              "label": "週に1日程度",
              "coding": "5"
            },
            {
              "label": "月に2〜3日程度",
              "coding": "4"
            },
            {
              "label": "月に1日程度",
              "coding": "3"
            },
            {
              "label": "それより少ない",
              "coding": "2"
            },
            {
              "label": "まったく視聴しない",
              "coding": "1"
            }
          ],
          "name": "How often watch videos"
        },
        {
          "required": true,
          "type": "radio",
          "label": "あなたは普段、アニメをどのくらいの頻度で視聴しますか？",
          "options": [
            {
              "label": "ほぼ毎日",
              "coding": "7"
            },
            {
              "label": "週に2～3日程度",
              "coding": "6"
            },
            {
              "label": "週に1日程度",
              "coding": "5"
            },
            {
              "label": "月に2〜3日程度",
              "coding": "4"
            },
            {
              "label": "月に1日程度",
              "coding": "3"
            },
            {
              "label": "それより少ない",
              "coding": "2"
            },
            {
              "label": "まったく視聴しない",
              "coding": "1"
            }
          ],
          "name": "How often watch anime"
        },
        {
          "required": true,
          "type": "radio",
          "label": "あなたは普段、実写作品をどのくらいの頻度で視聴しますか？",
          "options": [
            {
              "label": "ほぼ毎日",
              "coding": "7"
            },
            {
              "label": "週に2～3日程度",
              "coding": "6"
            },
            {
              "label": "週に1日程度",
              "coding": "5"
            },
            {
              "label": "月に2〜3日程度",
              "coding": "4"
            },
            {
              "label": "月に1日程度",
              "coding": "3"
            },
            {
              "label": "それより少ない",
              "coding": "2"
            },
            {
              "label": "まったく視聴しない",
              "coding": "1"
            }
          ],
          "name": "How often you watch Live-action videos"
        },
        {
          "required": false,
          "type": "checkbox",
          "label": "漫画・小説・アニメ・映画・ドラマなどの物語作品の中で、あなたがよく見る・読むジャンルを選んでください。（複数回答可）",
          "options": [
            {
              "label": "恋愛・ラブコメ",
              "coding": "a"
            },
            {
              "label": "青春・学園",
              "coding": "b"
            },
            {
              "label": "日常・ほのぼの",
              "coding": "c"
            },
            {
              "label": "人間ドラマ",
              "coding": "d"
            },
            {
              "label": "コメディ・ギャグ",
              "coding": "e"
            },
            {
              "label": "ミステリー・サスペンス",
              "coding": "f"
            },
            {
              "label": "ホラー",
              "coding": "g"
            },
            {
              "label": "ファンタジー",
              "coding": "h"
            },
            {
              "label": "SF",
              "coding": "i"
            },
            {
              "label": "アクション・バトル",
              "coding": "j"
            },
            {
              "label": "キッズ",
              "coding": "k"
            },
            {
              "label": "歴史・時代劇",
              "coding": "l"
            },
            {
              "label": "スポーツ",
              "coding": "m"
            },
            {
              "label": "ドキュメンタリー",
              "coding": "n"
            },
            {
              "label": "その他",
              "coding": "other"
            }
          ],
          "name": "What kind of movies do you like"
        },
        {
          "required": false,
          "type": "input",
          "label": "上記の質問で、「その他」を選んだ方はそのジャンルを教えてください。",
          "name": "What kind of movies do you like　other"
        },
        {
          "required": true,
          "type": "radio",
          "name": "Viewing experience",
          "label": "今回視聴した作品について、動画を見る前の状況に最も近いものを1つ選んでください。",
          "options": [
            {
              "label": "本編を見たことがある",
              "coding": "5"
            },
            {
              "label": "予告編やCMを見たことがある",
              "coding": "4"
            },
            {
              "label": "作品の内容を知っていた（映像は見たことがない）",
              "coding": "3"
            },
            {
              "label": "作品名は知っていたが、内容は知らなかった（映像は見たことがない）",
              "coding": "2"
            },
            {
              "label": "今回初めて知った",
              "coding": "1"
            }
          ]
        }
      ],
      "scrollTop": true,
      "submitButtonText": "次へ →",
      "submitButtonPosition": "right",
      "files": {},
      "responses": {
        "": ""
      },
      "parameters": {},
      "messageHandlers": {},
      "title": "個人特性"
    },
    {
      "type": "lab.html.Page",
      "items": [
        {
          "type": "text",
          "title": "以上で、すべての調査は終了となります。",
          "content": ""
        },
        {
          "required": true,
          "type": "text",
          "title": "長時間にわたりご回答いただき、誠にありがとうございました。",
          "content": "皆さまからいただいた回答は、卒業論文の研究資料として大切に活用させていただきます。"
        },
        {
          "required": true,
          "type": "text",
          "title": "お忙しい中、貴重なお時間をいただきましたこと、心より感謝申し上げます。",
          "content": "「送信」を押してください。"
        }
      ],
      "scrollTop": true,
      "submitButtonText": "送信→",
      "submitButtonPosition": "right",
      "files": {},
      "responses": {
        "": ""
      },
      "parameters": {},
      "messageHandlers": {
        "before:prepare": function anonymous(
) {
//check Tardy
//ファイル名をランダムIDにする
const participantID = this.random.uuid4()

//csvファイルで保存する場合
const filename = participantID + "_data.csv"
const data = study.internals.controller.datastore.exportCsv();

fetch("https://pipe.jspsych.org/api/data/", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Accept: "*/*",
  },
  body: JSON.stringify({
    experimentID: "bJQ7m0MN8DaX",
    filename: filename,
    data: data,
  }),
});

}
      },
      "title": "お礼",
      "tardy": true
    }
  ]
})

// Let's go!
study.run()