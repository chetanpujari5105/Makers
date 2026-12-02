import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AdSlot } from "./ad-slot";

vi.mock("next/navigation", () => ({ usePathname: () => "/guides/name-your-reel-links" }));

afterEach(() => {
  vi.unstubAllEnvs();
  window.localStorage.clear();
  document.head.innerHTML = "";
});

const on = () => {
  vi.stubEnv("NEXT_PUBLIC_ADS_ENABLED", "true");
  vi.stubEnv("NEXT_PUBLIC_ADSENSE_PUBLISHER_ID", "pub-1234567890123456");
};

describe("AdSlot", () => {
  it("renders nothing and loads nothing when ads are off", () => {
    const { container } = render(<AdSlot slot="1234567890" />);
    expect(container.innerHTML).toBe("");
    expect(document.querySelector("script[data-adsense]")).toBeNull();
  });

  it("renders nothing without a numeric slot ID, even when on", () => {
    on();
    const { container } = render(<AdSlot slot={undefined} />);
    expect(container.innerHTML).toBe("");
  });

  it("is hidden until the visitor accepts ads", () => {
    on();
    const { container } = render(<AdSlot slot="1234567890" />);
    expect(container.innerHTML).toBe("");
  });

  it("is hidden after the visitor rejects ads", () => {
    on();
    window.localStorage.setItem("fk_consent", "rejected");
    const { container } = render(<AdSlot slot="1234567890" />);
    expect(container.innerHTML).toBe("");
  });

  it("shows a fixed-height box after accepting, without loading the script until it scrolls near", () => {
    on();
    window.localStorage.setItem("fk_consent", "accepted");
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe() {}
        disconnect() {}
      },
    );
    const { container } = render(<AdSlot slot="1234567890" height={250} />);
    const box = container.querySelector("aside > div") as HTMLElement;
    expect(box.style.height).toBe("250px");
    expect(document.querySelector("script[data-adsense]")).toBeNull();
    vi.unstubAllGlobals();
  });
});
