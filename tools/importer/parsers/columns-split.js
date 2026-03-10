/* eslint-disable */
/* global WebImporter */
/** Parser for columns-split. Base: columns. Source: https://www.pearson.com/en-us.html. Generated: 2026-03-09 */
export default function parse(element, { document }) {
  // Source: section.column-control:has(.content-tile-color-block--half-img)
  // Columns blocks: NO field hints (per xwalk exception)
  // Col 1: Image (half-width)
  // Col 2: Heading + description + CTA

  const tile = element.querySelector('.content-tile-color-block--half-img, .content-tile');

  // Col 1: Image
  const col1Frag = document.createDocumentFragment();
  const img = tile ? tile.querySelector('picture img, img') : null;
  if (img) col1Frag.appendChild(img);

  // Col 2: Text content
  const col2Frag = document.createDocumentFragment();
  if (tile) {
    const heading = tile.querySelector('.content-tile__title, h2');
    const descEls = tile.querySelectorAll('.content-tile-text p');
    const cta = tile.querySelector('.content-tile-text a');

    if (heading) col2Frag.appendChild(heading);
    descEls.forEach((p) => {
      if (!p.querySelector('a')) col2Frag.appendChild(p);
    });
    if (cta) {
      const p = document.createElement('p');
      p.appendChild(cta);
      col2Frag.appendChild(p);
    }
  }

  const cells = [[col1Frag, col2Frag]];
  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-split', cells });
  element.replaceWith(block);
}
