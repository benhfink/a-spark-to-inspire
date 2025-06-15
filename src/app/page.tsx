import Image from "next/image";
import NavBar from "@/components/navbar";
import Link from "next/link";
import Footer from "@/components/footer"

export default function Home() {
    return(
      <>
          <NavBar />
          <div className="cover-section">
              <Image
                  src="/cover_photo.png"
                  alt="Cover photo"
                  layout="responsive"
                  width={2048}
                  height={956}
                  className="cover-photo" />
              <div className="cover-text">
                  Bringing light&nbsp;to&nbsp;every child's&nbsp;fight.
                  <div id="mission-statement">Our mission is to bring joy and opportunity to children in hospitals by providing them with resources and role models to explore their passions.</div>
                  <div id="action-buttons">
                      <Link href='/donate' className="action-button">Donate Now</Link>
                      <Link href='/contact-us' className="action-button">Contact Us</Link>
                  </div>
              </div>
          </div>
          <div className="secondary-section">
              <div className="section-title">News</div>
              <div id="news-items">
                  There's nothing here yet. Check back later!
              </div>
          </div>
          <Footer />
      </>
  );
}
