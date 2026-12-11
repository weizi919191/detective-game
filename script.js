"use strict";

(() => {
  const SAVE_KEY = "midnight-mystery-sixth-person-v1";
  const app = document.getElementById("app");
  const toast = document.getElementById("toast");

  const evidenceCatalog = {
    desk: {
      id: "desk", title: "未寄出的稽核報告", icon: "▤",
      short: "桌上草稿指向一筆遭竄改的安保工程款。",
      detail: "書桌抽屜裡有一份尚未寄出的稽核報告。林敬修圈出三筆「夜鷹系統升級」的虛報款項，並在頁角寫著：「明早九點送交警方，原始門禁紀錄在保全室。」這解釋了他為何在凌晨仍留在書房，也指出有人急著阻止報告送出。"
    },
    window: {
      id: "window", title: "反鎖的窗與雨痕", icon: "◫",
      short: "窗閂從室內扣上；窗台的雨痕完整無缺。",
      detail: "書房窗戶由內側插銷鎖住。室外正下著雨，窗台灰塵和雨痕沒有被碰亂，花園泥地也找不到通往窗下的腳印。兇手沒有從窗戶潛入或離開，現場不是密室逃脫的魔術，而是熟悉宅邸動線的人趁混亂行凶。"
    },
    floor: {
      id: "floor", title: "地毯上的銅色纖維", icon: "⌁",
      short: "屍體旁有一小段帶有編織痕的銅絲。",
      detail: "屍體旁的地毯縫裡卡著一段極細的銅色纖維，末端沾有灰塵和紅色封蠟。它不是衣物纖維：這種編織方式與宅邸配電室的封線相同。書桌尖角還留有新鮮的撞擊痕，與死者頭部的鈍傷位置吻合。封線斷裂，表示有人在停電前動過總電源箱。"
    },
    camera: {
      id: "camera", title: "監視器的第六個身影", icon: "◉",
      short: "畫面倒退重播了 90 秒；「第六人」是玻璃倒影。",
      detail: "監視器在停電時仍由備援電源供電，卻在 02:17:08 到 02:18:38 之間重複播放同一段走廊畫面。那個在窗邊一閃而過的「第六人」，是掛在玻璃門後的長雨衣映在鏡面上的倒影；鏡頭角度一變，影子就消失。有人刻意製造多一人的假象掩蓋行蹤。"
    },
    log: {
      id: "log", title: "未刪乾淨的門禁紀錄", icon: "⌘",
      short: "02:13，周凱的工程卡刷入配電室；紀錄遭刪除過。",
      detail: "保全室主機的暫存區找回一筆被刪除的紀錄：02:13，工程卡 K-04 刷入配電室；持卡人為設備工程師周凱。卡片在 02:19 才刷出。門禁紀錄顯示他說自己整段停電都待在大廳的說法不實。"
    },
    tool: {
      id: "tool", title: "配電箱的斷線封蠟", icon: "⚙",
      short: "手動斷電被偽裝成跳電；封蠟缺口與銅纖維吻合。",
      detail: "配電箱並沒有過載或短路。有人先割斷監視器備援切換器的封線，再以手動開關切斷別墅電源；斷線處殘留的封蠟與地毯上的銅色纖維相同。這需要熟悉設備，也解釋了監視器為何留下重播而非正常停機紀錄。"
    },
    note: {
      id: "note", title: "被撕下的工程備忘", icon: "✉",
      short: "死者寫下「原始帳本—周的簽名」，旁有被抹去的指紋。",
      detail: "書桌廢紙簍裡找到被撕碎又拼回的備忘：「原始帳本—周的簽名，款項全是他批的。」筆跡與稽核報告一致。紙角有一抹保全室專用的藍色印台墨跡。林敬修已查到周凱偽造工程請款，且留有可以揭穿他的原始帳本。"
    },
    ledger: {
      id: "ledger", title: "暗室裡的原始工程帳本", icon: "▣",
      short: "保全室暗牆後的帳本，留下周凱親筆簽核與款項去向。",
      detail: "地下保全室機櫃後方的暗門通往一間窄小檔案室。防潮櫃裡找到夜鷹系統原始工程帳本：三筆虛報請款的驗收欄都有周凱親筆簽名，款項轉入他控制的外包商。這與林敬修的稽核報告、備忘及被刪除的門禁紀錄相互吻合；案件真相與既有推理一致。"
    }
  };

  const suspects = [
    { id: "jiang", name: "江曼", role: "死者的妻子｜古董畫廊經營者", mark: "江", portrait: "assets/jiang.jpg", voice: "composed",
      summary: "冷靜克制，婚姻早已名存實亡。", alibi: "她說 02:10 到 02:25 一直在溫室，照料一盆夜間開花的蘭花。",
      secret: "她已和林敬修談過離婚，也反對他出售婆婆留下的畫作。", relationships: "林敬修的妻子；與姪女林以安同樣反對家中藝術品被出售。",
      questions: [
        { id: "alibi", text: "停電時你在哪裡？", answer: "溫室。警報響起時我正替蘭花換位置，直到管家叫大家到大廳。你可以去看，剪枝剪還放在工作桌上。", required: [], unlock: [] },
        { id: "marriage", text: "你和林敬修的婚姻出了什麼問題？", answer: "我們談過離婚。他想賣掉母親留下的畫，我不肯。這讓我生氣，但我不會為了一幅畫殺人。", required: [], unlock: [] },
        { id: "orchid", text: "能證明你在溫室嗎？", answer: "蘭花的花粉沾在我的袖口，溫室的自動澆水紀錄也在 02:15 啟動。我承認我想離婚，但花盆裡還有新剪下的枝條。", required: ["window"], unlock: ["江曼的溫室紀錄"] }
      ] },
    { id: "chen", name: "陳伯", role: "別墅管家｜在宅服務三十年", mark: "陳", portrait: "assets/chen.jpg", voice: "deferential",
      summary: "熟悉宅邸每一扇門與每一條走廊。", alibi: "他說 02:17 在廚房查看跳電原因，並在 02:20 敲書房門。",
      secret: "他保管宅邸總鑰匙，也知道書房門鎖的維修方式，但沒有配電室工程卡。", relationships: "服侍林家三十年；熟識負責維修門鎖與安保設備的周凱。",
      questions: [
        { id: "routine", text: "第一個發現案發的人是你嗎？", answer: "停電後主人叫我去查電閘。燈亮時我在書房門外敲門，他沒有回應；我請所有人退開，才叫保全開門。", required: [], unlock: [] },
        { id: "keys", text: "你能進配電室嗎？", answer: "管家有總鑰匙，但新系統的配電室改用工程卡。我沒有那張卡。門禁主機的備用鑰匙也只能開保全室。", required: [], unlock: [] },
        { id: "door", text: "為什麼書房門沒有立刻打開？", answer: "主人習慣反鎖書房。我在 02:20 敲門，當時門確實從內側鎖住。周先生有工具可以解除門鎖，但他說自己一直在大廳。", required: ["log"], unlock: ["書房門鎖紀錄"] }
      ] },
    { id: "xu", name: "許知微", role: "私人秘書｜負責管理公司帳目", mark: "許", portrait: "assets/xu.jpg", voice: "precise",
      summary: "掌握公司所有機密文件，卻說案發時在接電話。", alibi: "她說 02:12 起在二樓走廊打電話，直到停電後才下樓。",
      secret: "她整理發票時注意到三筆可疑工程請款，卻尚未向警方報告。", relationships: "林敬修的私人秘書；負責歸檔周凱簽核的工程發票，並與公司法務保持聯繫。",
      questions: [
        { id: "call", text: "那通電話是誰打來的？", answer: "是公司法務。主人要我隔天準備一份股權移轉文件。通話紀錄可以證明，但手機在二樓訊號不太好，我走到走廊盡頭接聽。", required: [], unlock: [] },
        { id: "accounts", text: "你知道夜鷹系統的請款嗎？", answer: "只知道那是安保工程預算，簽核權在周工程師手上。我負責把發票歸檔，沒有權限更改工程紀錄。", required: [], unlock: [] },
        { id: "report", text: "死者正打算把報告交給警方，你知道嗎？", answer: "我看過他桌上的報告。他說要查清楚工程款，還提到原始帳本在保全室。電話紀錄顯示我從 02:12 通話到 02:24，基站定位也在二樓。", required: ["desk"], unlock: ["法務通話紀錄"] }
      ] },
    { id: "zhou", name: "周凱", role: "設備工程師｜夜鷹安保系統維護人", mark: "周", portrait: "assets/zhou.jpg", voice: "defensive",
      summary: "熟悉電力、監視器與門禁系統，口供前後矛盾。", alibi: "他說 02:13 起都在大廳，停電時從未靠近配電室。",
      secret: "他控制的外包商收取夜鷹系統虛報工程款，原始帳本留有他的簽核紀錄。", relationships: "負責林家安保設備；許知微整理他送交的發票，陳伯熟悉他維修宅邸的工作。",
      questions: [
        { id: "alibi", text: "停電前後你去了哪裡？", answer: "我在大廳檢查機櫃，02:13 到 02:19 都沒有離開。那只是老屋線路不穩，我沒有碰過配電室。", required: [], unlock: [] },
        { id: "camera", text: "監視器為何在停電時重播？", answer: "不可能。備援電源會讓錄影正常持續，除非有人手動改了切換器。我上週才做完維護，封線應該完好。", required: ["camera"], unlock: ["備援電源檢修單"] },
        { id: "log", text: "工程卡 K-04 在 02:13 刷進配電室，是怎麼回事？", answer: "……卡片借給了臨時工。等等，我是說它可能被複製。那天晚上我從未進配電室。你不能用一筆被刪過的紀錄定我的罪。", required: ["log"], unlock: ["周凱改口的證詞"] },
        { id: "motive", text: "林敬修為什麼要把你交給警方？", answer: "他沒有證據。那些工程款是正常的……我是說，是外包商的帳，我只是簽收。就算他有原始帳本，也證明不了什麼。", required: ["desk", "note"], unlock: ["工程款簽核矛盾"] }
      ] },
    { id: "lin", name: "林以安", role: "死者的姪女｜音樂院學生", mark: "林", portrait: "assets/lin.jpg", voice: "anxious",
      summary: "與叔叔爭執遺產，案發當晚情緒激動。", alibi: "她說 02:00 後一直在琴房練琴，直到停電才停下。",
      secret: "她因留學資助被取消而和叔叔激烈爭吵，承認自己當時說了重話。", relationships: "林敬修的姪女；與叔叔因留學資助起爭執，與其餘在場者沒有直接財務往來。",
      questions: [
        { id: "argument", text: "你為什麼和叔叔吵架？", answer: "他要取消我的留學資助。我說了很難聽的話，但離開書房後就去琴房了。曲譜上還有我練習的標記。", required: [], unlock: [] },
        { id: "piano", text: "停電時你聽見什麼？", answer: "琴聲停了，我聽到走廊有兩聲很輕的金屬碰撞，接著像有門被合上。當時我以為是管家在查電閘。", required: [], unlock: [] },
        { id: "timing", text: "你聽到的金屬聲大約幾點？", answer: "琴房的節拍器停在 02:17。聲音從靠近配電室那側傳來，不是書房方向。我的練琴錄音也在 02:16:50 截斷。", required: ["tool"], unlock: ["琴房錄音時間點"] }
      ] }
  ];

  const combinationCatalog = [
    { ids: ["camera", "log"], title: "謊言與重播吻合", text: "周凱聲稱未離開大廳，但 K-04 在重播開始前進入配電室；他有時間、工具，也有機會操控監視畫面。雨衣倒影解釋了「第六人」，重播則替真正的行兇者爭取了空檔。" },
    { ids: ["desk", "note"], title: "動機與簽核指向同一人", text: "稽核報告和備忘都指向夜鷹系統款項，且原始帳本上有周凱的簽名。他面臨隔天被揭發的挪用款項，是唯一能同時解釋停電、重播與滅口的嫌疑人。" },
    { ids: ["floor", "tool"], title: "斷線封蠟吻合", text: "地毯上的銅纖維與配電箱封線是同一材質。案發前有人在配電室動過手腳；這不是意外跳電，而是熟悉系統的人安排的停電。" },
    { ids: ["window", "log"], title: "排除外人潛入", text: "窗戶反鎖且雨痕完整，沒有外人進出的痕跡。門禁紀錄反而顯示周凱持工程卡進入配電室，案件焦點從「第六人」回到宅內有權限的人。" },
    { ids: ["ledger", "note"], title: "暗室帳本與備忘相互印證", text: "暗室裡的原始帳本與林敬修留下的索引完全吻合：夜鷹工程款由周凱簽核。這是佐證既有稽核報告與門禁紀錄的補充物證，犯人與動機並未改變。" }
  ];

  const sceneRooms = {
    study: {
      name: "書房", label: "現場封鎖中", description: "主人林敬修倒在書桌旁。雨水敲打窗玻璃，紅色警示燈在走廊盡頭閃爍。",
      objects: [
        { id: "desk", label: "書桌・稽核報告", x: 52, y: 42 },
        { id: "window", label: "雨窗・反鎖窗閂", x: 79, y: 20 },
        { id: "floor", label: "地毯・銅色纖維", x: 57, y: 76 },
        { id: "camera", label: "走廊監視器", x: 22, y: 14 },
        { id: "log", label: "書桌・保全紀錄副本", x: 68, y: 45 },
        { id: "tool", label: "斷電配線・封蠟", x: 28, y: 66 },
        { id: "note", label: "廢紙簍・工程備忘", x: 74, y: 57 }
      ]
    },
    corridor: {
      name: "二樓走廊", label: "監視器盲區", description: "長廊盡頭的玻璃門映出一件掛起的雨衣。警示燈每隔數秒掃過地毯，像有人仍在暗處移動。",
      objects: [
        { id: "camera", label: "玻璃門・雨衣倒影", x: 69, y: 30, detail: "走廊玻璃門後掛著一件長雨衣。從監視器的位置看去，它會映出一個站在窗邊的人形；換到走廊另一側，影子便消失。這就是多出來的「第六人」。" },
        { id: "floor", label: "地毯・拖曳痕跡", x: 45, y: 73, detail: "地毯上的短痕不是腳印，而是沉重家具被挪動後留下的壓痕。它從書房門口延伸到牆邊，表示有人曾在停電時靠著牆移動，避開走廊視線。" },
        { id: "tool", label: "牆面・警示燈線槽", x: 24, y: 26, detail: "警示燈接在獨立低壓線路上，線槽蓋板最近被打開過。螺絲刀留下的痕跡與配電箱旁的工具痕一致；此人熟悉宅邸電路。" }
      ]
    },
    basement: {
      name: "地下保全室", label: "僅限授權人員", description: "發電機低沉運轉，備援螢幕映著空無一人的走廊。主機資料被刪過，但磁碟仍留著痕跡。",
      objects: [
        { id: "log", label: "門禁主機・暫存資料", x: 57, y: 41, detail: "主機暫存區恢復出 K-04 工程卡的門禁紀錄：02:13 進入配電室、02:19 離開。刪除命令使用設備工程師維護帳號執行；卡片持有人為周凱。" },
        { id: "tool", label: "備援配電箱・斷線封蠟", x: 26, y: 48, detail: "備援配電箱的封線被剪斷，開關則由手動模式切換。剪口、封蠟與書房地毯上的銅色纖維吻合。這不是老屋意外跳電，而是刻意遮蔽監視器操作的安排。" },
        { id: "note", label: "檔案櫃・工程帳本備忘", x: 74, y: 59, detail: "檔案櫃最底層留著林敬修撕下的索引：「夜鷹原始帳本，周凱簽核」。帳本被拿走，但索引證明死者已追查到虛報工程款的簽核人。" }
      ]
    },
    hidden: {
      name: "暗牆後的檔案室", label: "密室・已開啟", description: "保全室機櫃後方有一道與牆面融為一體的暗門。窄室裡沒有窗，防潮櫃中藏著死者來不及交給警方的原始帳本。",
      objects: [
        { id: "ledger", label: "防潮櫃・原始工程帳本", x: 52, y: 53 },
        { id: "note", label: "暗門・撕裂的備忘索引", x: 27, y: 31, detail: "暗門內側刻著「周的簽名」幾個字，與林敬修在書房留下的備忘筆跡一致。他早已找到這間檔案室，並把查帳索引留在外面，準備等拿到原始帳本後報警。" },
        { id: "camera", label: "牆角・監視器接線", x: 77, y: 28, detail: "檔案室的舊線槽連到走廊監視器。接線上有新鮮的工具刮痕，說明有人利用設備維護權限安排畫面重播；這與走廊玻璃上的雨衣倒影共同解釋了「第六人」。" }
      ]
    }
  };

  const interviewKnowledge = {
    jiang: {
      alibi: "我在溫室。蘭花的花粉沾在袖口，換盆留下的濕土還在鞋底。溫室澆水器於 02:15 啟動；我知道自己和敬修的婚姻惹人懷疑，但那晚我沒有進書房。",
      motive: "我確實和林敬修談過離婚，也反對他出售婆婆留下的畫。那是我的秘密和怨氣，不是殺人的動機；我只想拿回自己的畫作。",
      money: "我不碰公司的工程款。敬修曾說夜鷹系統有帳目問題，負責簽核的人是設備工程師，不是我。",
      access: "我不懂配電設備，也沒有工程卡。停電後我留在溫室，直到陳伯通知大家到大廳。",
      default: "你問的事我只能說到這裡。我承認婚姻不幸福，但請把我的私人怨恨和那筆工程款分開調查。"
    },
    chen: {
      alibi: "我先去廚房查看電閘，燈亮後才到書房門外敲門。林先生習慣反鎖房門，所以我沒有擅自破門；我請保全用工具開鎖。",
      motive: "我替林家工作三十年，沒有資格也沒有理由動公司的工程款。林先生對我像家人，我只想知道那晚為什麼會停電。",
      money: "夜鷹系統由周工程師負責，我只保管宅邸總鑰匙。配電室改裝後必須刷工程卡，我沒有 K-04。",
      access: "總鑰匙只能開保全室外門，配電室用工程卡。周先生曾告訴我，書房門鎖可以從外側用維修片解除；他常替主人檢修門鎖。",
      default: "我看到的只有那場停電和書房門外的混亂。若你找到新的紀錄，我願意配合核對時間。"
    },
    xu: {
      alibi: "我從 02:12 到 02:24 在二樓走廊和公司法務通話，手機通聯紀錄與基地台定位都在。訊號不好，所以我走到走廊盡頭，沒有進書房。",
      motive: "林先生要我準備股權文件，這讓我擔心工作，但我沒有理由傷害他。我只負責整理發票，工程款的簽核權在周凱手上。",
      money: "我整理過夜鷹系統發票，看到三筆金額相同、日期相近的請款。稽核報告若送交警方，最先被查的是簽核人和工程紀錄。",
      access: "我沒有工程卡，也不熟悉配電系統。停電時我還在通話，法務可以證明我沒有去地下室。",
      default: "請把我的通話紀錄和文件分開看。我可以說明帳目流程，但無法替工程師解釋設備紀錄。"
    },
    zhou: {
      alibi: "我一直在大廳檢查機櫃，沒有進配電室。老屋線路不穩，停電不代表有人動過開關；你沒有理由把設備故障說成犯罪。",
      motive: "林敬修想把工程帳交給警方？那只是正常維護費用。我沒有挪用任何款項，也不會為了幾張發票殺人。",
      money: "夜鷹系統的請款由外包商提供，我只負責驗收。原始帳本上的簽名是工程驗收，不是我偽造帳目。",
      access: "我維護整棟別墅的電力、監視器和門禁，當然懂配電箱怎麼操作。這不代表我在 02:13 進過配電室；我的工程卡可能被複製。",
      default: "你手上的線索還不足以證明什麼。設備偶爾故障很正常，我不會因為一個模糊影像就承認不存在的事。"
    },
    lin: {
      alibi: "我在琴房練琴。停電時節拍器停在 02:17，手機錄音也在 02:16:50 截斷。我離開叔叔的書房後就沒有再回去。",
      motive: "我和叔叔吵過留學資助的事，也說過很難聽的話。那是我的秘密，但我沒有殺他；琴譜和錄音都能證明我在琴房。",
      money: "我對公司帳目一無所知。叔叔只說有人動了安保工程款，還提過要把原始紀錄送給警方。",
      access: "我沒有工程卡，不懂保全主機。停電那一刻我聽到兩聲金屬碰撞，聲音在配電室方向，不是書房方向。",
      default: "我知道自己看起來很可疑，但我願意把琴房錄音交出來。你可以去聽停電前最後幾秒的聲音。"
    }
  };

  const evidenceChallenges = {
    log: "這筆門禁紀錄會推翻「整段時間留在大廳」的說法。",
    camera: "重播畫面證明有人知道如何操作備援切換器；雨衣倒影不是另一名闖入者。",
    tool: "封線破口顯示停電是手動安排，不是老屋偶發故障。",
    desk: "稽核報告證明死者準備在隔天揭發工程款問題。",
    note: "備忘指向原始帳本上的簽核人，與工程款動機相符。",
    floor: "銅色纖維與配電箱封線吻合，顯示有人從配電室把線材帶到書房。",
    window: "完整雨痕排除了外人從窗戶進出的可能。"
  };

  const endings = {
    correct: {
      label: "真相大白｜第六人從未存在",
      title: "雨衣倒影之後",
      text: "你將門禁紀錄、封線纖維和林敬修的稽核報告並列在桌上。周凱終於承認：他在凌晨進入配電室，切斷電源並讓監視器重播，想趁混亂取走原始帳本。林敬修在書房當面揭穿他，爭執中遭他推倒撞上桌角；周凱隨後用工程工具從外側解除並重新扣上書房門鎖，製造反鎖假象。那個「第六人」只是玻璃上的雨衣倒影；真正藏在暗處的，是一個被貪念逼到絕境的人。警方在保全室找到帳本，工程款造假與命案的證據完整相扣。",
      stamp: "案件偵破・周凱移送法辦"
    },
    wrong: {
      label: "錯誤指認｜真兇仍在暗處",
      title: "倉促的結案",
      text: "你根據嫌疑與片段線索指認了錯誤的人。警方雖然帶走嫌疑人，卻找不到能把他與停電、監視器重播及工程款造假連在一起的證據。數日後，真正的兇手周凱帶著消失的原始帳本離開了這座城市。那個「第六人」的真相，仍留在雨夜的玻璃倒影裡。",
      stamp: "案件未解・可重新推理"
    },
    incomplete: {
      label: "證據不足｜推理尚未完成",
      title: "被忽略的空白",
      text: "你提出了一個看似合理的答案，卻還沒有用足夠的證據證明它。真正的推理需要把動機、機會與物證連在一起：先確認監視器重播和門禁紀錄，再找出配電箱封線與稽核報告的關聯。真相仍等著你回到案發現場。",
      stamp: "暫不結案・返回調查"
    }
  };

  const caseTimeline = [
    { time: "案發前", title: "姪女與叔叔爭執", detail: "林以安因留學資助被取消而和林敬修爭吵，隨後前往琴房。確切時間未被證詞證實。" },
    { time: "02:00", title: "琴房開始練習", detail: "林以安表示自己在琴房練琴，直到停電才停下。" },
    { time: "02:10", title: "溫室澆水紀錄", detail: "江曼聲稱人在溫室；蘭花花粉與自動澆水紀錄可供核對。" },
    { time: "02:12", title: "法務通話開始", detail: "許知微表示她在二樓走廊和公司法務通話。" },
    { time: "02:13", title: "工程卡 K-04 刷入", detail: "門禁暫存紀錄顯示工程卡進入配電室；周凱聲稱自己一直留在大廳。" },
    { time: "02:16:50", title: "琴房錄音中斷", detail: "林以安的練琴錄音停止；她記得之後聽見配電室方向傳來金屬碰撞聲。" },
    { time: "02:17", title: "全屋停電", detail: "別墅突然停電；監視器備援畫面遭重播，玻璃上的雨衣倒影形成「第六人」。" },
    { time: "02:17:08–02:18:38", title: "監視畫面重播", detail: "同一段走廊影像重複九十秒，遮蔽了停電期間的實際動線。" },
    { time: "02:19", title: "工程卡 K-04 刷出", detail: "門禁紀錄顯示工程卡離開配電室。" },
    { time: "02:20", title: "管家敲書房門", detail: "陳伯表示他在書房外敲門，當時房門反鎖，於是請保全協助開門。" },
    { time: "02:24", title: "燈光恢復、命案曝光", detail: "備援燈光恢復後，林敬修被發現倒在書房，頭部遭受致命撞擊。" },
    { time: "翌日 09:00", title: "稽核報告預定送交警方", detail: "林敬修計畫提交夜鷹系統工程款稽核報告；原始帳本可核對簽核與款項去向。" }
  ];
  const difficultyLabels = { story: "劇情模式", standard: "標準調查", hard: "硬派推理" };

  function freshState() {
    return {
      started: false, section: "scene", evidence: [], unlocked: {}, asked: {},
      interviewed: [], combinations: [], selection: { culprit: "", motive: "", evidence: "" },
      ending: "", introSeen: false, activeRoom: "study", discoveredRooms: ["study"],
      interviewLog: [], contradictions: {}, soundEnabled: false, selectedSuspect: "jiang",
      selectedEvidenceForInterview: "", difficulty: "standard"
    };
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(SAVE_KEY);
      if (!saved) return freshState();
      const data = JSON.parse(saved);
      const state = Object.assign(freshState(), data);
      if (!Array.isArray(state.evidence) || !Array.isArray(state.interviewed)) return freshState();
      state.unlocked = state.unlocked && typeof state.unlocked === "object" ? state.unlocked : {};
      state.asked = state.asked && typeof state.asked === "object" ? state.asked : {};
      state.selection = Object.assign(freshState().selection, state.selection || {});
      state.interviewLog = Array.isArray(state.interviewLog) ? state.interviewLog : [];
      state.contradictions = state.contradictions && typeof state.contradictions === "object" ? state.contradictions : {};
      state.discoveredRooms = Array.isArray(state.discoveredRooms) ? state.discoveredRooms : ["study"];
      state.activeRoom = ["study", "corridor", "basement", "hidden"].includes(state.activeRoom) ? state.activeRoom : "study";
      state.difficulty = ["story", "standard", "hard"].includes(state.difficulty) ? state.difficulty : "standard";
      if (state.activeRoom === "corridor" && !state.evidence.includes("camera")) state.activeRoom = "study";
      if (state.activeRoom === "basement" && !state.evidence.includes("log")) state.activeRoom = "study";
      if (state.activeRoom === "hidden" && !["log", "tool", "note"].every(id => state.evidence.includes(id))) state.activeRoom = "study";
      state.soundEnabled = false;
      state.section = ["scene", "suspects", "evidence", "deduction"].includes(state.section) ? state.section : "scene";
      return state;
    } catch (error) {
      console.warn("讀取存檔失敗，將以新案件開始。", error);
      return freshState();
    }
  }

  let state = loadState();
  let toastTimer;
  let dialogueTimer;
  let audioContext;
  let rainSource;
  let rainGain;
  let stormTimer;
  let stormActive = false;
  const replyModeNotice = "JavaScript 固定規則模擬";

  function saveState() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
      const indicator = document.querySelector(".save-indicator");
      if (indicator) indicator.textContent = "● 進度已保存";
    } catch (error) {
      console.error("保存遊戲進度失敗。", error);
      showToast("無法保存進度，請檢查瀏覽器儲存空間設定。");
    }
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function modal(title, body, buttons) {
    const old = document.querySelector(".modal-backdrop");
    if (old) old.remove();
    const backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop";
    backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <span class="kicker">案件檔案・閱讀須知</span>
      <h2 id="modal-title">${escapeHtml(title)}</h2>
      <p>${escapeHtml(body)}</p>
      <div class="modal-actions">${buttons.map((button, index) =>
        `<button class="${button.primary ? "primary-button" : "secondary-button"}" data-modal-action="${index}">${escapeHtml(button.label)}</button>`
      ).join("")}</div></section>`;
    backdrop.addEventListener("click", event => {
      if (event.target === backdrop) backdrop.remove();
    });
    backdrop.querySelectorAll("[data-modal-action]").forEach(button => {
      button.addEventListener("click", () => {
        const action = buttons[Number(button.dataset.modalAction)].action;
        backdrop.remove();
        if (action) action();
      });
    });
    app.appendChild(backdrop);
    backdrop.querySelector("button")?.focus();
  }

  function showInstructions() {
    modal("調查員操作指南",
      "開始調查前可選擇劇情、標準或硬派難度；難度只影響額外提示，不會移除證物或改變案件答案。點擊場景中的物件可放大檢視並收集證據。取得監視器影像後可進入二樓走廊；找到門禁紀錄後可解鎖地下保全室，並用門禁紀錄、封線與備忘打開暗室。案發現場及證據庫可查看完整時間線。使用右上角音效開關播放可關閉的雨聲與雷聲。\n\n審問時可輸入繁體中文問題，或選擇證據質問；回覆由內建 JavaScript 固定規則模擬，無須連線或安裝服務，對話會自動保存。\n\n證據庫可交叉比對；最後在「最終推理」選擇犯人、動機和關鍵證據。進度會保存在這台裝置的瀏覽器中；重新開始會在確認後清除目前進度。",
      [{ label: "回到案件", primary: true }]);
  }

  function startGame() {
    state.started = true;
    state.section = "scene";
    saveState();
    render();
    scheduleStorm();
    if (!state.introSeen) {
      state.introSeen = true;
      saveState();
      modal("02:17｜暴雨夜", "凌晨 02:17，黑鴉別墅突然停電。備援燈亮起後，主人林敬修倒在書房，頭部受創，已無生命跡象。五名在場者都聲稱自己有不在場證明；走廊監視器卻多拍到一個模糊身影。天亮前，你必須找出兇手，並揭開「第六人」的真相。",
        [{ label: "開始調查", primary: true }]);
    }
  }

  function renderHome() {
    const hasSave = state.evidence.length > 0 || state.interviewed.length > 0 || state.ending || state.introSeen;
    const difficultyOptions = [
      ["story", "劇情模式", "附加推理提示，適合第一次遊玩。"],
      ["standard", "標準調查", "保留案件提示與完整物證。"],
      ["hard", "硬派推理", "不顯示額外推理提示，線索仍完整。"]
    ];
    app.innerHTML = `<section class="screen title-screen">
      <div class="title-backdrop" aria-hidden="true"><div class="moon"></div><div class="mansion"></div></div>
      <div class="title-copy fade-in">
        <div class="title-mark">黑鴉別墅・刑事檔案 017</div>
        <h1>午夜謎案<span>消失的第六人</span></h1>
        <p class="title-subtitle">凌晨 02:17，真相隱沒在停電的那一刻。</p>
        <div class="title-rule"></div>
        <p class="title-description">五名嫌疑人，一場離奇停電，一個不該出現在監視器裡的身影。你的每個發現，都將讓黑夜裡的謊言無所遁形。</p>
        <fieldset class="difficulty-picker"><legend>選擇調查難度</legend><div class="difficulty-options">${difficultyOptions.map(([id, label, description]) => `<button type="button" class="difficulty-option ${state.difficulty === id ? "selected" : ""}" data-difficulty="${id}" aria-pressed="${state.difficulty === id}"><strong>${label}</strong><span>${description}</span></button>`).join("")}</div></fieldset>
        <div class="title-actions">
          <button class="primary-button" id="start-button">${hasSave ? "開始新遊戲" : "開始調查"}　→</button>
          ${hasSave ? '<button class="secondary-button" id="continue-button">繼續上次進度</button>' : ""}
          <button class="text-button" id="help-button">遊戲說明</button>
        </div>
      </div>
      <div class="title-meta">案件檔案・第 017 號・消失的第六人</div>
      <div class="title-footer">一樁命案・五份口供・唯一的真相</div>
    </section>`;

    document.getElementById("start-button").addEventListener("click", () => {
      if (hasSave) {
        modal("開始新遊戲？", "開始新案會清除目前保存的調查進度。若想接續上次調查，請選擇「繼續上次進度」。", [
          { label: "返回", primary: false },
          { label: "清除並開始", primary: true, action: () => { const difficulty = state.difficulty; state = freshState(); state.difficulty = difficulty; startGame(); } }
        ]);
      } else startGame();
    });
    document.getElementById("continue-button")?.addEventListener("click", () => { state.started = true; render(); });
    document.getElementById("help-button").addEventListener("click", showInstructions);
    document.querySelectorAll("[data-difficulty]").forEach(button => button.addEventListener("click", () => {
      state.difficulty = button.dataset.difficulty;
      saveState();
      renderHome();
      document.querySelector(`[data-difficulty="${state.difficulty}"]`)?.focus();
    }));
  }

  function header() {
    const tabs = [
      ["scene", "案發現場"], ["suspects", "審問嫌疑人"],
      ["evidence", `證據庫<span class="tab-count">${state.evidence.length}</span>`], ["deduction", "最終推理"]
    ];
    return `<header class="topbar">
      <div class="brand"><div class="brand-seal">夜</div><div><span class="brand-name">午夜謎案</span><span class="brand-caption">黑鴉別墅・案件 017｜${difficultyLabels[state.difficulty]}</span></div></div>
      <nav class="nav-tabs" aria-label="遊戲選單">${tabs.map(([id,label]) => `<button class="nav-tab ${state.section === id ? "active" : ""}" data-section="${id}">${label}</button>`).join("")}</nav>
      <div class="top-actions"><span class="save-indicator">● 自動保存</span><button class="icon-button sound-toggle" id="sound-toggle" aria-pressed="${state.soundEnabled}" aria-label="切換環境音效">${state.soundEnabled ? "♫ 音效開" : "♫ 音效關"}</button><button class="icon-button" id="restart-button" aria-label="重新開始遊戲">重新開始</button><button class="icon-button" id="help-button" aria-label="遊戲說明">說明</button><button class="icon-button" id="home-button" aria-label="回到首頁">首頁</button></div>
    </header>`;
  }

  function heading(kicker, title, description, stamp) {
    return `<div class="section-heading"><div><span class="kicker">${kicker}</span><h2>${title}</h2><p class="section-description">${description}</p></div><div class="case-stamp">${stamp}</div></div>`;
  }

  function timelineMarkup() {
    return `<div class="timeline timeline-full">${caseTimeline.map(item => `<div class="timeline-item"><strong>${escapeHtml(item.time)}・${escapeHtml(item.title)}</strong>${escapeHtml(item.detail)}</div>`).join("")}</div>`;
  }

  function unlockedRoom(roomId) {
    return roomId === "study" || (roomId === "corridor" && state.evidence.includes("camera")) ||
      (roomId === "basement" && state.evidence.includes("log")) ||
      (roomId === "hidden" && ["log", "tool", "note"].every(id => state.evidence.includes(id)));
  }

  function roomSet(roomId) {
    if (roomId === "corridor") {
      return `<div class="set-wall"></div><div class="set-corridor-doors"><i></i><i></i><i></i></div><div class="set-runner"></div><div class="set-glass-door"></div><div class="set-coat"></div><div class="set-sconce"></div>`;
    }
    if (roomId === "basement") {
      return `<div class="set-wall"></div><div class="set-pipes"></div><div class="set-rack"><i></i><i></i><i></i></div><div class="set-generator"></div><div class="set-files"></div><div class="set-stair"></div>`;
    }
    if (roomId === "hidden") {
      return `<div class="set-wall"></div><div class="set-hidden-shelves"></div><div class="set-hidden-cabinet"></div><div class="set-ledger-table"></div><div class="set-hidden-door"></div>`;
    }
    return `<div class="set-wall"></div><div class="set-window"></div><div class="set-shelf"></div><div class="set-desk"><i></i><i></i></div><div class="set-lamp"></div><div class="set-rug"></div><div class="set-body"></div><div class="set-door"></div>`;
  }

  function sceneSection() {
    const mainEvidenceIds = ["desk", "window", "floor", "camera", "log", "tool", "note"];
    const found = mainEvidenceIds.filter(id => state.evidence.includes(id)).length;
    const roomId = sceneRooms[state.activeRoom] ? state.activeRoom : "study";
    const room = sceneRooms[roomId];
    const roomNumber = roomId === "study" ? "01" : roomId === "corridor" ? "02" : roomId === "basement" ? "03" : "04";
    const roomTabs = Object.entries(sceneRooms).map(([id, item]) => {
      const unlocked = unlockedRoom(id);
      const requirement = id === "corridor" ? "取得監視器影像解鎖" : id === "basement" ? "取得門禁紀錄解鎖" : id === "hidden" ? "門禁、封線與備忘解鎖" : "已開放";
      return `<button class="room-tab ${roomId === id ? "active" : ""}" data-room="${id}" ${unlocked ? "" : "disabled"} aria-label="${item.name}${unlocked ? "" : `，${requirement}`}">${item.name}${unlocked ? "" : `<small>${requirement}</small>`}</button>`;
    }).join("");
    const objects = room.objects.map((item, index) => {
      const discovered = state.evidence.includes(item.id);
      return `<button class="scene-hotspot ${discovered ? "discovered" : ""}" style="--hotspot-x:${item.x}%;--hotspot-y:${item.y}%" data-hotspot="${roomId}:${index}" aria-label="放大檢視：${escapeHtml(item.label)}"><span>${discovered ? "✓" : String(index + 1).padStart(2, "0")}</span><small>${escapeHtml(item.label)}</small></button>`;
    }).join("");
    return `${heading(`豪宅探索・${roomNumber}／04`, room.name, `${room.description} 點擊場景標記，放大檢視每一件可疑物品。`, room.label)}
      <div class="room-switcher" role="group" aria-label="切換調查房間">${roomTabs}<span class="room-unlock-note">${roomId === "study" ? "監視器影像解鎖走廊；門禁紀錄解鎖地下室；三項證物會揭開暗室。" : "房間切換會保留目前調查位置。"}</span></div>
      <div class="scene-layout fade-in">
        <div class="scene-board scene-room room-${roomId}" aria-label="${room.name}寫實場景">
          <div class="scene-world">${roomSet(roomId)}<div class="scene-vignette"></div><div class="scene-red-beacon"></div></div>
          <div class="scene-rain" aria-hidden="true"></div><div class="scene-hotspots">${objects}</div>
          <span class="scene-caption">${room.name}・夜間勘驗影像</span>
        </div>
        <aside class="scene-info panel">
          <span class="panel-label">豪宅勘驗・現場紀錄</span>
          <h3>黑鴉別墅・${room.name}</h3>
          <p>${room.description} 已發現的證物仍可再次放大查看；新線索會立即加入證據庫。</p>
          <div class="scene-object-list"><span>可調查物件</span>${room.objects.map((item, index) => `<button data-hotspot="${roomId}:${index}">${state.evidence.includes(item.id) ? "✓ " : ""}${escapeHtml(item.label)}</button>`).join("")}</div>
          <div class="scene-sound-note"><span class="beacon-dot"></span>雨夜環境音：<strong>${state.soundEnabled ? "播放中" : "已關閉"}</strong><button class="sound-inline" data-sound-toggle="true">${state.soundEnabled ? "關閉音效" : "開啟音效"}</button></div>
          <span class="panel-label">當夜時間線</span>
          <div class="timeline">
            <div class="timeline-item"><strong>02:13</strong>設備室門禁出現異常紀錄</div>
            <div class="timeline-item"><strong>02:17</strong>全屋停電，監視畫面出現「第六人」</div>
            <div class="timeline-item"><strong>02:24</strong>燈光恢復，林敬修被發現</div>
          </div>
          <details class="case-timeline"><summary>查看完整案發時間線（${caseTimeline.length} 個節點）</summary>${timelineMarkup()}</details>
          <div class="progress-wrap"><div class="progress-row"><span>現場調查進度</span><span>${found} / 7 項物證</span></div><div class="progress-track"><div class="progress-fill" style="width:${Math.min(found / 7 * 100, 100)}%"></div></div></div>
        </aside>
      </div><div class="scene-threat-line"><span>案件 017</span><span>暴雨警報・豪宅封鎖</span><span>點擊標記以放大檢視</span></div>`;
  }

  function suspectsSection() {
    return `${heading("人物檔案・五名在場者", "逐一審問", "每個人都在隱瞞某些事。先聽取各自的說法，再帶著物證追問；新的線索可能讓原本無懈可擊的證詞露出破綻。", "五位嫌疑人・一位真兇")}
      <div class="suspect-grid fade-in">${suspects.map((person, index) => `<button class="suspect-card ${state.interviewed.includes(person.id) ? "interviewed" : ""}" data-suspect="${person.id}">
        <div class="suspect-number"><span>嫌疑人 ${String(index + 1).padStart(2, "0")}</span><span>檔案已建立</span></div>
        <div class="suspect-avatar"><img src="${person.portrait}" alt="${escapeHtml(person.name)}人物肖像" loading="lazy"></div><h3>${person.name}</h3><span class="suspect-role">${person.role}</span><p class="suspect-summary">${escapeHtml(person.summary)}</p>
        <span class="suspect-status">${state.interviewed.includes(person.id) ? "✓ 已有對話紀錄" : "點擊開始審問 →"}</span>
      </button>`).join("")}</div>`;
  }

  function evidenceSection() {
    const cards = state.evidence.map(id => evidenceCatalog[id]).filter(Boolean);
    const selected = state.selectedEvidence && state.evidence.includes(state.selectedEvidence) ? state.selectedEvidence : "";
    const entry = evidenceCatalog[selected];
    const options = cards.map(item => `<option value="${item.id}">${escapeHtml(item.title)}</option>`).join("");
    const combo = (state.combinations || []).map(index => combinationCatalog[index]).filter(Boolean);
    return `${heading("物證・證詞・矛盾", "案件證據庫", "點選證物閱讀完整記錄。選擇兩件證物進行比對，確認時間線與嫌疑人口供之間的關聯。", `已收集 ${cards.length} 件證物`)}
      <div class="evidence-grid fade-in">${cards.length ? cards.map(item => `<button class="evidence-card ${selected === item.id ? "selected" : ""}" data-evidence="${item.id}"><span class="evidence-icon">${item.icon}</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.short)}</p></button>`).join("") : '<div class="empty-state evidence-empty">證據袋目前空空如也。<br>回到案發現場調查，或先從嫌疑人的口供找線索。</div>'}</div>
      ${entry ? `<article class="evidence-detail panel fade-in"><span class="panel-label">物證詳細記錄・${String(cards.indexOf(entry) + 1).padStart(2, "0")}</span><h3>${escapeHtml(entry.title)}</h3><p>${escapeHtml(entry.detail)}</p></article>` : ""}
      <details class="case-timeline panel evidence-detail"><summary>完整案件時間線（${caseTimeline.length} 個節點）</summary>${timelineMarkup()}</details>
      <div class="panel evidence-detail">
        <span class="panel-label">證據交叉比對</span>
        <div class="evidence-controls">
          ${cards.length >= 2 ? `<label>第一件證物 <select class="select-evidence" id="combine-a">${options}</select></label><label>第二件證物 <select class="select-evidence" id="combine-b">${options}</select></label><button class="secondary-button" id="combine-button">比對證物</button>` : '<span class="section-description">至少蒐集兩件證物後，才能進行交叉比對。</span>'}
        </div>
        ${combo.map(result => `<div class="combine-result"><strong>${escapeHtml(result.title)}</strong><br>${escapeHtml(result.text)}</div>`).join("")}
        <div id="new-combine-result"></div>
      </div>`;
  }

  function deductionSection() {
    if (state.ending) return endingSection();
    const culpritOptions = suspects.map(person => [person.id, person.name]);
    const motives = [
      ["fraud", "阻止死者揭發安保工程款造假"],
      ["inheritance", "爭奪別墅與遺產"],
      ["divorce", "報復婚姻破裂"],
      ["documents", "掩蓋公司股權文件"],
      ["funding", "保住留學資助"]
    ];
    const keyEvidence = state.evidence.map(id => [id, evidenceCatalog[id].title]);
    const hintMarkup = state.difficulty === "story"
      ? '<div class="deduction-warning"><strong>劇情提示：</strong>先把 02:13 的門禁卡、配電箱封線與工程備忘按時間順序比對；嫌疑人的私人怨恨不等於能解釋停電與監視器重播的動機。</div>'
      : state.difficulty === "standard"
        ? '<div class="deduction-warning">提示：最有力的推理同時解釋「誰有動機」、「誰能操控停電與監視器」，以及「他為什麼要說謊」。選錯仍會有不同結局，也可以重新調查。</div>'
        : "";
    return `${heading("最後一步・重組案發時間線", "提出你的推理", "選擇真正的犯人、犯罪動機與最能證明指控的關鍵證據。正確答案必須讓三項選擇彼此吻合。", "有疑問時・繼續調查")}
      <section class="panel deduction-box fade-in">
        <span class="panel-label">調查員結案陳述</span>
        ${hintMarkup}
        <div class="deduction-group"><h3>一、你認為誰是真正的犯人？</h3><div class="choice-grid" data-choice-group="culprit">${culpritOptions.map(([id,name]) => `<button class="choice-button ${state.selection.culprit === id ? "selected" : ""}" data-choice="${id}">${name}</button>`).join("")}</div></div>
        <div class="deduction-group"><h3>二、犯人的犯罪動機是什麼？</h3><div class="choice-grid" data-choice-group="motive">${motives.map(([id,label]) => `<button class="choice-button ${state.selection.motive === id ? "selected" : ""}" data-choice="${id}">${label}</button>`).join("")}</div></div>
        <div class="deduction-group"><h3>三、哪一件證據最能直接揭穿他的謊言？</h3><div class="choice-grid" data-choice-group="evidence">${keyEvidence.length ? keyEvidence.map(([id,label]) => `<button class="choice-button ${state.selection.evidence === id ? "selected" : ""}" data-choice="${id}">${escapeHtml(label)}</button>`).join("") : '<div class="empty-state">尚未取得任何證據。請先調查現場或審問嫌疑人。</div>'}</div></div>
        <button class="primary-button deduction-submit" id="submit-deduction">提交結案推理　→</button>
      </section>`;
  }

  function endingSection() {
    const ending = endings[state.ending] || endings.incomplete;
    return `${heading("案件結論・調查記錄", "最後的答案", "你的選擇已經改變了這個夜晚的結局。", "黑鴉別墅・最終報告")}
      <article class="ending-card fade-in"><span class="kicker">${escapeHtml(ending.label)}</span><h3>${escapeHtml(ending.title)}</h3><p>${escapeHtml(ending.text)}</p><span class="ending-stamp">${escapeHtml(ending.stamp)}</span>
      <div class="ending-recap">你的指認：${escapeHtml(suspects.find(person => person.id === state.selection.culprit)?.name || "未選擇")}<br>動機判斷：${escapeHtml(state.selection.motive === "fraud" ? "阻止揭發安保工程款造假" : "其他推測")}<br>關鍵證據：${escapeHtml(evidenceCatalog[state.selection.evidence]?.title || "未選擇")}</div>
      <div class="title-actions"><button class="primary-button" id="retry-deduction">重新推理</button><button class="secondary-button" id="continue-investigation">返回調查現場</button></div></article>`;
  }

  function render() {
    if (!state.started) { renderHome(); return; }
    let panel;
    if (state.section === "scene") panel = sceneSection();
    else if (state.section === "suspects") panel = suspectsSection();
    else if (state.section === "evidence") panel = evidenceSection();
    else panel = deductionSection();
    app.innerHTML = `<div class="game-shell">${header()}<main class="content" id="main-content">${panel}</main></div>`;
    bindCommonEvents();
    bindSectionEvents();
  }

  function navigate(section) {
    if (!["scene", "suspects", "evidence", "deduction"].includes(section)) return;
    state.section = section;
    saveState();
    render();
  }

  function unlockInterviewEvidence(label) {
    const syntheticId = `interview:${label}`;
    if (state.unlocked[syntheticId]) return;
    state.unlocked[syntheticId] = true;
    saveState();
    showToast(`取得新口供：${label}`);
  }

  function openInterview(suspectId) {
    const person = suspects.find(item => item.id === suspectId);
    if (!person) return;
    if (!state.interviewed.includes(person.id)) state.interviewed.push(person.id);
    state.selectedSuspect = person.id;
    const firstQuestion = person.questions[0];
    const savedQuestion = state.asked[person.id] || firstQuestion.id;
    saveState();
    renderInterview(person, savedQuestion);
  }

  function questionIntent(text) {
    const patterns = [
      ["alibi", /在哪|哪裡|行蹤|不在場|去過|離開|待在|當時|幾點|何時|時間|停電|案發|02[:：]?(?:13|17|19|24)|那晚|那天晚上/],
      ["motive", /動機|為什麼|為何|殺|死者|林敬修|仇|爭吵|吵架|婚姻|離婚|遺產|資助/],
      ["money", /工程|款|夜鷹|帳|稽核|報告|發票|簽核|帳本|公司|錢|挪用|請款/],
      ["access", /配電|電閘|門禁|工程卡|監視|攝影|密室|門鎖|鑰匙|保全|設備|電源/],
      ["secret", /秘密|隱瞞|撒謊|說謊|矛盾|第六人|影子|倒影|雨衣|真相|證據|解釋/]
    ];
    const match = patterns.find(([, pattern]) => pattern.test(text));
    return match ? match[0] : "default";
  }

  function contradictionFor(suspectId, evidenceId) {
    if (suspectId === "zhou" && ["log", "camera", "tool", "desk", "note"].includes(evidenceId)) return true;
    if (suspectId === "chen" && evidenceId === "log") return true;
    if (suspectId === "xu" && ["desk", "note"].includes(evidenceId)) return true;
    if (suspectId === "lin" && evidenceId === "tool") return true;
    return false;
  }

  function followUpText(person, evidenceId) {
    if (person.id === "zhou" && evidenceId === "log") return "你說自己留在大廳，但 K-04 在 02:13 刷進配電室。這筆紀錄要如何解釋？";
    if (person.id === "zhou" && evidenceId === "camera") return "你說監視器不可能重播，為什麼備援切換器的封線被人動過？";
    if (person.id === "zhou" && ["desk", "note"].includes(evidenceId)) return "林敬修留下的報告和簽核備忘都指向你。你仍否認知道這筆工程款嗎？";
    if (person.id === "zhou" && evidenceId === "tool") return "手動斷電和封線缺口需要設備知識。當晚只有你具備這種維護權限，怎麼解釋？";
    if (person.id === "chen") return "你說自己只在門外敲門；既然周凱有解除門鎖的工具，他是否可能在你到場前離開？";
    if (person.id === "xu") return "稽核報告指出簽核人和工程請款有關。你整理發票時是否看過周凱的簽名？";
    if (person.id === "lin") return "你聽到配電室方向的金屬聲，能確認當時走廊是否還有人嗎？";
    return "這件證物與你的說法有出入。請重新說明當晚的時間線。";
  }

  function generateInterviewReply(request) {
    const { person, question, evidenceId } = request;
    const knowledge = interviewKnowledge[person.id] || interviewKnowledge.chen;
    const intent = questionIntent(question);
    let answer = knowledge[intent] || knowledge.default;
    const contradiction = Boolean(evidenceId && contradictionFor(person.id, evidenceId));
    if (person.id === "zhou" && evidenceId === "log") {
      answer = "那張卡可能被複製……我剛才說自己一直在大廳，但你手上的紀錄確實顯示 K-04 在 02:13 進入配電室。我沒有其他解釋。";
    } else if (person.id === "zhou" && evidenceId === "camera") {
      answer = "備援畫面不該重播。我維護過切換器，也知道如何讓錄影倒退……這不代表是我做的。";
    } else if (person.id === "zhou" && ["desk", "note"].includes(evidenceId)) {
      answer = "林敬修確實查過工程帳，但簽名只是驗收。我沒有挪用款項，也沒想到他會在那晚找我對質。";
    } else if (person.id === "zhou" && evidenceId === "tool") {
      answer = "我有能力手動切換配電，但我說過自己沒有進去。封線被剪斷只說明有人碰過設備，不代表一定是我。";
    } else if (evidenceId && evidenceChallenges[evidenceId]) {
      answer = `${answer} ${evidenceChallenges[evidenceId]}`;
    }
    return { speaker: person.name, text: answer, contradiction, followUp: contradiction ? followUpText(person, evidenceId) : "" };
  }

  function addInterviewRecord(person, role, text, evidenceId, source = "player") {
    state.interviewLog.push({
      suspectId: person.id, suspectName: person.name, role, text,
      evidenceId: evidenceId || "", source,
      timestamp: new Date().toISOString()
    });
  }

  async function askSuspect(person, question, evidenceId, quickQuestion) {
    const cleanQuestion = question.trim();
    if (!cleanQuestion) {
      showToast("請先輸入問題，再開始詢問。");
      return;
    }
    if (evidenceId && !state.evidence.includes(evidenceId)) {
      showToast("這件證物尚未收集，無法用來質問。");
      return;
    }
    const challengeId = evidenceId || (quickQuestion?.required[0] || "");
    if (quickQuestion && !quickQuestion.required.every(id => state.evidence.includes(id))) {
      showToast("還需要收集問題所需的線索。");
      return;
    }
    const personRecords = state.interviewLog.filter(record => record.suspectId === person.id);
    const result = generateInterviewReply({ person, question: cleanQuestion, evidenceId: challengeId });
    const replySource = "simulation";
    addInterviewRecord(person, "偵探", cleanQuestion, challengeId);
    addInterviewRecord(person, person.name, result.text, challengeId, replySource);
    if (quickQuestion) {
      state.asked[person.id] = quickQuestion.id;
      quickQuestion.unlock.forEach(unlockInterviewEvidence);
    }
    if (result.contradiction) state.contradictions[`${person.id}:${evidenceId}`] = true;
    saveState();
    const visibleSuspectId = document.querySelector(".interview-panel")?.dataset.suspectId;
    if (visibleSuspectId === person.id) {
      renderInterview(person, quickQuestion ? quickQuestion.id : "");
      typeDialogue(result.speaker, result.text, result.contradiction ? `⚠ 證詞出現矛盾・${evidenceCatalog[evidenceId].title}已解鎖追問` : "");
    }
    showToast(result.contradiction ? "新矛盾已記錄，追問已解鎖。" : "模擬回覆已自動保存。");
  }

  function renderInterview(person, questionId) {
    const content = document.getElementById("main-content");
    if (!content) return;
    const question = person.questions.find(item => item.id === questionId) || person.questions[0];
    const askedForPerson = state.asked[person.id] || "";
    const canShowAnswer = askedForPerson === question.id;
    const personRecords = state.interviewLog.filter(record => record.suspectId === person.id);
    const latestAnswer = [...personRecords].reverse().find(record => record.role === person.name);
    const evidenceOptions = state.evidence.map(id => `<option value="${id}" ${state.selectedEvidenceForInterview === id ? "selected" : ""}>${escapeHtml(evidenceCatalog[id].title)}</option>`).join("");
    const availableFollowUps = Object.keys(state.contradictions).filter(key => key.startsWith(`${person.id}:`)).map(key => key.split(":")[1]);
    const historyMarkup = personRecords.length ? personRecords.map(record => {
      const time = new Date(record.timestamp).toLocaleTimeString("zh-Hant", { hour: "2-digit", minute: "2-digit" });
      const sourceLabel = record.source === "simulation" ? "・固定規則模擬" : "";
      return `<article class="transcript-entry ${record.role === "偵探" ? "detective-entry" : "suspect-entry"}"><span>${escapeHtml(record.role)}・${escapeHtml(time)}${sourceLabel}${record.evidenceId && evidenceCatalog[record.evidenceId] ? `・出示：${escapeHtml(evidenceCatalog[record.evidenceId].title)}` : ""}</span><p>${escapeHtml(record.text)}</p></article>`;
    }).join("") : '<div class="empty-state">尚無審問紀錄；提問後，對話會自動保存在這裡。</div>';
    content.innerHTML = `${heading("訊問室・口供紀錄", "審問嫌疑人", "自由輸入問題，或以已收集證物提出質問。固定規則模擬會參考案件設定；犯人與結局由遊戲推理規則決定。", `${personRecords.length ? `${personRecords.length} 則紀錄` : "新訊問"}`)}
      <div class="interview-select">${suspects.map(item => `<button class="${item.id === person.id ? "active" : ""}" data-interview-suspect="${item.id}">${item.name}</button>`).join("")}</div>
      <section class="interview-panel panel fade-in voice-${person.voice}" data-suspect-id="${person.id}">
        <aside class="interview-profile"><div class="suspect-avatar"><img src="${person.portrait}" alt="${escapeHtml(person.name)}人物肖像"></div><h3>${person.name}</h3><p class="profile-role">${escapeHtml(person.role)}</p>
          <dl class="suspect-dossier">
            <div><dt>不在場證明</dt><dd>${escapeHtml(person.alibi)}</dd></div>
            <div><dt>未公開的祕密</dt><dd>${escapeHtml(person.secret)}</dd></div>
            <div><dt>人物關係</dt><dd>${escapeHtml(person.relationships)}</dd></div>
            <div><dt>說話風格</dt><dd>${({ composed: "克制而疏離", deferential: "恭謹而老練", precise: "精確而謹慎", defensive: "急於辯解、語氣強硬", anxious: "情緒直接、略顯不安" })[person.voice]}</dd></div>
          </dl>
        </aside>
        <div class="interview-room"><div class="dialogue-box character-dialogue" id="dialogue-box"><span class="dialogue-speaker">${latestAnswer ? `${person.name}・口供` : "偵探・提問"}</span><span id="dialogue-text">${escapeHtml(latestAnswer?.text || (canShowAnswer ? "" : "請輸入問題，或從下方選擇一個問題開始詢問。"))}</span><span class="reply-mode-indicator" id="reply-mode-indicator">${escapeHtml(replyModeNotice)}</span></div>
        <form class="free-question-form" id="free-question-form">
          <label for="free-question">自由輸入問題</label>
          <textarea id="free-question" rows="2" maxlength="240" placeholder="例如：你說自己在大廳，門禁紀錄卻顯示什麼？" required></textarea>
          <div class="question-form-actions"><label for="evidence-challenge">帶哪件證物質問？</label><select class="select-evidence" id="evidence-challenge"><option value="">不使用證物</option>${evidenceOptions}</select><button class="primary-button" type="submit">提出問題　→</button></div>
        </form>
        <details class="quick-questions" ${availableFollowUps.length ? "open" : ""}><summary>查看預設問題與解鎖追問</summary><div class="question-list">${person.questions.map(item => {
          const locked = !item.required.every(id => state.evidence.includes(id));
          const asked = state.asked[person.id] === item.id;
          return `<button class="question-button" data-question="${item.id}" ${locked ? "disabled" : ""}>${escapeHtml(item.text)}${locked ? `<span class="lock-note">🔒 需要線索：${item.required.map(id => evidenceCatalog[id].title).join("、")}</span>` : asked ? '<span class="lock-note">✓ 已詢問・可再次確認</span>' : ""}</button>`;
        }).join("")}${availableFollowUps.map(id => `<button class="question-button unlocked-follow-up" data-follow-up="${id}">${escapeHtml(followUpText(person, id))}<span class="lock-note">⚠ 證物矛盾後解鎖・追問</span></button>`).join("")}</div></details>
        </div>
      </section><details class="interrogation-history panel" open><summary>${person.name}・完整審問紀錄（${personRecords.length} 則）</summary><div class="transcript-list">${historyMarkup}</div></details>`;
    content.querySelectorAll("[data-interview-suspect]").forEach(button => button.addEventListener("click", () => {
      const selected = suspects.find(item => item.id === button.dataset.interviewSuspect);
      if (!selected) return;
      state.selectedSuspect = selected.id;
      saveState();
      renderInterview(selected, "");
    }));
    content.querySelectorAll("[data-question]").forEach(button => button.addEventListener("click", () => {
      if (button.disabled) return;
      const chosen = person.questions.find(item => item.id === button.dataset.question);
      if (!chosen) return;
      askSuspect(person, chosen.text, "", chosen);
    }));
    content.querySelector("#free-question-form")?.addEventListener("submit", event => {
      event.preventDefault();
      const input = content.querySelector("#free-question");
      const selectedEvidence = content.querySelector("#evidence-challenge").value;
      state.selectedEvidenceForInterview = selectedEvidence;
      const submitButton = event.currentTarget.querySelector('button[type="submit"]');
      submitButton.disabled = true;
      submitButton.textContent = "正在整理口供……";
      askSuspect(person, input.value, selectedEvidence, null).finally(() => {
        if (submitButton.isConnected) {
          submitButton.disabled = false;
          submitButton.textContent = "提出問題　→";
        }
      });
    });
    content.querySelector("#evidence-challenge")?.addEventListener("change", event => {
      state.selectedEvidenceForInterview = event.target.value;
      saveState();
    });
    content.querySelectorAll("[data-follow-up]").forEach(button => button.addEventListener("click", () => {
      const id = button.dataset.followUp;
      askSuspect(person, followUpText(person, id), id, null);
    }));
    if (canShowAnswer && !latestAnswer) typeDialogue(`${person.name}・口供`, question.answer);
  }

  function typeDialogue(speaker, text, notice) {
    clearInterval(dialogueTimer);
    const box = document.getElementById("dialogue-box");
    const target = document.getElementById("dialogue-text");
    if (!box || !target) return;
    const speakerElement = box.querySelector(".dialogue-speaker");
    if (speakerElement) speakerElement.textContent = speaker;
    const noticeMarkup = notice ? `<span class="contradiction-notice">${escapeHtml(notice)}</span>` : "";
    let position = 0;
    target.textContent = "";
    dialogueTimer = setInterval(() => {
      if (!document.body.contains(target)) { clearInterval(dialogueTimer); return; }
      position += 2;
      target.textContent = text.slice(0, position);
      if (position >= text.length) {
        clearInterval(dialogueTimer);
        target.insertAdjacentHTML("afterend", noticeMarkup);
      }
    }, 22);
    box.addEventListener("click", () => {
      if (position < text.length) {
        clearInterval(dialogueTimer);
        position = text.length;
        target.textContent = text;
      }
    }, { once: true });
  }

  function openSceneInspection(roomId, object) {
    const clue = evidenceCatalog[object.id];
    if (!clue) return;
    const previouslyFound = state.evidence.includes(object.id);
    const detail = object.detail || clue.detail;
    const backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop inspection-backdrop";
    backdrop.innerHTML = `<section class="modal inspection-modal" role="dialog" aria-modal="true" aria-labelledby="inspection-title">
      <div class="inspect-visual inspect-${roomId}" aria-hidden="true"><span class="inspect-focus-ring"></span><span class="inspect-scan-label">現場放大檢視　／　${escapeHtml(sceneRooms[roomId].name)}</span></div>
      <span class="kicker">${escapeHtml(object.label)}</span><h2 id="inspection-title">${escapeHtml(clue.title)}</h2>
      <p>${escapeHtml(detail)}</p>${previouslyFound ? '<div class="inspection-collected">✓ 已收錄於證據庫</div>' : '<div class="inspection-collected new-clue">✦ 發現新線索</div>'}
      <div class="modal-actions"><button class="secondary-button" data-inspection-close>關閉檢視</button>${previouslyFound ? "" : '<button class="primary-button" data-inspection-collect>收集證物</button>'}</div>
    </section>`;
    backdrop.addEventListener("click", event => {
      if (event.target === backdrop || event.target.closest("[data-inspection-close]")) backdrop.remove();
    });
    backdrop.querySelector("[data-inspection-collect]")?.addEventListener("click", () => {
      const hadCamera = state.evidence.includes("camera");
      const hadLog = state.evidence.includes("log");
      const hadHiddenRoom = unlockedRoom("hidden");
      state.evidence.push(object.id);
      state.selectedEvidence = object.id;
      if (!hadCamera && state.evidence.includes("camera") && !state.discoveredRooms.includes("corridor")) state.discoveredRooms.push("corridor");
      if (!hadLog && state.evidence.includes("log") && !state.discoveredRooms.includes("basement")) state.discoveredRooms.push("basement");
      if (!hadHiddenRoom && unlockedRoom("hidden") && !state.discoveredRooms.includes("hidden")) state.discoveredRooms.push("hidden");
      saveState();
      backdrop.remove();
      render();
      showToast(`線索已收錄：${clue.title}`);
      if (!hadCamera && object.id === "camera") setTimeout(() => showToast("新房間解鎖：二樓走廊"), 450);
      if (!hadLog && object.id === "log") setTimeout(() => showToast("新房間解鎖：地下保全室"), 450);
      if (!hadHiddenRoom && unlockedRoom("hidden")) setTimeout(() => showToast("密室暗門已開啟：前往地下保全室後方"), 900);
    });
    app.appendChild(backdrop);
    backdrop.querySelector("[data-inspection-close]")?.focus();
  }

  function changeRoom(roomId) {
    if (!sceneRooms[roomId]) return;
    if (!unlockedRoom(roomId)) {
      if (roomId === "corridor") showToast("先找到監視器影像，才能進入二樓走廊。");
      else if (roomId === "hidden") showToast("取得門禁紀錄、封線與工程備忘，才能開啟暗室。");
      else showToast("先找到門禁紀錄，才能進入地下保全室。");
      return;
    }
    if (state.activeRoom === roomId) return;
    state.activeRoom = roomId;
    if (!state.discoveredRooms.includes(roomId)) state.discoveredRooms.push(roomId);
    saveState();
    render();
    const scene = document.querySelector(".scene-room");
    if (scene) scene.classList.add("room-arrival");
    showToast(`已進入：${sceneRooms[roomId].name}`);
  }

  function triggerLightning() {
    document.body.classList.remove("lightning-flash");
    void document.body.offsetWidth;
    document.body.classList.add("lightning-flash");
    setTimeout(() => document.body.classList.remove("lightning-flash"), 230);
    if (audioContext && audioContext.state === "running") {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(54, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(31, audioContext.currentTime + 1.8);
      gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.12, audioContext.currentTime + 0.13);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 2.2);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start();
      oscillator.stop(audioContext.currentTime + 2.25);
    }
  }

  function scheduleStorm() {
    clearTimeout(stormTimer);
    if (!state.started) return;
    stormTimer = setTimeout(() => {
      triggerLightning();
      scheduleStorm();
    }, 8500 + Math.random() * 14000);
  }

  function startAmbience() {
    const AudioEngine = window.AudioContext || window.webkitAudioContext;
    if (!AudioEngine) {
      state.soundEnabled = false;
      saveState();
      showToast("此瀏覽器不支援環境音效，遊戲仍可正常遊玩。");
      render();
      return;
    }
    try {
      audioContext = new AudioEngine();
      const buffer = audioContext.createBuffer(1, audioContext.sampleRate * 2, audioContext.sampleRate);
      const channel = buffer.getChannelData(0);
      for (let index = 0; index < channel.length; index += 1) channel[index] = (Math.random() * 2 - 1) * 0.34;
      rainSource = audioContext.createBufferSource();
      rainSource.buffer = buffer;
      rainSource.loop = true;
      const lowPass = audioContext.createBiquadFilter();
      lowPass.type = "lowpass";
      lowPass.frequency.value = 1050;
      rainGain = audioContext.createGain();
      rainGain.gain.value = 0.035;
      rainSource.connect(lowPass);
      lowPass.connect(rainGain);
      rainGain.connect(audioContext.destination);
      rainSource.start();
      scheduleStorm();
    } catch (error) {
      console.error("無法啟動環境音效。", error);
      state.soundEnabled = false;
      saveState();
      showToast("音效無法啟動，請確認瀏覽器允許播放音訊。");
    }
  }

  function stopAmbience() {
    document.body.classList.remove("lightning-flash");
    if (rainSource) {
      try { rainSource.stop(); } catch (error) { console.warn("停止雨聲時發生問題。", error); }
      rainSource = null;
    }
    if (audioContext) {
      const context = audioContext;
      audioContext = null;
      context.close().catch(error => console.warn("關閉音效時發生問題。", error));
    }
  }

  function toggleSound() {
    state.soundEnabled = !state.soundEnabled;
    saveState();
    if (state.soundEnabled) startAmbience();
    else {
      stopAmbience();
      scheduleStorm();
      showToast("雨聲與雷聲已關閉。");
    }
    render();
  }

  function restartGame() {
    modal("重新開始案件？", "這會清除目前的遊戲進度、證物與審問紀錄，並保留在這個瀏覽器中的其他網站資料。此操作無法復原。", [
      { label: "繼續調查", primary: false },
      { label: "清除進度並重新開始", primary: true, action: () => {
        clearTimeout(stormTimer);
        stopAmbience();
        state = freshState();
        saveState();
        render();
        showToast("案件已重設；既有存檔已替換為新的空白進度。");
      } }
    ]);
  }

  function bindCommonEvents() {
    document.querySelectorAll("[data-section]").forEach(button => button.addEventListener("click", () => navigate(button.dataset.section)));
    document.getElementById("help-button")?.addEventListener("click", showInstructions);
    document.getElementById("sound-toggle")?.addEventListener("click", toggleSound);
    document.getElementById("restart-button")?.addEventListener("click", restartGame);
    document.querySelectorAll("[data-sound-toggle]").forEach(button => button.addEventListener("click", toggleSound));
    document.getElementById("home-button")?.addEventListener("click", () => {
      saveState();
      state.started = false;
      clearTimeout(stormTimer);
      render();
    });
  }

  function bindSectionEvents() {
    document.querySelectorAll("[data-room]").forEach(button => button.addEventListener("click", () => changeRoom(button.dataset.room)));
    document.querySelectorAll("[data-hotspot]").forEach(button => button.addEventListener("click", () => {
      const [roomId, index] = button.dataset.hotspot.split(":");
      const object = sceneRooms[roomId]?.objects[Number(index)];
      if (object) openSceneInspection(roomId, object);
    }));
    document.querySelectorAll("[data-suspect]").forEach(button => button.addEventListener("click", () => openInterview(button.dataset.suspect)));
    document.querySelectorAll("[data-evidence]").forEach(button => button.addEventListener("click", () => {
      state.selectedEvidence = button.dataset.evidence;
      render();
    }));
    document.getElementById("combine-button")?.addEventListener("click", combineEvidence);
    document.querySelectorAll("[data-choice-group]").forEach(group => group.querySelectorAll("[data-choice]").forEach(button => button.addEventListener("click", () => {
      state.selection[group.dataset.choiceGroup] = button.dataset.choice;
      saveState();
      render();
    })));
    document.getElementById("submit-deduction")?.addEventListener("click", submitDeduction);
    document.getElementById("retry-deduction")?.addEventListener("click", () => {
      state.ending = "";
      saveState();
      render();
    });
    document.getElementById("continue-investigation")?.addEventListener("click", () => {
      state.ending = "";
      state.section = "scene";
      saveState();
      render();
    });
  }

  function combineEvidence() {
    const first = document.getElementById("combine-a")?.value;
    const second = document.getElementById("combine-b")?.value;
    if (!first || !second || first === second) {
      showToast("請選擇兩件不同的證物。");
      return;
    }
    const resultIndex = combinationCatalog.findIndex(item =>
      item.ids.includes(first) && item.ids.includes(second));
    const target = document.getElementById("new-combine-result");
    if (resultIndex < 0) {
      target.innerHTML = '<div class="combine-result">目前沒有足夠線索能建立直接關聯。試著比對其他證物，或繼續調查。</div>';
      return;
    }
    if (!state.combinations.includes(resultIndex)) state.combinations.push(resultIndex);
    const result = combinationCatalog[resultIndex];
    saveState();
    target.innerHTML = `<div class="combine-result fade-in"><strong>${escapeHtml(result.title)}</strong><br>${escapeHtml(result.text)}</div>`;
  }

  function submitDeduction() {
    const { culprit, motive, evidence } = state.selection;
    if (!culprit || !motive || !evidence) {
      showToast("請完成犯人、動機和關鍵證據三項選擇。");
      return;
    }
    if (culprit === "zhou" && motive === "fraud" && ["log", "ledger"].includes(evidence)) state.ending = "correct";
    else if (state.evidence.length >= 5 && state.evidence.includes("log") && state.evidence.includes("tool")) state.ending = "wrong";
    else state.ending = "incomplete";
    saveState();
    render();
    document.getElementById("main-content")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  render();
  if (state.started) scheduleStorm();
})();
