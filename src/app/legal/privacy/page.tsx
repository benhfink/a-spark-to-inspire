import NavBar from "@/components/navbar";
import Footer from "@/components/footer";
import type { Metadata } from 'next';
import Link from 'next/link';

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
    title: 'Privacy Policy | A Spark to Inspire'
};

export default function Privacy() {
    return(
        <>
            <NavBar />
            <div className="information">
                <h1>Privacy&nbsp;Policy</h1>
                <p>Effective Date: June&nbsp;17<sup>th</sup>,&nbsp;2025.</p>
                <div className="legal-text">
                    <h2>1. Introduction</h2>
                    <p>A Spark to Inspire ("we," "us," or "our") respects your privacy and is committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website www.asparktoinspire.org ("Site") and make donations through it.</p>
                    <p>By using our Site and donating, you consent to the practices described in this policy.</p>
                    <h2>2. Information We Collect</h2>
                    <p><strong>2.1 Personal Information</strong></p>
                    <p>When you make a donation or interact with our Site, we may collect personal information that can identify you, including but not limited to:</p>
                    <ul>
                        <li>Full name</li>
                        <li>Email address</li>
                        <li>Mailing address</li>
                        <li>Phone number</li>
                        <li>Billing information (such as billing address)</li>
                        <li>Donation amount and date</li>
                        <li>Other information you voluntarily provide</li>
                    </ul>
                    <p><strong>2.2 Automatically Collected Information</strong></p>
                    <p>We may also collect certain information automatically when you visit our Site, including:</p>
                    <ul>
                        <li>IP address</li>
                        <li>Browser type and version</li>
                        <li>Pages visited</li>
                        <li>Time and date of your visit</li>
                        <li>Referral URLs</li>
                        <li>Device information</li>
                        <li>Cookies and similar tracking technologies (see Section 7)</li>
                    </ul>
                    <h2>3. How We Collect Information</h2>
                    <ul>
                        <li>Directly from you when you provide information through donation forms or contact forms.</li>
                        <li>Automatically through cookies and server logs when you interact with our Site.</li>
                        <li>From third-party payment processors (see Section 5).</li>
                    </ul>
                    <h2>4. Use of Your Information</h2>
                    <p>We use your information to:</p>
                    <ul>
                        <li>Process your donations securely and efficiently.</li>
                        <li>Communicate with you about your donation and provide receipts for tax purposes.</li>
                        <li>Respond to your inquiries or provide customer support.</li>
                        <li>Comply with legal and regulatory requirements.</li>
                        <li>Improve our Site and services.</li>
                        <li>Send you updates, newsletters, or solicitations (only if you have opted-in).</li>
                    </ul>
                    <h2>5. Payment Processing and Security</h2>
                    <p>We do not store or have access to your full credit card information.</p>
                    <p>All credit card donations are processed securely through Stripe, a third-party payment processor that complies with the Payment Card Industry Data Security Standard (PCI DSS).</p>
                    <p>When you enter your payment details, they are transmitted securely via encryption (SSL/TLS) directly to Stripe, which handles authorization and processing of your payment.</p>
                    <p>Please review Stripe's Privacy Policy here for more information on their practices: <Link href="https://stripe.com/privacy" target="_blank">https://stripe.com/privacy</Link>.</p>
                    <h2>6. Disclosure of Your Information</h2>
                    <p>We do not sell, trade, or rent your personal information to third parties.</p>
                    <p>We may share your information with:</p>
                    <ul>
                        <li>Service providers who assist us in operating our Site, conducting our business, or servicing you (e.g., Stripe, email service providers), subject to confidentiality agreements.</li>
                        <li>Law enforcement or regulatory authorities if required by law or to protect our rights.</li>
                    </ul>
                    <h2>7. Cookies and Tracking Technologies</h2>
                    <p>We use cookies and similar technologies to enhance your experience, analyze site traffic, and improve our services. You can control cookie preferences through your browser settings. Disabling cookies may affect the functionality of the Site.</p>
                    <h2>8. Data Retention</h2>
                    <p>We retain your personal information only as long as necessary to fulfill the purposes outlined in this policy, comply with legal obligations, resolve disputes, and enforce our agreements.</p>
                    <h2>9. Your Rights and Choices</h2>
                    <p>Depending on your location, you may have rights regarding your personal data, including:</p>
                    <ul>
                        <li>Accessing, correcting, or deleting your information.</li>
                        <li>Opting out of marketing communications.</li>
                        <li>Restricting or objecting to processing.</li>
                    </ul>
                    <p>To exercise these rights or with questions about your data, please contact us at <Link href="mailto:asparktoinspire@gmail.com">asparktoinspire@gmail.com</Link>.</p>
                    <h2>10. Security</h2>
                    <p>We implement reasonable administrative, technical, and physical safeguards to protect your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure.</p>
                    <h2>11. International Users</h2>
                    <p>If you are accessing our Site from outside the United States, please be aware that your information may be transferred to and processed in the U.S., where data protection laws may differ.</p>
                    <h2>12. Children's Privacy</h2>
                    <p>Our Site is not intended for children under 13, and we do not knowingly collect personal information from children under 13.</p>
                    <h2>13. Changes to This Privacy Policy</h2>
                    <p>We may update this Privacy Policy from time to time. When we do, we will revise the “Effective Date” above and notify you by posting the updated policy on this page.</p>
                    <h2>14. Contact Us</h2>
                    <p>If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at <Link href="mailto:asparktoinspire@gmail.com">asparktoinspire@gmail.com</Link>.</p>
                </div>
            </div>
            <Footer />
        </>
    )
}