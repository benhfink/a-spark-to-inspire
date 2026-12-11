import NavBar from "@/components/navbar";
import Footer from "@/components/footer";
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
    title: 'Thanks | A Spark to Inspire',
}

export default function Thanks() {
    return(
        <>
            <NavBar />
            <div className="information">
                <Image src="/logo.png" width="300" height="300" id="thanks-logo" alt="Logo" />
                <h1>Thank you for your donation!</h1>
                <p>We appreciate your generosity and commitment to our cause. Your support enables us to continue our work and reach more children in need.</p>
                <p>Check your email for your receipt. If you have any questions, please <Link href="/contact">contact us</Link>.</p>
            </div>
            <Footer />
        </>
    )
}