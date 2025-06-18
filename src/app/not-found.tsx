import NavBar from "@/components/navbar";
import Footer from "@/components/footer";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Page Not Found | A Spark to Inspire'
};

export default function NotFound() {
    return(
        <>
            <NavBar />
            <div className="information">
                <h1>We couldn't find the page you're looking for.</h1>
                <p>The page you requested was not found on the server.</p>
                <p>It may have been moved, renamed, or no longer exists. If you typed the URL directly, please ensure the spelling is correct.</p>
            </div>
            <Footer />
        </>
    )
}