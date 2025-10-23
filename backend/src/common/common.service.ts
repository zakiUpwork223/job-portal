import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import * as nodemailer from "nodemailer";

@Injectable()
export class CommonService {
  constructor(private readonly configService: ConfigService) {}

  async sendMail(
    to: string,
    subject: string = "",
    text: string
  ): Promise<void> {
    try {
      const transporter = nodemailer.createTransport({
        service: this.configService.get<string>("EMAIL_SERVICE"),
        port: this.configService.get<number>("EMAIL_PORT"),
        secure: this.configService.get<boolean>("EMAIL_SECURE"),
        auth: {
          user: this.configService.get("EMAIL_USER"),
          pass: this.configService.get("EMAIL_PASS"),
        },
      });

      const htmlContent = `
        <html>
          <head>
            <style>
              table {
                border-collapse: collapse;
                width: 100%;
              }
              td {
                padding: 10px;
              }
              a.button {
                background-color: green;
                border: none;
                color: white;
                padding: 15px 25px;
                text-align: center;
                text-decoration: none;
                display: inline-block;
                font-size: 16px;
                border-radius: 5px;
              }
            </style>
          </head>
          <body>
            <table>
              <tr>
                <td>
                  <h2>${subject}</h2>
                  <p>Click this button for password reset verification:</p>
                  <a href="${text}" class="button" target="_blank">Verification</a>
                </td>
              </tr>
            </table>
          </body>
        </html>
      `;

      const adminOptions = {
        from: this.configService.get("EMAIL_USER"),
        to: to,
        subject: subject,
        html: htmlContent,
        headers: {
          "Reply-To": "noreply@example.com",
        },
      };

      await Promise.all([transporter.sendMail(adminOptions)]);
    } catch (error) {
      throw new InternalServerErrorException("Failed to send email");
    }
  }

  extractNames(fullName: string) {
    const nameParts = fullName.split(/\s+/);

    const firstName = nameParts.shift() || "";
    const lastName = nameParts.pop() || "";
    const middleName = nameParts.join(" ");

    return {
      firstName,
      middleName,
      lastName,
    };
  }

  changeDateFormat(date: Date) {
    const dateObject = new Date(date);
    const formattedDate = dateObject.toLocaleDateString("en-US", {
      timeZone: "UTC",
    });
    return formattedDate;
  }
}
