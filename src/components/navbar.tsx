'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react';
import { HiMenu } from 'react-icons/hi';
import MobileMenu from "@/components/mobile-menu";
import Image from 'next/image';

export default function NavBar() {
    const [windowWidth, setWindowWidth] = useState(0);
    const [mobileMenu, m_mobileMenu] = useState(false);

    const handleResize = () => {
        setWindowWidth(window.innerWidth);
    };

    useEffect(() => {
        setWindowWidth(window.innerWidth);

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return(
        <>
            <div id="navbar-container">
                <Image src="/favicon.ico" height="41" width="41" alt="Logo" id="navbar-logo" />
                <p id="navbar-title">A Spark to Inspire</p>
                { windowWidth >= 660 &&
                <div id="navbar-items">
                    <Link href="/" className="navbar-item">Home</Link>
                    <Link href="/about" className="navbar-item">About</Link>
                    <Link href="/our-work" className="navbar-item">Our Work</Link>
                    <Link href="/contact" className="navbar-item">Contact Us</Link>
                    <Link href="/donate" id="donate-button">Donate</Link>
                </div>
                }
                { windowWidth < 660 && <HiMenu id="mobile-menu" size="40" onClick={() => {m_mobileMenu(true)}} /> }
                { mobileMenu && <div onClick={() => {m_mobileMenu(false)}}> <MobileMenu /> </div> }
            </div>
        </>
    )
}