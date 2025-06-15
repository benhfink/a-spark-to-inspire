import Link from 'next/link'

export default function NavBar() {
    return(
        <>
            <div id="navbar-container">
                <p id="navbar-title">A Spark to Inspire</p>
                <div id="navbar-items">
                    <Link href="/" className="navbar-item">Home</Link>
                    <Link href="/about" className="navbar-item">About</Link>
                    <Link href="/our-work" className="navbar-item">Our Work</Link>
                    <Link href="/contact" className="navbar-item">Contact Us</Link>
                    <Link href="/donate" id="donate-button">Donate</Link>
                </div>
            </div>
        </>
    )
}