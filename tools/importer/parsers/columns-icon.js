/* eslint-disable */
/* global WebImporter */
/** Parser for columns-icon. Base: columns. Source: https://www.pearson.com/en-us.html. Generated: 2026-03-09 */
export default function parse(element, { document }) {
  // Source: section.column-control.bgcolor--background-medium.has-padding-bottom--15 .content-tile.content-tile-landscape--17-83
  // Columns blocks: NO field hints (per xwalk exception)
  // Col 1: Icon/pictogram image (17% width)
  // Col 2: Heading + description (83% width)

  // Col 1: Icon image
  const col1Frag = document.createDocumentFragment();
  const img = element.querySelector('picture img, img');
  if (img) col1Frag.appendChild(img);

  // Col 2: Text content
  const col2Frag = document.createDocumentFragment();
  const heading = element.querySelector('.content-tile__title, h2');
  const subtitle = element.querySelector('.content-tile-subtitle, p.content-tile-subtitle');
  if (heading) col2Frag.appendChild(heading);
  if (subtitle) col2Frag.appendChild(subtitle);

  const cells = [[col1Frag, col2Frag]];
  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-icon', cells });
  element.replaceWith(block);
}
