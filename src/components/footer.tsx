import Link from 'next/link';

export default function Footer() {
    return(
        <>
            <div id="footer">
                <p id="copyright">Copyright © 2025 A Spark to Inspire. All rights reserved.</p>
                <p>A Spark to Inspire Inc. is a registered not-for-profit, tax-exempt charitable organization (tax ID number 33-3402303) in the United States of America under section 501(c)(3) of the Internal Revenue Code. Donations are tax-deductible as allowed by law.</p>
                <div id="footer-links">
                    <Link className="footer-link" href="/legal/privacy" id="footer-link-1">Privacy Policy</Link>
                    •
                    <Link className="footer-link" href="/legal/terms">Terms of Service</Link>
                    •
                    <Link className="footer-link" href="/admin">Administrator Login</Link>
                </div>
            </div>
        </>
    )
}