import Image from "next/image";
import NavBar from "@/components/navbar";
import Link from "next/link";

export default function Home() {
    return(
      <>
          <NavBar />
          <div id="cover-section">
              <Image
                  src="/cover_photo.png"
                  alt="Cover photo"
                  layout="responsive"
                  width={2048}
                  height={956}
                  style={{pointerEvents: 'none', userSelect: 'none'}} />
              <div id="cover-text">
                  Bringing light&nbsp;to&nbsp;every child's&nbsp;fight.
                  <div id="mission-statement">Our mission is to bring joy and opportunity to children in hospitals by providing them resources and role models to explore their passions.</div>
                  <div id="action-buttons">
                      <Link href='/donate' className="action-button">Donate Now</Link>
                      <Link href='/get-involved' className="action-button">Get Involved</Link>
                  </div>
              </div>
              <div id="news-vignette">
                  <div className="section-title">News</div>
                  <div id="news-items">
                      There's nothing here yet. Check back later!
                  </div>
              </div>
          </div>
      </>
  );
}
