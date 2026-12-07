import { describe, expect, it } from 'vitest';
import { addSource, applySecurityHeaders, SECURITY_HEADERS } from './securityHeaders';

const POLICY = "default-src 'self'; script-src 'self' 'nonce-abc'; connect-src 'self'";
const UMAMI = { scriptSrc: 'https://umami.example/script.js', websiteId: '0f8c2b1e-3d4a-4b5c-8d6e-7f8091a2b3c4', origin: 'https://umami.example' };

describe('addSource', () => {
	it('appends the source to the named directive only', () => {
		expect(addSource(POLICY, 'connect-src', 'https://umami.example')).toBe("default-src 'self'; script-src 'self' 'nonce-abc'; connect-src 'self' https://umami.example");
	});

	it('does not mistake a directive that merely starts with the name', () => {
		expect(() => addSource("connect-src-elem 'self'", 'connect-src', 'https://umami.example')).toThrow('no connect-src');
	});
});

describe('applySecurityHeaders', () => {
	it('sets every fixed header', () => {
		const headers = new Headers();
		applySecurityHeaders(headers, null);
		for (const [name, value] of Object.entries(SECURITY_HEADERS)) expect(headers.get(name)).toBe(value);
	});

	it('leaves the report-only policy alone while Umami is off', () => {
		const headers = new Headers({ 'content-security-policy-report-only': POLICY });
		applySecurityHeaders(headers, null);
		expect(headers.get('content-security-policy-report-only')).toBe(POLICY);
	});

	it('adds the Umami origin to script-src and connect-src when Umami is on', () => {
		const headers = new Headers({ 'content-security-policy-report-only': POLICY });
		applySecurityHeaders(headers, UMAMI);
		expect(headers.get('content-security-policy-report-only')).toBe(
			"default-src 'self'; script-src 'self' 'nonce-abc' https://umami.example; connect-src 'self' https://umami.example"
		);
	});
});
