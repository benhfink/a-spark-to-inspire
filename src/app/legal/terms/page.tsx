import NavBar from "@/components/navbar";
import Footer from "@/components/footer";
import type { Metadata } from 'next';
import Link from 'next/link';

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
    title: 'Terms of Service | A Spark to Inspire'
};

export default function Terms() {
    return(
        <>
            <NavBar />
            <div className="information">
                <h1>Terms of Service</h1>
                <p>Effective Date: June&nbsp;17<sup>th</sup>,&nbsp;2025.</p>
                <div className="legal-text">
                    <h2>1. Acceptance of Terms</h2>
                    <p>Welcome to www.asparktoinspire.org ("Site"), operated by A Spark to Inspire ("we," "us," or "our"). By accessing or using this Site, you agree to comply with and be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use the Site.</p>
                    <h2>2. Use of the Site</h2>
                    <p>You agree to use the Site only for lawful purposes and in a way that does not infringe on the rights of others or restrict their use and enjoyment of the Site. You agree not to:</p>
                    <ul>
                        <li>Use the Site in any unlawful manner or for any unlawful purpose.</li>
                        <li>Attempt to gain unauthorized access to any portion of the Site or other systems.</li>
                        <li>Interfere with or disrupt the security or operation of the Site.</li>
                        <li>Transmit any harmful or malicious code or content.</li>
                    </ul>
                    <h2>3. Donations</h2>
                    <p><strong>3.1 Processing</strong></p>
                    <p>Donations made through the Site are processed securely by Stripe, a third-party payment processor. By making a donation, you agree to Stripe’s terms and privacy practices, which can be found at <Link href="https://stripe.com/legal">https://stripe.com/legal</Link>.</p>
                    <p><strong>3.2 No Refunds</strong></p>
                    <p>Donations to A Spark to Inspire are generally non-refundable unless otherwise required by law or at our sole discretion. Please review your donation carefully before submitting.</p>
                    <p><strong>3.3 Tax Information</strong></p>
                    <p>A Spark to Inspire is a nonprofit organization. Donations may be tax-deductible as allowed by law. Please consult your tax advisor regarding your individual situation.</p>
                    <h2>4. Intellectual Property</h2>
                    <p>All content on this Site, including text, logos, images, audio clips, video clips, and software, is the property of A Spark to Inspire or its licensors and is protected by applicable intellectual property laws.</p>
                    <p>You may not reproduce, distribute, modify, or create derivative works from any content on this Site without our express written permission.</p>
                    <h2>5. Links to Third-Party Sites</h2>
                    <p>The Site may contain links to third-party websites for your convenience. We do not control and are not responsible for the content, privacy practices, or terms of those sites. Your use of third-party sites is at your own risk.</p>
                    <h2>6. Disclaimer of Warranties</h2>
                    <p>The Site and its content are provided "as is" and "as available," without warranties of any kind, either express or implied, including but not limited to warranties of accuracy, reliability, or fitness for a particular purpose.</p>
                    <p>We do not guarantee that the Site will be error-free, secure, or uninterrupted.</p>
                    <h2>7. Limitation of Liability</h2>
                    <p>To the fullest extent permitted by law, A Spark to Inspire, its officers, directors, employees, and agents shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the Site or donations made through it.</p>
                    <h2>8. Indemnification</h2>
                    <p>You agree to indemnify and hold harmless A Spark to Inspire and its affiliates from and against any claims, damages, liabilities, losses, and expenses arising out of your violation of these Terms or your use of the Site.</p>
                    <h2>9. Governing Law</h2>
                    <p>These Terms shall be governed by and construed in accordance with the laws of the state of New York, without regard to its conflict of law principles.</p>
                    <h2>10. Changes to Terms</h2>
                    <p>We may update these Terms from time to time. When we do, we will post the updated Terms on this page and update the effective date. Your continued use of the Site after such changes constitutes your acceptance of the new Terms.</p>
                    <h2>11. Termination</h2>
                    <p>We reserve the right to suspend or terminate your access to the Site at our sole discretion, without notice, for conduct that we believe violates these Terms or is harmful to other users or us.</p>
                    <h2>12. Contact Us</h2>
                    <p>If you have any questions or concerns about these Terms, please contact us at <Link href="mailto:asparktoinspire@gmail.com">asparktoinspire@gmail.com</Link>.</p>
                </div>
            </div>
            <Footer />
        </>
    )
}