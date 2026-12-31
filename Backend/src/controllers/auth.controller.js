import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken"
import { config } from "../config/config.js";
import crypto from "crypto";
import { sendResetEmail } from "../services/emailService.js";


async function sendTokenResponse(user, res, message) {

    const token = jwt.sign({
        id: user._id,
    }, config.JWT_SECRET, {
        expiresIn: "7d"
    })

    res.cookie("token", token)

    res.status(200).json({
        message,
        success: true,
        user: {
            id: user._id,
            email: user.email,
            contact: user.contact,
            fullname: user.fullname,
            role: user.role
        }
    })

}


export const register = async (req, res) => {
    const { email, contact, password, fullname, isSeller } = req.body;

    try {
        const existingUser = await userModel.findOne({
            $or: [
                { email },
                { contact }
            ]
        })

        if (existingUser) {
            return res.status(400).json({ message: "User with this email or contact already exists" });
        }

        const user = await userModel.create({
            email,
            contact,
            password,
            fullname,
            role: isSeller ? "seller" : "buyer"
        })

        await sendTokenResponse(user, res, "User registered successfully")

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Server error" });
    }
}

export const login = async (req, res) => {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });

    if (!user) {
        return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
        return res.status(400).json({ message: "Invalid email or password" });
    }

    await sendTokenResponse(user, res, "User logged in successfully")
}
export const forgotPassword = async (req, res) => {

    try {
        const { email } = req.body;

        // 1. Check email
        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required"
            });
        }

        // 2. Find user
        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(200).json({
                success: true,
                message: "If an account exists, a reset link will be sent."
            });
        }

        // 3. Generate random token
        const resetToken = crypto.randomBytes(32).toString("hex");
        console.log("RESET TOKEN:", resetToken);
        // 4. Hash token
        const hashedToken = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");


        // 5. Save token in database
        user.resetPasswordToken = hashedToken;

        user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;

        await user.save();

    //  const resetLink =
       const resetLink =
    `http://localhost:5173/reset-password/${resetToken}`;
        // 7. Send email
        await sendResetEmail(user.email, resetLink);

        return res.status(200).json({
            success: true,
            message: "If an account exists, a reset link will be sent."
        });

    } catch (error) {
        console.log("Forgot Password Error:", error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

export const resetPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { password } = req.body;

        // 1. Validate input
        if (!token || !password) {
            return res.status(400).json({
                success: false,
                message: "Token and password are required"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters"
            });
        }

        // 2. Hash received token
        const hashedToken = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        // 3. Find user with valid token
        const user = await userModel.findOne({
            resetPasswordToken: hashedToken,
            resetPasswordExpires: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Invalid or expired reset link"
            });
        }

        // 4. Update password
        // Your User model pre-save hook automatically hashes it
        user.password = password;

        // 5. Clear reset token
        user.resetPasswordToken = null;
        user.resetPasswordExpires = null;

        // 6. Save changes
        await user.save();

        return res.status(200).json({
            success: true,
            message: "Password reset successfully. Please login."
        });

    } catch (error) {
        console.log("Reset Password Error:", error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

export const googleCallback = async (req, res) => {
    const { id, displayName, emails, photos } = req.user
    const email = emails[ 0 ].value;
    const profilePic = photos[ 0 ].value;


    let user = await userModel.findOne({
        email
    })

    if (!user) {
        user = await userModel.create({
            email,
            googleId: id,
            fullname: displayName,
        })
    }


    const token = jwt.sign({
        id: user._id,
    }, config.JWT_SECRET, {
        expiresIn: "7d"
    })

    res.cookie("token", token)

    res.redirect("http://localhost:5173/")
}