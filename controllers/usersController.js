const User = require("../models/users");
const nodemailer = require("nodemailer");

const usersRegister = async (req, res) => {
  const { fullname, email, phone, address, gender } = req.body;

  try {
    // check if the email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "Email already exists" });
    }

    const newUser = new User({
      fullname,
      email,
      phone,
      address,
      gender,
    });
    // save the user
    await newUser.save();

    // send congratulation email
    const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASSWORD,
      },
    });
    await transporter.sendMail({
      from: "TechRise Oyo <noreply@techriseoyo.com>",
      to: email,
      subject: "🎉 Congratulations! You've Completed TechRise Oyo Training!",
      html: `
    <div style="font-family: 'Poppins', Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f5f7fa; padding: 20px;">
      <!-- Import Poppins Google Font -->
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;700&display=swap" rel="stylesheet">

      <!-- Header Section -->
      <div style="background: linear-gradient(135deg, #005B8F, #00C4B4); padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
        <h1 style="color: #ffffff; margin: 0; font-size: 30px; font-weight: 700;">🎉 CONGRATULATIONS!</h1>
        <p style="color: #e6f0fa; margin: 10px 0 0 0; font-size: 16px; font-weight: 400;">You've Successfully Completed TechRise Oyo Training</p>
      </div>
      
      <!-- Main Content Section -->
      <div style="background-color: #ffffff; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
        <h2 style="color: #005B8F; margin-top: 0; font-size: 24px; font-weight: 600;">Dear ${fullname},</h2>
        
        <p style="color: #333333; line-height: 1.7; font-size: 15px;">
          We are excited to celebrate your successful completion of the <strong>TechRise Oyo</strong> one-week free digital skill acquisition training program, proudly organized by the <strong>National Association of Oyo Students (NAOS)</strong> in partnership with <strong>OyoTechHub</strong>!
        </p>
        
        <!-- Achievement Section -->
        <div style="background-color: #e6f0fa; border-left: 4px solid #00C4B4; padding: 15px; margin: 20px 0; border-radius: 6px;">
          <p style="margin: 0; color: #005B8F; font-weight: 600; font-size: 16px;">🚀 Your Achievements:</p>
          <ul style="color: #333333; margin: 10px 0 0 0; padding-left: 20px; font-size: 15px;">
            <li>Mastered a comprehensive digital skills curriculum</li>
            <li>Acquired cutting-edge technological knowledge</li>
            <li>Connected with a vibrant community of tech enthusiasts</li>
            <li>Positioned yourself for exciting career opportunities</li>
          </ul>
        </div>
        
        <p style="color: #333333; line-height: 1.7; font-size: 15px;">
          Your commitment and enthusiasm throughout the program have been truly inspiring. You are now a proud member of the TechRise Oyo success story!
        </p>
        
        <!-- Call to Action Section -->
        <div style="background-color: #00C4B4; color: #ffffff; padding: 20px; text-align: center; border-radius: 6px; margin: 25px 0;">
          <h3 style="margin: 0 0 10px 0; font-size: 20px; font-weight: 600;">🌟 Ready to Soar! 🌟</h3>
          <p style="margin: 0; font-size: 15px;">Your tech journey is just beginning!</p>
        </div>
        
        <p style="color: #333333; line-height: 1.7; font-size: 15px;">
          Thank you for joining this transformative initiative. We wish you continued success in all your future endeavors!
        </p>
        
        <!-- Signature Section -->
        <div style="margin-top: 30px; padding-top: 20px; border-top: 2px solid #005B8F;">
          <p style="color: #005B8F; font-weight: 600; margin: 0; font-size: 15px;">Best Regards,</p>
          <p style="color: #555555; margin: 5px 0 0 0; font-size: 14px;">The TechRise Oyo Team</p>
          <p style="color: #555555; margin: 5px 0 0 0; font-size: 13px;">Organized by NAOS in Partnership with OyoTechHub</p>
        </div>
      </div>
      
      <!-- Footer Section -->
      <div style="text-align: center; padding: 15px; color: #555555; font-size: 12px;">
        <p style="margin: 0;">© 2025 TechRise Oyo - NAOS & OyoTechHub Partnership</p>
      </div>
    </div>
  `,
    });

    // return a success message
    res.json({ message: "User created successfully" });
  } catch (error) {
    console.error("Error during signup:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// get all users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({ success: true, users });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = { usersRegister, getAllUsers };
