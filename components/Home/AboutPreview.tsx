
import {
  Facebook,
  Youtube,
  ExternalLink,
  PlayCircle,
} from "lucide-react";

import SectionHeading from "@/components/Common/SectionHeading";
import "./AboutPreview.css";

// Replace these with the school's official social media links.
const FACEBOOK_PAGE_URL = "";
const YOUTUBE_VIDEO_ID = "";

export default function AboutPreview() {
  const facebookEmbedUrl = FACEBOOK_PAGE_URL
    ? `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(
        FACEBOOK_PAGE_URL
      )}&tabs=timeline&width=500&height=480&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true`
    : "";

  const youtubeEmbedUrl = YOUTUBE_VIDEO_ID
    ? `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}`
    : "";

  return (
    <section className="section social-section">
      <div className="container">
        <SectionHeading
          eyebrow="STAY CONNECTED WITH DDPS"
          title="D.D. Public School @ Social"
          text="Follow D.D. Public School, Dehradun on Facebook and YouTube to explore school activities, celebrations, achievements and memorable moments."
        />

        <div className="social-grid">
          {/* FACEBOOK CARD */}
          <article className="social-card">
            <div className="social-card-heading">
              <div className="social-brand-icon facebook-brand">
                <Facebook size={30} fill="currentColor" />
              </div>

              <div>
                <span className="social-platform">CONNECT WITH US</span>
                <h3>Facebook</h3>
                <p>D.D. Public School, Dehradun</p>
              </div>
            </div>

            <div className="social-embed facebook-embed">
              {facebookEmbedUrl ? (
                <iframe
                  src={facebookEmbedUrl}
                  title="D.D. Public School Facebook page"
                  width="500"
                  height="480"
                  style={{ border: "none", overflow: "hidden" }}
                  scrolling="no"
                  frameBorder="0"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <div className="social-placeholder">
                  <Facebook size={48} />
                  <h4>Follow us on Facebook</h4>
                  <p>
                    Add the official D.D. Public School Facebook page
                    URL in the component to display its timeline here.
                  </p>
                </div>
              )}
            </div>

            {FACEBOOK_PAGE_URL ? (
              <a
                href={FACEBOOK_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="social-follow-button facebook-button"
              >
                Follow on Facebook
                <ExternalLink size={18} />
              </a>
            ) : (
              <span className="social-follow-button facebook-button">
                Facebook Page Link Required
              </span>
            )}
          </article>

          {/* YOUTUBE CARD */}
          <article className="social-card">
            <div className="social-card-heading">
              <div className="social-brand-icon youtube-brand">
                <Youtube size={32} />
              </div>

              <div>
                <span className="social-platform">WATCH OUR VIDEOS</span>
                <h3>YouTube</h3>
                <p>D.D. Public School, Dehradun</p>
              </div>
            </div>

            <div className="social-embed youtube-embed">
              {youtubeEmbedUrl ? (
                <iframe
                  src={youtubeEmbedUrl}
                  title="D.D. Public School YouTube video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <div className="social-placeholder youtube-placeholder">
                  <div className="youtube-play-icon">
                    <PlayCircle size={58} />
                  </div>
                  <h4>Watch School Moments</h4>
                  <p>
                    Add an official YouTube video ID to display a
                    school video here.
                  </p>
                </div>
              )}
            </div>

            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-follow-button youtube-button"
            >
              Visit YouTube
              <ExternalLink size={18} />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
