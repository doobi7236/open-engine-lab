---
title: "오픈소스 코딩 에이전트 OpenCode 핵심 구조와 로컬 LLM(Ollama) 연동 설정 가이드"
description: "터미널 기반 오픈소스 코딩 에이전트 OpenCode의 핵심 아키텍처(프로바이더 추상화·도구 호출·모드 분리), 기존 AI 코딩 툴과의 비교표, 그리고 Ollama·llama.cpp 로컬 LLM을 opencode.json으로 연동하는 실전 설정 가이드"
pubDate: 2026-12-25
updatedDate: 2026-12-25
category: "ai-agents"
tags: ["opencode", "coding-agent", "ai-agent", "local-llm", "ollama"]
---

## 핵심 변경점 3줄 요약

1. **벤더 종속이 없는 오픈소스 터미널 코딩 에이전트**: OpenCode는 특정 상용 AI 모델에 묶이지 않고, 표준 OpenAI 호환 API와 프로바이더 어댑터를 통해 클라우드 모델과 로컬 LLM(Ollama, llama.cpp 등)을 자유롭게 교체할 수 있습니다.
2. **역할 분리와 도구 실행 중심의 아키텍처**: 단순 코드 생성기를 넘어 파일 읽기·편집·검색·셸 명령 실행·MCP 확장을 하나의 에이전트 루프로 묶어, 멀티 파일 리팩터링과 테스트 검증까지 자동화합니다.
3. **`opencode.json` 한 파일로 로컬 LLM 즉시 연동**: `http://localhost:11434/v1` 엔드포인트와 모델명만 등록하면 API 과금이나 사내 코드 외부 유출 걱정 없이 로컬 GPU로 에이전트 워크플로우를 구축할 수 있습니다.

---

## OpenCode 핵심 구조 이해하기

OpenCode가 일반 IDE 자동완성 플러그인이나 단순 챗봇 CLI와 다른 점은 **에이전트 실행 구조 자체가 모듈화되어 있다는 것**입니다. 실무에서 설정을 다룰 때 알아두면 좋은 핵심 구성 요소는 크게 4가지입니다.

### 1. 프로바이더(Provider) 추상화 계층
OpenCode는 프로바이더 추상화 레이어를 통해 모델과 통신합니다. 덕분에 Anthropic·OpenAI·Google 같은 클라우드 API뿐 아니라, OpenAI 호환 어댑터(`@opencode/ai/providers/openai-compatible`)를 경유해 **Ollama, Basalt, llama.cpp(`llama-server`), LM Studio, vLLM** 등 OpenAI 호환 엔드포인트를 제공하는 모든 로컬 엔진을 동일한 방식으로 연결할 수 있습니다.

### 2. 도구 호출(Tool Calling) 기반 에이전트 루프
사용자가 작업을 요청하면 OpenCode는 코드를 한 번 출력하고 끝나는 것이 아니라 다음 루프를 반복합니다.
1. 프로젝트 구조 탐색 및 관련 파일 읽기
2. 수정 계획 수립 및 패치(diff) 적용
3. 테스트·빌드 등 셸 명령 실행 및 에러 로그 확인
4. 실패 시 원인 분석 후 재수정

이 구조 때문에 로컬 LLM을 연동할 때는 일반 대화 성능보다 **Tool Calling(함수 호출) 안정성**과 **긴 컨텍스트 유지력**이 체감 품질을 좌우합니다.

### 3. 작업 모드 분리 및 권한 제어
에이전트가 코드를 함부로 덮어쓰지 않도록 설계(읽기 전용 탐색·계획)와 구현(파일 수정·명령 실행)을 구분해 운영할 수 있으며, 셸 명령이나 외부 도구 실행 시 사용자 승인을 거치도록 제어할 수 있습니다.

### 4. 프로젝트 규칙(`AGENTS.md`) 및 MCP 확장
프로젝트 루트에 `AGENTS.md` 규칙 파일을 두면 코딩 컨벤션·빌드 명령어·금지 사항을 세션마다 자동으로 주입할 수 있고, MCP(Model Context Protocol) 서버를 연결하면 데이터베이스 조회, 이슈 트래커 연동, 문서 검색 등 외부 도구로 에이전트 능력을 확장할 수 있습니다.

---

## 기존 AI 코딩 도구와의 차이점 비교

| 구분 | OpenCode (오픈소스) | 상용 전용 CLI 에이전트 | IDE 내장 코드 자동완성 |
| :--- | :--- | :--- | :--- |
| **모델 선택권** | 클라우드 API + 로컬 LLM 자유 전환 | 특정 벤더 모델 중심 | 제공사가 허용한 모델 한정 |
| **비용 구조** | 오픈소스 무료 (로컬 LLM 시 API 비용 0원) | 종량제 API 또는 월 구독 | 월 구독료 기반 |
| **코드 보안 / 프라이버시** | 로컬 LLM 사용 시 코드 외부 전송 없음 | 클라우드 서버로 컨텍스트 전송 | 클라우드 서버로 컨텍스트 전송 |
| **작업 범위** | 멀티 파일 수정, 셸 실행, MCP 확장 | 멀티 파일 수정, 터미널 자동화 | 현재 편집 파일 중심 자동완성 |
| **설정 관리** | `opencode.json` + `AGENTS.md` 파일 기반 | 전용 로그인 및 CLI 설정 | IDE GUI 설정 메뉴 |

### 로컬 LLM 백엔드별 OpenCode 연동 방식 비교

로컬 환경에서 OpenCode에 연결할 수 있는 대표 백엔드 3가지의 특징입니다.

| 로컬 백엔드 | 기본 엔드포인트 (`baseURL`) | 장점 | 추천 대상 |
| :--- | :--- | :--- | :--- |
| **Ollama** | `http://localhost:11434/v1` | 설치·모델 관리가 가장 간편, `ollama launch opencode` 지원 | 입문자~실무자 기본 추천 |
| **llama.cpp (`llama-server`)** | `http://localhost:8080/v1` | 컨텍스트·KV 캐시·GPU 레이어 세밀한 튜닝 가능 | VRAM 최적화 중급자 이상 |
| **LM Studio** | `http://localhost:1234/v1` | GUI로 모델 다운로드·상태 모니터링·서버 켜기 쉬움 | GUI 선호 개발자 |

---

## 바로 따라 하는 OpenCode + Ollama 로컬 LLM 연동 설정

### 1단계: Ollama 실행 및 코딩용 모델 준비

먼저 로컬 머신에서 Ollama 서버를 실행하고, 코딩과 도구 호출(Tool Calling) 성능이 검증된 오픈웨이트 모델을 내려받습니다. (예: `qwen3.5`, `qwen3-coder` 또는 VRAM에 맞는 `qwen2.5-coder:14b` 등)

```bash
# Ollama 서버 실행 (기본 포트 11434)
ollama serve

# 로컬 코딩 에이전트용 모델 다운로드
ollama pull qwen3.5
```

> **VRAM 권장 기준**: 코딩 에이전트는 여러 파일과 도구 정의를 동시에 프롬프트에 넣기 때문에, 최소 **12GB~16GB 이상 VRAM**에서 14B급 `Q4_K_M`~`Q5_K_M` 이상 모델을 쓰거나, 8GB VRAM이라면 7B~9B 코딩 특화 모델을 사용하는 것이 안정적입니다.

### 2단계: `opencode.json` 설정 파일 작성

아래 경로에 `opencode.json` 파일을 생성합니다. (특정 프로젝트에만 적용하려면 프로젝트 루트에 두어도 됩니다.)

- **Windows**: `%USERPROFILE%\.config\opencode\opencode.json`
- **macOS / Linux**: `~/.config/opencode/opencode.json`

```json
{
  "$schema": "https://opencode.ai/config.json",
  "model": "ollama/qwen3.5",
  "providers": {
    "ollama": {
      "name": "Ollama (local)",
      "package": "@opencode/ai/providers/openai-compatible",
      "settings": {
        "baseURL": "http://localhost:11434/v1"
      },
      "models": {
        "qwen3.5": {
          "name": "qwen3.5",
          "limit": {
            "context": 32768,
            "output": 8192
          }
        }
      }
    }
  }
}
```

> **버전 주의**: OpenCode 2.x에서는 키 이름이 **`providers`(복수형)**이며 `package`와 `settings`를 사용합니다. 구버전(1.x) 문서에 나오는 단수형 `provider` / `npm` / `options` 형식과 섞어 쓰지 않도록 주의하세요.

`$schema` 항목을 포함해 두면 VS Code 등 편집기에서 오타 검증과 키 자동 완성을 바로 받을 수 있습니다. 만약 `llama-server`나 Basalt를 사용 중이라면 `baseURL`만 `http://127.0.0.1:8080/v1`로 바꾸면 동일하게 동작합니다.

### 3단계: 프로젝트 루트에 `AGENTS.md` 기본 규칙 추가 (선택이지만 강력 권장)

로컬 모델은 컨텍스트가 제한적이므로, 프로젝트 루트에 짧은 `AGENTS.md`를 만들어 두면 불필요한 탐색과 실수를 크게 줄일 수 있습니다.

```markdown
# Project Rules

- 패키지 매니저: npm 사용
- 수정 후 반드시 `npm run build`로 빌드 오류 여부를 확인할 것
- 기존 디렉터리 구조와 네이밍 컨벤션을 유지하고, 요청하지 않은 리팩터링은 하지 말 것
```

### 4단계: OpenCode 실행 및 모델 연결 확인

작업할 프로젝트 폴더에서 OpenCode를 실행합니다.

```bash
# 프로젝트 폴더로 이동 후 실행
cd your-project
opencode

# 또는 Ollama 런처로 빠르게 시작
ollama launch opencode
```

터미널 UI가 열리면 아래 슬래시 명령어를 입력해 로컬 Ollama 모델이 목록에 뜨고 활성화되었는지 확인합니다.

```text
/models
```

---

## 로컬 LLM 연동 시 자주 겪는 문제와 해결 팁

1. **파일을 수정하지 않고 채팅창에 코드만 길게 출력하는 경우**
   - 모델이 Tool Calling 형식을 제대로 따르지 못하거나 양자화 비트가 너무 낮은(`Q2`/`Q3`) 경우가 많습니다. `Q4_K_M` 이상(권장 `Q5_K_M`)의 코딩 특화 모델로 교체해 보세요.
2. **작업 중반부터 앞선 파일 내용을 잊어버리는 경우**
   - 기본 컨텍스트 길이(4K)가 너무 짧아 시스템 프롬프트와 도구 정의만으로 문맥이 가득 찬 상태입니다. Ollama 환경변수(`OLLAMA_FLASH_ATTENTION=1`, `OLLAMA_KV_CACHE_TYPE=q8_0`)를 켜고 컨텍스트 길이를 최소 `16384` 이상으로 확보하는 것을 권장합니다.
3. **클라우드 모델과 하이브리드로 쓰는 실전 전략**
   - 보일러플레이트 작성, 테스트 코드 생성, 단순 리팩터링은 비용 0원인 로컬 LLM으로 처리하고, 아키텍처 설계나 까다로운 버그 추적 시에만 `/models` 명령어로 상위 클라우드 모델로 전환하면 비용과 생산성을 모두 챙길 수 있습니다.

---

## 함께 보면 좋은 글

- [내 PC에 AI 서버 만들기: Basalt 설치부터 OpenCode 등록까지](https://doobi7236.github.io/open-engine-lab/blog/basalt-opencode-local-ai-server-guide/)
- [OpenCode v2.6.7 업데이트](https://doobi7236.github.io/open-engine-lab/blog/2026-12-24-opencode-v2-6-release/)
- [로컬 LLM 양자화(Quantization) 완벽 가이드: Q4_K_M, Q8_0, FP16 차이와 VRAM 용량별 선택 기준](https://doobi7236.github.io/open-engine-lab/blog/local-llm-quantization-guide/)
