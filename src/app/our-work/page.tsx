import NavBar from "@/components/navbar";
import Footer from "@/components/footer";
import Head from "next/head";
import Image from "next/image";
import type { Metadata } from "next";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
    title: "Our Work | A Spark to Inspire",
};

const imgList: string[] = [];
for (let i = 0; i < 15; i++) {
    imgList.push(`/gallery/g${i + 1}.png`);
}

export default function OurWork() {
    return(
        <>
            <Head>
                <title>Our Work | A Spark to Inspire</title>
            </Head>
            <NavBar />
            <div className="cover-section">
                <Image
                    src="/our-work.png"
                    alt="Cover photo"
                    layout="responsive"
                    width={2048}
                    height={956}
                    className="cover-photo" />
                <div className="cover-text">
                    Our&nbsp;Work
                </div>
            </div>
            <div className="secondary-section">
                <div className="section-title">Gallery</div>
                <div className="grid-container">
                    {imgList.map((src, index) => (
                        <img key={index} src={src} alt={`img-${index}`} className="grid-image" />
                    ))}
                </div>
            </div>
            <Footer />
        </>
    );
}