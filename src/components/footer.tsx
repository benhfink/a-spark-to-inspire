import Link from 'next/link';

export default function Footer() {
    return(
        <>
            <div id="footer">
                <p id="copyright">Copyright © 2025 A Spark to Inspire. All rights reserved.</p>
                <p>A Spark to Inspire has filed to become a registered not-for-profit organization in the United States of America under section 501(c)(3) of the Internal Revenue Code and is awaiting approval.</p>
                <div id="footer-links">
                    <Link className="footer-link" href="/legal/privacy-policy" id="footer-link-1">Privacy Policy</Link>
                    •
                    <Link className="footer-link" href="/legal/terms">Terms of Service</Link>
                    •
                    <Link className="footer-link" href="/admin">Administrator Login</Link>
                </div>
            </div>
        </>
    )
}