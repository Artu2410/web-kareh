const fs = require("fs");
const path = require("path");

// Builds FAQPage structured data from the questions already written in index.njk,
// so the visible answers and the schema never drift apart.
const source = fs.readFileSync(path.join(__dirname, "index.njk"), "utf8");

const decode = (text) =>
  text
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\{\{[^}]*\}\}|\{%[^%]*%\}/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const items = [];
const itemPattern = /<article class="faq-item">([\s\S]*?)<\/article>/g;
let match;
while ((match = itemPattern.exec(source))) {
  const block = match[1];
  const question = block.match(/<button class="faq-trigger"[^>]*>\s*<span>([\s\S]*?)<\/span>/);
  const answer = block.match(/<div class="faq-panel"[^>]*>([\s\S]*?)<\/div>\s*$/);
  if (question && answer) {
    const name = decode(question[1]);
    const text = decode(answer[1]);
    if (name && text) items.push({ name, text });
  }
}

module.exports = {
  schema: items.length
    ? [
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((item) => ({
            "@type": "Question",
            name: item.name,
            acceptedAnswer: { "@type": "Answer", text: item.text },
          })),
        },
      ]
    : [],
};
