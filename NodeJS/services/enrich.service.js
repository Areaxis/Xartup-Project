import axios from "axios";
import * as cheerio from "cheerio";

export const enrichFromWebsite = async (url) => {
  try {
    const { data: html } = await axios.get(url, {
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });

    const $ = cheerio.load(html);

    // ---------- BASIC EXTRACTION ----------
    const title = $("title").text();

    const metaDescription =
      $('meta[name="description"]').attr("content") ||
      $('meta[property="og:description"]').attr("content") ||
      "";

    // grab paragraphs
    const paragraphs = [];
    $("p").each((i, el) => {
      const text = $(el).text().trim();
      if (text.length > 80 && paragraphs.length < 5) {
        paragraphs.push(text);
      }
    });

    // ---------- BUILD OUTPUT ----------
    const summary = metaDescription || paragraphs[0] || title;

    const whatTheyDo = paragraphs.slice(0, 3);

    const keywords = Array.from(
      new Set(
        summary
          .split(" ")
          .filter((w) => w.length > 4)
          .slice(0, 8)
      )
    );

    // derived signals
    const signals = [];
    if (html.includes("careers")) signals.push("Careers page detected");
    if (html.includes("blog")) signals.push("Blog section present");
    if (html.includes("pricing")) signals.push("Pricing page found");

    return {
      summary,
      whatTheyDo,
      keywords,
      signals,
      sources: [url]
    };
  } catch (err) {
    console.error("ENRICH ERROR:", err.message);
    throw new Error("Failed to enrich data");
  }
};