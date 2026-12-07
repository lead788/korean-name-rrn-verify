'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	verifyNameRrn: { path: "/rest/name_rrn_auth", method: "POST" },
};

/** 이름·주민번호 일치 확인 */
function verifyNameRrn(input, options) {
	return request(OPS.verifyNameRrn, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		verifyNameRrn: bind(verifyNameRrn),
	};
}

module.exports = verifyNameRrn;
module.exports.default = verifyNameRrn;
Object.assign(module.exports, { verifyNameRrn, createClient, ApickError });
