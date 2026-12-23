---
title: "2026년 오픈소스 코딩 에이전트 OpenCode 핵심 정리 및 로컬 LLM(Ollama) 연동 팁"
description: "터미널 기반 오픈소스 코딩 에이전트 OpenCode의 핵심 특징, 기존 AI 코딩 도구와의 차이점 비교표, 그리고 Ollama 로컬 LLM(Qwen 등)을 opencode.json으로 바로 연동하는 실전 설정 가이드입니다."
pubDate: 2026-12-23
updatedDate: 2026-12-23
category: "ai-agents"
tags: ["opencode", "coding-agent", "ai-agent", "local-llm", "ollama", "qwen", "tutorial"]
---

## 핵심 변경점 3줄 요약

1. **벤더 종속 없는 오픈소스 코딩 에이전트**: OpenCode는 특정 클라우드 모델에 묶이지 않고 OpenAI 호환 API를 통해 상용 모델과 로컬 LLM(Ollama 등)을 자유롭게 전환할 수 있습니다.
2. **`opencode.json` 한 파일로 로컬 LLM 즉시 연동**: `http://localhost:11434/v1` 엔드포인트만 등록하면 API 과금이나 코드 외부 유출 걱정 없이 로컬 GPU로 에이전트 워크플로우를 돌릴 수 있습니다.
3. **원커맨드 실행 지원**: 최신 Ollama 환경에서는 `ollama launch opencode` 명령어로 별도 설정 파일 수정 없이도 빠르게 세션을 시작할 수 있습니다.

---

## 기존 AI 코딩 도구와의 차이점 비교

터미널 기반 에이전트인 OpenCode와 기존 IDE 내장형·상용 전용 코딩 도구의 주요 차이를 정리했습니다.

| 구분 | OpenCode (오픈소스) | 상용 전용 CLI 에이전트 | IDE 내장 코드 자동완성 |
| :--- | :--- | :--- | :--- |
| **모델 선택권** | 클라우드 API + 로컬 LLM(Ollama 등) 자유 선택 | 특정 벤더 모델 중심 | 제공사가 지원하는 모델 한정 |
| **비용 구조** | 오픈소스 무료 (로컬 LLM 연동 시 API 비용 0원) | 종량제 API 또는 월 구독료 | 월 구독료 기반 |
| **코드 보안 / 프라이버시** | 로컬 LLM 사용 시 코드 외부 전송 없음 | 클라우드 서버로 컨텍스트 전송 | 클라우드 서버로 컨텍스트 전송 |
| **작업 범위** | 멀티 파일 탐색·수정, 셸 명령 실행, 워크플로우 자동화 | 멀티 파일 수정 및 터미널 자동화 | 주로 현재 파일·편집기 내 보완 |
| **설정 방식** | 프로젝트/사용자 단위 `opencode.json` 관리 | 전용 로그인 및 CLI 설정 | IDE 확장 설정 UI |

---

## 바로 따라 하는 OpenCode + Ollama 로컬 LLM 연동 설정

### 1단계: Ollama 실행 및 코딩 모델 다운로드

먼저 로컬 머신에서 Ollama 서버가 실행 중인지 확인하고, 도구 호출(Tool Calling)과 코드 이해도가 안정적인 오픈웨이트 모델(예: `qwen3.5` 또는 `qwen3-coder` 계열)을 내려받습니다.

```bash
# Ollama 서버 실행 (기본 포트: 11434)
ollama serve

# 로컬 코딩용 모델 다운로드
ollama pull qwen3.5
```

> **팁**: 에이전트 작업은 파일 읽기·수정·도구 호출이 연속으로 발생하므로, 일반 대화형 소형 모델보다 코딩 및 Tool Calling 성능이 검증된 모델(`qwen3-coder`, `qwen3.5` 등)을 선택하는 것이 체감 품질이 훨씬 좋습니다.

### 2단계: `opencode.json` 설정 파일 작성

아래 경로에 `opencode.json` 파일을 생성하거나 수정합니다.

- **Windows**: `%USERPROFILE%\.config\opencode\opencode.json`
- **macOS / Linux**: `~/.config/opencode/opencode.json`

```json
{
  "$schema": "https://opencode.ai/config.json",
  "model": "ollama/qwen3.5",
  "provider": {
    "ollama": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "Ollama",
      "options": {
        "baseURL": "http://localhost:11434/v1"
      },
      "models": {
        "qwen3.5": {
          "name": "qwen3.5"
        }
      }
    }
  }
}
```

`$schema` 항목을 포함해 두면 VS Code 같은 편집기에서 자동 완성과 설정 오류 검사를 바로 받을 수 있습니다.

### 3단계: OpenCode 실행 및 모델 연결 확인

프로젝트 루트 디렉터리에서 OpenCode를 실행합니다.

```bash
# 일반 실행 (opencode.json 설정 사용)
opencode

# 또는 Ollama 런처로 빠르게 시작
ollama launch opencode
```

OpenCode 터미널 UI가 열리면 입력창에 아래 명령어를 입력해 로컬 Ollama 모델이 정상적으로 인식되었는지 확인합니다.

```text
/models
```

---

## 로컬 LLM 연동 시 실전 팁

1. **컨텍스트 길이(Context Window) 확보**: 코딩 에이전트는 여러 파일과 터미널 로그를 함께 읽으므로, 기본 4K 컨텍스트로는 작업 중간에 문맥을 잃기 쉽습니다. VRAM 여유가 있다면 Ollama 모델 설정에서 컨텍스트 길이를 `16384`~`32768` 이상으로 넉넉히 확보하는 것을 권장합니다.
2. **작업 성격별 모델 분리**: 단순 리팩터링·테스트 코드 작성·문서화는 로컬 LLM으로 처리해 비용을 아끼고, 아키텍처 설계나 복잡한 디버깅만 클라우드 상위 모델로 전환(`/models`)하는 하이브리드 운영이 가장 효율적입니다.
3. **도구 호출 실패 시 점검 사항**: 에이전트가 파일 수정 대신 일반 텍스트로 코드만 출력한다면, 사용 중인 양자화(Quantization) 버전이 너무 낮거나(`Q2`/`Q3` 등) 해당 모델이 Tool Calling 템플릿을 제대로 지원하지 않는 경우가 많습니다. 최소 `Q4_K_M` 이상 양자화 버전을 사용하는 것이 안정적입니다.
