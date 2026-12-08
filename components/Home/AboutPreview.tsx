
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Instagram,
  Youtube,
  ExternalLink,
  PlayCircle,
  Camera,
  RefreshCw,
} from "lucide-react";

import SectionHeading from "@/components/Common/SectionHeading";
import "./AboutPreview.css";

const INSTAGRAM_URL =
  "https://www.instagram.com/d.d.publicschool__dehradun/";

const YOUTUBE_CHANNEL_URL = "";

type InstagramPost = {
  id: string;
  caption: string;
  mediaType: string;
  image: string;
  permalink: string;
  timestamp: string;
};

export default function AboutPreview() {
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadInstagramPosts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/instagram", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Instagram posts could not be loaded."
        );
      }

      setPosts(
        Array.isArray(result.posts) ? result.posts : []
      );
    } catch (err) {
      console.error("Instagram feed error:", err);

      setPosts([]);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load Instagram posts."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadInstagramPosts();
  }, [loadInstagramPosts]);

  return (
    <section className="social-section section">
      <div className="container">
        <SectionHeading
          eyebrow="FOLLOW OUR JOURNEY"
          title="School Moments & Memories"
          description="Discover activities, achievements and memorable moments from D.D. Public School."
        />

        <div className="social-grid">
          {/* INSTAGRAM */}
          <div className="social-card instagram-card">
            <div className="social-card-header">
              <div className="social-icon instagram-icon">
                <Instagram size={25} />
              </div>

              <div className="social-heading">
                <h3>Instagram</h3>
                <p>@d.d.publicschool__dehradun</p>
              </div>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="social-follow-link"
              >
                Follow <ExternalLink size={14} />
              </a>
            </div>

            <div className="instagram-feed-area">
              {loading ? (
                <div className="instagram-placeholder">
                  <div className="instagram-loading-icon">
                    <Instagram size={42} />
                  </div>
                  <h4>Loading Instagram Posts</h4>
                  <p>Please wait while we load school memories.</p>
                  <div className="instagram-loader" />
                </div>
              ) : posts.length > 0 ? (
                <div className="instagram-feed-window">
                  <div className="instagram-feed-track">
                    {posts.map((post) => (
                      <a
                        key={post.id}
                        href={post.permalink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="instagram-post"
                        aria-label="View Instagram post"
                      >
                        <img
                          src={post.image}
                          alt={post.caption}
                          loading="lazy"
                        />

                        {post.mediaType === "VIDEO" && (
                          <PlayCircle
                            className="instagram-video-icon"
                            size={32}
                          />
                        )}

                        <div className="instagram-post-overlay">
                          <Instagram size={25} />
                          <span>View Post</span>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="instagram-placeholder">
                  <Instagram size={45} />

                  <h4>
                    {error
                      ? "Instagram Feed Unavailable"
                      : "Instagram Posts"}
                  </h4>

                  <p>
                    {error ||
                      "Follow us to see school activities and memories."}
                  </p>

                  <button
                    type="button"
                    className="instagram-retry-button"
                    onClick={loadInstagramPosts}
                    disabled={loading}
                  >
                    <RefreshCw size={16} />
                    Try Again
                  </button>

                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="instagram-open-link"
                  >
                    Visit Instagram <ExternalLink size={15} />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* YOUTUBE */}
          <div className="social-card youtube-card">
            <div className="social-card-header">
              <div className="social-icon youtube-icon">
                <Youtube size={25} />
              </div>

              <div className="social-heading">
                <h3>YouTube</h3>
                <p>School Videos & Activities</p>
              </div>

              {YOUTUBE_CHANNEL_URL && (
                <a
                  href={YOUTUBE_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-follow-link"
                >
                  Subscribe <ExternalLink size={14} />
                </a>
              )}
            </div>

            <div className="social-embed youtube-placeholder">
              <div className="youtube-play-circle">
                <PlayCircle size={58} />
              </div>

              <h4>Watch Our School Moments</h4>

              <p>
                Explore celebrations, student activities and
                special events at our school.
              </p>

              {YOUTUBE_CHANNEL_URL ? (
                <a
                  href={YOUTUBE_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="youtube-button"
                >
                  <Youtube size={17} />
                  Visit YouTube Channel
                </a>
              ) : (
                <span className="youtube-coming-soon">
                  Videos Coming Soon
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="social-bottom-note">
          <Camera size={17} />
          <span>
            Follow our social media pages for the latest school
            updates and activities.
          </span>
        </div>
      </div>
    </section>
  );
}
