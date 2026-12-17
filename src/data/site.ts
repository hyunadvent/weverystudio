/** 스튜디오 정보. 바뀌면 여기만 고친다. */
export const studio = {
  name: 'WEVERY',
  /** Threads 주소가 정해지면 넣는다. 비어 있으면 링크를 숨긴다. */
  threads: '',
  business: {
    name: '위베리 (WEVERY)',
    owner: 'Hayden',
    number: '786-13-02854',
  },
};

export type Step = { title: string; body: string };
export type Media = { src: string; poster: string; label: string; tall?: boolean; pixel?: boolean };
export type Shot = { src: string; alt: string; tall?: boolean; pixel?: boolean };

export type Project = {
  slug: string;
  kind: 'games' | 'side';
  name: string;
  /** 이름 옆에 붙는 부제 */
  subtitle?: string;
  /** 만드는 과정을 아직 공개하지 않으면 true */
  /** 상세 페이지를 흐리게 가리고 "만드는 중"만 알린다 */
  locked?: boolean;
  /** 한 줄 소개 */
  line: string;
  /** 첫 화면에 쓰는 짧은 글 */
  summary: string;
  status: string;
  link?: { href: string; label: string };
  icon?: string;
  hero: Media;
  more: Media[];
  /** 무엇을 하는지: 짧은 머리말과 설명 */
  features: { title: string; body: string }[];
  steps: Step[];
  stack: string[];
  shots: Shot[];
  /** 이름 이야기: word 는 낱말 조각(drop 은 흐리게, op 는 +/=), body 는 설명 */
  origin?: { word: { t?: string; op?: string; drop?: boolean; name?: boolean }[]; label: string; body: string };
  /** 휴대폰 세로 화면 예시 */
  mobile?: Shot[];
  note?: string;
};

export const projects: Project[] = [
  {
    slug: 'metelier',
    kind: 'games',
    name: '메틀리에',
    line: '3D 화실에서 붓으로 그림을 색칠하는 게임',
    origin: {
      word: [{ t: 'Me' }, { t: 'taverse', drop: true }, { op: '+' }, { t: 'A', drop: true }, { t: 'telier' }, { op: '=' }, { t: 'Metelier', name: true }],
      label: 'Metaverse 와 Atelier 를 합친 Metelier',
      body: '메틀리에는 처음에 메타버스(Metaverse) 속 아틀리에(Atelier)를 만들고 싶은 마음으로 기획했습니다. 두 낱말을 합쳐 이름을 지었습니다.',
    },
    summary:
      '칸을 하나씩 눌러 채우는 색칠이 아닙니다. 팔레트에서 색을 고르고 빈칸 위를 문지르면, 붓이 손을 따라오며 칸 안만 칠합니다. 다 칠한 그림은 내 화실과 전시관에 걸어 둘 수 있어요.',
    status: '베타 공개 중',
    link: { href: 'https://metelier.weverystudio.com/', label: '메틀리에 열기' },
    icon: '/media/metelier/icon.png',
    hero: { src: '/media/metelier/coloring.mp4', poster: '/media/metelier/coloring.jpg', label: '「별이 빛나는 밤」을 붓으로 칠하는 모습' },
    more: [
      { src: '/media/metelier/atelier.mp4', poster: '/media/metelier/atelier.jpg', label: '꾸민 화실을 둘러보는 모습' },
      { src: '/media/metelier/exhibit.mp4', poster: '/media/metelier/exhibit.jpg', label: '전시관에 걸린 그림 앞으로 걸어가는 모습' },
    ],
    features: [
      { title: '문지르면 칠해져요', body: '팔레트를 눌러 색을 바꾸고, 빈칸 어디든 문지르면 칠해집니다. 붓은 칠하는 손을 따라오고, 칸 밖으로 넘어가도 물감이 번지지 않아요.' },
      { title: '귀여운 그림부터 명화까지', body: '아기 고양이, 아기 범고래 같은 쉬운 그림부터 「별이 빛나는 밤」, 「가나가와 해변의 큰 파도」까지. 그림은 계속 늘어납니다.' },
      { title: '나는 어떤 화가?', body: '칠하는 빠르기와 순서, 물감 고르는 습관을 보고 16가지 화가 유형 가운데 하나를 알려 줍니다.' },
      { title: '내 화실 꾸미기', body: '그림을 완성하면 포인트가 쌓이고, 가구와 벽지, 옷, 새 붓을 삽니다. 완성한 그림은 액자에 넣어 벽에 겁니다.' },
      { title: '움직이는 그림', body: '숨결의 붓으로 끝까지 칠한 그림은 전시관에 걸면 그림 속이 움직입니다.' },
      { title: '설치 없이 브라우저에서', body: 'PC와 휴대폰 브라우저에서 바로 열립니다. 한국어, 영어, 일본어, 중국어로 즐길 수 있고 무료입니다.' },
    ],
    steps: [
      { title: '손맛부터 정했습니다', body: '색칠 게임은 대부분 칸을 누르면 채워집니다. 메틀리에는 붓을 들고 문지르는 손맛을 중심에 두기로 하고, 화실을 3D로, 시점을 3인칭으로 정했습니다.' },
      { title: '붓과 물감', body: '칸 안에만 칠해지는 붓질과 붓털이 종이에 눌리는 모양을 만들었습니다. 처음에는 붓을 잡아 물감 통에 담그는 동작까지 손으로 하게 했습니다. 거의 다 칠하면 남은 자투리는 알아서 채워 마무리합니다.' },
      { title: '머물고 싶은 화실', body: '토끼 화가가 사는 화실을 지었습니다. 창가에서 차를 마시고 책장 앞에서 책을 읽으며 쉬어 갈 수 있고, 가구와 벽지와 옷으로 꾸밀 수 있습니다.' },
      { title: '도안을 만드는 방법', body: '그림을 색칠 도안으로 바꾸는 과정을 여러 번 다시 만들었습니다. 같은 색의 작은 칸은 합치고, 테두리와 칸을 더 정확히 가려 칠하기 좋은 도안이 나오게 했습니다.' },
      { title: '칠하는 습관 읽기', body: '빠르기, 칠하는 순서, 물감을 고르는 방식으로 16가지 화가 유형을 나누었습니다. 결과는 링크로 친구에게 보낼 수 있습니다.' },
      { title: '전시관과 움직이는 그림', body: '완성한 그림을 거는 전시관을 열고, 숨결의 붓으로 칠한 그림이 움직이게 했습니다. 내 사진을 색칠 도안으로 바꾸는 기능도 이때 넣었습니다.' },
      { title: '베타 공개', body: '네 가지 언어로 베타를 열었습니다. 게임 안의 "의견 보내기"로 받은 이야기를 하나씩 고치며 그림을 계속 더하고 있습니다.' },
      { title: '조작을 덜어 냈습니다', body: '붓을 잡고 물감 통에 담그는 조작이 번거롭다는 의견을 받았습니다. 그래서 팔레트를 눌러 색을 바꾸고, 붓을 잡지 않고 화면을 문지르기만 하면 칠해지게 바꿨습니다. 붓은 칠하는 손을 따라옵니다.' },
    ],
    stack: ['TypeScript', 'React', 'Three.js', 'PixiJS', 'Vite', 'Supabase'],
    shots: [
      { src: '/media/metelier/03-coloring-starry-night.jpg', alt: '「별이 빛나는 밤」을 반쯤 칠한 색칠 화면' },
      { src: '/media/metelier/08-decorated.jpg', alt: '별 무늬 벽지와 트리로 꾸민 화실' },
      { src: '/media/metelier/07-exhibit.jpg', alt: '명화 세 점이 걸린 전시관' },
      { src: '/media/metelier/02-picker-normal.jpg', alt: '그림 고르기 창' },
    ],
    mobile: [
      { src: '/media/metelier/mobile/atelier.webp', alt: '휴대폰에서 본 화실. 토끼 화가가 이젤 앞에 서 있다' },
      { src: '/media/metelier/mobile/picker.webp', alt: '휴대폰에서 칠할 그림을 고르는 화면' },
      { src: '/media/metelier/mobile/coloring.webp', alt: '휴대폰에서 별이 빛나는 밤을 칠하는 화면' },
      { src: '/media/metelier/mobile/painter.webp', alt: '칠한 그림의 화가를 알려 주는 카드' },
      { src: '/media/metelier/mobile/decorated.webp', alt: '휴대폰에서 본 꾸민 화실' },
      { src: '/media/metelier/mobile/furniture.webp', alt: '화실에 놓을 가구를 고르는 화면' },
    ],
    note: '화면은 실제 게임을 녹화한 것입니다. 칠한 상태와 전시관의 그림은 미리 채워 둔 저장본입니다.',
  },
  {
    slug: 'ssokssok-cut',
    kind: 'games',
    name: '쏙쏙 새치기',
    line: '긴 줄의 틈을 노려 쏙 끼어드는 새치기 게임',
    summary:
      '줄 선 사람들 사이에 틈이 생기면, 틈 바로 뒷사람이 보지 않는 쪽으로 쏙 끼어듭니다. 보는 쪽으로 가면 들켜서 끝, 머뭇거리면 뒤에서 쫓아오는 사람들에게 붙잡힙니다. 앱을 설치하지 않아도 토스에서 바로 할 수 있어요.',
    status: '토스에서 출시',
    link: { href: 'https://tossminiapp.com/s/hWWPbZNf', label: '토스에서 해 보기' },
    icon: '/media/ssokssok-cut/icon.png',
    hero: { src: '/media/ssokssok-cut/play.mp4', poster: '/media/ssokssok-cut/play.jpg', label: '틈 뒷사람의 시선을 피해 줄 사이로 끼어들고, Perfect를 이어 황금 질주로 한꺼번에 앞사람들을 제치는 플레이', tall: true },
    more: [],
    features: [
      { title: '시선 읽기', body: '틈 바로 뒷사람의 코와 눈이 향한 쪽을 보고 그 반대편을 누릅니다. 휴대폰을 보고 있는 사람 앞의 틈은 어느 쪽이든 안전합니다.' },
      { title: '쫓아오는 군중', body: '한 번 새치기하면 눈치 바가 차기 시작합니다. 가득 차기 전에 또 끼어들지 못하면 뒤에서 따라온 사람들에게 붙잡힙니다.' },
      { title: '이어지는 줄', body: '오픈런 맛집, 아이돌 굿즈, 놀이공원처럼 줄마다 거리와 사람들이 바뀝니다. 줄 끝에 닿으면 멈추지 않고 다음 줄로 이어집니다.' },
      { title: '황금 질주', body: '틈이 생기자마자 들어가는 Perfect를 이어 가면, 잠깐 동안 좌우를 마구 눌러 앞사람들을 한꺼번에 제칩니다.' },
    ],
    steps: [
      { title: '두 버튼으로 시작했습니다', body: '좌우 두 버튼과 짧은 한 판을 기본으로 잡고, 시선 읽기와 뒤에서 쫓아오는 군중, 테마 줄을 더한 기획서를 먼저 썼습니다.' },
      { title: '규칙과 그림을 떼어 만들기', body: '줄과 틈, 시선 판정은 화면과 떨어진 규칙 코드로 만들고, Three.js로 2등신 캐릭터와 거리를 그렸습니다. 난이도는 설정 파일 하나로 조정합니다.' },
      { title: '소리도 코드로', body: '배경 음악과 효과음을 파일 없이 WebAudio로 합성했습니다. 들킬 듯 위험해지면 음악이 낮아지고 심장 소리가 들립니다.' },
      { title: '또 하고 싶게', body: '캐릭터마다 다른 능력, 최고 기록에 따라 붙는 새치기 칭호, 모두가 같은 줄로 겨루는 오늘의 줄, 코인으로 여는 테마 줄을 더했습니다.' },
      { title: '재미를 다시 재기', body: '어디서 재미있고 어디서 지루한지 따로 나눠 살펴보고, 질주 시간과 난이도 곡선을 다시 맞췄습니다.' },
      { title: '출시 준비', body: '기록을 서버에 저장하고 운영용 백오피스를 만들었습니다. 게임 등급분류를 받으려고 웹 버전을 Microsoft Store에 제출했습니다.' },
      { title: '토스에서 출시', body: '토스 앱 안의 미니앱으로 출시했습니다. 앱을 따로 설치하지 않아도 토스에서 바로 할 수 있습니다.' },
    ],
    stack: ['TypeScript', 'Three.js', 'Vite', 'WebAudio', 'Cloudflare Workers'],
    shots: [
      { src: '/media/ssokssok-cut/screen-1.webp', alt: '틈으로 들어가 Perfect가 뜬 플레이 화면', tall: true },
      { src: '/media/ssokssok-cut/screen-2.webp', alt: 'Perfect 5연속으로 황금 질주가 시작된 화면', tall: true },
      { src: '/media/ssokssok-cut/screen-3.webp', alt: '새치기 인원과 칭호가 나오는 결과 화면', tall: true },
      { src: '/media/ssokssok-cut/screen-4.webp', alt: '캐릭터를 고르고 시작하는 첫 화면', tall: true },
    ],
    note: '영상은 개발 빌드를 자동으로 플레이해 녹화했습니다.',
  },
  {
    slug: 'hold-and-seek',
    kind: 'games',
    name: 'Hold & Seek',
    subtitle: 'The Last Rampart',
    locked: true,
    line: '성벽을 지키고, 안개 낀 땅을 탐험하는 픽셀 게임',
    summary:
      '디펜스에서 성벽을 지킨 만큼 탐색에서 안개를 걷어 낼 수 있습니다. 탐색에서 없애지 못한 몬스터의 근원은 다음 디펜스로 몰려옵니다. 지키는 일과 찾는 일이 서로 이어지는 게임입니다.',
    status: '만드는 중',
    hero: { src: '/media/hold-and-seek/boss.mp4', poster: '/media/hold-and-seek/boss.jpg', label: '나무 방책을 친 성벽 앞에 보스가 나타나고, 영웅들이 스킬과 스크롤로 맞서는 보스전', pixel: true },
    more: [{ src: '/media/hold-and-seek/battle.mp4', poster: '/media/hold-and-seek/battle.jpg', label: '탐색 중에 만난 몬스터 무리와 싸우는 탐색 전투', pixel: true }],
    features: [
      { title: '한 판은 디펜스와 탐색', body: '디펜스 한 번, 탐색 한 번이 한 판입니다. 디펜스 점수가 탐색에서 안개를 걷는 횟수를 정합니다.' },
      { title: '다섯 영웅', body: '영웅마다 기본 공격과 스킬, 진화가 다릅니다. 자동으로 싸우게 두거나 직접 조준해 스킬을 쓸 수 있고, 사다리로 성벽 앞에 내려 몸으로 막을 수도 있습니다.' },
      { title: '안개 낀 지도', body: '메르카나의 숲, 잃어버린 수도, 헬그림. 지역마다 다른 땅과 몬스터가 있고, 전투가 난 자리에 따라 전투 배경이 바뀝니다.' },
      { title: '쌓이는 위협', body: '탐색에서 남겨 둔 몬스터의 근원은 사라지지 않습니다. 다음 디펜스가 그만큼 어려워집니다.' },
    ],
    steps: [
      { title: '전장의 뼈대', body: '640×360 픽셀 화면을 정수배로 키우고 글자는 또렷하게 그리는 방식부터 정했습니다. 몬스터가 내려와 성벽을 때리고, 병사들이 화살로 막는 디펜스를 먼저 만들었습니다.' },
      { title: '영웅과 스킬', body: '직접 설계한 다섯 영웅과 스킬바를 넣었습니다. 자동과 수동 조준을 오가고, 영웅을 사다리로 내려 성벽 앞을 막게 했습니다.' },
      { title: '탐색과 안개', body: '성채에서 출발해 안개를 걷어 내며 지도를 넓히는 탐색을 만들고, 디펜스 점수와 탐색을 이었습니다. 탐색 중 몬스터를 만나면 그 자리의 지형으로 전투가 열립니다.' },
      { title: '그림을 끌어올리기', body: '도형으로 두었던 영웅을 4방향 동작의 도트 그림으로 바꾸고, 스킬마다 이펙트를 붙였습니다. 지역별 타일과 맵 편집기도 만들었습니다.' },
      { title: '이야기와 보스', body: '첫 성채에서 후퇴하는 프롤로그와 튜토리얼 보스를 넣었습니다. 지금은 보스 패턴과 전투 수치를 다듬고 있습니다.' },
    ],
    stack: ['Godot 4', 'GDScript'],
    shots: [
      { src: '/media/hold-and-seek/boss-meteor.jpg', alt: '보스와 몬스터 무리 위로 떨어진 메테오 스크롤', pixel: true },
      { src: '/media/hold-and-seek/boss-skills.jpg', alt: '보스전에서 영웅들이 스킬을 쓰는 모습', pixel: true },
      { src: '/media/hold-and-seek/battle-9.jpg', alt: '초원에서 벌어진 탐색 전투', pixel: true },
    ],
    note: '만드는 중인 화면입니다. 이름(가제)과 그림, 수치는 바뀔 수 있습니다. 보스전 영상은 보스가 일찍 나오게 하고 스크롤을 미리 들려 둔 녹화용 장면입니다.',
  },
  {
    slug: 'urisam',
    kind: 'side',
    name: '우리쌤',
    line: '우리 아이에게 맞춰 답하는 AI 육아 상담 앱',
    summary: '아이의 기질과 부모의 양육 성향을 함께 살피고 답합니다. 상담이 쌓일수록 우리 아이를 더 잘 아는 상담사가 됩니다.',
    status: '사이드 프로젝트',
    hero: { src: '/media/urisam/tour.mp4', poster: '/media/urisam/tour.jpg', label: '우리쌤의 첫 소개, 홈, 상담 기록과 조언, 아이와 부모의 기질 입력 화면', tall: true },
    more: [],
    features: [
      { title: '기질과 양육 성향', body: '온보딩 설문으로 아이의 기질 아홉 가지 차원과 부모의 양육 성향을 함께 살핍니다.' },
      { title: '상황에 맞는 상담', body: '지금 당장 힘들 때 쓰는 빠른 상담부터, 상황을 자세히 적는 상세 상담까지 고를 수 있습니다. 답은 쓰이는 대로 바로바로 흘러나옵니다.' },
      { title: '쌓이는 히스토리', body: '지난 상담에서 되풀이되는 고민을 찾아 다음 답에 반영하고, 한 달의 상담을 성장 리포트로 정리합니다.' },
    ],
    steps: [
      { title: '문제부터 적었습니다', body: '린 캔버스와 사업계획서로 "블로그를 뒤질 시간에 우리 아이 이야기를 하자"는 방향을 정했습니다.' },
      { title: '설계서를 먼저', body: 'UX/UI, 설문, 백오피스, 백엔드 API, DB 스키마 설계서를 먼저 쓰고, 그 설계서를 기준으로 만들었습니다.' },
      { title: 'MVP', body: 'Flutter 앱, Spring Boot 서버, 육아 자료를 찾아 답에 붙이는 RAG 서비스를 만들고 답을 실시간으로 흘려보내게 했습니다.' },
      { title: '써 본 사람들의 의견', body: '테스터 의견을 받아 상담을 폼 기반으로 바꾸고, 기질 설문과 프롬프트를 다시 만들고, 지난 상담의 패턴을 읽어 이어지는 대화를 넓혔습니다.' },
    ],
    stack: ['Flutter', 'Spring Boot', 'FastAPI', 'ChromaDB', 'PostgreSQL'],
    shots: [
      { src: '/media/urisam/app-home.png', alt: '아이의 기질과 오늘의 한마디가 보이는 홈 화면', tall: true },
      { src: '/media/urisam/app-advice.png', alt: '아이의 기질에 맞춘 우리쌤의 조언 화면', tall: true },
      { src: '/media/urisam/app-child.png', alt: '아이의 기질을 묻는 설문 화면', tall: true },
      { src: '/media/urisam/app-parent.png', alt: '부모의 양육 성향을 묻는 설문 화면', tall: true },
    ],
    note: '화면은 지금 앱에서 찍었습니다. 화면 속 아이 이름은 예시로 바꾸었습니다.',
  },
  {
    slug: 'urihabit',
    kind: 'side',
    name: '우리습관',
    line: '매일 도트 하나씩, 그림이 완성되는 습관 앱',
    summary: '습관을 지킨 날마다 도트를 하나 채우면 그림이 한 장 완성됩니다. 기록은 서버에 남아 앱을 지웠다 다시 깔아도 그대로입니다.',
    status: '사이드 프로젝트',
    hero: { src: '/media/urihabit/tour.mp4', poster: '/media/urihabit/tour.jpg', label: '우리습관의 시작, 홈, 도트 채우기, 메모, 미션 화면', tall: true },
    more: [],
    features: [
      { title: '도트가 주인공', body: '숫자 대신 그림으로 말합니다. "18일 달성"이 아니라 "그림이 18/30 채워졌어요".' },
      { title: '기간제와 무제한', body: '15일, 30일처럼 기간을 정하거나, 기간 없이 그림의 도트 수만큼 채우면 다음 그림으로 이어집니다.' },
      { title: '완성의 순간', body: '그림이 완성되면 화면 가득 축하하고, 완성 카드를 친구에게 보낼 수 있습니다.' },
    ],
    steps: [
      { title: '작은 차이를 찾았습니다', body: '비슷한 습관 앱들은 앱을 지우면 기록이 사라졌습니다. 서버에 기록을 남기고, 숫자 대신 도트 그림이 채워지는 방식을 핵심으로 잡았습니다.' },
      { title: '설계서', body: '린 캔버스, 사업계획서, UX/UI, 백오피스, DB, API 설계서를 쓰고 화면 시안을 그렸습니다.' },
      { title: 'MVP', body: 'Flutter 앱과 Spring Boot 서버, Vue 백오피스를 만들었습니다. 도트 그림은 데이터로 저장해 앱을 업데이트하지 않고도 새 그림을 내보낼 수 있게 했습니다.' },
      { title: '다듬기', body: '카카오 로그인과 습관 알림을 붙이고, 그림을 보상으로 주는 미션 기능을 더했습니다.' },
    ],
    stack: ['Flutter', 'Spring Boot', 'PostgreSQL', 'Vue 3'],
    shots: [
      { src: '/media/urihabit/app-home.png', alt: '습관마다 그림이 채워지는 홈 화면', tall: true },
      { src: '/media/urihabit/app-dots.png', alt: '오늘 도트를 채운 습관 화면', tall: true },
      { src: '/media/urihabit/app-memo.png', alt: '그날의 메모를 남기는 화면', tall: true },
      { src: '/media/urihabit/app-missions.png', alt: '미션을 깨면 새 색상을 받는 미션 화면', tall: true },
    ],
    note: '화면은 지금 앱에서 찍었습니다.',
  },
];

export const games = projects.filter((p) => p.kind === 'games');
export const sides = projects.filter((p) => p.kind === 'side');
export const pathOf = (p: Project) => `/${p.kind}/${p.slug}/`;
