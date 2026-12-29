# 웹 · AI 개발 과정 실습 자료

수업에서 사용하는 예제 코드와 랩 시작 파일을 모아 두는 저장소입니다.
일정과 하루 진도는 수업 상황에 따라 조정될 수 있습니다.

## 폴더 구조

```
web-ai-course/
├ 01-html-css/                  html/CSS
│  └ day01/ ~ day06/
├ 02-javascript-typescript/     자바스크립트/타입스크립트
│  └ day07/ ~ day13/
└ README.md
```

- 맨 위 폴더는 교과목이고, 번호는 진행 순서입니다.
- Day 6 은 1 ~ 4교시가 페이지 레이아웃, 5 ~ 8교시가 JavaScript 시작입니다. 폴더는 `01-html-css/day06` 하나입니다.

일차 폴더 안의 폴더는 다음과 같습니다.

| 폴더 | 내용 |
|---|---|
| `demos` | 그날 수업에서 본 예제 |
| `ride-guide` | 그날 수업이 끝났을 때의 라이딩 안내 사이트 폴더 |
| `lab` | 랩 시작 파일 (폴더와 같은 내용의 zip · 목표 화면 그림) |
| 그 밖의 폴더 | 그날 수업에서 따로 사용하는 연습 폴더 |

## 일차별 자료

수업자료(PDF)는 수업 당일에 올리고, 실습 파일(`demos` · `ride-guide` · `lab` 등)은 그날 수업을 마친 후에 올립니다. 아직 진행하지 않은 일차의 폴더는 비어 있습니다.

| 일차 | 교과목 | 폴더 |
|---|---|---|
| Day 1 | 프로그래밍 기초 | [`01-html-css/day01`](01-html-css/day01) |
| Day 2 | HTML 기본 문법 | [`01-html-css/day02`](01-html-css/day02) |
| Day 3 | HTML 태그 요소 | [`01-html-css/day03`](01-html-css/day03) |
| Day 4 | HTML 태그 요소 → CSS 스타일시트 & 속성 | [`01-html-css/day04`](01-html-css/day04) |
| Day 5 | CSS 스타일시트 & 속성 | [`01-html-css/day05`](01-html-css/day05) |
| Day 6 | 페이지 레이아웃 → 변수, 제어문, 반복문, 함수 | [`01-html-css/day06`](01-html-css/day06) |
| Day 7 | HTML/CSS 연동 | [`02-javascript-typescript/day07`](02-javascript-typescript/day07) |
| Day 8 | 개발자 도구 활용(디버깅) | [`02-javascript-typescript/day08`](02-javascript-typescript/day08) |
| Day 9 | 개발자 도구 활용(디버깅) | [`02-javascript-typescript/day09`](02-javascript-typescript/day09) |
| Day 10 | 객체 및 구조분해 할당 | [`02-javascript-typescript/day10`](02-javascript-typescript/day10) |
| Day 11 | 객체 및 구조분해 할당 → JS를 TS로 업그레이드 | [`02-javascript-typescript/day11`](02-javascript-typescript/day11) |
| Day 12 | JS를 TS로 업그레이드 | [`02-javascript-typescript/day12`](02-javascript-typescript/day12) |
| Day 13 | JS를 TS로 업그레이드 | [`02-javascript-typescript/day13`](02-javascript-typescript/day13) |

## 받는 방법

**한 번에 받기** — 이 페이지 위쪽의 초록색 `Code` 버튼 → `Download ZIP`

**Git 으로 받기** — 터미널(VS Code 의 Terminal)에서 받을 폴더로 이동한 뒤

```
git clone https://github.com/devcourse-lab/web-ai-course.git
```

수업 중에 새 자료가 추가되면 받은 폴더 안에서 다음 명령으로 가져옵니다.

```
git pull
```

## 여는 방법

1. VS Code 의 `File` → `Open Folder` 로 열 폴더(예: `01-html-css/day01/ride-guide`)를 선택합니다.
2. `index.html` 을 열고 오른쪽 아래의 `Go Live` 를 누릅니다(Live Server).

받은 폴더를 직접 고치면 `git pull` 할 때 충돌할 수 있습니다. 실습은 받은 폴더를 내 작업 폴더로 복사한 뒤 진행합니다.
