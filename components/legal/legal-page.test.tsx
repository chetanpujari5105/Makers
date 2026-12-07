import { render, screen } from "@testing-library/react";

import { LegalPage } from "@/components/legal/legal-page";

describe("LegalPage", () => {
  it("shows the review date on reviewed pages", () => {
    render(<LegalPage title="Terms">body</LegalPage>);
    expect(screen.getByText(/Last reviewed: 19 November 2026/)).toBeInTheDocument();
    expect(screen.queryByText(/owner\/lawyer review required/)).toBeNull();
  });

  it("marks a draft page as unreviewed instead of borrowing the review date", () => {
    render(
      <LegalPage title="Licence" draft>
        body
      </LegalPage>,
    );
    expect(screen.getByText(/owner\/lawyer review required/)).toBeInTheDocument();
    expect(screen.queryByText(/19 November 2026/)).toBeNull();
  });
});
