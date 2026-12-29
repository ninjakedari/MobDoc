import { Resend } from "resend";
import { buildFallbackHtml } from "../email/template.fallback.js";
import { renderFeatureAnnouncementTemplate } from "../email/template.renderer.js";
import { isValidEmailHtml } from "../email/template.validation.js";

// Created on first use so the server can start without a Resend key.
let resendClient;
const getResend = () => {
  resendClient ??= new Resend(process.env.RESEND_API_KEY);
  return resendClient;
};

export const getEmailTemplate = async (data) => {
  const rendered = renderFeatureAnnouncementTemplate(data);

  if (!isValidEmailHtml(rendered)) {
    return buildFallbackHtml(data);
  }

  return rendered;
};

export const sendEmail = async (subject, content, to) => {
  if (!to) {
    throw new Error("Email recipient is required");
  }

  if (!content || typeof content !== "object") {
    throw new Error("Email content is required and must be an object");
  }

  const html = await getEmailTemplate(content);

  const response = await getResend().emails.send({
    from: "MobDOC",
    to,
    subject,
    html,
  });

  return response;
};
