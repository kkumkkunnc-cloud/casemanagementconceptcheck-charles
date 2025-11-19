// 14개 챕터별 핵심 개념 데이터 구조
const conceptData = [
    {
        chapter: 1,
        title: "1강: 사례관리의 관점",
        concepts: [
            { id: 1, text: "사례관리란?", parent: null, detail: "복합적 욕구를 가진 클라이언트에게 필요한 서비스를 통합적으로 연계하고 조정하며 자원을 효율적으로 관리하고 제공함으로써 기능회복과 생활안정을 달성하려는 실천전략입니다." },
            { id: 2, text: "케이스 매니지먼트", parent: 1, detail: "개별사회사업에서 발전한 현대적 사례관리 방식으로, 서비스 전달의 효율성과 효과성을 중시합니다." },
            { id: 3, text: "소셜 케이스워크", parent: 2, detail: "전통적인 개별사회사업 방법으로, 개인의 문제 해결 능력을 향상시키는 데 초점을 둡니다." },
            { id: 4, text: "잔여적 사례관리", parent: 1, detail: "문제를 가진 개인을 환경에 적응시키고 기능하게 하는 관점으로, 개인과 인접 환경에 초점을 둡니다." },
            { id: 5, text: "제도적 사례관리", parent: 1, detail: "문제의 근본 원인을 부조리한 사회 구조에서 찾고, 구조 변화를 통해 해결하려는 관점입니다." },
            { id: 6, text: "자선조직협회", parent: 4, detail: "19세기 영국에서 시작된 자선조직 운동으로, 잔여적 사례관리의 역사적 뿌리입니다." },
            { id: 7, text: "인보관 운동", parent: 5, detail: "사회 개혁을 목표로 한 운동으로, 제도적 사례관리의 역사적 배경이 됩니다." },
            { id: 8, text: "메리 리치몬드", parent: 3, detail: "소셜 케이스워크의 선구자로, '사회진단'을 저술하여 개별사회사업의 이론적 기반을 마련했습니다." }
        ]
    },
    {
        chapter: 2,
        title: "2강: 잔여적 사례관리",
        concepts: [
            { id: 1, text: "잔여적 사례관리", parent: null, detail: "복합적 욕구를 가진 클라이언트의 기능화와 복지를 위해 공식적·비공식적 자원과 활동의 네트워크를 조직·조정·유지하는 실천방법입니다." },
            { id: 2, text: "복합적 욕구", parent: 1, detail: "단일한 문제가 아닌 여러 영역에서 동시에 발생하는 다양한 욕구와 문제를 의미합니다." },
            { id: 3, text: "자원 연계", parent: 1, detail: "클라이언트에게 필요한 다양한 서비스와 자원을 찾아 연결하고 조정하는 사례관리의 핵심 기능입니다." },
            { id: 4, text: "기능 회복", parent: 1, detail: "클라이언트가 일상생활을 수행할 수 있는 능력을 회복하고 향상시키는 것을 목표로 합니다." },
            { id: 5, text: "인접 환경", parent: 1, detail: "개인과 직접적으로 관련된 환경으로, 가족, 친구, 학교, 직장, 지역사회 등을 포함합니다." },
            { id: 6, text: "개별사회사업", parent: 1, detail: "개인에 초점을 맞춘 전통적인 사회복지 실천 방법으로, 개인의 문제 해결 능력 향상을 목표로 합니다." },
            { id: 7, text: "역량 강화", parent: 1, detail: "클라이언트가 스스로 문제를 해결할 수 있는 능력을 키우는 과정입니다." },
            { id: 8, text: "보호의 연속성", parent: 1, detail: "단기적이 아닌 지속적이고 연속적인 보호 서비스를 제공하는 것을 의미합니다." },
            { id: 9, text: "서비스 통합", parent: 1, detail: "파편화된 서비스를 통합적으로 관리하고 제공하여 효율성과 효과성을 높이는 것입니다." },
            { id: 10, text: "희생자 비난", parent: 1, detail: "제도적 사례관리에서 지적하는 잔여적 사례관리의 한계로, 문제의 원인을 개인에게 돌리는 경향을 의미합니다." }
        ]
    },
    {
        chapter: 3,
        title: "3강: 제도적 사례관리",
        concepts: [
            { id: 1, text: "제도적 사례관리", parent: null, detail: "문제의 근본 원인을 부조리한 사회 구조에서 찾고, 구조 변화를 통해 개인의 해방과 사회 변화를 일으키는 사례관리 관점입니다." },
            { id: 2, text: "급진주의", parent: 1, detail: "근본적인 사회 구조 변화를 추구하는 이념으로, 제도적 사례관리의 철학적 기반입니다." },
            { id: 3, text: "구조적 분석", parent: 1, detail: "개인의 문제를 사회 구조의 부적절성에서 찾아 분석하는 방법입니다." },
            { id: 4, text: "사회 구조 변화", parent: 1, detail: "부조리한 사회 구조를 변화시켜 근본적인 문제 해결을 추구하는 목표입니다." },
            { id: 5, text: "권리 옹호", parent: 1, detail: "클라이언트의 권리를 보호하고 옹호하는 정치적 실천 활동입니다." },
            { id: 6, text: "시민권 회복", parent: 1, detail: "억압받는 시민의 권리를 회복하고 시민으로서의 지위를 확보하는 것을 의미합니다." },
            { id: 7, text: "사회적 역량", parent: 1, detail: "개인이 사회 구조를 이해하고 변화시킬 수 있는 능력을 키우는 것입니다." },
            { id: 8, text: "이데올로기 완화", parent: 1, detail: "지배적인 이데올로기가 만든 불평등과 억압을 완화하는 것을 목표로 합니다." },
            { id: 9, text: "낙인효과 완화", parent: 1, detail: "사회가 부여한 부정적 낙인을 제거하고 클라이언트의 존엄성을 회복하는 것입니다." }
        ]
    },
    {
        chapter: 4,
        title: "4강: 사례관리 발달과정",
        concepts: [
            { id: 1, text: "사례관리 발달", parent: null, detail: "사례관리는 역사적으로 각 국가와 시대에 따라 발전해왔으며, 탈시설화 운동과 급진사회복지실천의 영향을 받았습니다." },
            { id: 2, text: "미국 사례관리", parent: 1, detail: "미국에서는 탈시설화 정책과 함께 사례관리가 발전했으며, 헐하우스 같은 사회개혁 운동의 영향을 받았습니다." },
            { id: 3, text: "영국 사례관리", parent: 1, detail: "영국에서는 자선조직협회와 인보관 운동을 통해 사례관리의 기초가 마련되었습니다." },
            { id: 4, text: "한국 사례관리", parent: 1, detail: "한국의 사례관리는 1990년대 이후 본격적으로 도입되어 지역사회복지와 함께 발전해왔습니다." },
            { id: 5, text: "탈시설화", parent: 2, detail: "시설 중심의 서비스에서 지역사회 기반 서비스로 전환하는 정책으로, 사례관리 발전의 중요한 배경이 되었습니다." },
            { id: 6, text: "헐하우스", parent: 2, detail: "제인 애덤스가 설립한 시민센터로, 지역사회 개혁과 주민 참여를 통한 사회복지 실천의 모델이 되었습니다." },
            { id: 7, text: "급진사회복지실천", parent: 1, detail: "사회 구조 변화를 추구하는 실천으로, 제도적 사례관리의 이론적 기반을 제공했습니다." },
            { id: 8, text: "민권운동", parent: 7, detail: "시민의 권리 회복과 사회 정의를 추구하는 운동으로, 제도적 사례관리의 실천적 배경이 되었습니다." }
        ]
    },
    {
        chapter: 5,
        title: "5강: 사례관리 이론",
        concepts: [
            { id: 1, text: "사례관리 이론", parent: null, detail: "사례관리는 생태체계이론, 강점관점이론, 임파워먼트, 네트워크이론 등 다양한 이론적 기반을 가지고 있습니다." },
            { id: 2, text: "생태체계이론", parent: 1, detail: "개인과 환경의 상호작용을 체계적으로 이해하는 이론으로, 미시·중간·거시체계로 구분합니다." },
            { id: 3, text: "강점관점이론", parent: 1, detail: "클라이언트의 문제보다 강점과 자원에 초점을 맞추는 관점으로, 역량 강화의 기반이 됩니다." },
            { id: 4, text: "임파워먼트", parent: 1, detail: "클라이언트가 자신의 삶을 통제하고 변화시킬 수 있는 힘을 갖도록 돕는 과정입니다." },
            { id: 5, text: "네트워크이론", parent: 1, detail: "개인의 사회적 관계망을 분석하고 활용하여 지원을 제공하는 이론입니다." },
            { id: 6, text: "미시체계", parent: 2, detail: "개인과 직접적으로 상호작용하는 가장 가까운 환경으로, 가족, 친구, 동료 등을 포함합니다." },
            { id: 7, text: "중간체계", parent: 2, detail: "미시체계들 간의 상호작용과 연결을 의미하며, 학교, 직장, 지역사회 등이 포함됩니다." },
            { id: 8, text: "거시체계", parent: 2, detail: "문화, 제도, 정책 등 개인에게 영향을 미치는 넓은 사회적 맥락을 의미합니다." },
            { id: 9, text: "클라이언트 강점", parent: 3, detail: "클라이언트가 가진 긍정적인 자질, 능력, 자원으로, 문제 해결의 기반이 됩니다." }
        ]
    },
    {
        chapter: 6,
        title: "6강: 사례관리 모델과 비교",
        concepts: [
            { id: 1, text: "사례관리 모델", parent: null, detail: "사례관리는 단순형, 기본형, 종합형, 사회관리형 등 다양한 모델로 구분되며, 각 모델은 다른 목적과 접근 방식을 가집니다." },
            { id: 2, text: "단순형 모델", parent: 1, detail: "정보 제공과 간단한 자원 연계에 초점을 맞춘 가장 기본적인 사례관리 모델입니다." },
            { id: 3, text: "기본형 모델", parent: 1, detail: "자원 연계와 조정 기능을 포함하는 표준적인 사례관리 모델입니다." },
            { id: 4, text: "종합형 모델", parent: 1, detail: "사정, 계획, 실행, 평가 등 모든 사례관리 과정을 포함하는 포괄적인 모델입니다." },
            { id: 5, text: "사회관리형", parent: 1, detail: "제도적 사례관리 관점을 반영한 모델로, 구조 변화와 권리 옹호를 포함합니다." },
            { id: 6, text: "People First", parent: 5, detail: "사람을 최우선으로 하는 원칙으로, 클라이언트의 존엄성과 권리를 강조합니다." },
            { id: 7, text: "세상 읽기", parent: 5, detail: "사회 구조와 권력 관계를 분석하고 이해하는 과정입니다." },
            { id: 8, text: "세상 만들기", parent: 5, detail: "분석한 구조를 바탕으로 사회 변화를 추구하는 실천 활동입니다." }
        ]
    },
    {
        chapter: 7,
        title: "7강: 사례관리 실천과정 - 초기단계",
        concepts: [
            { id: 1, text: "사례 발굴", parent: null, detail: "도움이 필요한 클라이언트를 찾아내고 접촉하는 초기 단계로, 사례관리 실천과정의 시작입니다." },
            { id: 2, text: "접수", parent: 1, detail: "클라이언트가 서비스를 신청하고 기본 정보를 등록하는 과정입니다." },
            { id: 3, text: "초기 상담", parent: 1, detail: "클라이언트의 상황과 욕구를 파악하기 위한 첫 상담으로, 신뢰 관계 형성이 중요합니다." },
            { id: 4, text: "클라이언트 선정", parent: 1, detail: "서비스 대상 기준에 맞는 클라이언트를 선정하는 과정입니다." },
            { id: 5, text: "동의 및 계약", parent: 1, detail: "클라이언트와 서비스 제공에 대한 동의를 구하고 계약을 체결하는 단계입니다." },
            { id: 6, text: "초기 기록", parent: 1, detail: "클라이언트의 기본 정보와 초기 상황을 문서화하는 과정입니다." },
            { id: 7, text: "아웃리치", parent: 1, detail: "서비스를 찾지 못하는 클라이언트를 적극적으로 찾아가는 활동입니다." },
            { id: 8, text: "면접 기술", parent: 3, detail: "효과적인 상담을 위한 면접 기법으로, 경청, 공감, 질문 기술 등이 포함됩니다." }
        ]
    },
    {
        chapter: 8,
        title: "8강: 사정 단계",
        concepts: [
            { id: 1, text: "사정 단계", parent: null, detail: "클라이언트의 상황, 욕구, 자원, 문제 등을 체계적으로 파악하는 사례관리의 핵심 단계입니다." },
            { id: 2, text: "잔여적 사정", parent: 1, detail: "개인과 인접 환경에 초점을 맞춘 사정으로, 욕구, 자원, 장애요인을 파악합니다." },
            { id: 3, text: "제도적 사정", parent: 1, detail: "사회 구조와 제도의 영향을 분석하는 사정으로, 구조적 분석과 권력 관계를 다룹니다." },
            { id: 4, text: "욕구 사정", parent: 2, detail: "클라이언트가 가진 다양한 욕구를 파악하고 우선순위를 정하는 과정입니다." },
            { id: 5, text: "자원 사정", parent: 2, detail: "클라이언트가 활용할 수 있는 공식적·비공식적 자원을 파악하는 과정입니다." },
            { id: 6, text: "장애요인", parent: 2, detail: "클라이언트의 문제 해결을 방해하는 요인들을 파악하는 것입니다." },
            { id: 7, text: "구조적 분석", parent: 3, detail: "사회 구조가 클라이언트의 문제에 미치는 영향을 분석하는 방법입니다." },
            { id: 8, text: "권력 관계", parent: 3, detail: "사회 내 권력의 분포와 클라이언트가 처한 권력 관계를 분석하는 것입니다." },
            { id: 9, text: "사정 기록지", parent: 1, detail: "사정 내용을 체계적으로 기록하는 문서로, 계획 수립의 기초가 됩니다." }
        ]
    },
    {
        chapter: 9,
        title: "9강: 목표 및 계획 수립",
        concepts: [
            { id: 1, text: "목표 설정", parent: null, detail: "사정 결과를 바탕으로 클라이언트와 함께 달성할 목표를 설정하는 과정입니다." },
            { id: 2, text: "잔여적 목표", parent: 1, detail: "개인의 기능 회복과 환경 적응을 목표로 하는 잔여적 관점의 목표입니다." },
            { id: 3, text: "제도적 목표", parent: 1, detail: "사회 구조 변화와 권리 회복을 목표로 하는 제도적 관점의 목표입니다." },
            { id: 4, text: "서비스 계획", parent: null, detail: "목표 달성을 위한 구체적인 서비스 제공 계획을 수립하는 과정입니다." },
            { id: 5, text: "개입 계획", parent: 4, detail: "어떤 방식으로 개입할 것인지에 대한 전략적 계획입니다." },
            { id: 6, text: "실행 계획", parent: 4, detail: "구체적인 실행 일정과 방법을 정한 실천 계획입니다." }
        ]
    },
    {
        chapter: 10,
        title: "10강: 서비스 실행 및 점검",
        concepts: [
            { id: 1, text: "서비스 실행", parent: null, detail: "수립한 계획에 따라 실제로 서비스를 제공하고 개입을 실행하는 단계입니다." },
            { id: 2, text: "서비스 점검", parent: 1, detail: "제공된 서비스가 계획대로 진행되고 있는지 확인하고 문제점을 파악하는 과정입니다." },
            { id: 3, text: "모니터링", parent: 1, detail: "서비스 제공 과정을 지속적으로 관찰하고 기록하는 활동입니다." },
            { id: 4, text: "재사정", parent: 1, detail: "변화된 상황에 따라 클라이언트의 상태를 다시 사정하고 계획을 수정하는 과정입니다." }
        ]
    },
    {
        chapter: 11,
        title: "11강: 평가 및 종결",
        concepts: [
            { id: 1, text: "평가 단계", parent: null, detail: "사례관리 과정과 결과를 평가하여 효과성을 검토하고 개선점을 찾는 단계입니다." },
            { id: 2, text: "과정 평가", parent: 1, detail: "서비스 제공 과정이 적절하게 진행되었는지 평가하는 것입니다." },
            { id: 3, text: "성과 평가", parent: 1, detail: "설정한 목표가 달성되었는지, 클라이언트의 변화가 있었는지 평가하는 것입니다." },
            { id: 4, text: "종결", parent: 1, detail: "사례관리 관계를 마무리하고 클라이언트의 독립을 지원하는 과정입니다." },
            { id: 5, text: "사후관리", parent: 4, detail: "종결 후에도 클라이언트의 상태를 확인하고 필요시 지원을 제공하는 활동입니다." }
        ]
    },
    {
        chapter: 12,
        title: "12강: 민간사례관리 - 종합사회복지관",
        concepts: [
            { id: 1, text: "종합사회복지관", parent: null, detail: "지역사회복지의 중심 기관으로, 사례관리, 서비스 제공, 지역사회 조직화의 3대 기능을 수행합니다." },
            { id: 2, text: "3대 기능", parent: 1, detail: "종합사회복지관의 핵심 기능으로 사례관리, 서비스 제공, 지역사회 조직화를 의미합니다." },
            { id: 3, text: "사례관리 기능", parent: 2, detail: "복합적 욕구를 가진 클라이언트에 대한 통합적 사례관리 서비스를 제공하는 기능입니다." },
            { id: 4, text: "서비스 제공", parent: 2, detail: "다양한 사회복지 서비스를 직접 제공하는 기능입니다." },
            { id: 5, text: "지역사회 조직화", parent: 2, detail: "지역사회의 문제를 해결하기 위해 주민과 함께 조직하고 활동하는 기능입니다." }
        ]
    },
    {
        chapter: 13,
        title: "13강: 공공사례관리",
        concepts: [
            { id: 1, text: "공공사례관리", parent: null, detail: "정부와 공공기관에서 제공하는 사례관리 서비스로, 시민의 권리 보장과 사회안전망 구축을 목표로 합니다." },
            { id: 2, text: "희망복지지원단", parent: 1, detail: "복합적 어려움을 겪는 가구에 대한 맞춤형 지원을 제공하는 공공사례관리 서비스입니다." },
            { id: 3, text: "찾아가는 동주민센터", parent: 1, detail: "서비스를 찾지 못하는 클라이언트를 적극적으로 찾아가 지원하는 공공사례관리 방식입니다." },
            { id: 4, text: "통합사례관리", parent: 1, detail: "여러 기관의 서비스를 통합적으로 관리하여 중복을 방지하고 효율성을 높이는 사례관리 방식입니다." }
        ]
    },
    {
        chapter: 14,
        title: "14강: 사례관리 전망과 과제",
        concepts: [
            { id: 1, text: "사례관리 전망", parent: null, detail: "사례관리의 미래 발전 방향과 전망을 살펴보는 것으로, 지속적인 이론적·실천적 발전이 필요합니다." },
            { id: 2, text: "과제", parent: 1, detail: "사례관리가 직면한 주요 과제로, 전문성 강화, 제도 개선, 자원 확보 등이 포함됩니다." },
            { id: 3, text: "발전 방향", parent: 1, detail: "사례관리의 발전 방향으로, 통합적 접근, 디지털화, 클라이언트 중심 실천 등이 강조됩니다." }
        ]
    }
];

// 전역 변수
const svg = document.getElementById('concept-map');
const container = document.getElementById('canvas-container');
let currentChapterIndex = 0;
let currentConceptIndex = 0;
let nodes = [];
let connections = [];
let currentConcepts = [];
let currentTooltip = null; // 현재 표시된 툴팁

// SVG 크기 설정
function updateSVGSize() {
    const rect = container.getBoundingClientRect();
    svg.setAttribute('width', rect.width);
    svg.setAttribute('height', rect.height);
}

updateSVGSize();
window.addEventListener('resize', updateSVGSize);

// 챕터 전환
function changeChapter(direction) {
    if (direction === 'next' && currentChapterIndex < conceptData.length - 1) {
        currentChapterIndex++;
    } else if (direction === 'prev' && currentChapterIndex > 0) {
        currentChapterIndex--;
    } else {
        return; // 범위를 벗어나면 아무것도 하지 않음
    }
    
    // 현재 챕터의 개념으로 변경
    loadChapter(currentChapterIndex);
}

// 챕터 로드
function loadChapter(chapterIndex) {
    // 기존 노드와 연결선 제거
    clearCanvas();
    
    // 현재 챕터 데이터 로드
    const chapter = conceptData[chapterIndex];
    currentConcepts = chapter.concepts.map(c => ({ ...c, x: 0, y: 0 }));
    currentConceptIndex = 0;
    
    // UI 업데이트
    document.getElementById('chapter-title').textContent = chapter.title;
    document.getElementById('current-chapter').textContent = chapter.chapter;
    document.getElementById('total-chapters').textContent = conceptData.length;
    updateCounter();
    
    // 위치 계산
    calculatePositions();
    
    // 버튼 상태 업데이트
    updateButtonStates();
}

// 캔버스 초기화
function clearCanvas() {
    // 모든 노드와 연결선 제거
    while (svg.firstChild) {
        svg.removeChild(svg.firstChild);
    }
    nodes = [];
    connections = [];
    // 툴팁도 제거
    hideTooltip();
}

// 노드 위치 계산
function calculatePositions() {
    const width = svg.clientWidth || window.innerWidth;
    const height = svg.clientHeight || window.innerHeight;
    const centerX = width / 2;
    const centerY = 100;
    
    // 레벨별 노드 그룹화
    const levels = {};
    currentConcepts.forEach(concept => {
        const level = getLevel(concept.id);
        if (!levels[level]) levels[level] = [];
        levels[level].push(concept);
    });
    
    // 각 레벨의 노드 위치 계산
    const maxLevel = Math.max(...Object.keys(levels).map(k => parseInt(k)), 0);
    const verticalSpacing = maxLevel > 0 ? (height - 200) / (maxLevel + 1) : 100;
    
    Object.keys(levels).forEach(level => {
        const levelNodes = levels[level];
        const levelNum = parseInt(level);
        const y = centerY + verticalSpacing * levelNum;
        const horizontalSpacing = width / (levelNodes.length + 1);
        
        levelNodes.forEach((node, index) => {
            node.x = horizontalSpacing * (index + 1);
            node.y = y;
        });
    });
    
    // 루트 노드는 중앙 상단에
    const rootNodes = currentConcepts.filter(c => !c.parent);
    if (rootNodes.length > 0) {
        rootNodes.forEach((node, index) => {
            node.x = centerX + (index - (rootNodes.length - 1) / 2) * 150;
            node.y = 50;
        });
    }
}

function getLevel(id) {
    const concept = currentConcepts.find(c => c.id === id);
    if (!concept || !concept.parent) return 0;
    return 1 + getLevel(concept.parent);
}

// 노드 생성
function createNode(concept) {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    const isRoot = !concept.parent;
    const nodeClass = isRoot ? 'node node-enter root-node' : 'node node-enter';
    g.setAttribute('class', nodeClass);
    g.setAttribute('data-id', concept.id);
    
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('class', 'node-circle');
    const radius = isRoot ? 54 : 45; // 루트 노드는 1.2배 크기
    circle.setAttribute('r', radius);
    circle.setAttribute('cx', concept.x);
    circle.setAttribute('cy', concept.y);
    
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('class', 'node-text');
    text.setAttribute('x', concept.x);
    text.setAttribute('y', concept.y + 5);
    
    // 텍스트 줄바꿈 처리
    const words = concept.text.split(' ');
    const lines = [];
    let currentLine = '';
    
    words.forEach(word => {
        if ((currentLine + word).length <= 8) {
            currentLine += (currentLine ? ' ' : '') + word;
        } else {
            if (currentLine) lines.push(currentLine);
            currentLine = word;
        }
    });
    if (currentLine) lines.push(currentLine);
    
    lines.forEach((line, index) => {
        const tspan = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
        tspan.setAttribute('x', concept.x);
        tspan.setAttribute('dy', index === 0 ? '0' : '14');
        tspan.textContent = line;
        text.appendChild(tspan);
    });
    
    g.appendChild(circle);
    g.appendChild(text);
    svg.appendChild(g);
    
    // 마우스 이벤트 핸들러 추가
    g.addEventListener('mouseenter', (e) => showTooltip(e, concept));
    g.addEventListener('mouseleave', () => hideTooltip());
    
    nodes.push({ element: g, concept: concept });
}

// 연결선 생성
function createConnection(fromConcept, toConcept) {
    // 연결선 길이 계산
    const dx = toConcept.x - fromConcept.x;
    const dy = toConcept.y - fromConcept.y;
    const lineLength = Math.sqrt(dx * dx + dy * dy);
    
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('class', 'connection-line');
    line.setAttribute('x1', fromConcept.x);
    line.setAttribute('y1', fromConcept.y);
    line.setAttribute('x2', toConcept.x);
    line.setAttribute('y2', toConcept.y);
    
    // stroke-dasharray를 선의 길이에 맞춤
    line.setAttribute('stroke-dasharray', lineLength);
    line.setAttribute('stroke-dashoffset', lineLength);
    
    // 화살표 추가
    const angle = Math.atan2(toConcept.y - fromConcept.y, toConcept.x - fromConcept.x);
    const arrowLength = 12;
    const arrowAngle = Math.PI / 6;
    
    // 루트 노드인지 확인하여 반지름 조정
    const toRadius = !toConcept.parent ? 54 : 45;
    const arrowX = toConcept.x - toRadius * Math.cos(angle);
    const arrowY = toConcept.y - toRadius * Math.sin(angle);
    
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const arrowX1 = arrowX - arrowLength * Math.cos(angle - arrowAngle);
    const arrowY1 = arrowY - arrowLength * Math.sin(angle - arrowAngle);
    const arrowX2 = arrowX - arrowLength * Math.cos(angle + arrowAngle);
    const arrowY2 = arrowY - arrowLength * Math.sin(angle + arrowAngle);
    
    path.setAttribute('d', `M ${arrowX} ${arrowY} L ${arrowX1} ${arrowY1} M ${arrowX} ${arrowY} L ${arrowX2} ${arrowY2}`);
    path.setAttribute('class', 'arrow');
    path.setAttribute('stroke', '#00ff00');
    path.setAttribute('stroke-width', '2.5');
    path.setAttribute('fill', 'none');
    
    svg.insertBefore(line, svg.firstChild);
    svg.insertBefore(path, svg.firstChild);
    
    // 0.5초 지연 후 연결선 애니메이션 시작
    setTimeout(() => {
        line.setAttribute('stroke-dasharray', lineLength);
        line.setAttribute('stroke-dashoffset', lineLength);
        line.classList.add('line-drawing');
        
        // 애니메이션 완료 후
        setTimeout(() => {
            line.classList.remove('line-drawing');
            line.classList.add('line-visible');
            path.classList.add('arrow-visible');
        }, 600);
    }, 500);
    
    connections.push({ line, path, from: fromConcept, to: toConcept });
}

// 다음 개념 추가
function addNextConcept() {
    if (currentConceptIndex >= currentConcepts.length) {
        return;
    }
    
    const concept = currentConcepts[currentConceptIndex];
    
    // 위치 계산
    calculatePositions();
    
    // 부모 노드 찾기
    let parentConcept = null;
    if (concept.parent) {
        const parentNode = nodes.find(n => n.concept.id === concept.parent);
        if (parentNode) {
            parentConcept = parentNode.concept;
        }
    }
    
    // 노드 생성
    createNode(concept);
    
    // 연결선 생성
    if (parentConcept) {
        createConnection(parentConcept, concept);
    }
    
    currentConceptIndex++;
    updateCounter();
}

// 카운터 업데이트
function updateCounter() {
    document.getElementById('concept-count').textContent = currentConceptIndex;
    document.getElementById('total-concepts').textContent = currentConcepts.length;
}

// 버튼 상태 업데이트
function updateButtonStates() {
    const prevBtn = document.getElementById('prev-chapter');
    const nextBtn = document.getElementById('next-chapter');
    
    prevBtn.disabled = currentChapterIndex === 0;
    nextBtn.disabled = currentChapterIndex === conceptData.length - 1;
}

// 버튼 클릭 피드백 함수
function addButtonClickFeedback(button) {
    button.classList.add('button-clicked');
    setTimeout(() => {
        button.classList.remove('button-clicked');
    }, 300);
}

// 이벤트 리스너
const prevBtn = document.getElementById('prev-chapter');
const nextBtn = document.getElementById('next-chapter');

prevBtn.addEventListener('click', () => {
    addButtonClickFeedback(prevBtn);
    changeChapter('prev');
});

nextBtn.addEventListener('click', () => {
    addButtonClickFeedback(nextBtn);
    changeChapter('next');
});

// 키보드 이벤트
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        if (currentConceptIndex < currentConcepts.length) {
            addNextConcept();
        }
    } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        if (!prevBtn.disabled) {
            addButtonClickFeedback(prevBtn);
            changeChapter('prev');
        }
    } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        if (!nextBtn.disabled) {
            addButtonClickFeedback(nextBtn);
            changeChapter('next');
        }
    }
});

// 툴팁 표시 함수
function showTooltip(event, concept) {
    // 기존 툴팁 제거
    hideTooltip();
    
    // 상세 설명이 없으면 기본 메시지
    const detail = concept.detail || `${concept.text}에 대한 상세 정보입니다.`;
    
    // 툴팁 요소 생성
    const tooltip = document.createElement('div');
    tooltip.className = 'concept-tooltip';
    tooltip.innerHTML = `
        <div class="tooltip-arrow"></div>
        <div class="tooltip-content">
            <div class="tooltip-title">${concept.text}</div>
            <div class="tooltip-detail">${detail}</div>
        </div>
    `;
    
    // body에 추가 (SVG 위에 표시하기 위해)
    document.body.appendChild(tooltip);
    
    // 노드의 SVG 좌표를 화면 좌표로 변환
    const svgRect = svg.getBoundingClientRect();
    const nodeX = concept.x;
    const nodeY = concept.y;
    const radius = !concept.parent ? 54 : 45;
    
    // 툴팁 크기 계산
    const tooltipRect = tooltip.getBoundingClientRect();
    const tooltipWidth = tooltipRect.width;
    const tooltipHeight = tooltipRect.height;
    
    // 툴팁 위치 계산 (노드 오른쪽 또는 오른쪽 상단)
    let left = svgRect.left + nodeX + radius + 15; // 노드 오른쪽에 15px 간격
    let top = svgRect.top + nodeY - tooltipHeight / 2; // 노드 중앙 정렬
    
    // 화면 밖으로 나가지 않도록 조정
    const padding = 10;
    if (left + tooltipWidth > window.innerWidth - padding) {
        left = svgRect.left + nodeX - tooltipWidth - radius - 15; // 왼쪽에 표시
    }
    if (top < padding) {
        top = padding;
    }
    if (top + tooltipHeight > window.innerHeight - padding) {
        top = window.innerHeight - tooltipHeight - padding;
    }
    
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
    
    // 화살표 위치 조정
    const arrow = tooltip.querySelector('.tooltip-arrow');
    if (left > svgRect.left + nodeX) {
        // 오른쪽에 표시되는 경우
        arrow.style.left = '-8px';
        arrow.style.borderRightColor = 'rgba(0, 255, 0, 0.9)';
        arrow.style.borderLeftColor = 'transparent';
    } else {
        // 왼쪽에 표시되는 경우
        arrow.style.right = '-8px';
        arrow.style.left = 'auto';
        arrow.style.borderLeftColor = 'rgba(0, 255, 0, 0.9)';
        arrow.style.borderRightColor = 'transparent';
    }
    
    // 페이드인 애니메이션
    setTimeout(() => {
        tooltip.classList.add('tooltip-visible');
    }, 10);
    
    currentTooltip = tooltip;
}

// 툴팁 숨기기 함수
function hideTooltip() {
    if (currentTooltip) {
        currentTooltip.classList.remove('tooltip-visible');
        setTimeout(() => {
            if (currentTooltip && currentTooltip.parentNode) {
                currentTooltip.parentNode.removeChild(currentTooltip);
            }
            currentTooltip = null;
        }, 200); // 애니메이션 시간과 맞춤
    }
}

// 초기화
loadChapter(0);
