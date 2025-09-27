const PASSWORD_RESET_SUCCESS_TEMPLATE = (firstName, companyName) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Password Reset Successful</title>
    <style type="text/css">
        body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
        table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
        img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
        
        /* Reset styles */
        body { margin: 0 !important; padding: 0 !important; width: 100% !important; }
        
        /* iOS BLUE LINKS */
        a[x-apple-data-detectors] {
            color: inherit !important;
            text-decoration: none !important;
            font-size: inherit !important;
            font-family: inherit !important;
            font-weight: inherit !important;
            line-height: inherit !important;
        }
        
        /* Success icon styles */
        .success-icon {
            color: #28a745;
            font-size: 48px;
            line-height: 1;
        }
        
        /* Media queries for responsive design */
        @media screen and (max-width: 600px) {
            .email-container {
                width: 100% !important;
            }
            .fluid {
                max-width: 100% !important;
                height: auto !important;
                margin-left: auto !important;
                margin-right: auto !important;
            }
            .stack-column,
            .stack-column-center {
                display: block !important;
                width: 100% !important;
                max-width: 100% !important;
                direction: ltr !important;
            }
            .stack-column-center {
                text-align: center !important;
            }
            .center-on-mobile {
                text-align: center !important;
                display: block !important;
                margin-left: auto !important;
                margin-right: auto !important;
                float: none !important;
            }
        }
    </style>
</head>
<body style="margin: 0; padding: 0; background-color: #f7f7f7; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #333333;">
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f7f7f7;">
        <tr>
            <td align="center" valign="top">
                <table class="email-container" role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="margin: 20px auto; border-radius: 4px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.05);">
                    <tr>
                        <td style="padding: 30px 20px; text-align: center; background-color: #ffffff; border-bottom: 1px solid #eeeeee;">
                            <img src="https://via.placeholder.com/180x50/007bff/ffffff?text=YourLogo" width="180" alt="Company Logo" style="height: auto; display: block; margin: 0 auto;">
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 40px 30px; background-color: #ffffff;">
                            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                                <tr>
                                    <td style="padding-bottom: 20px; font-size: 16px; line-height: 24px; color: #555555; text-align: center;">
                                        <div class="success-icon">✓</div>
                                        <h1 style="margin: 20px 0; font-size: 24px; color: #333333;">Password Reset Successful</h1>
                                        <p style="margin: 0 0 20px;">Hello ${firstName},</p>
                                        <p style="margin: 0 0 20px;">Your ${companyName} account password has been successfully updated.</p>
                                        
                                        <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center" style="margin: 30px auto;">
                                            <tr>
                                                <td style="background-color: #f8f9fa; border-radius: 6px; padding: 20px; text-align: center; border: 1px solid #e9ecef;">
                                                    <p style="margin: 0; font-weight: bold;">Your account is now secure with your new password.</p>
                                                </td>
                                            </tr>
                                        </table>
                                        
                                        <p style="margin: 20px 0; font-size: 14px; color: #777777;">If you did not make this change, please contact our support team immediately.</p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 25px 30px; text-align: center; background-color: #f8f9fa; font-size: 13px; line-height: 20px; color: #777777; border-top: 1px solid #eeeeee;">
                            <p style="margin: 0 0 10px;">© ${new Date().getFullYear()} ${companyName}. All rights reserved.</p>
                            <p style="margin: 0;">
                                <a href="https://yourwebsite.com/contact" style="color: #007bff; text-decoration: none;">Contact Support</a> 
                                | 
                                <a href="https://yourwebsite.com/security" style="color: #007bff; text-decoration: none;">Security Tips</a>
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
`;

module.exports = { PASSWORD_RESET_SUCCESS_TEMPLATE };