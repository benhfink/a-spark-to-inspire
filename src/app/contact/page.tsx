import Image from "next/image";
import NavBar from "@/components/navbar";
import Footer from "@/components/footer";
import { MdEmail } from "react-icons/md";
import Link from 'next/link';
import type { Metadata } from "next";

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
                <div id="email-container">
                    <MdEmail id="email-icon" size={22} />
                    <Link href="mailto:asparktoinspire@gmail.com" id="email-link">asparktoinspire@gmail.com</Link>
                </div>
            </div>
            <Footer />
        </>
    )
}