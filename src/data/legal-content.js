import { adminText } from '../utils/admin-content.js'

function legalText(key, { definition, link } = {}) {
  let text = adminText(key).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  if (definition) text = text.replace(/«[^»]+»/, '<span style="text-decoration: underline;">$&</span>')
  if (link) text = text.replace('www.medved.beer', '<a href="http://www.medved.beer/">www.medved.beer</a>')
  return text
}

export const legalContent = {
  privacy: {
    title: adminText('ru.privacy.document.title'),
    html: `
<p>${legalText('ru.privacy.document.introduction', { link: true })}</p>
<p><strong>${legalText('ru.privacy.document.definitions-heading')}</strong></p>
<p>${legalText('ru.privacy.document.definitions-intro')}</p>
<p>${legalText('ru.privacy.document.site-administration', { definition: true })}</p>
<p>${legalText('ru.privacy.document.personal-data', { definition: true })}</p>
<p>${legalText('ru.privacy.document.processing', { definition: true })}</p>
<p>${legalText('ru.privacy.document.confidentiality', { definition: true })}</p>
<p>${legalText('ru.privacy.document.user', { definition: true, link: true })}</p>
<p>${legalText('ru.privacy.document.cookies', { definition: true })}</p>
<p>${legalText('ru.privacy.document.ip-address', { definition: true })}</p>
<p>&nbsp;</p>
<p><strong>${legalText('ru.privacy.document.article-2-heading')}</strong></p>
<p>${legalText('ru.privacy.document.article-2-1', { link: true })}</p>
<p>${legalText('ru.privacy.document.article-2-2', { link: true })}</p>
<p>${legalText('ru.privacy.document.article-2-3', { link: true })}</p>
<p>${legalText('ru.privacy.document.article-2-4')}</p>
<p>&nbsp;</p>
<p><strong>${legalText('ru.privacy.document.article-3-heading')}</strong></p>
<p>${legalText('ru.privacy.document.article-3-1', { link: true })}</p>
<p>${legalText('ru.privacy.document.article-3-2', { link: true })}</p>
<p>${legalText('ru.privacy.document.article-3-2-1')}</p>
<p>${legalText('ru.privacy.document.article-3-2-2')}</p>
<p>${legalText('ru.privacy.document.article-3-2-3')}</p>
<p>${legalText('ru.privacy.document.article-3-2-4')}</p>
<p>${legalText('ru.privacy.document.article-3-3')}</p>
<ul>
<li>${legalText('ru.privacy.document.visitor-ip')}</li>
<li>${legalText('ru.privacy.document.visitor-cookies')}</li>
<li>${legalText('ru.privacy.document.visitor-browser')}</li>
<li>${legalText('ru.privacy.document.visitor-access-time')}</li>
<li>${legalText('ru.privacy.document.visitor-pages')}</li>
<li>${legalText('ru.privacy.document.visitor-referrer')}</li>
</ul>
<p>${legalText('ru.privacy.document.article-3-3-1')}</p>
<p>${legalText('ru.privacy.document.article-3-3-2')}</p>
<p>${legalText('ru.privacy.document.article-3-4')}</p>
<p>${legalText('ru.privacy.document.article-3-5')}</p>
<p>${legalText('ru.privacy.document.profiling')}</p>
<p>&nbsp;</p>
<p><strong>${legalText('ru.privacy.document.article-4-heading')}</strong></p>
<p>${legalText('ru.privacy.document.article-4-1', { link: true })}</p>
<p>${legalText('ru.privacy.document.article-4-1-1')}</p>
<p>${legalText('ru.privacy.document.article-4-1-2')}</p>
<p>${legalText('ru.privacy.document.article-4-1-3')}</p>
<p>${legalText('ru.privacy.document.legitimate-interest-examples')}</p>
<ul>
<li>${legalText('ru.privacy.document.interest-usage')}</li>
<li>${legalText('ru.privacy.document.interest-improvement')}</li>
<li>${legalText('ru.privacy.document.interest-offers')}</li>
<li>${legalText('ru.privacy.document.interest-consent')}</li>
</ul>
<p>${legalText('ru.privacy.document.article-4-3')}</p>
<p>${legalText('ru.privacy.document.information-request')}</p>
<p>${legalText('ru.privacy.document.user-identification')}</p>
<p>${legalText('ru.privacy.document.user-feedback')}</p>
<p>${legalText('ru.privacy.document.article-4-1-4')}</p>
<p>${legalText('ru.privacy.document.article-4-1-5')}</p>
<p>${legalText('ru.privacy.document.article-4-1-6')}</p>
<p>${legalText('ru.privacy.document.article-4-1-7')}</p>
<p>${legalText('ru.privacy.document.article-4-1-8')}</p>
<p>${legalText('ru.privacy.document.article-4-1-9')}</p>
<p>&nbsp;</p>
<p><strong>${legalText('ru.privacy.document.article-5-heading')}</strong></p>
<p>${legalText('ru.privacy.document.article-5-1')}</p>
<p>${legalText('ru.privacy.document.article-5-2')}</p>
<p>${legalText('ru.privacy.document.article-5-3')}</p>
<p><strong>${legalText('ru.privacy.document.article-6-heading')}</strong></p>
<p>${legalText('ru.privacy.document.article-6-1')}</p>
<p>${legalText('ru.privacy.document.article-6-1-1')}</p>
<p>${legalText('ru.privacy.document.article-6-1-2')}</p>
<p>${legalText('ru.privacy.document.article-6-1-3')}</p>
<p>${legalText('ru.privacy.document.article-6-2')}</p>
<p>${legalText('ru.privacy.document.article-6-2-1')}</p>
<p>${legalText('ru.privacy.document.article-6-2-2')}</p>
<p>${legalText('ru.privacy.document.article-6-2-3')}</p>
<p>&nbsp;</p>
<p><strong>${legalText('ru.privacy.document.article-7-heading')}</strong></p>
<p>${legalText('ru.privacy.document.article-7-1')}</p>
<p>${legalText('ru.privacy.document.article-7-2')}</p>
<p>${legalText('ru.privacy.document.article-7-2-1')}</p>
<p>${legalText('ru.privacy.document.article-7-2-2')}</p>
<p>${legalText('ru.privacy.document.article-7-2-3')}</p>
<p>${legalText('ru.privacy.document.article-7-2-4')}</p>
<p>${legalText('ru.privacy.document.article-7-3')}</p>
<p>&nbsp;</p>
<p><strong>${legalText('ru.privacy.document.article-8-heading')}</strong></p>
<p>${legalText('ru.privacy.document.article-8-1')}</p>
<p>${legalText('ru.privacy.document.article-8')}</p>
<p>${legalText('ru.privacy.document.article-8-3')}</p>
<p>${legalText('ru.privacy.document.article-8-4')}</p>
<p>&nbsp;</p>
<p><strong>${legalText('ru.privacy.document.article-9-heading')}</strong></p>
<p>${legalText('ru.privacy.document.article-9-1')}</p>
<p>${legalText('ru.privacy.document.article-9-2')}</p>
`,
  },
  disclaimer: {
    title: adminText('ru.disclaimer.document.title'),
    html: `
<h2>${legalText('ru.disclaimer.document.rights-heading')}</h2>
<p>${legalText('ru.disclaimer.document.rights')}</p>
<h2>${legalText('ru.disclaimer.document.contents-heading')}</h2>
<p>${legalText('ru.disclaimer.document.contents')}</p>
<h2>${legalText('ru.disclaimer.document.changes-heading')}</h2>
<p>${legalText('ru.disclaimer.document.changes')}</p>
<h2>${legalText('ru.disclaimer.document.links-heading')}</h2>
<p>${legalText('ru.disclaimer.document.links')}</p>
<p>${legalText('ru.disclaimer.document.third-party-contents')}</p>
`,
  },
}
