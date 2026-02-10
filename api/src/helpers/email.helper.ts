import {RegistrationEntity} from '../entities/registration.entity';
import {SessionEntity} from '../entities/session.entity';

export function confirmationEmail(response: RegistrationEntity, session1: SessionEntity, session2: SessionEntity, session3: SessionEntity, session4: SessionEntity) {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <title>Registration Confirmation</title>
</head>

<body style="margin:0; padding:0; background:#f5f6f7; font-family:Arial, sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f6f7; padding:20px 0;">
    <tr>
        <td align="center">

            <table width="600" cellpadding="20" cellspacing="0" style="background:#ffffff; border-radius:8px;">

                <tr>
                    <td>

                        <h1 style="margin-bottom:20px; font-size:24px; color:#111;">
                            Thank you for selecting you PhD Day workshops
                        </h1>

                        <ul style="list-style:none; padding:0; margin:0; color:#555; font-size:14px;">
                            <li style="margin-bottom:6px;">
                                <strong>First Name:</strong> ${response.first_name}
                            </li>
                            <li style="margin-bottom:6px;">
                                <strong>Last Name:</strong> ${response.last_name}
                            </li>
                            <li style="margin-bottom:6px;">
                                <strong>Email:</strong> ${response.email}
                            </li>

                            <li style="margin-bottom:6px;">
                                <strong>University:</strong> ${response.university}
                            </li>
                            <li style="margin-bottom:6px;">
                                <strong>Faculty:</strong> ${response.faculty}
                            </li>

                            <li style="margin-bottom:6px;">
                                <strong>Slot 1:</strong> ${session1.title}
                            </li>
                            <li style="margin-bottom:6px;">
                                <strong>Slot 2:</strong> ${session2.title}
                            </li>
                            <li style="margin-bottom:6px;">
                                <strong>Slot 3:</strong> ${session3.title}
                            </li>
                            <li style="margin-bottom:6px;">
                                <strong>Slot 4:</strong> ${session4.title}
                            </li>
                            <li style="margin-bottom:6px;">
                                <strong>Attending borrel:</strong> ${response.present_after == 1 ? 'Yes' : 'No'}
                            </li>
                        </ul>

                        <p style="margin-top:20px; font-size:14px; color:#333;">
                            We'll see you at the PhD Day on January 23rd 2026!
                        </p>

                        <div style="text-align:center; margin-top:20px;">
                            <img src="https://workshopregistration.phd-day.nl/logo.png"
                                 alt="Logo"
                                 style="max-width:100px; display:block; margin:0 auto;" />
                        </div>

                    </td>
                </tr>

            </table>

        </td>
    </tr>
</table>

</body>
</html>
            `
}