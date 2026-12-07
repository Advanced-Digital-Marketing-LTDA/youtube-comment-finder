/** Shared facts for the legal pages. The operator is the company that also runs the Moderaty moderation tool. */

export const LEGAL_VERSION = '1.0';
export const LEGAL_EFFECTIVE_DATE = '7 December 2026';
export const LEGAL_KICKER = 'YouTube Comment Finder';

export const OPERATOR = {
	name: 'Advanced Digital Marketing LTDA',
	cnpj: '68.425.709/0001-72',
	address: 'Avenida Paulista 777 ANDAR 15 CONJ 15 SALA 3408 SAO PAULO, SP BRASIL',
	email: 'contact@moderaty.com',
	dpo: 'Andrew Philip Weilbacher'
} as const;

export interface LegalTocEntry {
	id: string;
	label: string;
}

export interface LegalPageMeta {
	path: string;
	title: string;
	description: string;
	toc: LegalTocEntry[];
}

const toc = (labels: string[]): LegalTocEntry[] => labels.map((label, i) => ({ id: `s${i + 1}`, label: `${i + 1}. ${label}` }));

export const TERMS_PAGE: LegalPageMeta = {
	path: '/terms/',
	title: 'Terms of Service',
	description: 'The terms for using YouTubeCommentFinder.app, the free YouTube comment search tool run by Advanced Digital Marketing LTDA.',
	toc: toc([
		'Agreement',
		'The Service',
		'YouTube API Services',
		'Acceptable Use',
		'Daily Limits',
		'Intellectual Property',
		'Availability and Changes',
		'Warranty Disclaimer',
		'Limitation of Liability',
		'Changes to These Terms',
		'Governing Law',
		'Contact'
	])
};

export const PRIVACY_PAGE: LegalPageMeta = {
	path: '/privacy/',
	title: 'Privacy Policy',
	description: 'What YouTubeCommentFinder.app processes when you search YouTube comments, why, for how long, and your rights under the LGPD.',
	toc: toc([
		'Who We Are',
		'The Data We Process, and Why',
		'YouTube API Services Disclosures',
		'Sharing and Recipients',
		'International Transfers',
		'Cookies and Audience Measurement',
		'Security',
		'Your Rights',
		'Children',
		'Changes to This Policy',
		'Language and Governing Law'
	])
};
