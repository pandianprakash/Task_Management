const SibApiV3Sdk = require("sib-api-v3-sdk");

export async function sendInviteMail(
  from: string,
  to: string,
  url_link: string,
  subject: string
) {
  try {
    const defaultClient = SibApiV3Sdk.ApiClient.instance;
    const apiKey = defaultClient.authentications["api-key"];
    apiKey.apiKey = process.env.EMAIL_API_KEY as string;
    const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();

    const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
    sendSmtpEmail.subject = subject;
    sendSmtpEmail.htmlContent = `
      <h4>Click below to join Workspace</h4>
      <a href="${url_link}" target="_blank">Accept Invite</a>
      <p>If you received this mail by mistake, ignore it.</p>
    `;
    sendSmtpEmail.sender = { email: from, name: "Task Manager App" };
    sendSmtpEmail.to = [{ email: to }];

    const data = await apiInstance.sendTransacEmail(sendSmtpEmail);
    console.log("✅ Invite sent:", data);
    return "success";
  } catch (error: any) {
    console.error("❌ sendInviteMail error:", error.message);
    throw new Error("Failed to send invite");
  }
}
