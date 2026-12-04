import { createTranslator, Locale } from "next-intl"
import { Body, Button, Container, Head, Html, Section, Tailwind, Text } from "react-email"

type EmailPasswordResetProps = {
  toName: string
  url: string
  locale: Locale
}

const EmailPasswordReset = async ({ toName, url, locale }: EmailPasswordResetProps) => {
  const t = createTranslator({
    messages: await import(`@/messages/${locale}.json`),
    namespace: "EmailPasswordResetText",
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
              <Text>{t("you-have-requested-to-reset")}</Text>
            </Section>
            <Section>
              <Button href={url} className="bg-green-500 rounded text-white p-2 m-2">
                {t("reset-password")}
              </Button>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}

EmailPasswordReset.PreviewProps = {
  toName: "Helmut",
  url: "http://localhost:3000/gbs/password-reset/abc123",
}

export default EmailPasswordReset
