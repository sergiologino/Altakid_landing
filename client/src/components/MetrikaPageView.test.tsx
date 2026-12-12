import { act, render } from "@testing-library/react";
import { StrictMode } from "react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import { MetrikaPageView } from "./MetrikaPageView";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("records direct entries and route changes once, without counting hash-only navigation", async () => {
  const hit = vi.fn();
  const referrer = "https://yandex.ru/";
  vi.stubGlobal("ym", hit);
  vi.spyOn(document, "referrer", "get").mockReturnValue(referrer);
  const initial = "/funkcii/geolokatsiya?utm_source=test";
  const article = "/stati/roditelskiy-kontrol-2026";
  const origin = window.location.origin;
  const router = createMemoryRouter(
    [{ path: "*", element: <MetrikaPageView /> }],
    { initialEntries: [initial] },
  );
  render(<StrictMode><RouterProvider router={router} /></StrictMode>);

  await act(() => router.navigate(initial + "#faq"));
  await act(() => router.navigate(article));
  await act(() => router.navigate(-1));

  expect(hit.mock.calls).toEqual([
    [105854842, "hit", origin + initial, { referer: referrer }],
    [105854842, "hit", origin + article, { referer: origin + initial }],
    [105854842, "hit", origin + initial, { referer: origin + article }],
  ]);
});
