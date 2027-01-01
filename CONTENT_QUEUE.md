# 오픈엔진 랩 (OpenEngine Lab) 애드센스 승인용 초기 포스팅 큐

매주 **월·수·금 오후 9시 (21:00 KST)** 검수·발행 스케줄에 맞춰 순차적으로 초안을 준비하는 10개 핵심 주제 체크리스트입니다.

## 상태 표기 규칙
- `[대기]`: 아직 초안 작성 전
- `[초안 완료 / 검수 대기]`: `drafts/` 폴더에 초안 작성 완료, 운영자 검수 대기 중
- `[발행 완료]`: `src/content/blog/`로 이동 후 `git commit & push` 완료

---

## 발행 대기 큐 (총 10개 — 월·수·금 오후 9시 검수)

- [x] **1. `[local-llm]`** 로컬 LLM 양자화(Quantization) 완벽 가이드: Q4_K_M, Q8, FP16 차이와 VRAM 용량별 선택 기준
  - **상태**: `[발행 완료]`
  - **파일**: `src/content/blog/local-llm-quantization-guide.md`
- [x] **2. `[ai-agents]`** 오픈소스 코딩 에이전트 OpenCode 핵심 구조와 로컬 LLM 연동 설정 가이드
  - **상태**: `[발행 완료]`
  - **파일**: `src/content/blog/opencode-architecture-local-llm-guide.md`
- [x] **3. `[local-llm]`** VRAM 8GB·12GB·16GB·24GB 그래픽카드별 추천 로컬 LLM 모델 정리 (속도 vs 품질 기준)
  - **상태**: `[발행 완료]`
  - **파일**: `src/content/blog/vram-gpu-local-llm-recommendations.md`
- [x] **4. `[ai-agents]`** 코딩 에이전트 MCP(Model Context Protocol)란? 작동 원리와 실무 활용 패턴 3가지
  - **상태**: `[발행 완료]`
  - **파일**: `src/content/blog/mcp-coding-agent-architecture-patterns.md`
- [ ] **5. `[local-llm]`** Ollama vs LM Studio vs llama.cpp 실전 비교: 입문자부터 개발자까지 나에게 맞는 구동 도구는?
  - **상태**: `[대기]`
  - **파일**: `-`
- [ ] **6. `[ai-news]`** 2026년 오픈웨이트 LLM 생태계 흐름 정리: 상용 API 대비 어디까지 따라왔을까?
  - **상태**: `[대기]`
  - **파일**: `-`
- [ ] **7. `[local-llm]`** 로컬 LLM 컨텍스트 길이(Context Window) 늘릴 때 VRAM이 터지는 이유와 해결 설정법
  - **상태**: `[대기]`
  - **파일**: `-`
- [ ] **8. `[ai-agents]`** 클라우드 유료 AI 코딩 툴 vs 로컬 LLM 기반 코딩 에이전트: 비용·보안·성능 현실 비교
  - **상태**: `[대기]`
  - **파일**: `-`
- [ ] **9. `[ai-agents]`** AI 에이전트에게 코딩을 시킬 때 실수를 줄이는 AGENTS.md / 규칙 파일 작성 팁
  - **상태**: `[대기]`
  - **파일**: `-`
- [ ] **10. `[ai-news]`** 로컬 AI 엔진·런타임 업데이트를 빠르게 따라가는 법 (GitHub 릴리즈 노트 체크 루틴)
  - **상태**: `[대기]`
  - **파일**: `-`

---

## 작성 및 발행 규칙

- **분량**: 애드센스 승인을 고려해 공백 제외 **약 1,500~2,500자 이상**의 충실한 정보성 글 작성
- **필수 구성**:
  1. 핵심 내용 3줄 요약
  2. 비교표(Markdown Table) 최소 1개 이상 포함
  3. 바로 따라 할 수 있는 설정값·명령어·코드 예시 포함
  4. SEO에 유리한 `title`, `description` 및 고정 추천 태그 목록 내 태그 **3~5개** 지정
- **진행 방식**:
  - `"다음 큐 초안 작성해줘"` 또는 정기 스케줄 실행 시 위에서부터 첫 번째 `[대기]` 항목을 `drafts/`에 작성하고 상태를 `[초안 완료 / 검수 대기]`로 갱신
  - 운영자 검수 후 `"발행해줘"` 승인 시 `src/content/blog/`로 이동 → `git commit & push` → 해당 항목을 `- [x]` 및 `[발행 완료]`로 갱신

---

## 10개 발행 완료 후 다음 단계 (필수 알림)

10번 주제까지 모두 `[발행 완료]`가 되면 **운영자에게 즉시 알리고 아래 작업을 함께 진행**합니다.

- [ ] **검색 엔진 등록**: 구글 서치 콘솔(Google Search Console) 및 네이버 서치어드바이저에 블로그 주소(`https://doobi7236.github.io/open-engine-lab/`)와 `sitemap-index.xml` 제출
- [ ] **구글 애드센스 승인 신청**: 구글 애드센스 사이트 등록 및 심사 신청
- [ ] **애드센스 코드 및 `ads.txt` 반영**:
  - `src/components/BaseHead.astro`에 애드센스 소유권 확인·자동 광고 `<script>` 삽입
  - `public/ads.txt` 파일 추가 후 `git commit & push`로 자동 배포
