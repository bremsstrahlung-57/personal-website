import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";

export const metadata = { title: "404 · bremsstrahlung" };

export default function NotFound() {
  return (
    <SiteShell>
      <div className="flex justify-center pt-8 sm:pt-16">
        <div className="window rise" style={{ width: 450, maxWidth: "100%" }}>
          <div className="title-bar">
            <div className="title-bar-text" style={{ fontSize: "16px" }}>
              Error
            </div>
          </div>
          <div className="window-body">
            <div className="mb-4 mt-2 flex items-center gap-4 p-2">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-700 text-2xl font-bold text-white"
              >
                ×
              </span>
              <div>
                <h1 style={{ margin: 0, fontSize: "20px", lineHeight: 1.4 }}>
                  404: this page has performed an illegal operation
                </h1>
                <p style={{ margin: "8px 0 0", fontSize: "16px" }}>
                  It will be shut down. Probably it never existed.
                </p>
              </div>
            </div>
            <div className="mb-4 mt-6 flex justify-center gap-4">
              <Link
                href="/"
                className="inline-block text-center no-underline"
                style={{
                  minWidth: 90,
                  fontSize: "16px",
                  padding: "4px 8px",
                  background: "#c0c0c0",
                  color: "#000",
                  boxShadow:
                    "inset -1px -1px #0a0a0a, inset 1px 1px #fff, inset -2px -2px grey, inset 2px 2px #dfdfdf",
                }}
              >
                Go home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
