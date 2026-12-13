import { afterEach, expect, test } from "bun:test";
import { load } from "cheerio";
import { renderToStaticMarkup } from "react-dom/server";
import { site } from "@/lib/site";
import { Contact } from "./contact";
import { SiteHeader } from "./site-header";

const original = process.env.NEXT_PUBLIC_BOOKING_URL;

afterEach(() => {
  if (original === undefined) delete process.env.NEXT_PUBLIC_BOOKING_URL;
  else process.env.NEXT_PUBLIC_BOOKING_URL = original;
});

function expectBookingLinks(destination) {
  const $ = load(
    renderToStaticMarkup(
      <>
        <SiteHeader />
        <Contact />
      </>,
    ),
  );
  for (const section of ["header", "#contact"]) {
    const link = $(section).find("a:contains('Book a call')");
    expect(link.attr("href")).toBe(destination);
  }
  expect($("#contact .contact-email a").attr("href")).toStartWith(
    `mailto:${site.email}`,
  );
}

test("both buttons open the configured calendar", () => {
  process.env.NEXT_PUBLIC_BOOKING_URL = " https://example.org/call ";
  expectBookingLinks("https://example.org/call");
});

test("both buttons request a call by email when no calendar is available", () => {
  delete process.env.NEXT_PUBLIC_BOOKING_URL;
  expectBookingLinks(`mailto:${site.email}?subject=Book%20a%20call`);
  process.env.NEXT_PUBLIC_BOOKING_URL = "invalid";
  expectBookingLinks(`mailto:${site.email}?subject=Book%20a%20call`);
});
