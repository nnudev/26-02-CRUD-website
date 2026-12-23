# 학습 가이드

진행 방식: 개념 확인 → 직접 작성 → 화면 확인 → 커밋 → 질문에 내 말로 답하기

| # | 할 일 | 커밋 메시지 | 답해 볼 질문 |
|---|---|---|---|
| 1 | 스타터 실행, 파일 읽기 | chore: 프로젝트 초기 설정 | main.jsx에서 화면까지 어떻게 이어지나? |
| 2 | HomePage, ProfilePage, NotFoundPage | feat: 기본 페이지와 라우트 | Outlet은 무슨 일을 하나? |
| 3 | Supabase 연결, 목록 확인 | feat: Supabase 목록 조회 | useEffect는 언제 실행되나? |
| 4 | Button, Input(label, error), Card | feat: 공통 UI 컴포넌트 | 어떤 기준으로 쪼갰나? props와 state 차이는? |
| 5 | useItemDetail(id), 상세 페이지 | feat: 상세 조회 | id가 바뀌면 왜 다시 요청해야 하나? |
| 6 | ItemForm (controlled input) | feat: 입력 폼 | 입력값의 주인은 누구인가? |
| 7 | 필수값 검증, 에러 표시 | feat: 폼 유효성 검증 | 에러를 state로 둘까, 계산할까? |
| 8 | 등록: insert, 제출 중, 실패 표시 | feat: 기록 등록 | 중복 제출은 어떻게 막았나? |
| 9 | 수정: ItemForm 재사용, update | feat: 기록 수정 | initialValues는 왜 props인가? |
| 10 | 삭제: confirm, delete, 이동 | feat: 기록 삭제 | 삭제 후 목록은 어떻게 최신이 되나? |
| 11 | 검색어 필터, 저장 성공 알림 | feat: 검색과 알림 | 필터 결과를 state에 넣지 않는 이유는? |
| 12 | Vercel 배포, 환경변수, README | docs: 배포 정보 정리 | 새로고침해도 /items가 열리는 이유는? |

## 조건 체크
- 재사용 컴포넌트 8개 이상 (각각 prop 1개 이상): ErrorState, EmptyState, Loading, ItemList + Button, Input, Card, ItemForm
  - Layout은 prop이 없어서 세지 않음
- 상태 → 렌더링 3곳: 검색 필터, 폼 입력/에러, 저장 성공 알림
- 모든 핵심 화면(목록, 상세, 수정)에 로딩/에러/빈 상태
- `.env`가 `git status`에 보이면 안 됨
- Supabase의 secret(service_role) 키는 절대 사용하지 않음
