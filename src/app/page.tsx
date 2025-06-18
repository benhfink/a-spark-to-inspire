'use client'
import Image from "next/image";
import NavBar from "@/components/navbar";
import Link from "next/link";
import Footer from "@/components/footer";
import { useState, useEffect } from 'react';

export default function Home() {
    const [windowWidth, setWindowWidth] = useState(0);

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

    function getFontSize() {
        if (windowWidth < 900) {
            return 'reduced';
        } else {
            return;
        }
    }
    return(
      <>
          <NavBar />
          <div className="cover-section">
              <Image
                  src="/cover-photo.png"
                  alt="Cover photo"
                  layout="responsive"
                  width={2048}
                  height={956}
                  className="cover-photo" />
              <div className={`cover-text ${getFontSize()}`} id="page-1-text">
                  Bringing light&nbsp;to&nbsp;every child's&nbsp;fight.
                  { windowWidth > 900 &&
                  <div>
                      <div id="mission-statement">Our mission is to bring joy and opportunity to children in hospitals by providing them with resources and role models to explore their passions.</div>
                      <div id="action-buttons">
                          <Link href='/donate' className="action-button">Donate Now</Link>
                          <Link href='/contact' className="action-button">Contact Us</Link>
                      </div>
                  </div>
                  }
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
