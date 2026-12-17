import { CONTACT_EMAIL, LegalLayout } from '../components/layout/LegalLayout'

const LAST_UPDATED = '18 December 2026'

const DELETE_MAILTO = `mailto:${CONTACT_EMAIL}?subject=Delete%20my%20SportsNStats%20account`

const SECTIONS = [
  { id: 'in-the-app', title: 'Delete in the app' },
  { id: 'by-email', title: 'Delete without the app' },
  { id: 'deleted', title: 'What is deleted' },
  { id: 'kept', title: 'What is kept' },
  { id: 'after', title: 'After deletion' },
]

/**
 * Account deletion instructions for SportsNStats. Google Play requires a web
 * page, linked from the store listing, that explains how to delete an account
 * and what happens to the data. Keep it in step with the app's Delete Account
 * screen and section 7 of the privacy policy.
 */
export function DeleteAccountPage() {
  return (
    <LegalLayout
      title="Delete your SportsNStats account"
      lastUpdated={LAST_UPDATED}
      sections={SECTIONS}
      intro={
        <>
          SportsNStats is made by TurfRank Technologies. You can delete your SportsNStats account and
          its personal data at any time, from the app or by email. Read our{' '}
          <a href="/privacy-policy">Privacy Policy</a> for more about how we handle your information.
        </>
      }
    >
      <section id="in-the-app" className="legal__section legal__section--highlight">
        <h2>1. Delete in the app</h2>
        <ol>
          <li>Open SportsNStats and sign in with your phone number.</li>
          <li>Open the <strong>Profile</strong> tab.</li>
          <li>Tap <strong>Delete Account</strong>.</li>
          <li>
            Read the summary, tick <strong>I understand this is permanent and cannot be undone</strong>,
            and tap <strong>Delete my account</strong>.
          </li>
        </ol>
        <p>Your account is deleted straight away and you are signed out on every device.</p>
      </section>

      <section id="by-email" className="legal__section">
        <h2>2. Delete without the app</h2>
        <p>
          If you can no longer use the app, email <a href={DELETE_MAILTO}>{CONTACT_EMAIL}</a> with the
          subject “Delete my account” and the phone number registered with your account. We may ask you
          to confirm that the number is yours, and will delete the account within 30 days.
        </p>
      </section>

      <section id="deleted" className="legal__section">
        <h2>3. What is deleted</h2>
        <ul>
          <li>Your name, phone number, email, gender, date of birth and profile picture.</li>
          <li>Your sports profile and push notification tokens.</li>
          <li>Your access to any venues you manage.</li>
        </ul>
      </section>

      <section id="kept" className="legal__section">
        <h2>4. What is kept</h2>
        <ul>
          <li>
            Matches you played in stay in other people’s tournament records and scorecards, shown as
            “Deleted user”, so their results remain correct. They no longer contain your name, number
            or picture.
          </li>
          <li>Booking and payment records, for as long as tax and accounting law requires.</li>
        </ul>
      </section>

      <section id="after" className="legal__section">
        <h2>5. After deletion</h2>
        <p>
          Deletion cannot be undone. You can sign up again later with the same phone number, but it will
          be a new, empty account. For any questions, write to{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </section>
    </LegalLayout>
  )
}
