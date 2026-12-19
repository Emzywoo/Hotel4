import "@fontsource-variable/manrope";
import "@fontsource/young-serif/latin-400.css";
import type { ReactNode } from "react";

export default function ProposalLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-NG">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
