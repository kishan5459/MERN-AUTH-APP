import jwt from "jsonwebtoken"

export const generateTokenAndSetCookie = (res, userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    "expiresIn": "7d"
  })

  res.cookie("token", token, {
    httpOnly: true, // http only, not client side js
    secure: process.env.NODE_ENV === "production", // for https
    sameSite: "strict", //prevent xsrf
    maxAge: 7 * 24 * 60 * 60 * 1000
  })

  return token
}