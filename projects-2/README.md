# Projects 2.0

## Show or hide a card

Set `showOnHomepage: true` on the entry to publish it. Set it to `false` or omit it to hide the card and its discovery links. The generator keeps the project data, artwork and directly addressable detail page.

- LORE, Pulse Study, Passage Index, Meter Book and the other implemented case studies live in `content/projects.mjs`.
- The five upcoming concepts live in `projects-2/concepts.mjs`. Set the flag on the individual brief. Update its copy and classification to reflect its implementation before featuring it as shipped work.

Run both generators from the repository root, then commit the source and regenerated HTML together:

```sh
node scripts/build-projects.mjs
node projects-2/build.mjs
```

The first visible collection entry leads the homepage deck. The other covers use a stable shuffle. The homepage index, footer and next-project links use the visible selection. The original archive lists visible entries from its own catalogue.

## Add a case study

Add an entry to `content/projects.mjs` with a unique slug, title, field, summary, subtitle, tools, sections, workflow and source links. Set `kind` to `Case study` and include `showOnHomepage: true`. Use `coverStyle` to reuse an existing Projects 2.0 illustration and palette. The archive uses the separate `image` and `plate` fields. See ClaimTrail for a complete example.
