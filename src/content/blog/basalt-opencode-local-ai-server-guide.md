---
title: "내 PC에 AI 서버 만들기: Basalt 설치부터 OpenCode 등록까지"
description: "Windows 11과 NVIDIA RTX 50 그래픽카드 환경에서 Basalt 0.9.0으로 Qwen4-35B-A3B 로컬 AI 서버를 구축하고 OpenCode 2.x에 연동하는 1~13단계 완벽 설치 가이드입니다."
pubDate: 2026-12-23
updatedDate: 2026-12-23
category: "ai-agents"
tags: ["opencode", "local-llm", "qwen", "gpu", "tutorial"]
---

> "사실 구글 안티그래비티 or 클로드 or ChatGPT 등 결제 하고 구축해달라고 부탁만하면 바로 구축해줍니다...."
>
> 하지만 알고서도 수동으로 구축 해보시는 분들에게 추천합니다.

이 글은 내 그래픽카드로 돌아가는 AI를 만들어 OpenCode에서 쓰는 방법입니다. 컴퓨터를 잘 몰라도 1번부터 13번까지 순서대로 복사해서 붙여넣으면 됩니다.

완성하면 이렇게 연결됩니다.

- **OpenCode**: 질문하고 코드 작업을 시키는 화면
- **Basalt**: 내 PC에서 AI를 돌리는 서버
- **Qwen4 모델**: 답을 만드는 AI 파일 (약 34GB)

## 시작하기 전에 확인하기

| 항목 | 필요한 것 |
|---|---|
| 그래픽카드 | NVIDIA RTX 50 시리즈. RTX 40 이하, AMD, 인텔 그래픽에서는 Basalt가 돌아가지 않습니다. |
| 그래픽 메모리(VRAM) | 16GB 이상 권장 |
| RAM | 32GB 이상 권장 |
| 저장 공간 | SSD에 50GB 이상 |
| 윈도우 | Windows 11 64비트 |

그래픽 메모리가 16GB보다 작다면 이 글의 모델 대신 더 작은 모델이 필요할 수 있습니다. [Basalt의 Qwen4 모델 안내](https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md)에서 용량별 모델을 볼 수 있습니다.

### PowerShell 여는 법

PowerShell은 명령을 글자로 입력하는 창입니다. 키보드의 **윈도우 키**를 누르고 `powershell`이라고 친 다음 **Windows PowerShell**을 클릭하면 열립니다. 관리자 권한은 필요 없습니다.

이 글에서 **PowerShell에 입력**이라고 적힌 상자는 한 줄씩 복사해서 붙여넣고 Enter를 누릅니다. 한 줄이 끝난 다음 다음 줄을 넣으세요. **메모장에 붙여넣기**라고 적힌 상자는 처음부터 끝까지 한 번에 복사합니다.

### 설치할 폴더 정하기

폴더는 원하는 곳 어디든 괜찮습니다. 이 글에서는 예시로 `C:\AI`를 씁니다.

다른 곳에 설치하려면 이 글에 나오는 `C:\AI`를 모두 내가 정한 폴더로 바꾸세요. 예를 들어 E 드라이브에 설치한다면 `E:\AI`로 바꿉니다. 7번 설정 파일에는 `C:/AI`처럼 반대 방향 빗금으로 적혀 있으니 그것도 `E:/AI`로 바꿔야 합니다. 폴더 이름은 띄어쓰기 없는 영어로 정하는 것이 편합니다.

## 1. 그래픽 드라이버 설치하기

1. [NVIDIA 드라이버 페이지](https://www.nvidia.com/ko-kr/drivers/)에서 내 그래픽카드를 고르고 최신 드라이버를 받아 설치합니다.
2. PC를 다시 시작합니다.
3. PowerShell을 열고 아래 명령을 넣습니다.

**PowerShell에 입력**

```powershell
nvidia-smi
```

**성공하면:** 표가 나오고 그 안에 내 그래픽카드 이름이 보입니다. **Driver Version**이 580 이상이면 됩니다.

**안 되면:** 명령을 찾을 수 없다고 나오면 드라이버를 다시 설치하고 PC를 재시작하세요.

## 2. Visual C++ 설치하기

Basalt가 켜지는 데 필요한 마이크로소프트 프로그램입니다. 없으면 Basalt가 아무 말 없이 꺼질 수 있습니다.

1. [Visual C++ 설치 파일(마이크로소프트 공식)](https://aka.ms/vc14/vc_redist.x64.exe)을 받습니다.
2. 받은 파일을 실행하고 **설치**를 누릅니다.

**성공하면:** 설치가 완료되었다고 나옵니다. **복구**나 **제거** 버튼이 보이면 이미 깔려 있는 것이니 그냥 닫으세요.

## 3. uv 설치하기

uv는 Basalt에 필요한 Python과 부품을 알아서 받아 주는 도구입니다. Python을 따로 설치할 필요가 없습니다.

**PowerShell에 입력**

```powershell
winget install --id astral-sh.uv -e
```

약관에 동의하느냐고 물으면 `Y`를 누르고 Enter를 칩니다. 끝나면 **PowerShell 창을 닫고 새로 연 다음** 아래 명령을 넣습니다.

**PowerShell에 입력**

```powershell
uv --version
```

**성공하면:** `uv 0.14.0`처럼 버전 번호가 나옵니다. 숫자는 달라도 됩니다.

**안 되면:** PowerShell을 전부 닫고 다시 여세요. 그래도 같으면 PC를 재시작하세요.

## 4. Basalt 내려받기

폴더를 만들고 Basalt 0.9.0을 받아 압축을 풉니다.

**PowerShell에 입력**

```powershell
mkdir -Force C:\AI\Models
cd C:\AI
curl.exe -L -o basalt.zip https://github.com/jesdga95/basalt/releases/download/v0.9.0/basalt-v0.9.0-windows-x64.zip
Expand-Archive basalt.zip -DestinationPath C:\AI
ren basalt-v0.9.0-windows-x64 Basalt
cd C:\AI\Basalt
dir
```

**성공하면:** 목록에 `bin`, `serve`, `pyproject.toml`, `uv.lock`이 보입니다.

이 글은 0.9.0 버전으로 썼습니다. [Basalt 배포 페이지](https://github.com/jesdga95/basalt/releases)에 더 새 버전이 있어도, 처음에는 0.9.0으로 끝까지 만들어 본 다음 올리는 것을 추천합니다.

## 5. Basalt에 필요한 부품 받기

먼저 Python 환경을 만듭니다. 인터넷 속도에 따라 몇 분 걸릴 수 있습니다.

**PowerShell에 입력**

```powershell
cd C:\AI\Basalt
$env:UV_PYTHON_INSTALL_DIR = "C:\AI\Basalt\.python"
uv sync --python 3.12
```

다음은 그래픽카드 계산에 쓰는 NVIDIA 파일 두 개(약 500MB)입니다. 받아서 `bin` 폴더에 복사합니다.

**PowerShell에 입력**

```powershell
uv pip install --target cublas-tmp nvidia-cublas==13.11.0.59
copy cublas-tmp\nvidia\cu13\bin\x86_64\cublas64_13.dll bin
copy cublas-tmp\nvidia\cu13\bin\x86_64\cublasLt64_13.dll bin
rmdir cublas-tmp -Recurse
```

빠진 것이 없는지 점검합니다.

**PowerShell에 입력**

```powershell
.\bin\basalt.exe doctor
```

**성공하면:** 드라이버, 그래픽카드, cuBLAS 등이 한 줄씩 나오고 맨 아래에 이렇게 나옵니다.

```text
basalt doctor: no problems found
```

**안 되면:**

- `Failed to hardlink files`라는 경고는 무시해도 됩니다.
- `uv sync`가 실패하면 명령 끝의 `--python 3.12`가 빠지지 않았는지 보세요.
- `cublas`가 없다고 나오면 위의 `uv pip install`부터 다시 하세요.
- 아무 글자도 나오지 않으면 2번 Visual C++ 설치를 다시 하세요.

## 6. AI 모델 내려받기

약 34GB라서 인터넷 속도에 따라 오래 걸립니다. 받는 동안 PC가 절전으로 들어가지 않게 해 두세요.

**PowerShell에 입력**

```powershell
uv tool run --python 3.12 --from huggingface-hub hf download pierpaolo/Qwen4-35B-A3B-NVFP4-mlfix-Basalt Qwen4-35B-A3B-NVFP4-mlfix-v3.2.basalt --local-dir C:\AI\Models
dir C:\AI\Models
```

**성공하면:** `Qwen4-35B-A3B-NVFP4-mlfix-v3.2.basalt` 파일이 보이고 크기가 `34396851560`입니다.

**안 되면:** 중간에 끊겼다면 같은 명령을 다시 넣으세요.

이 모델은 Qwen4-35B-A3B를 한국어 답변에 한자나 중국어가 덜 섞이도록 고친 버전입니다.

## 7. Basalt 설정 파일 만들기

아래 명령을 넣으면 메모장이 열립니다. 새 파일을 만들겠느냐고 물으면 **예**를 누릅니다.

**PowerShell에 입력**

```powershell
notepad C:\AI\Basalt\basalt_config.json
```

**메모장에 붙여넣기** (`basalt_config.json`)

```json
{
  "version": 2,
  "models": [
    {
      "model": "C:/AI/Models/Qwen4-35B-A3B-NVFP4-mlfix-v3.2.basalt",
      "alias": "qwen4-mlfix",
      "gpu": "0",
      "kv": "int8",
      "max-context": 65536,
      "script-filter": "auto",
      "vision": "dynamic"
    }
  ],
  "server": { "host": "127.0.0.1", "port": 8080 }
}
```

**Ctrl + S**로 저장하고 메모장을 닫습니다.

| 설정 | 뜻 |
|---|---|
| `model` | 6번에서 받은 모델 파일의 위치. `\` 대신 `/`를 씁니다. |
| `alias` | 모델의 별명. OpenCode에 등록할 때 똑같이 써야 합니다. |
| `max-context` | 한 번에 기억하는 대화 길이(64K 토큰) |
| `script-filter` | 한국어 답변에 다른 나라 문자가 섞이는 것을 줄입니다. |
| `vision` | 이미지를 읽는 기능을 켭니다. |
| `host`, `port` | 서버 주소. 이 설정이면 내 PC에서만 접속할 수 있습니다. |

## 8. 서버 켜는 아이콘 만들기

더블클릭으로 서버를 켜는 파일을 만듭니다. 이번에도 새 파일을 만들겠느냐고 물으면 **예**를 누릅니다.

**PowerShell에 입력**

```powershell
notepad C:\AI\Basalt\start-basalt.bat
```

**메모장에 붙여넣기** (`start-basalt.bat`)

```bat
@echo off
title Basalt Server
cd /d "%~dp0"
echo Close this window to stop the server.
bin\basalt.exe serve --config basalt_config.json
pause
```

저장하고 메모장을 닫은 뒤 바탕 화면에 바로가기를 만듭니다.

1. 파일 탐색기에서 `C:\AI\Basalt` 폴더를 엽니다.
2. `start-basalt` 파일을 **마우스 오른쪽 클릭**하고 **추가 옵션 표시**를 누릅니다.
3. **보내기**에서 **바탕 화면에 바로 가기 만들기**를 누릅니다.

**안 되면:** 파일 이름이 `start-basalt.bat.txt`로 저장됐다면 끝의 `.txt`를 지우세요. 파일 탐색기의 **보기 → 표시 → 파일 확장명**을 켜면 보입니다.

## 9. 서버 켜서 확인하기

1. 바탕 화면의 **start-basalt** 바로가기를 더블클릭합니다. 검은 창이 열리고 모델을 불러옵니다.
2. 창에 `weights  loaded`라는 줄이 나올 때까지 기다립니다. 그 전에 나오는 `ready`는 아직 준비 중이라는 뜻입니다.
3. 인터넷 브라우저 주소창에 `http://127.0.0.1:8080/`을 넣고, 채팅 화면에 "안녕, 자기소개해 줘"라고 써 봅니다.

**성공하면:** 검은 창에 아래와 비슷한 줄이 나오고 채팅에 한국어 답이 나옵니다.

```text
[server] weights  loaded, ctx=65536 images=on
```

**안 되면:**

- 모델 파일이 없다는 오류면 7번의 `model` 경로를 확인하세요.
- 메모리가 부족하다고 나오면 게임처럼 무거운 프로그램을 닫고 다시 켜세요.
- `video    off, no FFmpeg libraries found`는 동영상 입력만 꺼졌다는 뜻이라 무시해도 됩니다.

검은 창이 서버 본체입니다. 쓰는 동안 닫지 마세요. 창을 닫으면 서버도 꺼집니다.

## 10. OpenCode 설치하기

PowerShell을 새로 열고 아래 명령을 넣습니다. 끝에 `.Desktop`이 붙은 것이 창으로 쓰는 앱입니다.

**PowerShell에 입력**

```powershell
winget install --id Anomaly.OpenCode.Desktop -e
```

설치가 끝나면 시작 메뉴에서 OpenCode를 한 번 실행해 화면이 뜨는지 본 뒤 완전히 닫습니다.

**안 되면:** [OpenCode 다운로드 페이지](https://opencode.ai/download)에서 Windows (x64)용 데스크톱 앱을 직접 받아 설치하세요.

## 11. OpenCode에 Basalt 등록하기

OpenCode에게 "내 PC에 있는 Basalt를 써라"라고 알려 주는 단계입니다. `$HOME`은 내 윈도우 사용자 폴더를 뜻하니 바꾸지 말고 그대로 넣으세요.

**PowerShell에 입력**

```powershell
mkdir -Force $HOME\.config\opencode\plugins
notepad $HOME\.config\opencode\opencode.json
```

새 파일을 만들겠느냐고 물으면 **예**를 누르고 아래를 붙여넣어 저장합니다.

**메모장에 붙여넣기** (`opencode.json`)

```json
{
  "$schema": "https://opencode.ai/config.json",
  "model": "basalt/qwen4-mlfix",
  "providers": {
    "basalt": {
      "name": "Basalt (local)",
      "package": "@opencode/ai/providers/openai-compatible",
      "settings": { "baseURL": "http://127.0.0.1:8080/v1" },
      "models": {
        "qwen4-mlfix": {
          "name": "Qwen4-35B-A3B mlfix (Basalt)",
          "limit": { "context": 65536, "output": 16384 },
          "capabilities": {
            "reasoning": {
              "supported": true,
              "toggle": true,
              "effort": ["max", "high", "low"]
            }
          }
        }
      }
    }
  }
}
```

파일에 이미 다른 내용이 있다면 지우지 말고 먼저 복사해 두세요. 기존 `"providers": {` 바로 다음 줄에 위의 `"basalt": { ... }` 묶음만 넣고, 뒤에 다른 항목이 이어지면 묶음 끝에 쉼표를 붙입니다.

아래 세 곳은 7번에서 만든 설정과 같아야 합니다.

| opencode.json | basalt_config.json |
|---|---|
| `baseURL`의 `8080` | `port`의 `8080` |
| 모델 이름 `qwen4-mlfix` | `alias`의 `qwen4-mlfix` |
| `context`의 `65536` | `max-context`의 `65536` |

OpenCode 2.x는 `providers`(끝에 s)를 씁니다. 예전 글에 나오는 `provider` 형식과 섞어 쓰지 마세요.

## 12. 한국어로만 답하게 만들기 (선택)

Basalt 모델을 쓸 때마다 "한국어로 답하라"는 지시를 자동으로 붙이는 작은 파일입니다. 필요 없으면 건너뛰어도 됩니다.

**PowerShell에 입력**

```powershell
notepad $HOME\.config\opencode\plugins\basalt-korean-only.js
```

**메모장에 붙여넣기** (`basalt-korean-only.js`)

```js
const KOREAN_ONLY = [
  "항상 한국어로만 답하세요. 영어로 물어도 한국어로 답하세요.",
  "한자, 중국어, 일본어 문자를 섞어 쓰지 마세요.",
  "코드, 명령어, 파일 경로, 고유명사는 원래 표기대로 써도 됩니다.",
].join("\n");

export default {
  id: "basalt-korean-only",
  async setup(ctx) {
    await ctx.session.hook(
      "context",
      (event) => {
        event.system.push({ type: "text", text: KOREAN_ONLY });
      },
      { providerID: "basalt" },
    );
  },
};
```

저장하고 메모장을 닫습니다. 나중에 이 파일을 지우면 원래대로 돌아갑니다.

## 13. OpenCode에서 써 보기

1. **start-basalt**로 서버를 켜고 창에 `weights  loaded`가 나올 때까지 기다립니다.
2. OpenCode를 엽니다. 열려 있었다면 완전히 껐다가 다시 켭니다.
3. 연습용 빈 폴더를 하나 만들어 OpenCode에서 엽니다.
4. 모델이 **Qwen4-35B-A3B mlfix (Basalt)** 인지 봅니다. 다르면 **Ctrl + K**를 누르고 `Choose model`을 찾아 고릅니다.
5. 아래 문장을 보냅니다.

```text
hello.txt 파일을 만들고 안에 "안녕하세요"라고 써 줘.
```

**성공하면:** 한국어로 답하고 연습용 폴더에 `hello.txt`가 생깁니다. 이제 모두 끝났습니다.

**안 되면:**

- 모델이 목록에 없으면 11번 파일의 위치와 이름을 확인하고 OpenCode를 다시 켜세요. 괄호나 쉼표가 하나만 빠져도 설정을 읽지 못합니다.
- 연결할 수 없다고 나오면 서버 창이 켜져 있고 `weights  loaded`가 나왔는지 확인하세요.

## 다음부터 쓰는 방법

1. 바탕 화면의 **start-basalt**를 더블클릭하고 모델을 불러올 때까지 기다립니다.
2. OpenCode를 엽니다.
3. 다 쓰면 OpenCode를 닫고 검은 서버 창도 닫습니다.

서버가 켜져 있는 동안에는 그래픽 메모리와 RAM을 많이 씁니다. 게임이나 다른 AI 서버(llama.cpp, LM Studio 등)는 같이 켜지 마세요.

## 문제가 생겼을 때

| 증상 | 해결 |
|---|---|
| 서버 창이 바로 닫히거나 아무 글자도 없음 | 2번 Visual C++를 다시 설치합니다. |
| cublas 관련 오류 | 5번의 NVIDIA 파일 받기와 복사를 다시 합니다. |
| 메모리(RAM, commit) 부족 | 다른 프로그램을 닫고 서버를 다시 켭니다. 그래도 같으면 7번의 `max-context`와 11번의 `context`를 둘 다 `32768`로 줄입니다. |
| 포트 8080을 이미 쓰고 있음 | 다른 서버 창을 닫습니다. 없으면 7번의 `port`와 11번 `baseURL`의 숫자를 둘 다 `8090`으로 바꿉니다. |
| 답에 다른 나라 글자가 가끔 섞임 | 12번을 했는지 확인합니다. 줄어들지만 완전히 없어지지는 않습니다. |
| 그 밖의 문제 | `C:\AI\Basalt` 폴더에서 `.\bin\basalt.exe doctor`를 실행하고, 실패로 나온 줄을 먼저 해결합니다. |

## 참고한 곳

- [Basalt 공식 설치 안내](https://github.com/jesdga95/basalt/blob/main/docs/install.md)
- [Qwen4-35B-A3B mlfix 모델](https://huggingface.co/pierpaolo/Qwen4-35B-A3B-NVFP4-mlfix-Basalt)
- [OpenCode 모델 등록 안내](https://opencode.ai/ko/docs/providers/)
- [Visual C++ 재배포 패키지 안내](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist)

2026년 12월 기준으로 Basalt 0.9.0과 OpenCode 2.x에 맞춰 썼습니다. 버전이 바뀌면 화면이나 명령이 조금 달라질 수 있습니다.
