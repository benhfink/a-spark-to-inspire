import Image from 'next/image';
import NavBar from "@/components/navbar";
import Footer from "@/components/footer";
import DonateBox from "@/components/donate-box";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Donate | A Spark to Inspire',
};

export default function Donate() {
    return(
        <>
            <NavBar />
            <div className="cover-section">
                <Image
                    src="/donate.png"
                    alt="Cover photo"
                    layout="responsive"
                    width={2048}
                    height={956}
                    className="cover-photo" />
                <div className="cover-text">
                    Donate
                </div>
            </div>
            <DonateBox />
            <Footer />
        </>
    )
}