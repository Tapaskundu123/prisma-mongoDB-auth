import { generateToken } from "../cookies/getGenerateToken.js";

// This function takes a user object and sets JWT in cookie
export const cookieToken = (user, res) => {
  const token = generateToken(user.id);

  const options = {
    expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days
    httpOnly: true, // makes it secure (not accessible via JS)
  };

  // Hide password before sending response
  user.password = undefined;

  res
    .status(200)
    .cookie("token", token, options)
    .json({
      success: true,
      token,
      user,
      message: "Token stored successfully",
    });
};
