import axios from "axios";
import * as cheerio from "cheerio";

export const enrichCompany = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ message: "URL required" });
    }

    const { data } = await axios.get(url);
    const $ = cheerio.load(data);

    const title = $("title").text();
    const description =
      $('meta[name="description"]').attr("content") ||
      $("p").first().text();

    // simple keyword extraction
    const keywords = description
      .split(" ")
      .slice(0, 10)
      .filter(Boolean);

    res.json({
      summary: description || title,
      keywords,
      whatTheyDo: [title]
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Enrichment failed" });
  }
};