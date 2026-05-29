import { useState } from "react";

const curriculum = [
  // WEEK 1
  {
    week: 1, theme: "반응 전에 멈추기",
    days: [
      {
        day: "월", title: "숙제 안 했을 때",
        before: "왜 또 숙제를 안 했어? 맨날 이러면 어떡해!",
        after: "오늘 숙제가 어려웠어? 같이 봐줄까?",
        momPsych: "통제력을 잃는 것에 대한 불안. '내가 잘못 키우고 있나'는 두려움이 분노로 튀어나옴.",
        kidPsych: "'또 혼나겠구나'는 예측이 먼저 와서 방어적이 됨. 도움을 요청하기가 더 어려워짐.",
      },
      {
        day: "화", title: "밥 안 먹을 때",
        before: "이거 안 먹으면 아파. 빨리 먹어!",
        after: "오늘 입맛이 없구나. 조금만 먹어도 괜찮아.",
        momPsych: "먹이는 것 = 좋은 엄마라는 등식. 아이가 안 먹으면 나를 거부하는 느낌.",
        kidPsych: "먹는 것이 전쟁이 되면 식사 시간 자체가 스트레스. 배고파도 말하기 싫어짐.",
      },
      {
        day: "수", title: "형제끼리 싸울 때",
        before: "또 싸워? 너가 형/언니잖아, 네가 양보해!",
        after: "둘 다 화가 났구나. 어떻게 된 거야, 얘기해 볼까?",
        momPsych: "빨리 상황을 종료하고 싶은 충동. 맏이에게 짐을 넘기는 것이 공정하다고 착각.",
        kidPsych: "맏이는 억울함 누적. 둘째는 '떼 쓰면 된다'는 학습. 둘 다 공정하지 않다고 느낌.",
      },
      {
        day: "목", title: "게임·유튜브 안 끌 때",
        before: "그만해! 몇 번을 말해, 진짜!",
        after: "5분 후에 끄는 거야. 타이머 맞춰줄게.",
        momPsych: "무시당하는 느낌 = 권위 위기감. 반복 요청에 지친 피로가 폭발.",
        kidPsych: "갑자기 끊기면 도파민 충격. 예고 없는 중단은 아이에게 폭력처럼 느껴짐.",
      },
      {
        day: "금", title: "정리 안 할 때",
        before: "방이 왜 이래? 돼지 우리야?",
        after: "장난감 다섯 개만 제자리에 먼저 넣어볼까?",
        momPsych: "집이 어지러우면 내 삶이 통제 불능인 것 같은 불안. 아이에게 전가됨.",
        kidPsych: "전체를 정리하라는 말은 너무 막막함. 작은 단위로 주면 시작할 수 있음.",
      },
    ]
  },
  // WEEK 2
  {
    week: 2, theme: "감정 이름 붙여주기",
    days: [
      {
        day: "월", title: "울음이 멈추지 않을 때",
        before: "뚝! 그만 울어. 별거 아니잖아.",
        after: "많이 속상했구나. 울어도 괜찮아, 엄마 여기 있어.",
        momPsych: "아이의 울음이 내 무능함처럼 느껴짐. 빨리 멈춰야 한다는 압박.",
        kidPsych: "감정을 멈추라는 말은 '네 감정은 틀렸어'로 들림. 더 크게 울거나 억누름.",
      },
      {
        day: "화", title: "친구 문제로 속상할 때",
        before: "네가 먼저 잘못한 거 아니야? 너도 생각해봐.",
        after: "그 친구가 그랬구나. 얼마나 속상했어?",
        momPsych: "아이 편을 들면 편파적인 엄마가 되는 것 같은 불안. 균형 잡으려다 공감 놓침.",
        kidPsych: "가장 필요한 건 내 편이 있다는 느낌. 해결책보다 공감이 먼저.",
      },
      {
        day: "수", title: "무서워할 때",
        before: "그게 뭐가 무서워, 겁쟁이야?",
        after: "무서운 마음이 드는구나. 어떤 게 제일 무서워?",
        momPsych: "아이의 두려움이 나약함처럼 보여 강하게 키우려는 본능적 반응.",
        kidPsych: "무서움을 놀림받으면 감추게 됨. 이후 더 큰 두려움도 혼자 삼킴.",
      },
      {
        day: "목", title: "화를 낼 때",
        before: "왜 소리를 질러! 그렇게 하면 안 되잖아.",
        after: "많이 화가 났구나. 화가 나면 말로 해줘. '나 화났어'라고.",
        momPsych: "소리 지르는 아이 = 버릇없는 아이 = 내가 잘못 키운 것. 방어적이 됨.",
        kidPsych: "화를 표현할 언어가 없으면 몸으로 표현함. 말로 하는 법을 가르쳐야 함.",
      },
      {
        day: "금", title: "기분이 안 좋아 보일 때",
        before: "왜 그래, 표정 좀 펴. 기분 나쁘게.",
        after: "오늘 뭔가 힘든 일 있었어? 얘기해줘도 되고, 안 해도 돼.",
        momPsych: "아이의 어두운 표정이 나에 대한 불만처럼 느껴져 방어적이 됨.",
        kidPsych: "억지로 웃으라는 말은 감정을 숨기는 훈련. 말할 공간을 열어주는 게 핵심.",
      },
    ]
  },
  // WEEK 3
  {
    week: 3, theme: "비교하지 않기",
    days: [
      {
        day: "월", title: "성적이 낮을 때",
        before: "옆집 OO는 100점 맞았대. 너는 왜 이래?",
        after: "지난번보다 이 부분은 나아졌네. 어디가 어려웠어?",
        momPsych: "비교는 동기부여가 된다는 오래된 믿음. 사실은 내 불안을 아이에게 투사.",
        kidPsych: "비교는 '나는 부족해'라는 자기 인식을 심음. 노력보다 포기를 선택하게 됨.",
      },
      {
        day: "화", title: "느릴 때",
        before: "왜 이렇게 느려? 빨리빨리 좀 해.",
        after: "조금 시간이 더 걸리는구나. 뭐가 어려워?",
        momPsych: "내 스케줄 압박이 아이에게 투사됨. 느림 = 게으름이라는 등식.",
        kidPsych: "빨리빨리는 실수를 유발하고 자신감을 깎음. 자기 속도를 존중받아야 발전함.",
      },
      {
        day: "수", title: "운동이나 예체능이 뒤처질 때",
        before: "왜 저 애는 잘하는데 넌 못해?",
        after: "오늘 이건 잘했는데? 연습하다 보면 늘 거야.",
        momPsych: "아이의 능력이 내 체면이나 유전과 연결된 느낌. 불안이 비교로 나옴.",
        kidPsych: "잘하는 것에 집중받으면 못하는 것도 시도하게 됨. 비교는 시도 자체를 막음.",
      },
      {
        day: "목", title: "형제와 비교될 때",
        before: "오빠/언니는 안 그러는데, 너는 왜 그래?",
        after: "너랑 오빠는 달라. 너는 네 방식이 있어.",
        momPsych: "형제 중 한 명이 기준이 돼버리는 무의식적 패턴. 공평하려다 상처를 줌.",
        kidPsych: "형제 비교는 형제 사이 경쟁과 적개심을 만듦. 각자 고유하다는 인식이 필요.",
      },
      {
        day: "금", title: "친구들보다 못한다고 느낄 때",
        before: "그럼 더 열심히 해야지. 노력을 안 하잖아.",
        after: "친구들이랑 비교되면 속상하지. 넌 어떤 부분을 더 하고 싶어?",
        momPsych: "해결책을 빨리 제시해야 좋은 엄마라는 압박. 공감 없는 솔루션은 상처.",
        kidPsych: "속상함을 먼저 받아줘야 다음 단계로 넘어갈 수 있음. 스스로 답을 찾게 도와야.",
      },
    ]
  },
  // WEEK 4
  {
    week: 4, theme: "부탁과 경계 설정",
    days: [
      {
        day: "월", title: "엄마 말을 무시할 때",
        before: "엄마 말 듣고 있어? 대답을 해!",
        after: "엄마가 말할 때 눈 보고 들어줬으면 해. 다시 한번 말해도 될까?",
        momPsych: "무시당하는 느낌 = 존재 부정. 권위를 세우려는 감정적 반응.",
        kidPsych: "딴 생각 중이었을 수도 있음. '눈 보고 듣기'라는 구체적 행동 요청이 훨씬 효과적.",
      },
      {
        day: "화", title: "약속을 안 지킬 때",
        before: "왜 또 약속을 어겨! 믿을 수가 없어.",
        after: "약속을 못 지켰네. 다음엔 어떻게 하면 지킬 수 있을까 같이 생각해보자.",
        momPsych: "반복되는 약속 불이행에 지침. 신뢰 붕괴 느낌으로 감정적 반응.",
        kidPsych: "비난보다 해결책 탐색이 책임감을 키움. 실수를 복구하는 경험이 중요.",
      },
      {
        day: "수", title: "위험한 행동을 할 때",
        before: "하지 말라고! 다치면 어떡해, 진짜!",
        after: "거기는 위험해. 여기서 해줘.",
        momPsych: "두려움이 분노로 튀어나옴. 아이가 다칠까봐 무서운 마음.",
        kidPsych: "안 된다는 말보다 대안을 주는 게 훨씬 수용하기 쉬움.",
      },
      {
        day: "목", title: "공공장소에서 떼를 쓸 때",
        before: "창피하게 왜 이래! 그만해, 사람들 다 봐.",
        after: "지금 많이 힘들구나. 잠깐 조용한 데 가서 얘기하자.",
        momPsych: "타인 시선 = 내 육아 평가. 창피함이 아이를 통제하려는 충동으로.",
        kidPsych: "'창피하다'는 말은 아이에게 수치심을 심음. 장소 이동으로 상황 전환이 효과적.",
      },
      {
        day: "금", title: "엄마가 지쳤을 때",
        before: "엄마 힘들어 죽겠어. 좀 조용히 해줄 수 없어?",
        after: "엄마가 지금 좀 쉬어야 해. 10분만 방에서 기다려줄 수 있어?",
        momPsych: "육체적·감정적 고갈 상태. 도움 요청을 못 배운 엄마들이 폭발로 표현.",
        kidPsych: "엄마의 한계를 솔직히 알려주는 게 오히려 안전감을 줌. 구체적 요청이 효과적.",
      },
    ]
  },
  // WEEK 5
  {
    week: 5, theme: "사랑의 언어로 말하기",
    days: [
      {
        day: "월", title: "잘했을 때 칭찬하기",
        before: "잘했어. (끝)",
        after: "오늘 포기하지 않고 끝까지 했네. 그게 제일 대단한 거야.",
        momPsych: "칭찬에 익숙하지 않은 엄마들은 짧게 끝냄. 구체적 칭찬이 낯설게 느껴짐.",
        kidPsych: "구체적 칭찬은 '내가 뭘 잘했는지'를 알게 해줌. 반복하고 싶은 행동이 됨.",
      },
      {
        day: "화", title: "아이가 관심을 원할 때",
        before: "나중에, 엄마 바빠.",
        after: "지금은 10분만 기다려줘. 그다음에 집중해서 들을게.",
        momPsych: "멀티태스킹 과부하 상태. 죄책감은 있지만 여유가 없음.",
        kidPsych: "막연한 '나중에'보다 구체적인 시간 약속이 기다릴 수 있게 해줌.",
      },
      {
        day: "수", title: "아이가 선물을 원할 때",
        before: "그걸 왜 사줘, 집에 있잖아.",
        after: "그게 갖고 싶구나. 생일 때 리스트에 넣어놓을까?",
        momPsych: "즉각 거절은 갈등 없애려는 효율적 반응처럼 느껴지지만 욕구 무시.",
        kidPsych: "욕구를 존중받는 경험이 중요. 대안을 제시하면 기다리는 법도 배움.",
      },
      {
        day: "목", title: "스킨십을 원할 때",
        before: "왜 이렇게 매달려, 좀 혼자 있어봐.",
        after: "엄마한테 오고 싶었구나. 이리 와.",
        momPsych: "신체 접촉이 피곤하게 느껴지는 소진 상태. 개인 공간 침해로 느껴짐.",
        kidPsych: "스킨십 욕구는 애착 신호. 거부당하면 다른 방식으로 관심을 끌려 함.",
      },
      {
        day: "금", title: "자기 전 대화",
        before: "빨리 자. 내일 일찍 일어나야 해.",
        after: "오늘 하루 어땠어? 제일 좋았던 거 하나만 얘기해봐.",
        momPsych: "자기 전 루틴을 빨리 끝내고 싶은 피로감. 대화 시간의 가치를 못 느낌.",
        kidPsych: "자기 전 대화는 하루를 정리하는 안전한 시간. 부모와의 연결감을 충전함.",
      },
    ]
  },
  // WEEK 6
  {
    week: 6, theme: "나 전달법 (I-Message)",
    days: [
      {
        day: "월", title: "늦게 들어올 때",
        before: "왜 이렇게 늦어! 연락은 왜 안 해?",
        after: "연락이 없으니까 엄마가 많이 걱정됐어. 다음엔 문자 한 통만 줘.",
        momPsych: "걱정이 분노로 전환. 비폭력 언어의 핵심 — 관찰·느낌·욕구·부탁.",
        kidPsych: "비난 대신 엄마의 감정을 들으면 죄책감보다 공감이 생김. 협력하고 싶어짐.",
      },
      {
        day: "화", title: "엄마 물건을 허락 없이 쓸 때",
        before: "내 거 왜 맘대로 써! 물어보고 써야지.",
        after: "엄마 물건 쓸 때는 먼저 물어봐 줬으면 해. 그러면 엄마가 훨씬 기분이 좋아.",
        momPsych: "소유권 침해 = 경계 무시로 느껴짐. 규칙 설명보다 감정이 먼저 튀어나옴.",
        kidPsych: "부탁 형식으로 말하면 규칙이 아닌 관계로 받아들임. 훨씬 협력적이 됨.",
      },
      {
        day: "수", title: "형제에게 못되게 굴 때",
        before: "왜 동생한테 그래! 나쁜 아이야.",
        after: "동생이 울고 있어. 엄마는 그게 속상해. 어떻게 된 거야?",
        momPsych: "빠른 판단으로 갈등 종료 욕구. '나쁜 아이'라는 낙인은 의도치 않은 결과.",
        kidPsych: "'나쁜 아이'는 정체성 공격. 행동에 대한 피드백과 정체성 공격은 완전히 다름.",
      },
      {
        day: "목", title: "엄마 말에 반박할 때",
        before: "엄마한테 말대답이야? 어디서 배운 거야!",
        after: "네 생각이 다를 수 있어. 근데 말하는 방식은 조금 다르게 해줘.",
        momPsych: "반박 = 권위 도전으로 느껴짐. 자기 의견이 있는 아이를 무례하다고 오해.",
        kidPsych: "의견 자체는 존중받고 표현 방식만 교정받으면 자존감과 예의 둘 다 자람.",
      },
      {
        day: "금", title: "엄마가 실수했을 때",
        before: "(그냥 넘어감, 혹은 변명)",
        after: "아까 엄마가 화를 너무 많이 냈어. 미안해.",
        momPsych: "사과가 약함처럼 느껴지는 엄마들. 하지만 사과는 관계를 회복하는 가장 강한 도구.",
        kidPsych: "부모의 사과는 '감정 조절은 배우는 것'이라는 모델이 됨. 아이도 사과할 줄 알게 됨.",
      },
    ]
  },
  // WEEK 7
  {
    week: 7, theme: "자율성 키우기",
    days: [
      {
        day: "월", title: "선택권 주기",
        before: "이거 입어. 빨리.",
        after: "오늘 이거랑 이거 중에 뭐 입을 거야?",
        momPsych: "시간 압박 속 효율 추구. 선택지 제공이 오히려 빠를 수 있다는 걸 모름.",
        kidPsych: "선택권은 자율성 욕구를 충족시킴. 저항이 줄고 협력이 늘어남.",
      },
      {
        day: "화", title: "스스로 하려 할 때",
        before: "그거 못 해. 엄마가 해줄게.",
        after: "해보고 싶구나. 한번 해봐. 어려우면 도와줄게.",
        momPsych: "빨리 해결하려는 엄마 본능. 실수를 못 보는 완벽주의.",
        kidPsych: "스스로 할 기회를 빼앗기면 '나는 못 해'라는 믿음이 생김.",
      },
      {
        day: "수", title: "결정을 못 할 때",
        before: "빨리 정해! 왜 이렇게 결정을 못 해.",
        after: "어떤 게 더 좋을 것 같아? 장단점 같이 생각해볼까?",
        momPsych: "결정 지연이 우유부단함으로 보여 답답함. 기다리는 능력이 필요.",
        kidPsych: "결정 연습이 곧 삶의 기술. 급하게 몰아붙이면 타인에게 결정을 맡기게 됨.",
      },
      {
        day: "목", title: "실수했을 때",
        before: "봐봐, 엄마가 하지 말랬잖아.",
        after: "어떻게 된 거야? 다음엔 어떻게 하면 좋을 것 같아?",
        momPsych: "'내가 맞았다'는 확인 욕구. 하지만 이 말은 관계를 닫음.",
        kidPsych: "실수 후 비난이 오면 숨기게 됨. 함께 해결책을 찾으면 책임감이 자람.",
      },
      {
        day: "금", title: "포기하려 할 때",
        before: "끝까지 해야지. 중간에 그만두면 안 돼.",
        after: "많이 힘들구나. 어디가 제일 힘들어?",
        momPsych: "끈기가 미덕이라는 믿음. 아이의 한계 신호를 읽지 못함.",
        kidPsych: "힘든 이유를 들어주면 스스로 계속할지 결정함. 강요된 끈기는 트라우마가 됨.",
      },
    ]
  },
  // WEEK 8
  {
    week: 8, theme: "회복과 연결",
    days: [
      {
        day: "월", title: "아이가 엄마를 필요로 할 때",
        before: "엄마도 힘들어. 너만 힘든 거 아니야.",
        after: "많이 힘들었구나. 엄마 여기 있어.",
        momPsych: "내 힘듦을 인정받고 싶은 욕구가 아이보다 앞서는 순간. 공감을 경쟁하게 됨.",
        kidPsych: "이 말 한마디가 '내가 안전하다'는 신호. 아이의 회복 속도가 달라짐.",
      },
      {
        day: "화", title: "관계가 틀어졌을 때",
        before: "(서로 화난 채 지냄)",
        after: "아까 우리 사이 좀 어색했지. 괜찮아?",
        momPsych: "먼저 화해를 시도하는 것이 어른의 역할이라는 것을 자주 잊음.",
        kidPsych: "먼저 다가오는 어른이 있다는 경험이 아이의 관계 패턴을 형성함.",
      },
      {
        day: "수", title: "아이가 성장했을 때",
        before: "(아무 말 없이 지나침)",
        after: "네가 이렇게 크고 있구나. 엄마는 네가 정말 자랑스러워.",
        momPsych: "성장을 당연하게 여기거나 표현이 어색한 엄마들. 말하지 않으면 전달이 안 됨.",
        kidPsych: "구체적으로 인정받는 경험이 자존감의 뿌리가 됨.",
      },
      {
        day: "목", title: "엄마 자신에게",
        before: "나는 왜 이렇게 못하는 엄마일까.",
        after: "오늘도 최선을 다했어. 충분히 잘하고 있어.",
        momPsych: "자기 비판이 습관이 된 엄마들. 자신에게 살리는말을 하는 연습이 필요.",
        kidPsych: "엄마의 자기 존중이 아이에게 그대로 전달됨. 엄마가 먼저 회복해야 함.",
      },
      {
        day: "금", title: "8주를 마치며",
        before: "난 아직도 멀었어.",
        after: "나는 8주 동안 살리는말을 연습했다. 그것만으로도 충분하다.",
        momPsych: "변화가 느릴 때 포기하고 싶은 마음. 작은 변화를 보는 훈련이 필요.",
        kidPsych: "엄마가 변하는 모습을 아이는 다 보고 있음. 말 한 마디가 가정의 온도를 바꿈.",
      },
    ]
  },
];

const weekColors = [
  { bg: "#FFF0F3", accent: "#E8758A", light: "#FFDDE3" },
  { bg: "#FFF8F0", accent: "#E89B4A", light: "#FFE8C8" },
  { bg: "#F0FFF4", accent: "#4CAF7D", light: "#C8F0D8" },
  { bg: "#F0F4FF", accent: "#5B7FE8", light: "#C8D8FF" },
  { bg: "#FDF0FF", accent: "#9B59B6", light: "#ECC8FF" },
  { bg: "#F0FFFE", accent: "#2BBDB0", light: "#C8F0EE" },
  { bg: "#FFFBF0", accent: "#D4AC0D", light: "#FFF0C0" },
  { bg: "#FFF0F0", accent: "#C0392B", light: "#FFD0D0" },
];

export default function SalineumalCurriculum() {
  const [activeWeek, setActiveWeek] = useState(0);
  const [checkedItems, setCheckedItems] = useState({});
  const [expandedDay, setExpandedDay] = useState(null);

  const toggleCheck = (key) => {
    setCheckedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleDay = (key) => {
    setExpandedDay(prev => prev === key ? null : key);
  };

  const week = curriculum[activeWeek];
  const color = weekColors[activeWeek];

  const totalItems = curriculum.reduce((acc, w) => acc + w.days.length, 0);
  const checkedCount = Object.values(checkedItems).filter(Boolean).length;
  const progress = Math.round((checkedCount / totalItems) * 100);

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#FAFAF8",
      fontFamily: "'Noto Sans KR', 'Apple SD Gothic Neo', sans-serif",
      color: "#1A1A1A",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1A1A2E 0%, #2D2D4E 100%)",
        padding: "32px 24px 24px",
        color: "white",
      }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <div style={{ fontSize: 11, letterSpacing: 3, color: "#AAA8CC", marginBottom: 8, fontWeight: 600 }}>
            RE:BON 살리는말 연구소
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 800, margin: "0 0 4px", lineHeight: 1.3 }}>
            살리는말 8주 프로그램
          </h1>
          <p style={{ fontSize: 13, color: "#AAA8CC", margin: "0 0 20px" }}>
            월화수목금 × 8주 = 40개 살리는말 훈련
          </p>

          {/* Progress */}
          <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 12, padding: "12px 16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 12, color: "#CCC" }}>
              <span>전체 진도</span>
              <span style={{ color: "white", fontWeight: 700 }}>{checkedCount} / {totalItems} 완료 ({progress}%)</span>
            </div>
            <div style={{ height: 6, background: "rgba(255,255,255,0.15)", borderRadius: 3, overflow: "hidden" }}>
              <div style={{
                height: "100%",
                width: `${progress}%`,
                background: "linear-gradient(90deg, #FF7BAC, #FFB347)",
                borderRadius: 3,
                transition: "width 0.5s ease",
              }} />
            </div>
          </div>
        </div>
      </div>

      {/* Week Tabs */}
      <div style={{
        background: "white",
        borderBottom: "1px solid #EBEBEB",
        overflowX: "auto",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}>
        <div style={{ display: "flex", padding: "0 24px", maxWidth: 680, margin: "0 auto" }}>
          {curriculum.map((w, i) => {
            const wColor = weekColors[i];
            const wChecked = w.days.filter((_, di) => checkedItems[`${i}-${di}`]).length;
            const isActive = activeWeek === i;
            return (
              <button
                key={i}
                onClick={() => { setActiveWeek(i); setExpandedDay(null); }}
                style={{
                  flex: "0 0 auto",
                  padding: "12px 14px",
                  border: "none",
                  background: "none",
                  cursor: "pointer",
                  borderBottom: isActive ? `3px solid ${wColor.accent}` : "3px solid transparent",
                  color: isActive ? wColor.accent : "#888",
                  fontWeight: isActive ? 800 : 500,
                  fontSize: 13,
                  transition: "all 0.2s",
                  whiteSpace: "nowrap",
                }}
              >
                {i + 1}주<br />
                <span style={{ fontSize: 10, fontWeight: 400 }}>{wChecked}/5</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "20px 16px 48px" }}>

        {/* Week Header */}
        <div style={{
          background: color.bg,
          borderRadius: 16,
          padding: "20px 20px 16px",
          marginBottom: 16,
          borderLeft: `4px solid ${color.accent}`,
        }}>
          <div style={{ fontSize: 11, color: color.accent, fontWeight: 700, letterSpacing: 2, marginBottom: 4 }}>
            WEEK {week.week}
          </div>
          <div style={{ fontSize: 20, fontWeight: 800, color: "#1A1A1A" }}>
            {week.theme}
          </div>
        </div>

        {/* Day Cards */}
        {week.days.map((day, di) => {
          const key = `${activeWeek}-${di}`;
          const isChecked = !!checkedItems[key];
          const isExpanded = expandedDay === key;

          return (
            <div key={di} style={{
              background: "white",
              borderRadius: 16,
              marginBottom: 12,
              overflow: "hidden",
              border: isChecked ? `1.5px solid ${color.accent}` : "1.5px solid #EBEBEB",
              transition: "all 0.2s",
              opacity: isChecked ? 0.75 : 1,
            }}>
              {/* Card Header */}
              <div
                onClick={() => toggleDay(key)}
                style={{
                  padding: "16px 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  cursor: "pointer",
                }}
              >
                {/* Day Badge */}
                <div style={{
                  width: 36, height: 36,
                  borderRadius: "50%",
                  background: color.light,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, fontWeight: 800, color: color.accent,
                  flexShrink: 0,
                }}>
                  {day.day}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#1A1A1A" }}>{day.title}</div>
                  <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>
                    탭해서 {isExpanded ? "접기" : "펼치기"}
                  </div>
                </div>

                {/* Check Button */}
                <button
                  onClick={(e) => { e.stopPropagation(); toggleCheck(key); }}
                  style={{
                    width: 28, height: 28,
                    borderRadius: "50%",
                    border: isChecked ? "none" : `2px solid ${color.accent}`,
                    background: isChecked ? color.accent : "white",
                    cursor: "pointer",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                    fontSize: 14,
                    transition: "all 0.2s",
                  }}
                >
                  {isChecked ? "✓" : ""}
                </button>
              </div>

              {/* Expanded Content */}
              {isExpanded && (
                <div style={{ borderTop: "1px solid #F0F0F0" }}>
                  {/* Before / After */}
                  <div style={{ padding: "16px 20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <div style={{ background: "#FFF5F5", borderRadius: 12, padding: 14 }}>
                      <div style={{ fontSize: 10, fontWeight: 700, color: "#E74C4C", letterSpacing: 1, marginBottom: 8 }}>
                        ✗ 습관적으로 하는 말
                      </div>
                      <div style={{ fontSize: 13, color: "#333", lineHeight: 1.6 }}>
                        "{day.before}"
                      </div>
                    </div>
                    <div style={{ background: "#F0FFF5", borderRadius: 12, padding: 14 }}>
                      <div style={{ fontSize: 10, fontWeight: 700, color: "#27AE60", letterSpacing: 1, marginBottom: 8 }}>
                        ✓ 살리는말
                      </div>
                      <div style={{ fontSize: 13, color: "#333", lineHeight: 1.6 }}>
                        "{day.after}"
                      </div>
                    </div>
                  </div>

                  {/* Psychology */}
                  <div style={{ padding: "0 20px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
                    <div style={{ background: "#F8F4FF", borderRadius: 12, padding: 14 }}>
                      <div style={{ fontSize: 10, fontWeight: 700, color: "#8E44AD", letterSpacing: 1, marginBottom: 6 }}>
                        💜 엄마의 심리
                      </div>
                      <div style={{ fontSize: 12, color: "#444", lineHeight: 1.7 }}>
                        {day.momPsych}
                      </div>
                    </div>
                    <div style={{ background: "#F0F8FF", borderRadius: 12, padding: 14 }}>
                      <div style={{ fontSize: 10, fontWeight: 700, color: "#2980B9", letterSpacing: 1, marginBottom: 6 }}>
                        💙 아이의 심리
                      </div>
                      <div style={{ fontSize: 12, color: "#444", lineHeight: 1.7 }}>
                        {day.kidPsych}
                      </div>
                    </div>
                  </div>

                  {/* Check Button Full */}
                  <div style={{ padding: "0 20px 16px" }}>
                    <button
                      onClick={() => toggleCheck(key)}
                      style={{
                        width: "100%",
                        padding: "12px",
                        borderRadius: 12,
                        border: "none",
                        background: isChecked ? "#F0F0F0" : `linear-gradient(135deg, ${color.accent}, ${color.light})`,
                        color: isChecked ? "#888" : "white",
                        fontWeight: 700,
                        fontSize: 14,
                        cursor: "pointer",
                        transition: "all 0.2s",
                      }}
                    >
                      {isChecked ? "✓ 오늘 완료됨" : "오늘 연습했어요 ✓"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
