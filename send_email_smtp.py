import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

def send_email(to_email, subject, body):
    smtp_server = "smtp.office365.com"
    smtp_port = 587
    sender_email = "votre-email@domaine.com"
    sender_password = "votre-mot-de-passe"

    msg = MIMEMultipart()
    msg['From'] = sender_email
    msg['To'] = to_email
    msg['Subject'] = subject
    msg.attach(MIMEText(body, 'plain'))

    try:
        server = smtplib.SMTP(smtp_server, smtp_port)
        server.starttls()
        server.login(sender_email, sender_password)
        server.sendmail(sender_email, to_email, msg.as_string())
        server.quit()
        print("Email envoyé avec succès à", to_email)
    except Exception as e:
        print("Erreur lors de l'envoi:", e)

# Exemple d'utilisation
# send_email("client@example.com", "Soumission Clôture", "Bonjour, voici votre devis...")
