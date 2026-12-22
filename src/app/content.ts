export const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";
export const intro = "안정적인 서비스를 위한 API와 서버를 개발해요.";
export const projects = [
  {
    "slug": "diary",
    "name": "마음일기",
    "description": "감정과 일기를 날짜별로 기록하는 서비스",
    "stack": [
      "Spring Boot",
      "MySQL",
      "JPA"
    ],
    "problem": "같은 날짜에 일기가 두 번 저장되는 문제",
    "solution": "사용자와 날짜를 묶어 고유 키를 설정하고, 중복 요청에는 기존 기록을 안내합니다.",
    "api": "POST /diaries",
    "art": "t0",
    "year": 2024,
    "role": "기록 API 개발"
  },
  {
    "slug": "moyo",
    "name": "Moyo 스토어",
    "description": "상품 주문과 재고를 관리하는 쇼핑몰",
    "stack": [
      "Java",
      "Spring Boot",
      "MySQL"
    ],
    "problem": "주문이 동시에 들어올 때 발생하는 초과 판매",
    "solution": "재고가 충분한 경우에만 수량을 차감하고, 주문 저장까지 하나의 트랜잭션으로 처리합니다.",
    "api": "POST /orders",
    "art": "t1",
    "year": 2025,
    "role": "주문과 재고 관리"
  },
  {
    "slug": "planit",
    "name": "Planit",
    "description": "팀원과 일정을 공유하는 협업 서비스",
    "stack": [
      "Spring Boot",
      "Redis",
      "SSE"
    ],
    "problem": "페이지를 새로 열어야 보이는 일정 변경",
    "solution": "일정 변경 이벤트를 Redis로 공유하고 접속 중인 팀원에게 SSE로 전달합니다.",
    "api": "GET /teams/{id}/events",
    "art": "t2",
    "year": 2026,
    "role": "실시간 일정 공유"
  }
];
