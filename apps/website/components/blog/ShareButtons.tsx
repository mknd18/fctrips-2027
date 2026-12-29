"use client";
import { Button } from "@/components/ui/button";
import { Share2 } from "lucide-react";

interface ShareButtonsProps {
  title: string;
  slug: string;
  baseUrl: string;
  type?: "post" | "package";
}

export function ShareButtons({
  title,
  slug,
  baseUrl,
  type = "post",
}: ShareButtonsProps) {
  const shareUrl = `${baseUrl}/${type}/${slug}`;

  const shareOnSocial = (platform: string) => {
    const platforms = {
      twitter: `https://x.com/intent/tweet?text=${encodeURIComponent(
        title
      )}&url=${encodeURIComponent(shareUrl)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        shareUrl
      )}`,
      linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(
        shareUrl
      )}&title=${encodeURIComponent(title)}`,
    };

    window.open(platforms[platform as keyof typeof platforms], "_blank");

    // window.open(url, "_blank", "noopener,noreferrer");
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl);
    // Add toast notification in production
  };

  return (
    <div className="my-12 border-t pt-8">
      <h3 className="text-lg font-semibold mb-4">Share this {type}</h3>
      <div className="flex flex-wrap gap-2">
        {/* Twitter / X Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => shareOnSocial("twitter")}
        >
          <svg
            className="w-4 h-4 mr-2"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 512 512"
            fill="currentColor"
          >
            <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
          </svg>
          Twitter
        </Button>
        {/* Facebook Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => shareOnSocial("facebook")}
        >
          <svg
            className="w-4 h-4 mr-2"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
          </svg>
          Facebook
        </Button>
        {/* Linkedin Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => shareOnSocial("linkedin")}
        >
          <svg
            className="w-4 h-4 mr-2"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect width="4" height="12" x="2" y="9" />
            <circle cx="4" cy="4" r="2" />
          </svg>
          LinkedIn
        </Button>
        <Button variant="outline" size="sm" onClick={copyToClipboard}>
          <Share2 className="w-4 h-4 mr-2" />
          Copy Link
        </Button>
      </div>
    </div>
  );
}
