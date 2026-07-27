import {
  COMPLIANCE_LABELS,
  REASON_LABELS,
  StatementData,
} from "@/lib/statement";
import { getEnforcementBody } from "@/lib/enforcement-bodies";
import { formatDate } from "@/lib/utils";

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function complianceSentence(data: StatementData): string {
  const status = data.complianceStatus
    ? COMPLIANCE_LABELS[data.complianceStatus]
    : "[compliance status]";
  return `${data.legalName || "[organisation]"} is ${status} with EN 301 549 / WCAG 2.2 Level AA.`;
}

export function buildStatementMarkdown(data: StatementData): string {
  const body = getEnforcementBody(data.country);
  const lines: string[] = [];

  lines.push(`# Accessibility Statement`);
  lines.push("");
  lines.push(
    `This accessibility statement applies to ${data.websiteUrl || "[website URL]"} operated by ${data.legalName || "[organisation legal name]"}.`
  );
  lines.push("");
  lines.push(`## 1. Compliance status`);
  lines.push("");
  lines.push(complianceSentence(data));
  lines.push("");
  lines.push(
    `This is a self-declared statement based on the organisation's own assessment. It is not a certification and does not constitute legal advice.`
  );
  lines.push("");
  lines.push(`## 2. Non-accessible content`);
  lines.push("");

  const meaningful = data.nonConformances.filter((n) => n.description.trim());
  if (meaningful.length === 0) {
    lines.push(
      data.complianceStatus === "full"
        ? "No known non-accessible content is declared at this time."
        : "Non-accessible content has not yet been itemised in this draft."
    );
  } else {
    meaningful.forEach((item, index) => {
      lines.push(`### Issue ${index + 1}`);
      lines.push("");
      lines.push(item.description.trim());
      lines.push("");
      lines.push(`- **Reason:** ${REASON_LABELS[item.reason]}`);
      if (item.alternativeText.trim()) {
        lines.push(`- **Accessible alternative:** ${item.alternativeText.trim()}`);
      }
      if (item.wcagRefs.trim()) {
        lines.push(`- **WCAG references:** ${item.wcagRefs.trim()}`);
      }
      lines.push("");
    });
  }

  lines.push(`## 3. Preparation of this statement`);
  lines.push("");
  lines.push(
    `- **Date prepared:** ${data.datePrepared ? formatDate(data.datePrepared) : "[date prepared]"}`
  );
  lines.push(
    `- **Date last reviewed:** ${data.dateLastReviewed ? formatDate(data.dateLastReviewed) : "[date last reviewed]"}`
  );
  lines.push(
    `- **Method:** ${
      data.evaluationMethod === "third_party"
        ? "Third-party evaluation"
        : data.evaluationMethod === "self_assessment"
          ? "Self-assessment"
          : "[evaluation method]"
    }`
  );
  lines.push("");
  lines.push(`## 4. Feedback and contact information`);
  lines.push("");
  lines.push(
    `If you encounter an accessibility barrier on this website, please contact:`
  );
  lines.push("");
  lines.push(`- **Email / contact:** ${data.feedbackContact || data.contactEmail || "[feedback contact]"}`);
  if (data.contactPhone.trim()) {
    lines.push(`- **Phone:** ${data.contactPhone.trim()}`);
  }
  lines.push(`- **Response time:** ${data.responseTime || "[response time]"}`);
  lines.push("");
  lines.push(`## 5. Enforcement procedure`);
  lines.push("");
  if (body) {
    lines.push(
      `If you are not satisfied with our response, you may contact the relevant national enforcement body:`
    );
    lines.push("");
    lines.push(`- **Authority:** ${body.authorityName}`);
    lines.push(`- **Website:** ${body.url}`);
    lines.push("");
    lines.push(
      `Please confirm that this is the correct competent authority for your jurisdiction before publishing.`
    );
  } else {
    lines.push(
      `Please insert the link to the national enforcement body for your country.`
    );
  }
  lines.push("");
  lines.push("---");
  lines.push("");
  lines.push(
    `*Generated with AccessDossier as a documentation aid. This statement is the organisation's own declaration and is not a certificate of compliance.*`
  );

  return lines.join("\n");
}

export function buildStatementHtml(data: StatementData): string {
  const body = getEnforcementBody(data.country);
  const meaningful = data.nonConformances.filter((n) => n.description.trim());

  const issuesHtml =
    meaningful.length === 0
      ? `<p>${
          data.complianceStatus === "full"
            ? "No known non-accessible content is declared at this time."
            : "Non-accessible content has not yet been itemised in this draft."
        }</p>`
      : meaningful
          .map((item, index) => {
            return `<article>
  <h3>Issue ${index + 1}</h3>
  <p>${escapeHtml(item.description.trim())}</p>
  <ul>
    <li><strong>Reason:</strong> ${escapeHtml(REASON_LABELS[item.reason])}</li>
    ${
      item.alternativeText.trim()
        ? `<li><strong>Accessible alternative:</strong> ${escapeHtml(item.alternativeText.trim())}</li>`
        : ""
    }
    ${
      item.wcagRefs.trim()
        ? `<li><strong>WCAG references:</strong> ${escapeHtml(item.wcagRefs.trim())}</li>`
        : ""
    }
  </ul>
</article>`;
          })
          .join("\n");

  const method =
    data.evaluationMethod === "third_party"
      ? "Third-party evaluation"
      : data.evaluationMethod === "self_assessment"
        ? "Self-assessment"
        : "[evaluation method]";

  return `<!-- Accessibility Statement — self-declared documentation, not a certification -->
<section class="accessibility-statement" lang="en">
  <h1>Accessibility Statement</h1>
  <p>This accessibility statement applies to <a href="${escapeHtml(data.websiteUrl || "#")}">${escapeHtml(data.websiteUrl || "[website URL]")}</a> operated by ${escapeHtml(data.legalName || "[organisation legal name]")}.</p>

  <h2>1. Compliance status</h2>
  <p>${escapeHtml(complianceSentence(data))}</p>
  <p>This is a self-declared statement based on the organisation's own assessment. It is not a certification and does not constitute legal advice.</p>

  <h2>2. Non-accessible content</h2>
  ${issuesHtml}

  <h2>3. Preparation of this statement</h2>
  <ul>
    <li><strong>Date prepared:</strong> ${escapeHtml(data.datePrepared ? formatDate(data.datePrepared) : "[date prepared]")}</li>
    <li><strong>Date last reviewed:</strong> ${escapeHtml(data.dateLastReviewed ? formatDate(data.dateLastReviewed) : "[date last reviewed]")}</li>
    <li><strong>Method:</strong> ${escapeHtml(method)}</li>
  </ul>

  <h2>4. Feedback and contact information</h2>
  <p>If you encounter an accessibility barrier on this website, please contact:</p>
  <ul>
    <li><strong>Email / contact:</strong> ${escapeHtml(data.feedbackContact || data.contactEmail || "[feedback contact]")}</li>
    ${data.contactPhone.trim() ? `<li><strong>Phone:</strong> ${escapeHtml(data.contactPhone.trim())}</li>` : ""}
    <li><strong>Response time:</strong> ${escapeHtml(data.responseTime || "[response time]")}</li>
  </ul>

  <h2>5. Enforcement procedure</h2>
  ${
    body
      ? `<p>If you are not satisfied with our response, you may contact the relevant national enforcement body:</p>
  <ul>
    <li><strong>Authority:</strong> ${escapeHtml(body.authorityName)}</li>
    <li><strong>Website:</strong> <a href="${escapeHtml(body.url)}">${escapeHtml(body.url)}</a></li>
  </ul>
  <p><em>Please confirm that this is the correct competent authority for your jurisdiction before publishing.</em></p>`
      : `<p>Please insert the link to the national enforcement body for your country.</p>`
  }

  <p><small>Generated with AccessDossier as a documentation aid. This statement is the organisation's own declaration and is not a certificate of compliance.</small></p>
</section>`;
}
