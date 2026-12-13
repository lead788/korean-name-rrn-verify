export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface VerifyNameRrnInput {
	/** 확인할 사람의 한글 성명입니다. 주민등록상 이름과 같아야 하며 공백 없이 보냅니다. 예: 홍길동 */
	name: string;
	/** 주민등록번호 앞 6자리입니다. 정확히 6자여야 합니다. 예: 900101 */
	rrn1: string;
	/** 주민등록번호 뒤 7자리입니다. 정확히 7자여야 하며 하이픈을 붙이지 않습니다. 외국인은 외국인등록번호 뒤 7자리를 넣습니다. 문서 예시는 뒷자리를 가린 값입니다. */
	rrn2: string;
	/** 확인 대상 구분입니다. 생략하면 번호 뒷자리 첫 글자(5~8)로 자동 판별하며, 5~8은 외국인등록번호(`frgnr`), 그 밖은 내국인 주민등록번호(`ntv`)입니다. 허용 값: `ntv`, `frgnr`. */
	kind?: string;
}
/** 이름·주민번호 일치 확인 */
export function verifyNameRrn(input: VerifyNameRrnInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	verifyNameRrn(input: VerifyNameRrnInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof verifyNameRrn;
export default main;
