import Image from "next/image";
import NavBar from "@/components/navbar";
import Footer from "@/components/footer";
import { MdEmail } from "react-icons/md";
import Link from 'next/link';
import type { Metadata } from "next";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
    title: "Contact Us | A Spark to Inspire",
};

export default function Contact() {
    return(
        <>
            <NavBar />
            <div className="cover-section">
                <Image
                    src="/contact.png"
                    alt="Cover photo"
                    layout="responsive"
                    width={2048}
                    height={956}
                    className="cover-photo" />
                <div className="cover-text">
                    Contact&nbsp;Us
                </div>
            </div>
            <div className="secondary-section">
                <div className="section-title">Send Us A Message</div>
                <div className="contact-container">
                    <MdEmail className="social-icon" size={22} />
                    <Link href="mailto:asparktoinspire@gmail.com" className="social-link">asparktoinspire@gmail.com</Link>
                </div>
            </div>
            <div className="secondary-section">
                <div className="section-title">Follow Us On Social Media</div>
                <div className="contact-container">
                    <Image src="/icons/Instagram_Glyph_Black.png" alt="Instagram" className="social-icon" height="22" width="22" />
                    <Link href="https://www.instagram.com/asparktoinspire/" className="social-link" target="_blank">@asparktoinspire</Link>
                </div>
            </div>
            <Footer />
        </>
    )
}