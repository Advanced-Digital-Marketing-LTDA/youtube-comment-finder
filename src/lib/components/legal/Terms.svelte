<script lang="ts">
	import { OPERATOR, PRIVACY_PAGE } from '$lib/legal';
	import { COMMENT_SEARCH_LIMIT_COPY, COMMENT_SEARCH_VIDEO_ALLOWANCE } from '$lib/tools/commentSearchLimits';
</script>

<p>These Terms are drafted to comply with the Brazilian Consumer Protection Code (Lei no 8.078/1990 — CDC), the LGPD (Lei no 13.709/2018), the Marco Civil da Internet (Lei no 12.965/2014), and with the YouTube API Services Terms of Service.</p>

<h2 id="s1">1. Agreement</h2>
<p><strong>1.1</strong> These Terms of Service (Terms) are a binding contract between you and {OPERATOR.name}, identified in Section 12 (we, us). They govern your use of YouTubeCommentFinder.app, a free web tool that searches the public comments on YouTube videos (the Service).</p>
<p><strong>1.2</strong> You accept these Terms by using the Service. If you do not agree, do not use it.</p>
<p><strong>1.3</strong> Our <a href={PRIVACY_PAGE.path}>Privacy Policy</a> explains what the Service processes and forms part of these Terms.</p>

<h2 id="s2">2. The Service</h2>
<p><strong>2.1</strong> You paste a link to a public YouTube video or Short and type a keyword, phrase or @mention. The Service asks YouTube for the matching public comments and shows them to you. It needs no account and no sign-in.</p>
<p><strong>2.2</strong> YouTube decides what counts as a match and which comments it returns. The Service shows what YouTube sends and does not guarantee that every matching comment appears.</p>
<p><strong>2.3</strong> The Service is free. Links on the site to the Moderaty comment moderation tool lead to a separate service with its own terms, which apply if you sign up there.</p>

<h2 id="s3">3. YouTube API Services</h2>
<p><strong>3.1</strong> The Service uses YouTube API Services. By using the Service, you agree to be bound by the YouTube Terms of Service, available at <a href="https://www.youtube.com/t/terms" target="_blank" rel="noreferrer">https://www.youtube.com/t/terms</a>.</p>
<p><strong>3.2</strong> Our use of information received from YouTube API Services is described in our Privacy Policy, which references the Google Privacy Policy at <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">https://policies.google.com/privacy</a>.</p>
<p><strong>3.3</strong> We are not affiliated with, sponsored, or endorsed by YouTube or Google. YouTube and Google are not parties to these Terms and have no obligations to you under them.</p>

<h2 id="s4">4. Acceptable Use</h2>
<p>You must not, and must not allow anyone to:</p>
<ul>
	<li>(a) use the Service in violation of law, the YouTube Terms of Service, the YouTube API Services Terms of Service, or third-party rights;</li>
	<li>(b) use the Service or its results to harass, threaten, dox, or discriminate against anyone;</li>
	<li>(c) scrape, overload, probe, or disrupt the Service, get around its limits (for example by rotating IP addresses), or access it by automated means; or</li>
	<li>(d) resell or republish the Service or its results as your own product.</li>
</ul>

<h2 id="s5">5. Daily Limits</h2>
<p><strong>5.1</strong> Each visitor can load {COMMENT_SEARCH_VIDEO_ALLOWANCE} videos per day, counted per IP address and reset at midnight Pacific time. {COMMENT_SEARCH_LIMIT_COPY}. These limits keep the Service within YouTube's daily quota for everyone.</p>
<p><strong>5.2</strong> We may change the limits, or block an IP address that breaches Section 4, without notice.</p>

<h2 id="s6">6. Intellectual Property</h2>
<p><strong>6.1</strong> We own the Service, including its software and design. You may use it for its intended purpose while these Terms apply. No other rights are granted.</p>
<p><strong>6.2</strong> Comments belong to their authors and are shown as YouTube returns them. We claim no ownership over them.</p>

<h2 id="s7">7. Availability and Changes</h2>
<p><strong>7.1</strong> We provide the Service on a best-efforts basis and do not guarantee uninterrupted or error-free operation. It depends on YouTube, Google and our hosting provider, which may change or stop their services at any time.</p>
<p><strong>7.2</strong> We may change, suspend, or discontinue the Service or any feature at any time.</p>

<h2 id="s8">8. Warranty Disclaimer</h2>
<p><strong class="highlight">8.1 TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE SERVICE IS PROVIDED AS IS AND AS AVAILABLE, WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, COMPLETENESS OF SEARCH RESULTS, AND NON-INFRINGEMENT.</strong></p>
<p><strong class="highlight">8.2 IF YOU ARE A CONSUMER, THIS DISCLAIMER DOES NOT EXCLUDE OR LIMIT RIGHTS THAT CANNOT BE WAIVED UNDER THE CDC, WHICH PREVAIL OVER THIS CLAUSE.</strong></p>

<h2 id="s9">9. Limitation of Liability</h2>
<p><strong class="highlight">9.1 TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, WE SHALL NOT BE LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR FOR LOSS OF PROFITS, REVENUE, DATA, OR GOODWILL, ARISING OUT OF OR RELATED TO THE SERVICE.</strong></p>
<p><strong class="highlight">9.2 NOTHING IN THESE TERMS EXCLUDES OR LIMITS LIABILITY THAT CANNOT LAWFULLY BE EXCLUDED OR LIMITED, INCLUDING LIABILITY FOR WILLFUL MISCONDUCT (DOLO), UNDER THE LGPD, AND, WHERE YOU ARE A CONSUMER, LIABILITY THAT THE CDC RENDERS NON-WAIVABLE.</strong></p>

<h2 id="s10">10. Changes to These Terms</h2>
<p><strong>10.1</strong> We may update these Terms by publishing a new version on this page with its effective date. Changes never apply retroactively. Continued use after the effective date constitutes acceptance.</p>

<h2 id="s11">11. Governing Law</h2>
<p><strong>11.1</strong> These Terms are governed by the laws of Brazil.</p>
<p><strong>11.2</strong> If you are a Consumer, you may bring claims in the courts of your domicile, as provided by the CDC. Otherwise, the courts of the judicial district of our registered seat in Brazil have exclusive jurisdiction, except where applicable law provides otherwise.</p>
<p><strong>11.3</strong> These Terms are published in English. A Portuguese version will be made available and, once published, will prevail for users domiciled in Brazil.</p>

<h2 id="s12">12. Contact</h2>
<p>Service operator: {OPERATOR.name}, CNPJ {OPERATOR.cnpj}, registered address {OPERATOR.address}.</p>
<p>Support and notices: <a href="mailto:{OPERATOR.email}">{OPERATOR.email}</a>.</p>
<p>Data Protection Officer (Encarregado de Proteção de Dados): {OPERATOR.dpo}, <a href="mailto:{OPERATOR.email}">{OPERATOR.email}</a>.</p>
