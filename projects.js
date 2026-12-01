/*
 * ✏️ 포트폴리오 내용은 전부 이 파일에 있어요.
 * 새 프로젝트를 만들면 맨 아래 "복사용 틀"을 복사해서 PROJECTS 목록 맨 위에 붙여 넣고 칸만 채우면 됩니다.
 * 화면(index.html, app.js, style.css)은 고칠 필요가 없어요. 순서는 date(시작일)가 최근인 것부터 자동 정렬돼요.
 */

const PROFILE = {
  name: '김정호',
  about: '한국교통대학교 행정정보학과 3학년',
  headline: 'AI에게 일을 맡기되,\n지어내지 못하게 설계합니다.',
  intro:
    '한 학기 동안 바이브코딩으로 만든 것들을 모았어요. 프로젝트마다 왜 만들었는지, 어디서 막혔는지, AI와 어떻게 풀었는지를 적었습니다. 모든 데모는 지금 눌러서 써 볼 수 있어요.',
  github: 'https://github.com/jeonghossi',
};

// 여러 프로젝트에서 되풀이된 나만의 원칙 (projects 의 id 로 근거 프로젝트를 연결)
const PRINCIPLES = [
  {
    icon: '🧮',
    title: '숫자·사실은 코드가, 말은 AI가',
    text: '가게 가격, 일정 날짜, 오늘 쓸 수 있는 돈은 코드와 데이터가 정하고 AI는 그 결과를 설명만 하게 했어요. 작은 모델도 틀린 숫자를 말하지 않게 됩니다.',
    from: ['knut', 'secretary', 'chaenggim'],
  },
  {
    icon: '🙅',
    title: '모르면 "모른다"고 말하게',
    text: '빈칸은 "확인 안 됨"으로, 모르는 항목은 "모름"으로 적어 두니 AI가 지어내지 않고 정직하게 답했어요. 키가 없으면 가짜 데이터 대신 "연결 안 됨"을 보여 줍니다.',
    from: ['introbot', 'knut', 'chaenggim'],
  },
  {
    icon: '📱',
    title: '눌러 볼 수 있어야 끝',
    text: '서버가 없는 GitHub Pages에서도 돌아가는 "보기 전용판"을 따로 만들고, 휴대폰으로 열어 확인한 뒤에 끝냈어요.',
    from: ['knut', 'matching', 'exams'],
  },
  {
    icon: '🔒',
    title: '편한 것보다 안전한 것',
    text: 'API 키는 금고(Secrets·서버)에만 두고, 내 PC를 여는 기능은 꼭 필요한 주소만 열거나 아예 꺼 두었어요.',
    from: ['secretary', 'matching', 'chaenggim'],
  },
];

const CATEGORIES = {
  web: '웹 서비스',
  ai: 'AI 활용',
  team: '팀 프로젝트',
  exam: '실기 시험',
  prompt: '프롬프트 설계',
};

const PROJECTS = [
  {
    id: 'chaenggim',
    title: '챙김 — 자취생 AI 생활비서',
    emoji: '🏠',
    date: '2026-11-18',
    period: '2026.11.18 ~ 11.25',
    categories: ['web', 'ai'],
    oneLine: '"오늘 쓸 수 있는 돈"을 매일 알려 주고, 장보기·알바·청년 지원까지 한 앱에서 끝내는 설치형 웹앱',
    cover: 'images/chaenggim-home.png',
    coverTall: true,
    images: [
      { src: 'images/chaenggim-home.png', caption: '홈: 오늘 쓸 수 있는 돈과 곧 결제될 구독' },
      { src: 'images/chaenggim-shop.png', caption: 'AI 장보기 계획: 가격은 AI가 아니라 내가 적음' },
    ],
    links: [
      { label: '앱 열기 (비밀번호 잠금)', url: 'https://chaenggim-pi.vercel.app', kind: 'demo' },
    ],
    tech: ['Next.js 16', 'TypeScript', 'PWA', 'Gemini API', '온통청년 API', 'Vercel', 'Vitest'],
    why:
      '자취를 하다 보니 학교 공지, 정부24, 구청, 관리사무소, 알바 급여가 전부 따로 있어서 마감과 혜택을 자주 놓쳤어요. 창업프로젝트 과제의 조건도 "내가 겪은 생활 불편에서 이유를 찾을 것"이었습니다.',
    problem:
      '알림만 보내는 앱은 결국 무시당해요. 매일 들어올 이유가 있어야 했고, 자취생이 매일 하는 고민은 "돈"과 "밥"이었어요. 그래서 "오늘 쓸 수 있는 돈"을 입구로 삼고 행정 할 일은 그때 같이 보이게 했습니다. (예: 청년월세 지원은 "상시화"라는 말 때문에 연중 접수로 오해하기 쉽지만 실제로는 정해진 기간에만 받아요.)',
    steps: [
      {
        title: '한 파일짜리 프로토타입 → 실제 앱',
        ask: '기획 내용을 CLAUDE.md에 다 적어 두고 "이걸 읽고 지금 상태를 요약해 줘"로 매 작업을 시작',
        result: '프로토타입(HTML 한 장 + 31일 시뮬레이션)을 Next.js 앱으로 옮기고, 예산 계산은 화면과 분리해 테스트를 붙임',
      },
      {
        title: '"가짜 데이터는 앱에 넣지 말자"',
        ask: '시뮬레이션용 예시 상품·정책이 실제 정보처럼 보이는 게 문제라고 판단',
        result: '예시 데이터를 전부 지우고, 내가 입력한 값과 실제 API 값만 보이게. 키가 없으면 "연결 안 됨 + 받는 방법"을 보여 줌',
      },
      {
        title: '네이버 쇼핑 API가 종료됨',
        ask: '상품 자동 검색이 불가능해진 상황에서 장보기 기능을 어떻게 살릴지 AI와 대안 비교',
        result: '"AI 장보기 계획"으로 전환: 코드가 이번 주 예산 계산 → AI는 살 목록·메뉴만(가격은 절대 안 씀) → 쇼핑몰 링크 → 실제 가격은 내가 적고 "샀어요"',
      },
      {
        title: '제미나이 무료 한도가 하루 만에 소진',
        ask: '테스트 중 AI가 갑자기 응답하지 않는 원인을 찾아 달라고 요청',
        result: '모델마다 하루 한도가 따로라는 걸 확인 → 주 모델이 막히면 가벼운 예비 모델로 자동 전환',
      },
      {
        title: '지출을 매번 손으로 적기 귀찮다',
        ask: '결제 문자를 붙여넣거나 영수증 사진만 찍으면 기록되게 해 달라고 요청',
        result: '결제 문자는 규칙으로 먼저 읽고(AI 안 씀), 못 읽을 때만 AI. 바로 저장하지 않고 "이렇게 읽었어요" 확인 화면을 거침',
      },
    ],
    results: [
      '실제 배포된 설치형 웹앱 (휴대폰 홈 화면에 추가 가능)',
      '계산 로직 테스트 101개 통과',
      '온통청년 청년정책 약 4,000건을 나이·지역으로 걸러 실시간 표시 + AI 3줄 요약',
      '월세·구독 결제 전 알림을 "내 하루 예산 2.9일치예요"처럼 바꿔서 말해 줌',
    ],
    learned:
      'API가 갑자기 없어지거나 무료 한도가 바닥나는 건 흔한 일이었어요. 기능을 포기하지 않고 "코드가 할 일 / AI가 할 일 / 사람이 할 일"을 다시 나누면 대부분 살릴 수 있다는 걸 배웠습니다.',
  },

  {
    id: 'secretary',
    title: 'AI 비서 — 일정 카톡 알림',
    emoji: '🤖',
    date: '2026-11-11',
    period: '2026.11.11 ~ 지금도 매일 작동 중',
    categories: ['ai'],
    oneLine: '구글 캘린더 일정을 매일 아침 읽어서, 준비물 팁과 함께 카카오톡으로 알려 주는 자동 비서',
    cover: 'images/secretary.png',
    coverTall: true,
    images: [{ src: 'images/secretary.png', caption: '실제로 받은 카톡 알림 (D-20)' }],
    links: [{ label: 'GitHub 코드', url: 'https://github.com/jeonghossi/ai-secretary', kind: 'code' }],
    tech: ['Python', 'GitHub Actions', 'Gemini API', '카카오톡 메시지 API', 'Google Calendar (iCal)'],
    why:
      '12월 1일에 청주에서 수렵면허 교육이 있었는데, 이런 한 번뿐인 일정은 캘린더에 적어 두고도 깜빡하기 쉬웠어요. 앱 알림은 잘 안 보지만 카톡은 꼭 보니까요.',
    problem:
      '컴퓨터를 꺼 둬도 정해진 시간에 돌아가야 하고, 같은 알림이 두 번 오면 안 되며, API 키가 공개 저장소에 노출되면 안 됐어요.',
    steps: [
      {
        title: '컴퓨터 없이 매일 실행',
        ask: 'GitHub Actions로 아침마다 일정을 확인해서 카톡으로 보내 달라고 요청',
        result: '한국 시간 아침에 30분마다 실행, 8시 이후 하루 한 번만. 보낸 기록(sent_log.json)으로 중복 방지',
      },
      {
        title: '카카오 설정에서 막힘 (KOE010 오류)',
        ask: '오류 화면 주소를 그대로 복사해 보여 주며 원인을 물어봄',
        result: '새 카카오 콘솔은 Client Secret이 필수라는 걸 찾아 해결, 토큰 갱신까지 자동화',
      },
      {
        title: 'AI가 날짜를 틀리면 안 된다',
        ask: 'Gemini에게 알림 문장을 맡기되 틀릴 수 있는 부분을 줄여 달라고 요청',
        result: '날짜·D-day는 코드가 직접 적고, AI는 준비물·팁 3줄만 덧붙임',
      },
      {
        title: 'JSON 파일로 일정 넣기가 불편',
        ask: '폰에서 그냥 구글 캘린더에 넣으면 되게 바꿔 달라고 요청',
        result: '캘린더 비공개 주소를 금고(Secrets)에 넣고 자동으로 읽음. 설명에 "알림: 3,0"이라고 쓰면 알림 날짜도 바뀜',
      },
    ],
    results: [
      '실제로 D-20 · D-7 · D-1 · 당일 알림을 받았고, 지금도 매일 작동 중',
      '카톡 알림을 누르면 구글 캘린더의 그 날짜로 바로 이동',
      '키·토큰·캘린더 주소는 전부 GitHub Secrets에 있어서 저장소가 공개여도 안전',
    ],
    learned:
      '처음엔 카카오 설정이 가장 어려웠는데, 오류 화면을 있는 그대로 AI에게 보여 주는 게 제일 빨리 푸는 방법이었어요.',
  },

  {
    id: 'exams',
    title: '바이브코딩 실기 — 강의실 예약 · 도서관 대출',
    emoji: '📝',
    date: '2026-10-27',
    period: '2026.10.27 ~ 10.28',
    categories: ['exam'],
    oneLine: '문제지의 규칙을 그대로 지키는 solution.py를 만들고, 그 파일을 휴대폰 웹에서 직접 돌려 보는 실기 시험',
    cover: 'images/room.png',
    images: [
      { src: 'images/room.png', caption: '강의실 예약 시스템 웹페이지' },
      { src: 'images/library.png', caption: '도서관 대출 시스템 웹페이지' },
    ],
    links: [
      { label: '강의실 예약 열기', url: 'https://jeonghossi.github.io/room-booking-exam/', kind: 'demo' },
      { label: '도서관 대출 열기', url: 'https://jeonghossi.github.io/library-loan-exam/', kind: 'demo' },
    ],
    tech: ['Python', 'Pyodide (브라우저에서 Python 실행)', 'GitHub Pages'],
    why: '중간고사 실기: 문제지(PROBLEM.md)를 읽고 클래스를 완성한 뒤 웹페이지로 배포해 링크를 제출하는 시험이었어요.',
    problem:
      '규칙(예약은 최대 3시간, 한 사람 하루 2번까지 등) 말고도 숨은 예외가 많았어요. 그리고 웹페이지에 규칙을 따로 다시 짜면 solution.py와 결과가 달라질 위험이 있었습니다.',
    steps: [
      {
        title: '숨은 예외 찾기',
        ask: '문제지의 규칙을 번호로 정리하고 "이상한 입력"을 먼저 떠올려 달라고 요청',
        result: '파이썬에서 True/False가 숫자로 취급되는 함정을 발견 → 따로 거름. 리스트 같은 엉뚱한 값도 오류 없이 False',
      },
      {
        title: '웹과 코드가 어긋나지 않게',
        ask: '웹에 규칙을 다시 쓰지 말고 solution.py를 그대로 쓰게 해 달라고 요청',
        result: 'Pyodide로 브라우저가 solution.py를 직접 불러와 실행 → 채점 코드와 웹 결과가 항상 같음',
      },
      {
        title: '휴대폰에서 확인하다 찾은 문제',
        ask: '폰으로 열어 보니 결과가 안 보이는 것 같아 고쳐 달라고 요청',
        result: '"불러오는 중" 표시, 결과로 자동 스크롤, 오류 안내 추가. 도서관은 대출 정지 기간 계산 버그도 수정',
      },
    ],
    results: [
      '샘플 검사 전부 통과, 휴대폰에서 확인표대로 동작',
      '두 시험 모두 GitHub Pages로 배포해 지금도 열어 볼 수 있음',
    ],
    learned: '시험처럼 정답이 있는 문제일수록 "규칙을 한 곳에만 둔다"는 원칙이 실수를 크게 줄여 줬어요.',
  },

  {
    id: 'knut',
    title: '교통대 어디 갈까 — 학생 추천 맛집·꿀팁 사이트',
    emoji: '📍',
    date: '2026-10-06',
    period: '2026.10.06 ~ 11.17 (데이터 정리 → 사이트 → 계속 개선)',
    categories: ['web', 'ai'],
    oneLine: '학생 21명이 낸 정보 442개를 AI가 쓰기 좋은 표로 정리하고, 그걸로 만든 지도·추천·AI 도우미 사이트',
    cover: 'images/knut.png',
    images: [
      { src: 'images/knut.png', caption: '홈: 오늘의 추천, 인기 TOP, 분류별 게시판' },
      { src: 'images/knut-map.png', caption: '맛집 카테고리와 지도 보기' },
    ],
    links: [
      { label: '사이트 열기', url: 'https://jeonghossi.github.io/gyotongdae-eodi-galkka/', kind: 'demo' },
      { label: 'GitHub 코드', url: 'https://github.com/jeonghossi/gyotongdae-eodi-galkka', kind: 'code' },
    ],
    tech: ['Node.js (패키지 없이)', 'Leaflet 지도', 'Ollama + EXAONE 3.5', 'GitHub Actions', 'Cloudflare 터널'],
    why:
      '수업에서 학생들이 각자 맛집·숨은장소·생활꿀팁을 모았는데, 그대로 두면 아무도 다시 보지 않는 파일이 될 것 같았어요. 실제로 교통대생이 쓸 수 있는 사이트로 만들고 싶었습니다.',
    problem:
      '원본은 사람마다 쓰는 방식이 달랐어요. "가격: 9천원대", "만원 정도", 아예 안 씀… 이러면 AI가 "만 원 이하 밥집"도 제대로 못 골랐고, 같은 가게가 11줄씩 중복돼 있었습니다.',
    steps: [
      {
        title: '1단계: AI가 쓰기 좋은 데이터로 정리',
        ask: '칸을 정하고 한 칸에는 한 가지만 넣자. 가격은 숫자로, 빈칸은 "확인 안 됨"으로',
        result: '맛집 149개 → 95곳, 같은 가게는 한 줄 + "추천 수". 추천 수 합계 = 원본 개수로 검증',
      },
      {
        title: '정리 전·후 비교',
        ask: '"교통대 근처에서 혼밥 되는 8천 원 이하 밥집은?"을 정리 전·후 데이터로 각각 물어봄',
        result: '정리 후에는 가격이 정확히 걸러지고 카페가 섞이지 않으며, "확실한 곳"과 "모르는 곳"이 나뉘어 나옴',
      },
      {
        title: 'AI 도우미가 없는 가게를 지어냄',
        ask: '작은 로컬 모델(2.4B)이 가게 이름·가격을 지어내는 걸 발견하고 막아 달라고 요청',
        result: '사실은 데이터 카드로 보여 주고, AI는 후보 번호 고르기와 공감 한 문장만 → 지어내기가 사라짐',
      },
      {
        title: '"어둡고 촌스럽다, 교통대스러움 빼자"',
        ask: '버건디·학교 상징 테마를 만들어 봤지만 직접 보고 아니라고 판단해 되돌림',
        result: '밝은 기본 테마 + 다크 모드 버튼, 이후 커뮤니티형 홈 화면(오늘의 추천·인기 TOP)으로 개편',
      },
      {
        title: 'GitHub Pages에선 서버가 안 돌아감',
        ask: '링크만 눌러도 써 볼 수 있게 해 달라고 요청',
        result: '보기 전용판을 자동 배포. 내 PC를 켰을 때만 실시간 채팅·AI를 터널로 열되, 필요한 4개 주소만 허용',
      },
    ],
    results: [
      '맛집 95곳 · 숨은장소 79곳 · 생활꿀팁, 학생 추천 442개',
      '지도 보기, 걸어서 몇 분, 공강 코스 짜 주기, 뭐 먹지 골라주기, 찜·공유·QR',
      '로컬 LLM AI 도우미, 실시간 익명 수다, 자유게시판, 관리자 페이지',
    ],
    learned:
      'AI 성능보다 데이터 정리가 먼저였어요. "확인 안 됨" 한 단어가 AI의 거짓말을 막는다는 게 이 학기 가장 큰 배움이었습니다.',
  },

  {
    id: 'matching',
    title: '소개팅 매칭 — 이유를 알려 주는 매칭 앱',
    emoji: '💘',
    date: '2026-10-14',
    period: '2026.10.14 ~ 11.04',
    categories: ['web', 'ai'],
    oneLine: '조건이 안 맞는 사람은 거르고, 공통점을 점수로 매겨 1:1 매칭하고, 왜 매칭됐는지까지 알려 주는 앱',
    cover: 'images/matching.png',
    images: [{ src: 'images/matching.png', caption: '추천 탭: 점수와 매칭 이유 태그' }],
    links: [
      { label: '데모 열기 (test1 / test1234)', url: 'https://jeonghossi.github.io/blind-date-matching/', kind: 'demo' },
      { label: 'GitHub 코드', url: 'https://github.com/jeonghossi/blind-date-matching', kind: 'code' },
    ],
    tech: ['Node.js (패키지 없이)', 'Server-Sent Events', 'scrypt 비밀번호 해시', 'Ollama + EXAONE 3.5'],
    why: '매칭 앱은 결과만 보여 주고 "왜 이 사람인지"는 알려 주지 않아요. 납득할 수 있는 매칭을 만들어 보고 싶었습니다.',
    problem:
      '절대 안 되는 조건(흡연, 종교 등)과 있으면 좋은 공통점은 무게가 달라요. 또 서버 없이도 누구나 체험할 수 있어야 했습니다.',
    steps: [
      {
        title: '거르기 → 점수 → 순위 → 1:1',
        ask: '조건이 안 맞으면 아예 빼고, 남은 사람은 공통점마다 점수를 주고 이유를 태그로 보여 달라고 요청',
        result: '"둘 다 비흡연", "ENFP×INFJ 찰떡" 같은 이유 태그와 "왜 89점일까?" 설명',
      },
      {
        title: '서버 없이 체험하기',
        ask: 'GitHub Pages에서도 돌아가게, 코드는 그대로 두고 서버 역할만 바꿔 달라고 요청',
        result: '브라우저 저장소가 서버를 대신하는 Pages 버전. 탭 두 개로 두 사람처럼 랜덤 매칭 테스트 가능',
      },
      {
        title: 'AI 의견 추가',
        ask: '규칙 점수 옆에 AI의 의견도 보고 싶다고 요청',
        result: '로컬 LLM이 한 명씩 보고 점수와 한마디. 규칙에서 걸러진 사람은 AI가 보지 않아 빨라짐',
      },
      {
        title: '해킹이 걱정돼서 공유 기능을 끔',
        ask: '내 PC의 AI를 인터넷에 여는 기능을 만들었지만, 보안이 불안하다고 판단',
        result: '공유 기능은 꺼 두고 관련 설정을 정리. 필요할 때만 켜도록',
      },
    ],
    results: [
      '계정 1개당 프로필 1개, 비밀번호는 해시로 저장',
      '추천 · 랜덤 매칭 · 익명 랜덤 미션, 실시간 연결',
      '테스트 코드 포함',
    ],
    learned: '만들 수 있다고 다 켜 둘 필요는 없었어요. 기능을 끄는 것도 설계라는 걸 배웠습니다.',
  },

  {
    id: 'balance',
    title: '밸런스 게임',
    emoji: '⚖️',
    date: '2026-10-07',
    period: '2026.10.07',
    categories: ['web'],
    oneLine: '둘 중 하나를 고르면 다른 사람들은 뭘 골랐는지 비율을 보여 주는 게임',
    cover: 'images/balance.png',
    images: [{ src: 'images/balance.png', caption: '문제 화면' }],
    links: [
      { label: '게임 하기', url: 'https://jeonghossi.github.io/balance-game/', kind: 'demo' },
      { label: 'GitHub 코드', url: 'https://github.com/jeonghossi/balance-game', kind: 'code' },
    ],
    tech: ['HTML/JS', 'Abacus 무료 카운터', 'GitHub Pages'],
    why: '처음으로 "다른 사람과 연결되는" 웹을 만들어 보고 싶었어요. 밸런스 게임은 남의 선택이 궁금해야 재밌으니까요.',
    problem: '서버 없이 여러 사람의 선택을 모아야 했고, 실수로 누른 선택이 그대로 집계되는 문제가 있었어요.',
    steps: [
      { title: '첫 버전', ask: '질문 두 개 중 고르는 기본 게임', result: '문제 수 정하기, 질문 직접 추가·관리' },
      {
        title: '실수로 누르면?',
        ask: '다음 버튼을 누르기 전까지는 바꿀 수 있게 해 달라고 요청',
        result: '선택은 "다음"을 누를 때 확정 → 바꿔도 한 표만 집계',
      },
      {
        title: '집계 저장소 바꾸기',
        ask: 'Firebase 설정 없이 가입 없이 쓸 수 있는 방법을 찾아 달라고 요청',
        result: '무료 카운터로 변경, 못 보낸 표는 저장해 뒀다 다시 전송',
      },
    ],
    results: ['하루 만에 첫 배포', '다른 사람들의 선택 비율이 실시간으로 쌓임'],
    learned: '처음 만든 웹 서비스. "만들고 → 써 보고 → 불편한 걸 다시 말하기"를 처음 반복해 본 프로젝트예요.',
  },

  {
    id: 'introbot',
    title: 'intro-bot — 나를 소개하는 로컬 LLM',
    emoji: '🧑‍💻',
    date: '2026-09-23',
    period: '2026.09.23 ~ 09.30',
    categories: ['ai', 'prompt'],
    oneLine: '인터넷 없이 내 노트북에서 돌아가는 자기소개 챗봇 (Ollama + EXAONE 3.5 2.4B)',
    cover: null,
    coverText: '>>> 김정호를 소개해줘\n>>> 키가 몇이야?\n"아직 알려주지 않으셔서\n 잘 모르겠어요"',
    images: [],
    links: [],
    localOnly: '내 PC에서 실행 (Ollama 필요) — 시연은 직접 보여 드릴 수 있어요',
    tech: ['Ollama', 'EXAONE 3.5 2.4B', 'Modelfile', 'Python'],
    why: '수업 첫 실습. AI 모델을 새로 학습시키지 않고도 "나에 대해 아는 AI"를 만들 수 있는지 궁금했어요.',
    problem: '작은 모델(2.4B)은 모르는 걸 물으면 그럴듯하게 지어냈어요. 키, 고향, 성격 같은 걸 마음대로 만들어 냈습니다.',
    steps: [
      {
        title: '정보 넣기',
        ask: 'Modelfile의 SYSTEM에 프로필과 답변 규칙을 넣음',
        result: '이름·학교·자격증·MBTI 같은 질문엔 정확히 답함',
      },
      {
        title: '지어내기 막기',
        ask: '모르는 항목을 아예 "모름"이라고 적고, 모범 질문-답변 예시를 함께 넣음',
        result: '키·고향·성격 등을 물으면 "아직 알려주지 않으셔서 잘 모르겠어요"',
      },
      {
        title: '창의성 낮추기',
        ask: 'temperature를 0.1로',
        result: '꾸밈말이 줄어듦. 다만 "어떤 사람이야?" 같은 넓은 질문엔 여전히 추측이 섞임',
      },
    ],
    results: ['인터넷 없이 6GB 노트북 GPU에서 동작', '정해진 질문엔 정확, 모르는 질문엔 "모른다"고 답함'],
    learned: '여기서 배운 "모르는 건 모른다고 적어 두기"가 이후 모든 프로젝트의 기본 원칙이 됐어요.',
  },
];

/* ─────────── 복사용 틀 (이 아래는 화면에 안 나와요) ───────────
  {
    id: 'my-new-project',            // 영어·숫자·- 만. 주소 #my-new-project 로 바로 열림
    title: '프로젝트 이름',
    emoji: '✨',
    date: '2027-01-01',              // 정렬용 시작일
    period: '2027.01.01 ~ 01.10',
    categories: ['web'],             // web / ai / team / exam / prompt 중 고르기 (CATEGORIES에 새로 추가해도 됨)
    oneLine: '한 줄 소개',
    cover: 'images/my-new-project.png',  // 없으면 null 로 두고 coverText 에 글자
    images: [{ src: 'images/my-new-project.png', caption: '화면 설명' }],
    links: [
      { label: '데모 열기', url: 'https://...', kind: 'demo' },
      { label: 'GitHub 코드', url: 'https://...', kind: 'code' },
    ],
    tech: ['사용한 기술'],
    why: '왜 만들었나',
    problem: '어떤 문제가 있었나',
    steps: [
      { title: '단계 이름', ask: '내가 AI에게 한 요청 / 내린 판단', result: '그래서 어떻게 됐나' },
    ],
    results: ['결과 1', '결과 2'],
    learned: '배운 점',
  },
*/
