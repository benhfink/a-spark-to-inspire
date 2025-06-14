import Link from 'next/link'

import { Open_Sans, DM_Sans } from 'next/font/google'

const openSans = Open_Sans({
    subsets: ['latin'],
    weight: ['400', '700']
});

const dmSans = DM_Sans({
    subsets: ['latin'],
    weight: ['400', '600', '700']
});

export default function NavBar() {
    return(
        <>
            <div id="navbar-container">
                <p id="navbar-title">A Spark to Inspire</p>
                <div id="navbar-items">
                    <Link href="/" className="navbar-item">Home</Link>
                    <Link href="/about" className="navbar-item">About</Link>
                    <Link href="/our-work" className="navbar-item">Our Work</Link>
                    <Link href="/get-involved" className="navbar-item">Get Involved</Link>
                    <Link href="/donate" id="donate-button">Donate</Link>
                </div>
            </div>
        </>
    )
}