import { Resend } from "resend";
import {config} from "../config/config.js";
const resend = new Resend(config.RESEND_API_KEY);

export const sendResetEmail = async (email, resetLink) => {
    try {
        const response = await resend.emails.send({
            from: "Your App <onboarding@resend.dev>",
            to: email,
            subject: "Reset Your Password",

            html: `
                <div style="font-family: Arial; padding: 20px;">
                    <h2>Password Reset Request</h2>

                    <p>
                        We received a request to reset your password.
                    </p>

                    <p>
                        Click the button below to reset your password.
                    </p>

                    <a href="${resetLink}"
                       style="
                       background-color: #000;
                       color: white;
                       padding: 12px 20px;
                       text-decoration: none;
                       border-radius: 5px;
                       display: inline-block;
                       ">
                       Reset Password
                    </a>

                    <p>
                        This link will expire in 15 minutes.
                    </p>

                    <p>
                        If you did not request this, ignore this email.
                    </p>
                </div>
            `
        });

        return response;

    } catch (error) {
        console.error("Resend Email Error:", error);
        throw error;
    }
};