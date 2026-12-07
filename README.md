# korean-name-rrn-verify — 실명 확인(이름·주민번호 일치) (Korean real-name verification by name and resident number)

[![npm](https://img.shields.io/npm/v/korean-name-rrn-verify.svg)](https://www.npmjs.com/package/korean-name-rrn-verify) [![license](https://img.shields.io/npm/l/korean-name-rrn-verify.svg)](LICENSE)

**이름과 주민등록번호가 일치하는지 확인하는 실명 확인 Node.js 라이브러리.** Check that a name matches a Korean resident registration number.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

## 30초 시작

```bash
npm install korean-name-rrn-verify
```

```js
const { verifyNameRrn } = require('korean-name-rrn-verify');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await verifyNameRrn({ name: 'sample-name', rrn1: 'sample-rrn1', rrn2: 'sample-rrn2' });
console.log(result.data);
```

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-name-rrn-verify)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await verifyNameRrn({ name: 'sample-name', rrn1: 'sample-rrn1', rrn2: 'sample-rrn2' }, { test: true });
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `verifyNameRrn()` | 이름·주민번호 일치 확인 | 60P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `verifyNameRrn(input, options?)` — 이름·주민번호 일치 확인

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 확인할 사람의 한글 성명입니다. 주민등록상 이름과 같아야 하며 공백 없이 보냅니다. 예: 홍길동 |
| `rrn1` | string | 필수 | 주민등록번호 앞 6자리입니다. 정확히 6자여야 합니다. 예: 900101 |
| `rrn2` | string | 필수 | 주민등록번호 뒤 7자리입니다. 정확히 7자여야 하며 하이픈을 붙이지 않습니다. 문서 예시는 뒷자리를 가린 값입니다. |

응답 예시:

```json
{
  "data": {
    "result": 1,
    "msg": "실명과 주민등록번호가 일치합니다.",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 741,
    "pl_id": 1252133
  }
}
```

오류 응답(요금 차감 없음):

| HTTP | `error.code` | 메시지 |
| --- | --- | --- |
| 400 | - | [name] 입력 항목을 확인해 주세요. |
| 400 | - | [rrn1] 입력 항목을 확인해 주세요. |
| 400 | - | [rrn2] 입력 항목을 확인해 주세요. |
| 200 | - | (없음) `data.result` -1 |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 자주 묻는 질문

**주민번호는 어떻게 보내나요?**

앞 6자리(rrn1)와 뒤 7자리(rrn2)로 나누어 보냅니다. 입력값은 저장하지 않고 전달만 합니다.

**조회가 실패하면 요금이 나가나요?**

오류 응답은 요금이 차감되지 않습니다.

**먼저 요금 없이 확인할 수 있나요?**

`{ test: true }` 옵션으로 요금 없는 고정 응답을 받아 연동을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-id-verify | [npm](https://www.npmjs.com/package/korean-id-verify) | [GitHub](https://github.com/lead788/korean-id-verify) |
| korean-account-holder | [npm](https://www.npmjs.com/package/korean-account-holder) | [GitHub](https://github.com/lead788/korean-account-holder) |

## 링크

- [개발가이드](https://apick.app/dev_guide/name_rrn_auth?utm_source=github&utm_medium=lib&utm_campaign=korean-name-rrn-verify)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-name-rrn-verify)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
