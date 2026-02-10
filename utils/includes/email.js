export function programEmail(registration, session1, session2, session3, session4) {
    let output = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Important information about PhD Day 2026</title>
</head>
<body style="margin:0; padding:0; background-color:#f5f5f5;">
<table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background-color:#f5f5f5;">
    <tr>
        <td align="center" style="padding:20px;">
            <table width="600" cellpadding="0" cellspacing="0" role="presentation" style="background-color:#ffffff; font-family:Arial, Helvetica, sans-serif; color:#333333;">

                <!-- Header -->
                <tr>
                    <td style="padding:24px 24px 16px 24px;">
                        <h1 style="margin:0; font-size:22px; font-weight:bold; color:#1a1a1a;">
                            Important information about PhD Day 2026
                        </h1>
                    </td>
                </tr>

                <!-- Greeting -->
                <tr>
                    <td style="padding:0 24px 16px 24px; font-size:14px; line-height:1.6;">
                        <p style="margin:0 0 12px 0;">Dear ${registration.first_name},</p>
                        <p style="margin:0 0 12px 0;">
                            PhD Day 2026 is almost here – we’re excited to welcome you soon!
                        </p>
                        <p style="margin:0;">
                            To ensure a smooth start, please take note of the following important information:
                        </p>
                    </td>
                </tr>

                <!-- Registration -->
                <tr>
                    <td style="padding:16px 24px; font-size:14px; line-height:1.6;">
                        <strong>Registration on the day</strong><br>
                        Registration opens at <strong>08:30</strong> and closes at <strong>09:30</strong>.<br>
                        Please make sure to arrive well before 09:30 so you can check in before the program starts.
                        You will need to show your ticket at the registration desk (digital or printed tickets are both accepted).
                    </td>
                </tr>

                <!-- Workshops -->
                <tr>
                    <td style="padding:16px 24px; font-size:14px; line-height:1.6;">
                        <strong>Workshop registration</strong><br>
                        For your registered workshops, please go to the rooms as follows:<br><br>

                        Opening<br>
                        9:30 at Auditorium<br><br>
                           
                        Session 1: ${session1.title}<br>
                        10:30 at ${session1.location}<br><br>
                        
                        Session 2: ${session2.title}<br>
                        11:45 at ${session2.location}<br><br>
                        
                        Session 3: ${session3.title}<br>
                        13:30 at ${session3.location}<br><br>
                        
                        Session 4: ${session4.title}<br>
                        14:30 at ${session4.location}<br><br>
                        
                        Keynote lecture and closing ceremony<br>
                        15:45 at Auditorium<br><br>`

    if (registration.present_after === 1) {
        output += `
                    Networking reception<br>
                    16:30 at Atrium<br><br>`;
    }

    output += `
                    </td>
                </tr>
`


    if (registration.is_vegan) {
        output += `
                    <!-- Vegan -->
                <tr>
                    <td style="padding:16px 24px; font-size:14px; line-height:1.6;">
                        <strong>Catering – Vegan option</strong><br>
                        During lunch, vegan food will be available at a separate table.
                        Please look out for the designated area, and don’t hesitate to ask the catering staff if you have any questions.
                    </td>
                </tr>
                    `
    }

    if (registration.has_allergies) {
        output += `
                <!-- Allergy -->
                <tr>
                    <td style="padding:16px 24px; font-size:14px; line-height:1.6;">
                        <strong>Catering – Food allergies</strong><br>
                        You registered a food allergy, and a dedicated lunch has been prepared for you.
                        You can collect it from the catering staff by giving your name — please feel free to ask if you need any assistance.
                    </td>
                </tr>`
    }

    output += `
                <!-- Photographer -->
                <tr>
                    <td style="padding:16px 24px; font-size:14px; line-height:1.6;">
                        <strong>Professional photographer</strong><br>
                        During the whole day, a professional photographer will be available to you.
                        You can drop by throughout the day and go home with a couple of new pictures of yourself.
                    </td>
                </tr>

                <!-- Location -->
                <tr>
                    <td style="padding:16px 24px; font-size:14px; line-height:1.6;">
                        <strong>Event location</strong><br>
                        Feringa Building<br>
                        Nijenborgh 3<br>
                        9747 AG Groningen
                    </td>
                </tr>

                <!-- Travel -->
                <tr>
                    <td style="padding:16px 24px; font-size:14px; line-height:1.6;">
                        <strong>How to get there</strong><br>
                        The Feringa Building is easily accessible from Groningen Central Station.
                        From the main station, you can easily take bus 15 towards Zernike Campus and get off at Crematoriumlaan.
                        The journey takes about 10–15 minutes.
                        <br><br>
                        Alternatively, you can rent a bicycle at the main station (15 min).
                        Bike stands are located near the Feringa Building.
                    </td>
                </tr>

                <!-- Closing -->
                <tr>
                    <td style="padding:16px 24px 24px 24px; font-size:14px; line-height:1.6;">
                        We’re looking forward to seeing you on Friday and sharing an inspiring and energizing PhD Day together.
                        Safe travels and see you soon!
                        <br><br>
                        Kind regards,<br>
                        <strong>The PhD Day 2026 Organising Committee</strong>
                    </td>
                </tr>
                
                <tr>
                <td>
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
    return output;
}
