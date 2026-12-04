import { createTranslator, Locale } from "next-intl"
import { Body, Container, Head, Html, Section, Tailwind, Text } from "react-email"

type EmailVerificationProps = {
  toName: string
  code: string
  verificationLink: string
  locale: Locale
}

const EmailVerification = async ({ toName, code, verificationLink, locale }: EmailVerificationProps) => {
  const t = createTranslator({
    messages: await import(`@/messages/${locale}.json`),
    namespace: "EmailVerificationText",
    locale,
  })
  return (
    <Html>
      <Head />
      <Tailwind>
        <Body className="font-sans m-8 text-center">
          <Container>
            <Section>
              <Text>
                {t("greeting")} {toName},
              </Text>
            </Section>
            <Section>
              <Text>{t("code-text")}</Text>
            </Section>
            <Section>
              <Text className="bg-black rounded text-white p-2 m-2">{code}</Text>
            </Section>

            {/* <Section>
              <Text>{t("verification-link-text")}</Text>
            </Section>
            <Section>
              <Text>
                <a href={verificationLink}>{t("verify-your-account-email")}</a>
              </Text>
            </Section> */}
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}

EmailVerification.PreviewProps = {
  greeting: "Servus Helmut",
  codeText: "please verify your email address by using the following code: ",
  code: 12345678,
  verificationLinkText: "or try the following direct link: ",
  verificationLink: "http://localhost:3000/gbs/courses",
}

export default EmailVerification
