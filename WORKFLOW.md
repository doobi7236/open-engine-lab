# 오픈엔진 랩 (OpenEngine Lab) 자동화 운영 및 품질 규칙

이 문서는 **오픈엔진 랩 (`open-engine-lab`)** 블로그의 초안 작성, 검수, 발행 및 품질 기준을 정의합니다.

---

## 1. 정기 운영 스케줄

- **월·수·금 오후 9시 (21:00 KST)**: 에버그린 기술 가이드 (`local-llm`, `ai-agents`)
- **화·목 오후 9시 (21:00 KST)**: 시의성 있는 AI 뉴스 브리핑 (`ai-news`)
- **사전 준비 규칙**: 매주 **월~금 오후 9시(21:00 KST) 전까지** 최신 주제 조사·자료 정리를 마치고 `drafts/` 폴더에 검수 가능한 마크다운 초안 준비를 완료합니다.
- **자동화 운영 사이클**:
  1. **초안 준비 (~21:00 KST)**: 에이전트가 최신 자료를 조사·정리하고 `drafts/`에 마크다운 초안 작성
  2. **1분 검수 (21:00 KST)**: 운영자가 초안 내용(사실 관계 및 환각 여부)을 1~2분간 검토 후 발행 승인
  3. **자동 발행**: 에이전트가 승인된 파일을 `src/content/blog/`로 이동하고 `git commit & push` 실행
  4. **자동 배포**: GitHub Actions(`.github/workflows/deploy.yml`)가 `main` 브랜치 푸시를 감지해 빌드 후 GitHub Pages에 자동 배포

---

## 2. 명령어 기반 운영 규칙

### 초안 작성 지시 (`"주제 X로 초안 써줘"` / `"다음 큐 초안 작성해줘"`)
- 발행 폴더(`src/content/blog/`)가 아닌 **`drafts/` 폴더에만** 마크다운 파일을 생성합니다.
- `"다음 큐 초안 작성해줘"` 요청이나 정기 스케줄 준비 시에는 `CONTENT_QUEUE.md`에서 가장 위에 있는 `[대기]` 주제를 꺼내 작성하고, 상태를 `[초안 완료 / 검수 대기]`로 업데이트합니다.
- 파일명은 영문 소문자와 하이픈(`-`)을 사용한 슬러그 형식을 권장합니다. (예: `drafts/local-llm-quantization-guide.md`)
- 애드센스 승인을 고려해 공백 제외 **약 1,500~2,500자 이상**의 충실한 정보성 글로 작성하며, 공식 문서·릴리즈 노트 등 확인 가능한 출처를 바탕으로 작성합니다.

### 발행 지시 (`"이 글 발행해줘"` / `"drafts/파일명 발행해줘"`)
1. 해당 마크다운 파일의 frontmatter 스키마(`title`, `description`, `pubDate`, `updatedDate`, `tags`, `category`) 유효성을 확인합니다.
2. 파일을 `drafts/`에서 `src/content/blog/`로 이동합니다.
3. `CONTENT_QUEUE.md`에 등록된 주제라면 체크박스(`- [x]`)와 상태를 `[발행 완료]`로 업데이트합니다.
4. 변경 사항을 `git add`, `git commit`, `git push origin main`으로 푸시합니다.
5. 배포 주소(`https://doobi7236.github.io/open-engine-lab/`) 반영을 위한 GitHub Actions 워크플로우 실행을 안내합니다.

---

## 3. Frontmatter 스키마

모든 포스트(`drafts/`, `src/content/blog/`)는 아래 frontmatter 형식을 따릅니다.

```yaml
---
title: "검색 키워드가 포함된 명확한 한국어 제목"
description: "한국어 개발자 검색 의도를 반영한 1~2문장 요약 (명사형 종결, '~입니다/~다'로 끝내지 않음)"
pubDate: 2026-12-23
updatedDate: 2026-12-23
category: "ai-agents" # local-llm | ai-agents | ai-news 중 택 1
tags: ["opencode", "coding-agent", "local-llm"]
---
```

---

## 4. 카테고리 및 고정 태그 규칙

### 카테고리 ID (3종 고정)

| 카테고리 ID | 주제 | 특징 |
| :--- | :--- | :--- |
| `local-llm` | Qwen 등 최신 오픈웨이트 모델 출시·양자화 팁, VRAM/속도 비교 | 하드웨어·GPU 관련 검색 유입 |
| `ai-agents` | OpenCode, 코딩 에이전트 업데이트, 프롬프트·워크플로우 팁 | 최신 키워드 상위 노출 유리 |
| `ai-news` | 주요 AI 모델·오픈소스 릴리즈 노트 핵심 요약 | 주기적 포스팅으로 블로그 활성도 유지 |

### 추천 태그 목록 (고정 사용 권장)

- **모델 / 로컬 LLM**: `local-llm`, `qwen`, `ollama`, `quantization`, `benchmark`, `gpu`
- **에이전트 / 개발 툴**: `opencode`, `ai-agent`, `coding-agent`, `automation`, `workflow`, `mcp`
- **소식 / 가이드**: `ai-news`, `release-note`, `opensource`, `tutorial`, `troubleshooting`

---

## 5. 초안 작성 필수 품질 규칙

`drafts/`에 초안을 작성할 때는 **단순 뉴스 번역이나 뻔한 개요 대신**, 반드시 아래 4가지 요소를 모두 포함합니다.

1. **핵심 변경점 3줄 요약**: 글 상단에 독자가 10초 만에 핵심을 파악할 수 있는 3줄 요약 배치
2. **기존 방식/모델과의 차이점 표(Table)**: 비교 대상과의 차이를 마크다운 표로 정리
3. **바로 따라 할 수 있는 설정값이나 명령어 예시**: 복사해서 바로 실행할 수 있는 JSON/YAML 설정 또는 CLI 명령어 코드 블록 제공
4. **한국어 개발자가 검색할 만한 키워드가 포함된 제목(`title`)과 `description`**: 실제 개발자가 검색할 만한 기술명, 에러/설정 키워드, 연도/버전 정보를 자연스럽게 포함. **`description`은 '~입니다/~다'로 끝내지 않고 깔끔한 명사형(예: '~가이드', '~정리', '~요약')으로 작성한다.**

---

## 6. 화·목 `ai-news` 자동화 규칙

### 6-1. 정기 스케줄, 역할 및 게시 대상
- **월·수·금 (21:00 KST)**: 에버그린 기술 가이드 (`local-llm`, `ai-agents`)
- **화·목 (21:00 KST)**: 시의성 있는 AI 뉴스 브리핑 (`ai-news`)
- **대상 블로그 주소**: `https://doobi7236.github.io/open-engine-lab/`
- **게시 대상**: 위 블로그의 AI 소식(`ai-news`) 카테고리
- **내부 링크 기준**: 본문 내 관련 글 링크 연결 시 `https://doobi7236.github.io/open-engine-lab/` 하위의 실제 발행된 글 경로를 기준으로 연결할 것
- **발행 원칙**: 모든 초안은 반드시 `drafts/` 폴더에 먼저 작성하고, 운영자 검수 및 승인(`"발행해줘"`) 후에만 `src/content/blog/`로 이동하여 `git commit & push` 한다.

### 6-2. SEO 친화적 제목 템플릿
단순한 직역 제목 대신 아래 5가지 패턴 중 내용에 맞는 것을 골라 한국어 검색 키워드(모델명, 엔진명, 버전, 핵심 변화)가 앞쪽에 오도록 작성한다.

1. **신규 모델 출시**: `[모델명] 공개 핵심 정리: 스펙·양자화·로컬 구동 조건 요약`
2. **코딩 에이전트 업데이트**: `[툴/엔진명] v[버전] 업데이트: 달라진 기능과 실무 적용 포인트`
3. **빅테크/API 발표**: `[기업/서비스명] 발표 3분 요약: API 가격·무료 티어·로컬 영향`
4. **추론 엔진/하드웨어**: `[엔진명/드라이버명] 업데이트로 빨라진 로컬 LLM 속도 및 변경점`
5. **주간/화목 커뮤니티 핫토픽**: `이번 주 로컬 LLM·AI 에이전트 주요 소식 정리 (YYYY.MM.DD)`

### 6-3. 태그 및 프론트매터(Frontmatter) 규칙
- `category`: 항상 `ai-news`로 고정
- `tags`: 기존 고정 추천 태그 목록 안에서 3~5개 선택 (반드시 `ai-news` 포함)
  - 권장 조합 예시: `["ai-news", "release-note", "opensource", "local-llm"]` 또는 `["ai-news", "opencode", "ai-agent", "coding-agent"]`
- `description`: 검색 결과 미리보기용으로 80~120자 내외, 핵심 키워드와 독자가 얻을 수 있는 결론(속도 향상, 무료 지원 여부 등)을 포함하되 **'~입니다/~다'로 끝내지 않고 명사형(예: '~요약', '~정리', '~가이드')으로 작성**

### 6-4. 본문 필수 구성 (공백 제외 약 1,200~1,800자)
1. **오늘의 핵심 3줄 요약**
2. **주요 변경점 / 스펙 비교표 (Markdown Table)**
3. **로컬 LLM 유저·개발자에게 주는 의미** (실전 관점 인사이트 2~3줄)
4. **참고 공식 링크** (GitHub Releases, Hugging Face, 공식 블로그 등 1차 소스) 및 **블로그 내부 관련 글 링크** 연결 (`https://doobi7236.github.io/open-engine-lab/` 하위 실제 발행 글 경로 기준)

### 6-5. 파일명 규칙
- `drafts/YYYY-MM-DD-핵심키워드.md` 형식으로 저장 (예: `drafts/2026-12-24-opencode-release.md`)
