"use client";

interface ShareButtonsProps {
  title: string;
  slug: string;
}

export default function ShareButtons({ title, slug }: ShareButtonsProps) {
  const url = typeof window !== "undefined" ? window.location.href : `https://autoindian.com/articles/${slug}`;

  const copyToClipboard = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(url);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <div className="flex items-center gap-3">
      {/* X / Twitter */}
      <a
        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-2 bg-black text-white hover:bg-black/80 font-body text-[12px] font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center gap-1.5"
      >
        Twitter
      </a>

      {/* WhatsApp */}
      <a
        href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`${title} - ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-2 bg-[#25D366] text-white hover:bg-[#20ba56] font-body text-[12px] font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center gap-1.5"
      >
        WhatsApp
      </a>

      {/* Copy Link Button */}
      <button
        onClick={copyToClipboard}
        className="px-4 py-2 border border-black/10 hover:border-black text-black font-body text-[12px] font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
      >
        Copy Link
      </button>
    </div>
  );
}
