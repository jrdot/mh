# 주문모아 (가칭)

쇼핑몰 주문·구매 내역을 사용자 로그인 세션으로 수집해 파일(xlsx·CSV·JSON·ZIP·HTML), Notion, Google Sheets로 내보내는 Chrome 확장 앱. 1차 지원 쇼핑몰은 쿠팡이며, 각 쇼핑몰의 공식 앱이 아님.

## 문서
- [개발 계획서](docs/01-개발계획서.md)
- [개발 절차서](docs/02-개발절차서.md)
- [체크리스트](docs/03-체크리스트.md)
- [인터뷰 결과서](docs/interviews/20261207-주문수집앱.md)

## 구조
| 경로 | 내용 |
| --- | --- |
| `apps/extension` | WXT + Preact + TypeScript 확장 앱 |
| `apps/auth-server` | Notion OAuth 토큰 교환용 Cloudflare Workers(Hono) |
| `apps/site` | 개인정보처리방침·OAuth 완료 페이지 |
| `design` | Penpot 토큰 export·시안 이미지 |
| `docs` | 설계·절차·체크리스트·recon |

## 명령
```
npm install        # 의존성 설치
npm run dev        # 확장 개발 모드
npm run build      # 확장 빌드
npm run check      # typecheck + lint + test
```
