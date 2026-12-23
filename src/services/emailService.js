import emailjs from '@emailjs/browser';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const COMPANY_EMAIL = import.meta.env.VITE_COMPANY_EMAIL || 'teamundong@gmail.com';

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const isSafeHttpUrl = (value) => {
  try {
    const parsed = new URL(String(value).trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

const formatDateTime = (date) =>
  date.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });

/**
 * Sends a registration form submission directly via EmailJS.
 *
 * @param {Object} params
 * @param {string} params.registrationType - 'Athlete' | 'Coach' | 'School'
 * @param {string} params.subject - Email subject line
 * @param {string} params.applicantName - Sender/contact display name
 * @param {string} params.applicantEmail - Sender/contact email for reply-to
 * @param {Array<{ label: string, value: string, isLink?: boolean }>} params.fields - Ordered form fields
 * @param {string} [params.cvLink] - Optional CV link for Coach applications
 */
export const sendRegistrationEmail = async ({
  registrationType,
  subject,
  applicantName,
  applicantEmail,
  fields,
  cvLink = ''
}) => {
  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
    throw new Error(
      'EmailJS is not configured. Please set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY.'
    );
  }

  const submittedAt = formatDateTime(new Date());

  const cleanFields = fields
    .map(({ label, value, isLink }) => ({
      label,
      value: value === undefined || value === null || String(value).trim() === '' ? 'N/A' : String(value).trim(),
      isLink: Boolean(isLink)
    }));

  const message = [
    `New ${registrationType} Registration Received`,
    '',
    ...cleanFields.map(({ label, value }) => `${label}:\n${value}`),
    '',
    `Submitted At:\n${submittedAt}`
  ].join('\n\n');

  const htmlRows = cleanFields
    .map(({ label, value, isLink }) => {
      const renderedValue =
        isLink && isSafeHttpUrl(value)
          ? `<a href="${escapeHtml(value)}" target="_blank" rel="noopener noreferrer" style="color:#3E3EAD;text-decoration:underline;">${escapeHtml(value)}</a>`
          : escapeHtml(value).replace(/\n/g, '<br />');

      return `
        <tr>
          <td style="padding:8px 12px;border-bottom:1px solid #eeeeee;font-weight:700;color:#111111;vertical-align:top;width:220px;">${escapeHtml(label)}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #eeeeee;color:#333333;vertical-align:top;">${renderedValue}</td>
        </tr>`;
    })
    .join('');

  const messageHtml = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:680px;margin:0 auto;color:#111111;">
      <h2 style="margin:0 0 16px 0;color:#111111;">${escapeHtml(subject)}</h2>
      <table style="width:100%;border-collapse:collapse;border:1px solid #eeeeee;border-radius:8px;">
        <tbody>
          ${htmlRows}
          <tr>
            <td style="padding:8px 12px;font-weight:700;color:#111111;vertical-align:top;">Submitted At</td>
            <td style="padding:8px 12px;color:#333333;vertical-align:top;">${escapeHtml(submittedAt)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  `.trim();

  const templateParams = {
    subject,
    to_email: COMPANY_EMAIL,
    registration_type: registrationType,
    from_name: applicantName,
    from_email: applicantEmail,
    reply_to: applicantEmail,
    cv_link: cvLink,
    submitted_at: submittedAt,
    message,
    message_html: messageHtml
  };

  return emailjs.send(
    EMAILJS_SERVICE_ID,
    EMAILJS_TEMPLATE_ID,
    templateParams,
    { publicKey: EMAILJS_PUBLIC_KEY }
  );
};
