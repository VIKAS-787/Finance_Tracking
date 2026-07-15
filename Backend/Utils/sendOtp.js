// Mock OTP sender for development. Replace with Nodemailer/Twilio in production.
const sendOtp = async (email, otp) => {
  console.log(`[OTP SERVICE] Sent OTP ${otp} to ${email}`);
  return true;
};

module.exports = sendOtp;