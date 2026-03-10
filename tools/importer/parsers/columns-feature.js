/* eslint-disable */
/* global WebImporter */
/** Parser for columns-feature. Base: columns. Source: https://www.pearson.com/en-us.html. Generated: 2026-03-09 */
export default function parse(element, { document }) {
  // Source: section.column-control:has(.offset-image-bleed-start)
  // Columns blocks: NO field hints (per xwalk exception)
  // Col 1: Product/feature image (offset-image-bleed-start)
  // Col 2: Heading + description + CTA(s)

  const row = element.querySelector('.row');
  const cols = row ? row.querySelectorAll(':scope > [class*="col-"]') : [];

  // Find the image column and text column
  let imgCol = null;
  let textCol = null;
  cols.forEach((col) => {
    if (col.querySelector('.offset-image-bleed-start, picture')) {
      if (!imgCol) imgCol = col;
      else textCol = col;
    } else {
      textCol = col;
    }
  });

  // Col 1: Image
  const col1Frag = document.createDocumentFragment();
  if (imgCol) {
    const img = imgCol.querySelector('img');
    if (img) col1Frag.appendChild(img);
  }

  // Col 2: Text content
  const col2Frag = document.createDocumentFragment();
  if (textCol) {
    const heading = textCol.querySelector('.content-tile__title, h2');
    const descEls = textCol.querySelectorAll('.content-tile-text p');
    const ctas = textCol.querySelectorAll('.content-tile-text a');

    if (heading) col2Frag.appendChild(heading);
    descEls.forEach((p) => {
      if (!p.querySelector('a')) col2Frag.appendChild(p);
    });
    ctas.forEach((a) => {
      const p = document.createElement('p');
      p.appendChild(a);
      col2Frag.appendChild(p);
    });
  }

  const cells = [[col1Frag, col2Frag]];
  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-feature', cells });
  element.replaceWith(block);
}
