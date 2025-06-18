import Link from "next/link";

export default function MobileMenu() {
    return(
        <>
            <div id="mobile-menu-container">
                <Link href="/" className="mobile-navbar-item">Home</Link>
                <Link href="/about" className="mobile-navbar-item">About</Link>
                <Link href="/our-work" className="mobile-navbar-item">Our Work</Link>
                <Link href="/contact" className="mobile-navbar-item">Contact Us</Link>
                <Link href="/donate" id="mobile-donate-button">Donate</Link>
                <p><i>Tap anywhere to dismiss</i></p>
            </div>
        </>
    )
}