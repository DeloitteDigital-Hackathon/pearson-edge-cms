/* eslint-disable */
/* global WebImporter */
/** Parser for columns-text. Base: columns. Source: https://www.pearson.com/en-us.html. Generated: 2026-03-09 */
export default function parse(element, { document }) {
  // Source: section.column-control.flex-layout--pin-cta.bgcolor--background-medium
  // Columns blocks: NO field hints (per xwalk exception)
  // Col 1: Heading 'Purpose driven' + description + CTA link
  // Col 2: Heading 'Digital first' + description + CTA link

  const row = element.querySelector('.row');
  const cols = row ? row.querySelectorAll(':scope > [class*="col-md-"]') : [];

  const col1Frag = document.createDocumentFragment();
  const col2Frag = document.createDocumentFragment();

  if (cols.length >= 1) {
    const heading = cols[0].querySelector('.content-tile__title, h3');
    const descEls = cols[0].querySelectorAll('.content-tile-text p');
    const cta = cols[0].querySelector('.content-tile-text a');
    if (heading) col1Frag.appendChild(heading);
    descEls.forEach((p) => {
      if (!p.querySelector('a')) col1Frag.appendChild(p);
    });
    if (cta) {
      const p = document.createElement('p');
      p.appendChild(cta);
      col1Frag.appendChild(p);
    }
  }

  if (cols.length >= 2) {
    const heading = cols[1].querySelector('.content-tile__title, h3');
    const descEls = cols[1].querySelectorAll('.content-tile-text p');
    const cta = cols[1].querySelector('.content-tile-text a');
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
  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-text', cells });
  element.replaceWith(block);
}
