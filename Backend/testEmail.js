import { sendResetEmail } from "./src/services/emailService.js";

try {
  const result = await sendResetEmail(
    "hdamruthesh222@gmail.com",
    "http://localhost:5173/reset-password/test-token"
  );

  console.log("Email sent successfully!");
  console.log(result);
} catch (error) {
  console.log("Email Error:", error);
}