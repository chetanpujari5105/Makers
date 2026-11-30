import { DownloadIcon, ExternalLinkIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

/** Messages for `?download=<code>` after /api/download sends the buyer back. */
export const downloadNotices: Record<string, string> = {
  denied: "That file isn’t in your library.",
  limit: "You’ve reached the download limit for this resource. Contact us if you need more.",
  busy: "Too many downloads in a short time. Please wait a little and try again.",
  unavailable: "Downloads aren’t available right now. Please try again later.",
};

type File = { id: string; label: string; deliveryType: string };

/* Download buttons. POST, so link previews and prefetching can't use up downloads. */
export function FileDownloads({ files }: { files: File[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {files.map((file) => (
        <li
          key={file.id}
          className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-card p-4"
        >
          <span className="text-base font-medium">{file.label}</span>
          <form action={`/api/download/${file.id}`} method="post">
            <Button type="submit" variant="outline">
              {file.deliveryType === "external_link" ? (
                <>
                  <ExternalLinkIcon aria-hidden="true" /> Open
                </>
              ) : (
                <>
                  <DownloadIcon aria-hidden="true" /> Download
                </>
              )}
            </Button>
          </form>
        </li>
      ))}
    </ul>
  );
}
