import { Body, Button, Container, Head, Html, Section, Tailwind, Text } from "react-email"
type EmailInvitationProps = {
  fromUser: string
  fromOrganization: string
  url: string
}

const EmailInvitation = ({ fromUser, fromOrganization, url }: EmailInvitationProps) => {
  return (
    <Html>
      <Head />
      <Tailwind>
        <Body className="font-sans m-8 text-center">
          <Container>
            <Section>
              <Text>
                Hello Yogi, {fromUser} invited you to join {fromOrganization}. Click the link below to accept the
                invitation.
              </Text>
            </Section>
            <Section>
              <Button href={url} className="bg-green-500 rounded text-white p-2 m-2">
                Accept Invitation
              </Button>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}

EmailInvitation.PreviewProps = {
  fromUser: "Helmut",
  fromOrganization: "Ganeshyoga Inc.",
  url: "http://localhost:3000/gbs/email-invitation/abc123",
}

export default EmailInvitation
