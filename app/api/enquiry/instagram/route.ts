
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
  const instagramUserId = process.env.INSTAGRAM_USER_ID;
  const apiVersion = process.env.INSTAGRAM_GRAPH_API_VERSION;

  if (!accessToken || !instagramUserId || !apiVersion) {
    return NextResponse.json(
      {
        success: false,
        posts: [],
        error:
          "Instagram credentials missing. Check your .env.local file.",
      },
      { status: 503 }
    );
  }

  try {
    const fields =
      "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";

    const url = new URL(
      `https://graph.facebook.com/${apiVersion}/${instagramUserId}/media`
    );

    url.searchParams.set("fields", fields);
    url.searchParams.set("limit", "12");
    url.searchParams.set("access_token", accessToken);

    const response = await fetch(url.toString(), {
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      console.error("Instagram API error:", result);

      return NextResponse.json(
        {
          success: false,
          posts: [],
          error:
            result.error?.message ||
            "Instagram API request failed. Check token and permissions.",
        },
        { status: 502 }
      );
    }

    const posts = (result.data || [])
      .filter(
        (post: {
          media_type?: string;
          media_url?: string;
          thumbnail_url?: string;
        }) =>
          ["IMAGE", "VIDEO", "CAROUSEL_ALBUM"].includes(
            post.media_type || ""
          ) && Boolean(post.media_url || post.thumbnail_url)
      )
      .map(
        (post: {
          id: string;
          caption?: string;
          media_type: string;
          media_url?: string;
          thumbnail_url?: string;
          permalink: string;
          timestamp: string;
        }) => ({
          id: post.id,
          caption: post.caption || "D.D. Public School",
          mediaType: post.media_type,
          image:
            post.media_type === "VIDEO"
              ? post.thumbnail_url || post.media_url
              : post.media_url || post.thumbnail_url,
          permalink: post.permalink,
          timestamp: post.timestamp,
        })
      );

    return NextResponse.json({
      success: true,
      posts,
      total: posts.length,
    });
  } catch (error) {
    console.error("Instagram feed error:", error);

    return NextResponse.json(
      {
        success: false,
        posts: [],
        error: "Unable to connect to Instagram. Please try again.",
      },
      { status: 500 }
    );
  }
}
