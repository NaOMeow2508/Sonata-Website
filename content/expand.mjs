// Fills {{document.field}} placeholders in the page sources from documents.json.
const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

export const expand = (html, docs) =>
  html.replace(/\{\{(\w+)\.(\w+)\}\}/g, (token, doc, field) => {
    if (typeof docs[doc]?.[field] !== "string") throw new Error(`unknown placeholder ${token}`)
    return escape(docs[doc][field])
  })
