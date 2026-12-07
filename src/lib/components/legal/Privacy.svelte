<script lang="ts">
	import { OPERATOR, PRIVACY_PAGE } from '$lib/legal';
	import { COMMENT_SEARCH_VIDEO_ALLOWANCE } from '$lib/tools/commentSearchLimits';
</script>

<p>This Policy provides the information required by Article 9 of the Brazilian General Data Protection Law (Lei no 13.709/2018 — LGPD) in a clear, adequate and ostensible manner, and includes the disclosures required by the YouTube API Services Terms of Service.</p>

<h2 id="s1">1. Who We Are</h2>
<p><strong>1.1</strong> YouTubeCommentFinder.app (the Service) is a free tool for searching the public comments on YouTube videos. It is operated by {OPERATOR.name}, a company registered in Brazil, CNPJ {OPERATOR.cnpj}, registered address {OPERATOR.address} (we, us). For the personal data described in this Policy, we are the data controller under the LGPD. The same company also operates the Moderaty comment moderation service, which has its own privacy policy.</p>
<p><strong>1.2</strong> Our Data Protection Officer (Encarregado de Proteção de Dados) is {OPERATOR.dpo}, reachable at <a href="mailto:{OPERATOR.email}">{OPERATOR.email}</a>.</p>
<p><strong>1.3</strong> The Service has no accounts. You never give us your name, e-mail address or any login to use it.</p>

<h2 id="s2">2. The Data We Process, and Why</h2>
<p>We do not sell personal data, we do not use it for advertising profiling, and we do not train machine-learning models on it.</p>
<div class="table-wrap">
	<table>
		<thead>
			<tr>
				<th>Activity and data</th>
				<th>Specific purpose</th>
				<th>Legal basis (LGPD)</th>
				<th>Retention</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Daily video limit: a keyed hash (HMAC-SHA256) of your IP address, the IDs of the public videos you loaded, and the Pacific calendar day. Your IP address itself is never stored</td>
				<td>Enforce the limit of {COMMENT_SEARCH_VIDEO_ALLOWANCE} videos per visitor per day, which keeps the Service within YouTube's daily quota</td>
				<td>Legitimate interest (Art. 7, IX); you may object (Section 8)</td>
				<td>Until the day ends at midnight Pacific time; past days' rows are then deleted in batches on later requests</td>
			</tr>
			<tr>
				<td>Request rate limit: the same keyed hash of your IP address, a counter and when its 10-minute window started</td>
				<td>Prevent abuse and keep the Service available for everyone</td>
				<td>Legitimate interest (Art. 7, IX); you may object (Section 8)</td>
				<td>Until the window ends; ended windows are then deleted in batches on later requests</td>
			</tr>
			<tr>
				<td>Your search: the video link and the words you search for</td>
				<td>Send them to YouTube to fetch the matching comments, and keep them in the page address so you can share the search</td>
				<td>Legitimate interest (Art. 7, IX), to provide the search you asked for</td>
				<td>Not stored by us beyond the server logs below; the page address stays in your browser history</td>
			</tr>
			<tr>
				<td>Connection and application-access logs: IP address, date and time, the requested address</td>
				<td>Comply with Articles 13 and 15 of the Marco Civil da Internet; security and abuse prevention</td>
				<td>Legal obligation (Art. 7, II)</td>
				<td>6 months, then deleted</td>
			</tr>
			<tr>
				<td>E-mails you send us: your e-mail address and the content of your message</td>
				<td>Answer you</td>
				<td>Legitimate interest (Art. 7, IX)</td>
				<td>Up to 2 years after the last interaction</td>
			</tr>
		</tbody>
	</table>
</div>

<h2 id="s3">3. YouTube API Services Disclosures</h2>
<p><strong>3.1</strong> The Service uses YouTube API Services to look up a video you choose and search its public comments. By using the Service, you agree to be bound by the YouTube Terms of Service at <a href="https://www.youtube.com/t/terms" target="_blank" rel="noreferrer">https://www.youtube.com/t/terms</a>.</p>
<p><strong>3.2</strong> Information received from YouTube API Services is used only to show you the search results described in this Policy, in accordance with the Google Privacy Policy at <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">https://policies.google.com/privacy</a>.</p>
<p><strong>3.3</strong> Results, including comment text and commenters' public names and profile pictures, are sent to your browser and are not stored by us. Profile pictures and video thumbnails load directly from YouTube's image servers, which receive your IP address under the Google Privacy Policy.</p>
<p><strong>3.4</strong> The Service never asks for access to your YouTube or Google account, so there is no authorization to revoke. If you have authorized other apps, you can review them at <a href="https://security.google.com/settings/security/permissions" target="_blank" rel="noreferrer">https://security.google.com/settings/security/permissions</a>.</p>
<p><strong>3.5</strong> YouTube and Google operate under their own privacy policies, which we do not control and for which we are not responsible.</p>

<h2 id="s4">4. Sharing and Recipients</h2>
<p>We share personal data only with:</p>
<ul>
	<li>(a) Google LLC (YouTube API Services — United States), which receives the video ID and search words of each search, and, through its image servers, your IP address;</li>
	<li>(b) Contabo GmbH (server hosting — Germany), which runs the server the Service and its database live on, as our processor;</li>
	<li>(c) Proton AG (e-mail — Switzerland), which hosts our inbox if you write to us;</li>
	<li>(d) public authorities, courts, or regulators, only when required by law or court order, and limited to what is legally required; and</li>
	<li>(e) a successor entity in the event of a merger, acquisition, or sale of the Service, subject to this Policy.</li>
</ul>

<h2 id="s5">5. International Transfers</h2>
<p><strong>5.1</strong> Some recipients above are located outside Brazil. Transfers of personal data abroad occur only under a valid mechanism of Article 33 of the LGPD, recorded in our transfer records and available upon request.</p>

<h2 id="s6">6. Cookies and Audience Measurement</h2>
<p><strong>6.1</strong> The Service sets no cookies. It stores one value in your browser's session storage, so the moderation-tool pop-up shows at most once per browser session; it is erased when you close the tab.</p>
<p><strong>6.2</strong> Audience measurement is currently off: no analytics script loads. If we turn it on, it will use our own Umami instance, which counts page views without cookies. We will update this Policy before it starts, naming what it collects, where it runs and how long it keeps data.</p>

<h2 id="s7">7. Security</h2>
<p><strong>7.1</strong> We apply technical and organizational measures proportionate to the risk, including TLS encryption in transit, hashing IP addresses with a secret key before storage, least-privilege access and managed secrets storage. No method of transmission or storage is completely secure. If an incident may entail relevant risk or harm to you, we will notify the ANPD, and affected people where we can identify them, within the legal deadline.</p>

<h2 id="s8">8. Your Rights</h2>
<p><strong>8.1</strong> Under Article 18 of the LGPD, you have the right to: (I) confirmation that we process your data; (II) access; (III) correction; (IV) anonymization, blocking, or deletion of unnecessary, excessive, or unlawfully processed data; (V) portability, as regulated by the ANPD; (VI) information about the entities with which we share data; and (VII) opposition to processing based on legitimate interest.</p>
<p><strong>8.2</strong> To exercise any right, contact our DPO at <a href="mailto:{OPERATOR.email}">{OPERATOR.email}</a>. We respond within 15 days. Because we store only a keyed hash of your IP address, we may need your IP address and the date of your visit to find your data. Requests are free of charge.</p>
<p><strong>8.3</strong> You may also lodge a complaint with the ANPD (Autoridade Nacional de Proteção de Dados) at <a href="https://www.gov.br/anpd/pt-br" target="_blank" rel="noreferrer">https://www.gov.br/anpd/pt-br</a>.</p>

<h2 id="s9">9. Children</h2>
<p><strong>9.1</strong> The Service is not directed at children. Because it has no accounts, it collects no age, name or contact details from anyone. Search results can include comments written by minors; we show them as YouTube returns them and do not store them.</p>

<h2 id="s10">10. Changes to This Policy</h2>
<p><strong>10.1</strong> We may update this Policy by publishing a new version on this page, with its effective date, before the change takes effect. The current version is always at <a href={PRIVACY_PAGE.path}>{PRIVACY_PAGE.path}</a>.</p>

<h2 id="s11">11. Language and Governing Law</h2>
<p><strong>11.1</strong> This Policy is published in English. A Portuguese version will be made available and, once published, will prevail for data subjects located in Brazil. This Policy is governed by Brazilian law, in particular the LGPD and the Marco Civil da Internet (Law no 12.965/2014).</p>
