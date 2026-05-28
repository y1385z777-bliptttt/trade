import nodemailer from 'nodemailer'

type InquiryPayload = Record<string, unknown>

const escapeHtml = (value: unknown) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')

const formatFieldName = (key: string) =>
  key
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase())

export default defineEventHandler(async (event) => {
  const body = await readBody<InquiryPayload>(event)
  const config = useRuntimeConfig()

  const requiredConfig = {
    smtpHost: config.smtpHost,
    smtpPort: config.smtpPort,
    smtpUser: config.smtpUser,
    smtpPass: config.smtpPass,
    mailTo: config.mailTo
  }

  const missing = Object.entries(requiredConfig)
    .filter(([, value]) => !value)
    .map(([key]) => key)

  if (missing.length) {
    throw createError({
      statusCode: 500,
      statusMessage: `Missing mail config: ${missing.join(', ')}`
    })
  }

  const source = String(body.source || 'Landing page form')
  const submittedAt = new Date().toISOString()

  const rows = Object.entries(body)
    .filter(([key]) => key !== 'source')
    .map(([key, value]) => `
      <tr>
        <td style="padding:8px 12px;border:1px solid #ddd;font-weight:700;">${escapeHtml(formatFieldName(key))}</td>
        <td style="padding:8px 12px;border:1px solid #ddd;">${escapeHtml(value)}</td>
      </tr>
    `)
    .join('')

  const text = [
    `Source: ${source}`,
    `Submitted at: ${submittedAt}`,
    '',
    ...Object.entries(body)
      .filter(([key]) => key !== 'source')
      .map(([key, value]) => `${formatFieldName(key)}: ${String(value ?? '')}`)
  ].join('\n')

  const transporter = nodemailer.createTransport({
    host: String(config.smtpHost),
    port: Number(config.smtpPort || 465),
    secure: Number(config.smtpPort || 465) === 465,
    auth: {
      user: String(config.smtpUser),
      pass: String(config.smtpPass)
    }
  })

  await transporter.sendMail({
    from: `"R&L Uniform Website" <${config.smtpUser}>`,
    to: String(config.mailTo),
    replyTo: typeof body.email === 'string' ? body.email : undefined,
    subject: `New B2B Workwear Inquiry - ${source}`,
    text,
    html: `
      <div style="font-family:Arial,sans-serif;color:#171717;">
        <h2>New B2B Workwear Inquiry</h2>
        <p><strong>Source:</strong> ${escapeHtml(source)}</p>
        <p><strong>Submitted at:</strong> ${escapeHtml(submittedAt)}</p>
        <table style="border-collapse:collapse;width:100%;max-width:760px;">
          ${rows}
        </table>
      </div>
    `
  })

  return { ok: true }
})
