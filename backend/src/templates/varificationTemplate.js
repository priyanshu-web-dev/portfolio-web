export const varificationTemplate = ({name,varification_url})=>{
  return {
    subject:"varify you email address",
  text:`Hello ${name}
  Thanku you for creating an account.
  Please varify your email address by clicking the link below:
  ${varification_url} 
  this varification link will expiry in 15 minutes.
  if you did ot create this account,you can safely ignore this email.
  Thanks,
  MyAuth App
  `,
  html:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  />
  <title>Verify Your Email</title>
</head>
<body
  style="
    margin: 0;
    padding: 0;
    background-color: #f4f4f4;
    font-family: Arial, Helvetica, sans-serif;
  "
>
  <div
    style="
      max-width: 600px;
      margin: 40px auto;
      padding: 30px;
      background-color: #ffffff;
      border-radius: 10px;
    "
  >
    <!-- Logo / App Name -->
    <h1
      style="
        text-align: center;
        margin-bottom: 30px;
      "
    >
      My Auth App
    </h1>
    <!-- Greeting -->
    <h2>
      Hello ${name} 👋
    </h2>
    <!-- Message -->
    <p
      style="
        font-size: 16px;
        line-height: 1.6;
      "
    >
      Thank you for creating an account with us.
    </p>
    <p
      style="
        font-size: 16px;
        line-height: 1.6;
      "
    >
      Please verify your email address by clicking
      the button below.
    </p>
    <!-- Verify Button -->

    <div
      style="
        text-align: center;
        margin: 30px 0;
      "
    >
      <a
        href="${varification_url}"
        style="
          display: inline-block;
          padding: 14px 24px;
          background-color: #2563eb;
          color: #ffffff;
          text-decoration: none;
          border-radius: 6px;
          font-size: 16px;
          font-weight: bold;
        "
      >
        Verify Email
      </a>
    </div>
    <!-- Expiry -->
    <p
      style="
        font-size: 14px;
        color: #555555;
      "
    >
      This verification link will expire in
      <strong>15 minutes</strong>.
    </p>
    <!-- Fallback URL -->
    <p
      style="
        font-size: 14px;
        color: #555555;
      "
    >
      If the button does not work, copy and paste
      the following URL into your browser:
    </p>
    <p
      style="
        word-break: break-all;
        font-size: 13px;
        color: #2563eb;
      "
    >
      ${varification_url}
    </p>
    <!-- Security message -->
    <p
      style="
        margin-top: 30px;
        font-size: 14px;
        color: #777777;
      "
    >
      If you did not create this account,
      you can safely ignore this email.
    </p>
    <!-- Footer -->
    <hr
      style="
        border: none;
        border-top: 1px solid #eeeeee;
        margin: 30px 0;
      "
    />
    <p
      style="
        text-align: center;
        font-size: 12px;
        color: #999999;
      "
    >
      © 2026 My Auth App. All rights reserved.
    </p>
  </div>
</body>
</html>
    `,
  }
}