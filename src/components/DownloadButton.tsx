import { downloadUrl } from "@/lib/site";

type DownloadButtonProps = {
  size?: "sm" | "md" | "lg";
  label?: string;
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

export default function DownloadButton({
  size = "md",
  label,
}: DownloadButtonProps) {
  return (
    <a
      href={downloadUrl}
      className={`inline-flex items-center justify-center rounded-full border border-gray-900 bg-gray-900 font-medium text-white transition-colors hover:bg-white hover:text-gray-900 ${sizes[size]}`}
    >
      {label ?? "Download for macOS"}
    </a>
  );
}
