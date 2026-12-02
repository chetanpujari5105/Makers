import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ConsentBanner } from "./consent-banner";

afterEach(() => {
  vi.unstubAllEnvs();
  window.localStorage.clear();
});

describe("ConsentBanner", () => {
  it("ads off: an essential-cookies notice with one OK button, remembered", () => {
    render(<ConsentBanner />);
    expect(screen.getByRole("region", { name: "Cookies" }).textContent).toMatch(/essential/i);
    expect(screen.queryByRole("button", { name: /accept/i })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "OK" }));
    expect(screen.queryByRole("region", { name: "Cookies" })).toBeNull();
    expect(window.localStorage.getItem("fk_consent")).toBe("noted");
  });

  it("ads on: Accept and No ads look the same and the choice is remembered", () => {
    vi.stubEnv("NEXT_PUBLIC_ADS_ENABLED", "true");
    vi.stubEnv("NEXT_PUBLIC_ADSENSE_PUBLISHER_ID", "pub-1234567890123456");
    render(<ConsentBanner />);
    const accept = screen.getByRole("button", { name: "Accept ads" });
    const reject = screen.getByRole("button", { name: "No ads" });
    expect(accept.className).toBe(reject.className);
    fireEvent.click(reject);
    expect(window.localStorage.getItem("fk_consent")).toBe("rejected");
    expect(screen.queryByRole("region", { name: "Cookies" })).toBeNull();
  });

  it("stays hidden once a choice exists", () => {
    window.localStorage.setItem("fk_consent", "noted");
    render(<ConsentBanner />);
    expect(screen.queryByRole("region", { name: "Cookies" })).toBeNull();
  });
});
