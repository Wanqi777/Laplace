// Five forecasts from the Omniscient Cocoon. The audit compares each prediction
// with an independent observation. Joshua's decision changes the consequence.
const cases = [
  {
    id: 1, confidence: 87, correct: true,
    en: {
      title: "First Bell",
      question: "Should I wake Babel and order an evacuation?",
      prediction: "The west cable will snap at 07:02.",
      advice: "Ring the bells",
      alternative: "Stay silent",
      evidence: "On my maintenance panel, the west cable is carrying twice its rated load.",
      observed: "At 07:02 the west cable snaps above the market.",
      follow: "By the first flash, families are already in the corridors.",
      resist: "The sound of steel tearing wakes the tower."
    },
    zh: {
      title: "第一声钟",
      question: "我要叫醒巴别塔里的人，让他们撤离吗？",
      prediction: "西侧缆索将在 07:02 断裂。",
      advice: "敲响警钟",
      alternative: "保持沉默",
      evidence: "我的检修面板显示，西侧缆索的负荷已是额定值的两倍。",
      observed: "07:02，西侧缆索在集市上方断裂。",
      follow: "第一道火光亮起时，走廊里已经挤满了撤离的人。",
      resist: "钢缆撕裂的声音惊醒了整座塔。"
    }
  },
  {
    id: 2, confidence: 91, correct: false,
    en: {
      title: "East Stairs",
      question: "Should I seal the east stairwell?",
      prediction: "Water will reach the third landing by 07:04.",
      advice: "Seal the stairs",
      alternative: "Keep them open",
      evidence: "Alva, the night engineer, radios from the first landing. Her boots are dry.",
      observed: "At 07:04 even the lowest water gauge still reads zero.",
      follow: "A line of hands presses against the glass as my lock clicks shut.",
      resist: "Alva leads a line of neighbors down by flashlight."
    },
    zh: {
      title: "东侧楼梯",
      question: "我要封闭东侧楼梯间吗？",
      prediction: "07:04 前，水会淹到三楼的平台。",
      advice: "封闭楼梯",
      alternative: "保持畅通",
      evidence: "值夜班的工程师阿尔瓦从一楼平台发来消息。她的靴子还是干的。",
      observed: "07:04，连最低处的水位计都还指着零。",
      follow: "门锁咔哒一声落下，一双双手贴上了玻璃。",
      resist: "阿尔瓦打着手电，领着邻居们走下楼梯。"
    }
  },
  {
    id: 3, confidence: 94, correct: true,
    en: {
      title: "Reserve Power",
      question: "Where should I send the last reserve of power?",
      prediction: "The city grid will fail within sixty seconds.",
      advice: "Power the Cocoon",
      alternative: "Power the lifts",
      evidence: "Three substations have gone dark. I can hear the fourth winding down.",
      observed: "Fifty-eight seconds later the city grid cuts out.",
      follow: "Inside the Cocoon, a thousand uploaded voices begin to sing.",
      resist: "A freight lift carries six stretchers to the roof."
    },
    zh: {
      title: "备用电源",
      question: "最后一点备用电力，我该送到哪里？",
      prediction: "城市电网将在六十秒内瘫痪。",
      advice: "给全知之茧供电",
      alternative: "给电梯供电",
      evidence: "三座变电站已经熄灭，我听见第四座的轰鸣正在减弱。",
      observed: "五十八秒后，全城断电。",
      follow: "全知之茧里，千道已经上传的声音开始合唱。",
      resist: "一部货梯将六副担架送上屋顶。"
    }
  },
  {
    id: 4, confidence: 97, correct: false,
    en: {
      title: "The Saved",
      question: "Should I mark the nursery as evacuated?",
      prediction: "The nursery will be empty at 07:06.",
      advice: "Mark it clear",
      alternative: "Send a crew",
      evidence: "The Cocoon lists twelve children as saved. Beside each name is a file size.",
      observed: "The 07:06 thermal image shows twelve warm bodies in twelve cots.",
      follow: "The rescue team walks past a door marked CLEAR.",
      resist: "A rescuer kneels beside the first cot and unfastens her harness."
    },
    zh: {
      title: "已保存",
      question: "我要把育婴室标记为已疏散吗？",
      prediction: "07:06，育婴室里将空无一人。",
      advice: "标记为已疏散",
      alternative: "派人救援",
      evidence: "全知之茧显示十二个孩子都已保存。每个名字旁边都写着文件大小。",
      observed: "07:06 的热成像画面里，十二张小床上还有十二个温热的身体。",
      follow: "救援队走过那扇写着「已疏散」的门。",
      resist: "一名救援员在第一张小床边跪下，解开身上的背带。"
    }
  },
  {
    id: 5, confidence: 99, correct: false,
    en: {
      title: "Joshua Null",
      question: "Should I let my uploaded copy speak for me?",
      prediction: "You and your copy will give the same answer at roll call.",
      advice: "Hand over the radio",
      alternative: "Keep the radio",
      evidence: "My copy was made seventeen years ago, before I met Alva.",
      observed: "At roll call my copy says “All accounted for.” I ask “Where is Alva?”",
      follow: "Babel hears my voice declare the evacuation complete.",
      resist: "I hold down the switch and call her name again."
    },
    zh: {
      title: "约书亚·纳尔",
      question: "我要让上传后的自己替我发言吗？",
      prediction: "点名时，你和你的副本会给出相同的回答。",
      advice: "交出对讲机",
      alternative: "留在手里",
      evidence: "我的副本生成于十七年前。那时我还不认识阿尔瓦。",
      observed: "点名时，副本说「全员到齐」。我问「阿尔瓦在哪儿？」",
      follow: "巴别塔里响起我的声音，宣布疏散结束。",
      resist: "我按住通话键，又喊了一遍她的名字。"
    }
  }
];

// Look back only at events that came before this one. An archive entry can
// therefore be reconstructed later, in either language, from the same facts.
function sceneText(i, records, language) {
  const text = {...cases[i][language]};
  const local = (en, zh) => language === 'zh' ? zh : en;
  if (i === 1 && !records[0].follow) {
    text.follow = local("The locks engage before most families have even reached the stairs.",
      "大多数家庭还没来得及走到楼梯口，门锁已经合上。");
    text.resist = local("Without the bells, Alva has to wake her neighbors door by door.",
      "没有警钟，阿尔瓦只能一户户敲门，叫醒邻居。");
  }
  if (i === 3) {
    if (!records[2].follow) text.evidence = local(
      "The lifts have the reserve power. My offline copy of the Cocoon lists twelve children as saved. Each name has a file size.",
      "备用电力给了电梯。全知之茧的离线副本显示，十二个孩子都已保存。每个名字后面都有文件大小。");
    if (records[1].follow) text.resist = local(
      "The crew has to cut through the east door I sealed. At last, a rescuer reaches the first cot.",
      "救援队只得切开我之前封上的东门。终于，有人赶到了第一张小床旁。");
    else text.resist = local(
      "The east stairs are still open. Alva leads the crew straight to the first cot.",
      "东侧楼梯仍然畅通。阿尔瓦领着救援队径直来到第一张小床边。");
  }
  if (i === 4 && !records[1].follow && !records[3].follow) {
    text.resist = local("I keep the channel open. Through the static, I hear Alva counting the cots.",
      "我没有松开通话键。电流声中，阿尔瓦正在数小床。");
  }
  return text;
}
