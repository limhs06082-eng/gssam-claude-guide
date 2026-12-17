# 제품 사실 시트 (콘텐츠 작성 시 기준)

콘텐츠에 Claude와 관련 도구를 설명할 때 아래 범위 안에서만 단정한다.
여기에 없는 세부 사항(버튼의 정확한 위치, 메뉴 이름, 가격, 사용량 한도)은 단정하지 말고
"버전에 따라 다를 수 있습니다", "공식 안내를 확인하세요"로 처리한다.
없는 기능을 지어내지 않는다.

## Claude 전반

- Claude는 Anthropic이 만든 AI 모델이자 그 모델을 쓰는 앱들의 이름이다.
- 사용 방법은 세 가지로 소개한다. Chat(같이 생각하기), Cowork(일 맡기기), Code(직접 만들기).
- 웹(claude.ai), 데스크톱 앱(Windows/Mac), 모바일 앱이 있다. 컴퓨터의 폴더를 다루는 일(Cowork 방식)과 Claude Code 앱은 데스크톱 앱에서 쓴다.
- 새 모습(new look, 2026-12-07 공식 도움말 기준, 설명은 `chat/screen-tour` 한 곳): 웹·데스크톱(Mac·Windows·Linux)의 왼쪽 메뉴를 바꾼 베타로, Free·Pro·Max·Ultra에 차례대로 열린다. Team·Enterprise, 휴대폰·iPad 브라우저, Android 앱에는 없다. Chat·Cowork 통합("새 화면")과는 별개이므로 콘텐츠에서 "새 모습"이라고 구분해 부른다. 메뉴: 새 대화(아래의 Create로 프로젝트·문서·발표 자료·디자인 서식 시작. 2026-12-15 도움말에서 "옆 화살표" 문구가 빠짐), 고정(Pinned), 섹션, 최근(Recents), 프로젝트, 라이브러리(Library, 대화와 아티팩트), 둘러보기(Explore, 플러그인·커넥터·스킬·예약 작업, 그리고 2026-12-15부터 다른 사람이 만든 아티팩트 모음(베타, Anthropic이 고른 Everyone 모음, 검증하지 않음, 일부 지역은 일부만 또는 없음)). 라이브러리에 탭이 있는 화면("With tabs")에서는 아티팩트가 Library > Artifacts, 예약 작업이 Library > Scheduled다. 옮겨 간 곳: 오래된 대화는 Library, 아티팩트는 Library > Type > Artifacts, 서식은 새 대화 아래 Create나 Library의 New, 예약 작업은 Explore > Scheduled, 검색은 메뉴 아래 Search 또는 Cmd/Ctrl+K. 확인: 왼쪽 아래 이름·이니셜 메뉴에 "Back to the old look"이 보이면 새 모습이고, 거기서 되돌릴 수 있다(계정에 저장되어 다른 기기도 함께 바뀜). 한국어 메뉴 이름은 확인하지 못해 콘텐츠는 영어 이름을 괄호로 함께 쓴다(라이브러리(Library), 둘러보기(Explore)). 근거: https://support.claude.com/en/articles/18694317 , https://support.claude.com/en/articles/18944521
- 2026년 9월부터 Chat과 Cowork가 하나의 대화창으로 합쳐지고 있다(단계적 적용, 유료 요금제부터). 새 화면에서는 모드를 고르지 않고 한 대화창에서 모든 것을 요청한다. 적용 전 계정은 입력창 근처에 "Chat"과 "Cowork" 선택지가 그대로 보인다. 한 번 새 화면으로 바뀐 계정은 되돌아가지 않는다. 이 사이트는 "Chat·Cowork·Code"를 부탁하는 방식 세 가지의 이름으로 계속 쓰되, 새 화면에서는 Chat과 Cowork가 같은 대화창이라는 점을 함께 안내한다. 자세한 사실은 아래 "Claude Cowork" 절.
- 계정은 이메일 또는 Google 계정으로 만든다. 무료로 시작할 수 있고, 유료 요금제가 있다.
- 일부 기능(예: Cowork, Claude Code)은 요금제나 지역에 따라 제공 여부가 다를 수 있다. 구체적인 금액과 한도는 바뀌므로 쓰지 않는다. 개인 요금제는 무료(Free)·Pro·Max·Ultra(2026-11 확인, Ultra는 Max보다 사용량이 많은 최상위 개인 요금제)이고 조직용은 Team·Enterprise다. 요금제 이름은 꼭 필요할 때만 쓴다. **Claude Code는 무료 요금제에 없다**(유료 요금제부터). 콘텐츠에는 이 사실을 분명히 쓴다. 근거: https://claude.com/pricing
- 모델 선택 메뉴가 있다. 초보자는 기본 선택을 그대로 쓰면 된다. 모델 이름을 나열하지 않는다. 2026-11-09 새 모델(Fable 5.2)이 나왔으나 공식 발표도 대부분의 일은 Opus 5.5로 시작하라고 권하므로 "기본 선택 그대로" 안내를 유지한다. 근거: https://www.anthropic.com/claude-fable-and-mythos-5-2

## Claude Chat

- 화면 구성: 왼쪽에 대화 목록과 새 대화 버튼, 가운데 대화 영역, 아래쪽 입력창. 입력창 근처에 파일 첨부 버튼과 모델 선택이 있다.
- 파일 첨부: PDF, 문서, 표, 이미지 등을 끌어다 놓거나 첨부 버튼으로 넣는다. 화면 캡처 이미지를 붙여 넣을 수 있다.
- 대화는 이어진다. 앞의 내용을 기억하고 수정 요청을 반영한다.
- 프로젝트(Projects): 관련 대화와 자료를 한곳에 모아 두는 기능. 프로젝트에 넣어 둔 자료는 그 프로젝트의 모든 대화에서 참고된다. 프로젝트 지침(설명)을 적어 둘 수 있다.
- 새 버전 프로젝트(베타, 2026-11-23 공식 도움말 기준): 프로젝트가 "대화를 모아 두는 폴더"에서 "하나의 대화"로 바뀌는 중이다. 그 대화에 할 일을 말하면 Claude(조정자)가 일을 여러 작업 갈래(thread)로 나눠 클라우드에서 동시에 진행하고, 끝난 것과 내 답을 기다리는 것을 알려 준다. 노트북을 닫아도 계속된다. 모든 갈래가 프로젝트의 파일·저장소·지침·메모리를 가지고 시작하고, 넣은 파일과 Claude가 만든 파일은 프로젝트의 Library에 모인다. Claude Code부터 단계적으로 열리며(Pro·Max·Ultra 일부, Code 탭과 claude.ai/code 사이드바의 Projects), Chat·Cowork·Team·Enterprise가 뒤따른다. 2026-11-30 갱신: Pro·Max·Ultra는 Chat·Cowork·Code에서 차례대로 열리고 아직 없는 사람은 대기자 명단(claude.com/form/projects)에 신청한다. Team·Enterprise도 베타(소유자가 켬, 새 프로젝트를 만들 때 Project coordinator 스위치), 그쪽의 기존 프로젝트는 만든 사람이 올리기 전까지 그대로이고 새 버전은 조직 안에서 공유되지 않는다. 넣은 파일과 만든 파일은 Context에 모인다. 일부 Pro·Max·Ultra 사용자의 기존 Chat·Cowork 프로젝트를 새 버전으로 옮기기 시작했다. 지침·파일·전체 대화 기록·예약 작업이 그대로 옮겨지고 지워지는 것은 없다. 최근 30일 안에 쓴 프로젝트가 있으면 옮기기 전에 이메일로 알린다. 나머지 기존 프로젝트는 당분간 현재 방식 그대로다. 여러 갈래가 동시에 돌면 사용량이 빨리 준다. 2026-12-14부터(베타, Pro·Max·Ultra, 새 버전 프로젝트가 있는 계정) 내 대화를 대화 메뉴의 Move to project로 내 비공개 프로젝트에 옮길 수 있고, 되돌릴 수 없다. 콘텐츠: `chat/projects`는 현재 방식 기준으로 두고 "화면이 다르면 새 버전"이라는 안내만 더한다. 새 버전 사용법은 가르치지 않는다. 근거: https://support.claude.com/en/articles/9517075 , https://claude.com/resources/articles/projects-redesigned (2026-09-17), https://claude.com/changelog/move-chats-into-projects
- 프로젝트 요금제(2026-11-24 확인): 도움말(9517075)은 무료 사용자도 프로젝트를 최대 5개 만들 수 있다고 하고, 요금제 페이지는 Projects를 Pro 항목에 적는다(새 버전 프로젝트로 보임). 콘텐츠는 "요금제나 버전에 따라 보이지 않을 수 있다"를 유지하고 개수는 쓰지 않는다.
- 결과물이 표, 문서, 코드처럼 길거나 구조적이면 옆 패널(Artifacts)에 따로 표시될 수 있다. 이 용어는 필요할 때만 쓴다.
- 답변은 복사할 수 있고, 다시 생성할 수 있다.

## Claude Cowork (일 맡기기)

두 가지 화면이 한동안 공존한다. 콘텐츠는 두 화면 모두에서 맞게 읽히도록 쓴다. "Cowork 영역", "Cowork 탭"처럼 별도 영역을 전제하는 표현은 쓰지 않고, "Cowork 방식", "일을 통째로 맡기기"로 쓴다. 두 화면의 차이는 `cowork/one-claude` 한 페이지에서 설명하고 다른 페이지에서는 그 페이지로 보낸다.

- 이전 화면: Claude 데스크톱 앱에서 입력창 근처의 "Cowork" 선택지로 들어가 작업 폴더를 지정한다.
- 새 화면(2026년 9월부터 단계적): Chat과 Cowork가 한 대화창이다. 모드를 고르지 않고 요청하면 Claude가 필요한 도구를 스스로 고른다. 짧은 질문은 바로 답하고, 긴 작업은 단계를 나눠 진행한다.
- 공통: 컴퓨터의 폴더를 Claude에게 열어 주면(작업 폴더) 그 안의 파일을 읽고, 새 파일을 만들고, 정리한다. 폴더를 다루는 일은 Claude 데스크톱 앱이 열려 있어야 한다. 폴더를 고르는 정확한 메뉴 이름과 위치는 단정하지 않는다("입력창 근처의 더하기(+) 버튼이나 폴더 추가 메뉴" 정도까지).
- 공통: 여러 단계로 이루어진 작업 하나를 통째로 맡긴다. 작업 중간 과정이 단계별로 표시되고, 필요한 경우 사용자에게 확인을 요청한다.
- 공통: 결과물은 파일(문서, 표, 요약본 등)로 만들어진다. 작업 폴더를 지정했으면 그 폴더에 생기고, 새 화면에서는 대화 옆에도 표시되어 내려받을 수 있다.
- 공통: 파일을 지우거나 덮어쓰는 작업은 사용자가 확인해야 한다. 원본은 따로 보관해 두라고 안내한다.
- 새 화면의 권한 설정: 입력창 근처에 있다. "수동"은 조치 전에 매번 묻고, "자동"은 묻지 않고 계속 진행하되 조치 전에 자동 안전 검사가 돈다. 기본값은 요금제마다 다르다(2026-10-25 공식 도움말 기준 Pro·Max·Ultra·Team은 자동, Enterprise는 수동. 9월에는 모두 수동이었다). 설정은 그 대화 전체에 적용된다. 파일 영구 삭제는 어느 모드에서든 먼저 묻는다. 콘텐츠에는 기본값을 단정하지 않고 "처음부터 자동일 수 있으니 수동으로 바꿔 두라"고 쓴다(Claude Code 앱 권한 모드 안내와 같은 표현). 안전 도움말(13364135)에는 Manually approve·Automatically approve·Skip all approvals라는 이름도 보이지만 콘텐츠에서는 수동·자동만 쓴다. 근거: https://support.claude.com/en/articles/16761823 , https://support.claude.com/en/articles/13364135
- 새 화면에서 자리를 옮긴 것: 예전 Cowork 작업은 대화 목록(최근 항목)에, Cowork 전역 지침은 설정의 Claude 지침(Instructions for Claude, 새 설정 화면은 Your Claude 아래, 예전 설정 화면은 Account 아래. 경로는 콘텐츠에 쓰지 않는다)에, 웹 검색 스위치는 없어짐(필요할 때 알아서 검색), Research는 입력창의 더하기(+) 버튼에서, 결과 저장 폴더는 설정의 저장소 폴더, 열어 준 폴더 목록은 설정의 신뢰할 수 있는 폴더. 모델 선택과 데스크톱 앱의 Code 탭은 그대로.
- 새 화면에서 긴 작업은 노트북을 닫아도 클라우드에서 계속되고, 휴대폰 앱에서 진행 상황을 볼 수 있다. 단 컴퓨터의 폴더를 쓰는 작업은 데스크톱 앱이 열려 있어야 한다.
- 새 화면에서 당장 안 되는 것(바뀔 수 있음, 2026-10-25 공식 도움말 기준, 2026-12-08 재확인: 목록 같음, 새 모습에서는 예전 Cowork 작업을 Library에서 찾음, Dispatch는 2026-12-11 종료되어 목록에서 빠짐): 시크릿 채팅에서 파일 생성·코드 실행 불가(2026-11-24 갱신, 이전에는 "이전 화면으로 열림"), 검색에 이전 Cowork 작업이 나오지 않음, 대화 분기 불가, 프로젝트의 "GitHub에서 추가" 불가. 콘텐츠에는 초보 과정에서 마주칠 수 있는 앞의 세 가지만 쓴다.
- 적용 현황(2026-11-06 확인, 2026-12-08 재확인: 도움말 첫머리가 "Pro·Max·Ultra에서 쓸 수 있다"로 바뀌었으나 "계정마다 시기가 다르다"는 절은 그대로이고, 되돌릴 수 없다는 문장이 Pro·Max·Ultra로 한정되었다): 통합 화면은 Pro·Max·Ultra에 단계적으로 적용 중이다. Team은 베타, Enterprise는 10-23부터 정식이며 둘 다 관리자가 "Chat and Cowork unified"를 켠 곳에서만 바뀐다. 무료 요금제는 공식 문서에 언급이 없다. 콘텐츠에는 "개인 유료 요금제부터, 관리자가 있는 계정은 관리자가 켜야"까지만 쓴다. 근거: https://claude.com/resources/articles/unified-claude-enterprise
- Claude Docs(문서), Claude Slides(발표 자료), Claude Design(시각 자료)은 2026-10-08부터 베타가 끝나 무료를 포함한 모든 요금제에서 쓸 수 있다(Enterprise는 10-15부터 기본 켜짐). 통합 화면 도움말(16761823)은 아직 "유료 요금제"라고 적혀 있으나 더 새로운 발표와 아티팩트 도움말(17153992)을 따른다. 대화창에 말로 요청하거나 왼쪽 메뉴의 아티팩트(Artifacts)에서 고른다. 설정 > 기능(Capabilities)의 "클라우드 코드 실행과 파일 만들기"(새 설정 화면에서는 "파일 만들기 및 편집", Create and edit files)가 꺼져 있으면 쓸 수 없다(기본값은 단정하지 않는다). 콘텐츠에는 "무료 요금제를 포함해 모든 요금제에서"까지만 쓰고 날짜는 쓰지 않는다. 사용법은 `features/docs-and-slides` 한 페이지에서 가르친다(2026-11-06 아티팩트 도움말 기준): 대화에서 요청하거나 입력창의 결과물(Output) 메뉴·왼쪽 아티팩트 탭의 서식에서 시작, 직접 편집하거나 문서에서 부분을 골라 "Edit with Claude", 처음에는 나만 볼 수 있음, 공유(2026-12-17 공유 도움말 기준): 무료는 "Only you"와 "Anyone with the link"(문서·슬라이드·시트, 가입 30일 이상), Pro·Max·Ultra는 여기에 이메일 초대(베타). 링크로 연 사람은 보기만 한다. 2026-12-14 16시(태평양 시간) 이후 만든 대부분의 문서와 대부분의 아티팩트는 링크만으로 Claude 계정·로그인 없이 열리고, 그 전 문서와 모든 시트는 로그인해야 열린다. 로그인하지 않은 사람에게는 댓글·차트·도표 일부가 보이지 않는다. 보기 권한으로도 대부분의 문서를 내보낼 수 있다. 문서 삭제는 휴지통 없이 즉시이며 공유받은 사람도 못 연다. 공유 설정은 웹·데스크톱에서만 바꾼다. 콘텐츠는 날짜 대신 "예전에 만든 문서"로 쓴다. 내보내기(Export)는 문서 → Word·PDF·Markdown·HTML·일반 텍스트·구글 문서, 슬라이드 → PowerPoint·PDF·구글 슬라이드, 디자인 → zip·PDF·PowerPoint·HTML. 같은 자리에 있는 Claude Data(옛 이름 Dashboards, 2026-11-10 정식, 유료 요금제, 데이터 커넥터 필요)와 Claude Motion(Team·Enterprise 베타)은 초보 과정에서 다루지 않는다. Sheets·Whiteboards는 아래 "Claude 기능 더 쓰기" 절을 따른다. 근거: https://claude.com/resources/articles/dashboards-and-motion , https://support.claude.com/en/articles/17153992 , https://support.claude.com/en/articles/9547008 , https://support.claude.com/en/articles/16923645
- 외부 서비스 연결(커넥터), 내장 브라우저, 컴퓨터 사용은 심화 주제다. 기본 과정에서는 언급만 하거나 생략한다. 반복 작업 예약과 Google·Microsoft 추가 기능은 2026-11부터 `features` 과정에서 다룬다(아래 "Claude 기능 더 쓰기" 절). Google 파일을 Claude에서 바로 만드는 커넥터는 여전히 심화 주제다.
- Claude Duet(2026-10-21 발표): 연결한 앱(메일·캘린더 등)을 살피며 먼저 알려 주고 일을 대신하는 별도 앱. 2026-12-10 연구 미리보기를 벗어나 Pro·Max·Ultra·Team에서 쓸 수 있게 되었으나, 메일과 일정을 스스로 살피는 에이전트라 초보 교사 과정에서는 계속 다루지 않는다. 근거: https://claude.com/resources/articles/claude-duet

## Claude 기능 더 쓰기 (2026-11-06 공식 도움말 기준, 2026-11-10 재확인, `features` 과정)

- 표·화이트보드(2026-11-10 출시, 2026-11-17 확인, `features/sheets-and-whiteboards`): Claude Sheets와 Claude Whiteboards는 아티팩트의 새 종류이며 Pro·Max·Ultra·Team·Enterprise의 베타(무료 요금제 없음). Team은 기본 켜짐, Enterprise는 소유자가 조직 설정 > 아티팩트에서 켜야 한다. 대화에서 요청하거나 아티팩트 탭의 Sheets·Whiteboard 타일에서 시작, 처음에는 나만 볼 수 있고 공유(Share)로 함께 편집. Sheets: 탭·탭을 넘나드는 수식·서식·조건부 서식·드롭다운·체크박스·차트, Claude가 고친 칸은 표시됨, 칸을 골라 질문, 댓글, 버전 기록으로 복원(이후 수정은 사라짐), CSV·구글 시트·엑셀 가져오기와 붙여넣기, 내보내기는 .xlsx·CSV, 연결한 앱의 실시간 데이터는 못 가져옴. 2026-11-24 도움말 갱신: 플랫폼은 웹·데스크톱·iOS·Android(휴대폰 "일부만" 문구 삭제됨), 아직 없는 기능은 여러 개 고르는 드롭다운·PDF 내보내기, 지원 안 하는 엑셀 기능은 매크로·VBA·Power Query·DAX·인쇄 레이아웃(피벗 테이블·범위 보호는 목록에서 빠졌으나 된다고 쓰지도 않는다). 칸에 `=` 뒤 말로 적고 Write this formula, 오류 칸은 Fix with Claude(둘 다 Keep/Discard), Claude가 고친 직후 카드의 Undo로 그 변경만 취소(카드가 사라지면 버전 기록), 정렬·필터·찾아 바꾸기·셀 기록 있음, "링크가 있는 모든 사람" 공유는 Claude 로그인 사용자만 보기 전용. 아티팩트 도움말(17153992, 2026-11-24 갱신): 휴대폰 앱에서도 아티팩트를 만들고 보고 고칠 수 있으나 공유 설정은 웹·데스크톱에서. 이미 엑셀·구글 시트에 있는 파일은 추가 기능을 쓰라고 공식 문서가 구분한다. Whiteboards: 말하기·쓰기·스케치로 생각을 넣으면 Claude가 묶고 순서를 정하고 화살표로 이음, 영역을 드래그해 그 부분만 질문, 문서·발표 자료로 바꾸기, 공유 > 내보내기에서 PNG, 웹·데스크톱·휴대폰 모두, 연결한 앱 정보는 쓰지 않음. 받아쓰기는 브라우저 언어를 따르고 한국어를 지원한다. 학생 개인정보가 든 표는 만들지 말라고 함께 쓴다. 근거: https://claude.com/resources/articles/sheets-whiteboards-data , https://support.claude.com/en/articles/18324300 , https://support.claude.com/en/articles/18324319 , https://support.claude.com/en/articles/17153992
- 아티팩트를 앱으로 설치(2026-11-24 출시, 2026-11-30 확인, `features/install-as-app`): Free·Pro·Max·Ultra·Team·Enterprise에 차례대로 열리는 베타. Windows·Mac의 Claude 데스크톱 앱(6.28899.0 이상)과 Linux 데스크톱 앱(18.19841.1 이상, 2026-12-07 도움말 갱신)에서, 웹·휴대폰 안 됨. 설치 메뉴가 바로 안 보이면 세부 정보(Details) 아래에 있다. Team은 기본 켜짐(전체 사용 권한만 관리자가 켜야 함), Enterprise는 소유자가 켜야 함, K-12 조직과 Claude for Teachers에서는 전체 사용 불가이고 설치 자체가 꺼져 있을 수 있음. 데스크톱 앱 본 창에서 아티팩트의 제목 메뉴나 오른쪽 클릭(또는 공유) > Install as app > Install. 열기: Windows 시작 메뉴·바탕화면의 Claude Apps, Mac 홈 폴더 Applications의 Claude Apps·Spotlight, 데스크톱 앱 File > Apps(Windows는 ☰ 안). 설치한 앱은 같은 아티팩트라 고치면 함께 바뀌고, 열려면 온라인·로그인 필요. 권한은 알림·키보드 단축키·다른 창 위에 떠 있기(마우스 위치도 읽음)·메뉴 막대/알림 영역 아이콘·이 컴퓨터 전체 사용(Full access) 다섯 가지를 각각 Allow/Don't allow로 묻고, 허락은 그 버전에만(고치면 다시 물음). Anthropic은 앱을 검사하지 않는다. 개인 요금제에서는 나 말고 누가 만든 앱이든 "조직 밖"으로 보고 전체 사용 요청을 대체로 막는다. 권한 변경은 Windows 제목 표시줄 오른쪽 클릭, Mac 메뉴 막대 앱 이름 > Permissions. 제거는 File > Apps > Uninstall(아티팩트는 남음). 서식에서 시작한 Docs·Slides·Sheets와 예전 아티팩트, Cowork 라이브 아티팩트는 설치 안 됨. 브라우저의 "Dock에 추가·바로가기"는 링크일 뿐 앱 기능이 없다. 사용량에 포함. 콘텐츠는 "이미 만든 도구를 설치하고 권한을 다루는 법"만 가르치고 도구 만드는 요령은 다루지 않는다(아래 "다루지 않는 것" 결정 유지). 전체 사용은 허락하지 말라고 쓴다. 근거: https://support.claude.com/en/articles/18516354 , https://claude.com/resources/articles/install-as-app
- 차트·그림(custom visuals): 따로 켤 것 없이 "그림으로 그려 줘", "차트로" 요청. 모든 요금제, 웹·데스크톱만(휴대폰 앱에는 안 보임), 베타. 누르고 조절할 수 있음. 자동 저장 안 됨 → 이미지로 복사, 내려받기(svg/html), 아티팩트로 저장. 근거: https://support.claude.com/en/articles/13979539
- 깊이 조사(Research): 유료 요금제(Pro·Max·Ultra·Team·Enterprise), 웹·데스크톱·휴대폰. 입력창 더하기(+) → Research, 새 화면은 `/deep-research`. 여러 번 검색해 출처가 달린 긴 보고서. 휴대폰에서 시작하면 커넥터를 쓰지 않고 웹만 검색. 소요 시간은 "몇 분"까지만 쓴다. 근거: https://support.claude.com/en/articles/11088861
- 반복 작업 예약(scheduled tasks): 유료 요금제, 이전 Cowork 화면과 새 화면 모두. 새 화면은 대화에서 "매주 ○요일 ○시에" 말하고 예약(Schedule) 확인, 이전 화면은 왼쪽 예약됨(Scheduled) → 새 작업. 주기는 매시간·매일·매주·평일·수동. 클라우드에서 돌아 컴퓨터가 꺼져도 실행, 단 내 컴퓨터의 폴더·앱이 필요한 작업은 컴퓨터에서만. 예약됨에서 지난 실행 확인, 일시 중지·재개·삭제, 지시·주기 직접 수정, 지금 바로 한 번 실행(Run on demand, 2026-11-10 확인). 연결한 서비스·스킬·플러그인을 평소 작업처럼 쓴다. 보내기·삭제·구매처럼 되돌리기 어려운 일은 예약하지 말라고 안내한다. 근거: https://support.claude.com/en/articles/13854387 , https://support.claude.com/en/articles/13364135
- 음성: 음성 모드는 모든 요금제, 휴대폰·웹·데스크톱, 휴대폰에서 가장 좋음. 2026-12-04 도움말에서 기능 전체의 베타 표기가 빠지고 영어 외 언어만 베타로 남았다. Apple Watch에서도 대화할 수 있다(2026-12-01, 모든 요금제). Claude Code(데스크톱 Code 탭·claude.ai/code)의 음성 통화: 입력창의 Talk to Claude 버튼, Pro·Max·Ultra·Team 공개 베타(2026-12-15), 허락 질문과 계획 승인은 화면에서 답하고 End call로 끊는다. 근거: https://code.claude.com/docs/en/desktop#talk-to-claude-in-a-voice-call 소리 파형 버튼, 기본 핸즈프리. 말하는 언어는 설정의 음성 항목에서 따로 정함(앱 표시 언어와 별개). 새 화면에서는 작업 중인 대화에서도 쓸 수 있음. 받아쓰기(마이크 버튼)는 말을 글로 바꿔 입력창에 넣는다. 영어 외 언어는 베타이며 2026-11 지원 언어가 늘었다. 말하는 언어는 설정 > 기능(Capabilities)의 음성 > 말하는 언어(없으면 설정 > 일반의 음성)에서 정한다. 경로는 콘텐츠에 쓰지 않는다. 근거: https://support.claude.com/en/articles/11101966
- 추가 기능: Claude for Google Workspace(구글 문서·시트·슬라이드)는 유료 요금제 공개 베타, 구글 Workspace 마켓플레이스에서 설치, 파일에서 확장 프로그램 → Claude → Open Claude, 관리자가 도메인에 배포 가능. Microsoft 365용(엑셀·파워포인트·워드·아웃룩) 추가 기능이 있고 Claude 설정의 스킬을 함께 쓴다. Microsoft 쪽 요금제 범위는 문서마다 달라 단정하지 않는다("공식 안내 확인"). 한글(hwp/hwpx)용은 없다. 근거: https://claude.com/resources/articles/claude-now-works-in-google-docs-sheets-and-slides , https://support.claude.com/en/articles/12512180
- 시크릿 대화(incognito): 모든 요금제. 프로젝트 밖에서 새 대화를 열 때 유령 아이콘. 대화 목록·메모리에 남지 않고 기존 메모리도 쓰지 않으며 학습에 쓰이지 않음. 단 기본 30일 보관(Enterprise는 조직 설정). 새 화면에서도 쓸 수 있으나 파일 생성·코드 실행 불가(2026-11-24 도움말: "이전 화면으로 열린다"는 문구가 빠지고 "still work, but can't create files or run code"로 바뀜). 프로젝트 안에서 한 대화만 메모리를 끄려면 첫 메시지 전 더하기(+) 메뉴에서 Memory를 끈다(대화는 목록에 남음). "시크릿이라도 개인정보는 넣지 않는다"를 함께 쓴다. 근거: https://support.claude.com/en/articles/12260368
- 다루지 않는 것: 메모리·개인 지침(사용자 지정 지침), 아티팩트로 교실 도구 만들기(만든 도구를 앱으로 설치하는 단계는 위 항목에서 다룬다), 스킬로 학교 양식 가르치기, 파일 형식별 요령은 동료 교사의 공개 자료가 자세히 다루므로 이 사이트에서 중복해 쓰지 않는다(2026-11-06 결정). Personal Finance(미국 한정), Claude Duet, Claude Data(옛 Dashboards)·Motion도 다루지 않는다. Claude Meetings(2026-11-12, Team·Enterprise 베타, 구글 Meet 통화에 Claude 참여), 대화 옆에 외부 앱을 여는 인터랙티브 커넥터, Claude for Teachers(미국 K-12 교사 전용 무료 프로그램)도 다루지 않는다. Claude Ship(2026-11-23 베타, Team·Enterprise, GitHub PR 리뷰·수정·승인 에이전트, Claude Code의 `/ship` 명령)도 개발 팀용이라 다루지 않는다. 월간 돌아보기(Reflect, 2026-11-24 정식, 설정 > Wellbeing), 연결한 앱과 파일 주고받기(2026-11-24 유료 베타)도 다루지 않는다. 2026-12-08 점검: 독립 사이트 claude.ai/design 종료(12-14, Claude 안으로 통합), Claude Science의 Claude 안 통합(베타), Data 서식(Pro 이상), 휴대폰 앱의 퀴즈·번역 카드, 조직용 관리 기능(모바일 접근 제한, 자동 연결, 플러그인 페이지)도 다루지 않는다. 도움말 릴리스 노트는 claude.com/changelog로 옮겨졌다. 2026-12-17 점검: 휴대폰 홈 화면 위젯 만들기(12-14, 유료 베타), Claude 프로필(Max·Ultra 베타), Claude 계정으로 플러그인·Vercel 로그인(12-16), 아티팩트 안에서 Claude에게 묻기(일부 계정 베타), 인터랙티브 애니메이션(유료 베타), 시트·화이트보드의 Send to(다른 도구로 보내기), Claude for Microsoft 365 개선, 조직용 관리 기능(Security Center, 태그, 모델 라우터 등)도 다루지 않는다. 근거: https://claude.com/resources/articles/introducing-claude-ship

## Claude Code 앱

- Claude 데스크톱 앱의 Code 영역에서 쓴다. 터미널(CLI) 버전도 있지만 이 사이트는 앱을 기준으로 한다.
- 흐름: 프로젝트 폴더 선택 → 대화창에 요청 → Claude가 파일을 만들고 수정 → 변경 내용과 실행 결과 확인.
- Claude가 파일을 바꾸거나 명령을 실행하기 전에 허락을 묻는 경우가 있다. 처음에는 하나씩 확인하며 허락하는 쪽을 권한다.
- 권한 모드(2026-10-06 공식 문서 기준, 2026-12-08 위치 재확인): 입력창 아래 줄(실행 환경·폴더 선택과 같은 줄, 보내기 버튼 근처)에 모드 선택이 있다. 예전 화면은 환경·폴더가 입력창 위에 있었으므로 콘텐츠는 "입력창 아래쪽, 보내기 버튼 근처"로 쓰고 정확한 칸 순서는 단정하지 않는다. **수동**(Manual)은 파일을 고치거나 명령을 실행하기 전에 매번 묻고, **자동**(Auto)은 묻지 않고 진행하되 안전 검사가 뒤에서 돈다. 그 밖에 편집 허용(Accept edits), 계획(Plan)이 있고, 모두 작업 중에 바꿀 수 있다. 최근 버전은 세션이 자동으로 시작할 수 있으므로 초보 콘텐츠는 "처음에 수동으로 맞추라"고 안내한다. 한 번 고른 모드는 그 폴더에서 기억된다(계획은 그 대화에만 적용). 모드 이름은 앱 언어·버전에 따라 영어로 보일 수 있고, 예전 버전은 Ask permissions·Auto accept edits·Plan mode라고 불렀다. 근거: https://code.claude.com/docs/en/permission-modes , https://code.claude.com/docs/en/desktop#choose-a-permission-mode
- 클라우드 세션(2026-10-25 공식 문서 기준, 심화 주제 `advanced/cloud`): 내 컴퓨터가 아니라 Anthropic이 관리하는 가상 컴퓨터에서 Claude Code가 일한다. 웹(claude.ai/code, "Claude Code on the web"), 휴대폰 앱의 Code 탭, 데스크톱 앱(새 작업의 실행 환경 선택에서 Cloud), 터미널에서 시작한다. Pro·Max·Team과 일부 Enterprise 좌석에서 쓸 수 있고 무료 요금제는 해당 없다. GitHub 연결이 필요하고(처음 한 번 승인, 비공개 저장소는 Claude GitHub 앱 설치 필요), 이미 있는 저장소에서 시작한다(새 프로젝트는 GitHub에서 README가 있는 저장소를 먼저 만든다). 저장소를 복제해 작업한 뒤 결과를 새 브랜치로 올리고, 대화 옆에서 바뀐 내용을 보고 PR을 만든다. 노트북을 닫아도 계속되고 다른 기기에서 이어 본다. 권한 모드는 편집 허용·계획·자동만 있고 수동은 없다. 그래서 초보 콘텐츠는 "계획"으로 시작하라고 안내한다. 내 컴퓨터의 설정·`.env.local`은 없고 저장소만 있다(설정값은 클라우드 환경의 환경변수에). 사용량은 요금제 사용량에서 차감되고 가상 컴퓨터 요금은 따로 없다. 기본 환경은 자주 쓰는 패키지 저장소에만 접속할 수 있다(Trusted). 데스크톱 앱 문서는 클라우드 세션에서 미리보기 화면이 되는지 밝히지 않으므로 콘텐츠는 Vercel 브랜치 미리보기 주소로 확인하라고 쓴다. 웹·앱 메뉴 이름(Changes, Create PR 등)은 단정하지 않는다. 내 컴퓨터의 세션을 휴대폰에서 조종하는 Remote Control, 터미널 전용 기능(--cloud, teleport), 클라우드 환경 설정 세부, Claude Code의 Projects 메뉴(새 버전 프로젝트, 아래 항목)는 다루지 않는다. 근거: https://code.claude.com/docs/en/web-quickstart , https://code.claude.com/docs/en/claude-code-on-the-web , https://code.claude.com/docs/en/desktop 2026-11 Claude Code 변경 기록에는 Anthropic 호스팅 환경에서 저장소 없이 시작하는 "No repository" 선택지가 추가되었으나 공식 시작 문서는 여전히 GitHub 저장소를 전제하므로 콘텐츠는 저장소 기준을 유지한다.
- 앱 안에서 만든 웹페이지를 미리 볼 수 있는 브라우저 화면이 있다. 터미널 화면도 있지만 초보자가 직접 명령을 칠 필요는 없다.
- (2026-12-08 공식 문서 확인) 데스크톱 앱에 Claude Code가 들어 있어 Node.js나 CLI를 따로 설치할 필요가 없다. Code는 앱 사이드바 맨 위의 Code 탭에 있다(아이콘만 보이면 올려 보면 이름이 나온다). 데스크톱 앱은 Windows·Mac에 더해 Linux(베타)도 있다.
- 작업 중 멈추기·방향 바꾸기: 멈춤 버튼을 누르면 바로 멈추고, 진행 중에 고칠 말을 적어 Enter를 누르면 멈추지 않고 그 말을 전달한다.
- 바뀐 부분 보기: 자동·편집 허용 모드에서는 파일을 고친 뒤 `+12 -1` 같은 줄 수 표시가 생기고, 누르면 파일별로 바뀐 줄을 보는 화면(diff view, Changes)이 열린다. 수동 모드에서는 바뀔 내용을 먼저 보여 주고 승인·거절 버튼을 준다. 콘텐츠는 "더한 줄과 지운 줄이 표시된다" 정도로만 쓰고 색 이름에 기대지 않는다.
- 미리보기 창(Browser pane): Claude가 개발 서버를 켜고 미리보기 창에서 화면을 직접 열어 눌러 보며 스스로 확인할 수 있다(스크린샷, 클릭, 입력). "미리보기로 확인해 줘"라고 언제든 부탁할 수 있다. 마지막 확인은 사람이 한다.
- 대화창에 `@파일이름`을 적으면 그 파일을 대화에 바로 불러온다. 초보 콘텐츠에서는 팁으로만 쓴다.
- Chat·Cowork·Code는 같은 요금제 사용량을 함께 쓴다(숫자는 쓰지 않는다). 폴더 전체를 읽는 긴 작업일수록 많이 쓴다.
- 되돌리기(체크포인트)는 Claude가 고친 내 폴더의 파일에만 해당한다. 데이터베이스에 저장·삭제된 내용, 이미 배포한 것, 보낸 메시지처럼 바깥에 영향을 준 일은 되돌리지 못한다.
근거: https://code.claude.com/docs/en/desktop-quickstart , https://code.claude.com/docs/en/desktop#preview-your-app , https://code.claude.com/docs/en/desktop#review-changes-with-diff-view , https://code.claude.com/docs/en/how-claude-code-works
- Claude에게 실행, 미리보기, 오류 확인, Git 저장, GitHub 업로드, 배포까지 말로 요청할 수 있다. 다만 계정 로그인(GitHub, Vercel 등)은 사용자가 직접 브라우저에서 해야 한다.
- 오류 메시지는 복사해서 대화창에 붙여 넣거나, 화면을 캡처해서 붙여 넣으면 Claude가 읽는다.
- Code 탭의 Projects 메뉴(베타, 2026-11-23 공식 문서 기준): 이 사이트가 말하는 "프로젝트(프로그램 하나의 파일이 든 폴더)"와 다른 기능이다. 조정 대화 하나와 그 대화가 시작하는 여러 작업 갈래(thread)로 이루어지고, 갈래는 대부분 클라우드 세션이다(원격 제어로 내 컴퓨터의 폴더에서 돌릴 수도 있다). Pro·Max·Ultra에서 순차 공개 중이고 Team·Enterprise는 아직 없다. 사이드바의 Projects(또는 더 보기 아래)에 보인다. 코드를 다루려면 github.com 저장소와 Claude GitHub 앱 설치가 필요하다. 한 사람 전용이라 공유되지 않는다. 한 세션보다 사용량이 빨리 준다. 터미널·VS Code에는 없다. 데스크톱 앱에서 내 컴퓨터 폴더로 일하는 방법은 그대로다: 입력창 아래 실행 환경 선택에서 Local(내 컴퓨터)을 고르고, 옆의 프로젝트 폴더 선택에서 폴더를 연다. 2026-12 문서에는 입력창이 창 가운데에 있는 새 작업 화면도 있다. 그 화면은 첫 칸이 폴더 메뉴(최근 폴더 또는 Open a folder), 둘째 칸이 Runs on(Local/Cloud)으로 순서가 반대다. 그래서 콘텐츠는 칸 순서를 쓰지 않고 "폴더를 여는 메뉴", "실행 환경"으로만 쓴다(기존 콘텐츠가 이미 그렇다). 근거: https://code.claude.com/docs/en/desktop#start-a-session-from-a-centered-prompt-box 콘텐츠: 초보 과정은 폴더를 여는 방식만 가르치고, `code/what-is-a-project`와 `code/new-project`에서 "Projects 메뉴는 다른 기능이니 열지 않아도 된다"고 알린다. 근거: https://code.claude.com/docs/en/claude-projects , https://code.claude.com/docs/en/desktop-quickstart
- 프로젝트마다 `CLAUDE.md` 같은 지침 파일을 둘 수 있다. 이것은 심화 주제다.
- 지침 파일 읽는 규칙(2026년 9월 업데이트부터): 프로젝트 폴더(와 그 위 폴더)에 `CLAUDE.md`가 없으면 `AGENTS.md`를 읽는다. 둘 다 있으면 기본값으로 `CLAUDE.md`만 읽는다. 둘을 함께 쓰려면 `CLAUDE.md`에 `@AGENTS.md` 한 줄을 적어 불러온다(불러온 파일을 먼저 읽고 나머지를 읽는다). 앱이 오래된 버전이면 `AGENTS.md`를 읽지 않는다. 읽는 규칙을 바꾸는 설정은 초보 콘텐츠에서 다루지 않는다. 근거: https://code.claude.com/docs/en/memory

## Git · GitHub · Vercel

- Git: 프로젝트의 변경 내용을 기록하는 도구. 게임의 세이브 포인트에 비유한다. 저장 단위를 커밋(commit)이라 부른다.
- GitHub: 프로젝트를 온라인에 보관하고 공유하는 서비스. 보관함 하나를 저장소(Repository)라 부른다. 계정은 무료로 만들 수 있다.
- GitHub에 올리는 일은 Claude Code에 말로 요청할 수 있다. 처음 한 번은 GitHub 로그인 승인이 필요하다.
- Vercel: 웹사이트를 인터넷에 올려 주는 서비스. GitHub 저장소를 연결하면 자동으로 배포된다. 무료 요금제로 시작할 수 있다.
- GitHub에 새 내용을 올리면(push) Vercel이 자동으로 다시 배포한다.
- 환경변수: Vercel 프로젝트 설정의 Environment Variables 메뉴에 등록한다. 등록 후에는 다시 배포해야 반영된다.

## 데이터 저장

- LocalStorage: 브라우저 안에 데이터를 저장하는 작은 보관함. 서버와 회원가입이 필요 없다. 같은 기기의 같은 브라우저에서만 보인다. 브라우저 데이터를 지우면 사라진다.
- Firebase: Google의 앱 개발 플랫폼. 이 사이트의 예제는 Firebase를 기준으로 한다. 사용하는 기능은 Firestore(데이터베이스), Authentication(로그인, Google 로그인 우선), 실시간 구독.
- Supabase: PostgreSQL 기반 서비스. 소개와 비교는 하되 예제 프로젝트에서는 Firebase 하나로 끝까지 간다.
- Firebase 웹 설정값(apiKey 등)은 브라우저에 노출되는 공개 설정값이다. 이것을 숨기는 것이 보안이 아니다. 실제 접근 권한은 보안 규칙(Firestore Security Rules)으로 제한한다.
- 로컬 설정값은 `.env.local`에 두고 Git에 올리지 않는다(`.gitignore`). 배포 환경에서는 Vercel 환경변수에 등록한다.
- 사용자별 데이터는 사용자 ID(uid)를 기준으로 구분한다. 이메일을 핵심 식별자로 쓰지 않는다.
- 역할(교사/관리자, 학생)에 따른 권한은 화면에서 버튼을 숨기는 것으로 끝나지 않는다. 보안 규칙에서 제한해야 한다.
- 학교에서 학생 데이터를 다룰 때는 기관의 개인정보 지침을 확인해야 한다. 예제에서는 가상의 데이터를 쓴다.

## 쓰지 말아야 할 것

- 구체적인 가격, 사용량 한도, 출시일 (예외: Chat·Cowork 통합은 "2026년 9월부터 단계적으로"까지만 쓴다)
- 특정 모델 이름의 성능 비교
- "왼쪽 위 두 번째 아이콘"처럼 위치를 단정하는 표현
- 실제 학생·교사 개인정보로 보이는 예시
- 실제 API 키, 비밀번호, 계정 정보 (예시는 `여기에-키-입력` 같은 자리표시자)
