# 과제관리 페이지 운영 안내

운동효과 향상을 위한 스포츠 에이전트 실증기술 개발 과제의 연구진 안내 페이지입니다.
GitHub Pages(무료 호스팅)와 Pages CMS(관리자 글쓰기 화면)로 운영합니다.

---

## 1. 처음 한 번: GitHub에 올리기

사이트 주소: **https://witches-sports.github.io**

1. **조직 만들기**: github.com 로그인 → 오른쪽 위 `+` → **New organization** → **Free**
   - Organization name: `witches-sports`
   - Contact email: 본인 이메일 / "This organization belongs to": My personal account → Next
2. **저장소 만들기**: 조직 화면에서 **New repository**
   - Owner: `witches-sports` 확인
   - Repository name: **`witches-sports.github.io`** (한 글자도 다르면 안 됩니다)
   - **Public** 선택 → **Create repository**
3. **파일 올리기**: **uploading an existing file** 클릭
   - 압축을 푼 폴더 **안의 내용 전체**를 끌어다 놓습니다 (`_config.yml`, `_posts` 등이 맨 위에 보여야 함)
   - 맨 아래 **Commit changes** 클릭
   - ⚠ `.pages.yml`은 숨김 파일이라 끌어다 놓기에서 빠질 수 있습니다. 빠졌다면 `Add file → Create new file`에서 이름을 `.pages.yml`로 하고 내용을 붙여넣어 저장하세요.
4. **사이트 켜기**: 저장소 **Settings → Pages**
   - Source: `Deploy from a branch`, Branch: `main` / `/(root)` → **Save**
5. 2~3분 뒤 https://witches-sports.github.io 접속. 저장소 **Actions** 탭에서 초록 체크가 뜨면 반영 완료입니다.

## 2. 처음 한 번: 관리자 글쓰기 화면(Pages CMS) 연결

1. **app.pagescms.org** 접속 → **Sign in with GitHub**
2. GitHub 앱 설치 화면에서 개인 계정이 아니라 **`witches-sports` 조직**을 고른 뒤 `Only select repositories` → `witches-sports.github.io` 선택 → Install
3. 목록에서 `witches-sports.github.io` 저장소를 열면 왼쪽에 공지사항·안내자료·일정 등의 메뉴가 보입니다.
4. 공동 관리자: Pages CMS의 Settings → Collaborators에서 이메일로 초대할 수 있습니다.

---

## 3. 게시판 글 올리기 (이슈가 있을 때마다)

### 공지사항
1. Pages CMS → **공지사항** → **새 공지 작성**
2. 제목, 게시일, 분류(개발·평가·실증·일반)를 입력하고 본문을 씁니다.
3. 필요하면 입력: 마감일(D-day 자동 표시), 중요 공지(맨 위 고정), 첨부(파일 올리기 또는 공유드라이브 링크)
4. **Save** → 1~2분 뒤 게시판에 올라갑니다.

### 안내자료
- Pages CMS → **안내자료** → **새 자료 등록** → 자료명, 등록일, 구분(전담기관·주관기관·양식·참고), 배포기관, 파일, 자료 설명 → **Save**

### 수정·삭제
- 목록에서 글을 열어 고치고 **Save** / 오른쪽 위 메뉴(⋯)에서 **Delete**
- 중요 공지가 끝나면 '중요 공지' 체크를 끄면 일반 목록으로 내려갑니다.
- 마감일이 지나면 D-day는 자동으로 사라집니다.

## 4. 그 외 내용 수정 (과제 진행에 따라)

Pages CMS 왼쪽 메뉴에서 바로 고칩니다. 목록형은 `+ Add`로 줄을 추가합니다.

| 메뉴 | 바뀌는 곳 | 언제 |
|---|---|---|
| 다가오는 일정 | 홈 '다가오는 일정', '다가오는 마감' | 회의·마감·평가 일정이 생길 때 |
| 과제 전체 추진일정 | 홈 단계 막대(완료·진행중·예정 자동) | 단계 계획이 바뀔 때 |
| 컨소시엄 진행사항 | 홈 '컨소시엄 주요 진행사항'(최근 3건) | 정기회의 후 |
| 참여기관 | 홈 참여기관 4칸 | 기관 변경 시 |
| 과제 기본정보 | 홈 상단(과제명·현재 단계·문의), 하단 기관명 | 연차가 바뀌거나 단계가 바뀔 때 |

- '주요 마감'에 체크한 일정 중 가장 가까운 것이 홈 상단 '다가오는 마감'에 D-day로 나옵니다.
- 지난 일정은 홈에서 자동으로 숨겨집니다. 지우지 않아도 됩니다.

### (대안) GitHub에서 직접 고치기
Pages CMS 없이도 저장소에서 파일을 열고 연필(✏️) 아이콘으로 고친 뒤 **Commit changes** 하면 됩니다.
- 일정: `_data/schedule.yml` / 단계: `_data/phases.yml` / 진행사항: `_data/updates.yml`
- 참여기관: `_data/consortium.yml` / 기본정보: `_data/project.yml`
- 들여쓰기(띄어쓰기 2칸)와 `-` 기호가 어긋나면 반영되지 않습니다. 기존 줄을 복사해서 고치는 것이 안전합니다.

---

## 5. 파일 구성 (참고)

```
_config.yml          사이트 설정 (baseurl)
.pages.yml           관리자 화면 메뉴 설정
_data/               일정·단계·진행사항·참여기관·기본정보
_posts/              공지사항 (글 1개 = 파일 1개)
_resources/          안내자료 (글 1개 = 파일 1개)
files/               첨부파일 보관
_layouts/, assets/   화면 디자인 (보통 수정할 일 없음)
index.html           홈 / notices/ 공지 목록 / resources/ 안내자료 목록
```

## 6. 주의
- 이 사이트는 주소만 알면 누구나 볼 수 있습니다. 평가자료·내부 공문·개인정보 파일은 `files`에 올리지 말고 권한이 걸린 공유드라이브 링크로 연결하세요.
- 저장소에 올리는 파일 하나는 100MB를 넘을 수 없습니다. 큰 파일은 공유드라이브 링크를 쓰세요.
- 관리자 GitHub 계정에는 2단계 인증을 켜 두세요.
- 반영이 안 될 때: 저장소 **Actions** 탭에서 빨간 X가 있으면 눌러서 오류 줄을 확인하세요. 대부분 방금 고친 파일의 들여쓰기나 따옴표 문제입니다.
