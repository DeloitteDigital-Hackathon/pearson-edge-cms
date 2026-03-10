/* eslint-disable */
/* global WebImporter */
/** Parser for hero-statement. Base: hero. Source: https://www.pearson.com/en-us.html. Generated: 2026-03-09 */
export default function parse(element, { document }) {
  // Source: section.column-control.bgcolor--background-medium-gray .content-tile.content-tile-landscape--60-40
  // Contains: decorative lines image on left, heading + subtitle

  // Row 1: Decorative image
  const img = element.querySelector('picture img, img');
  const imageCell = [];
  if (img) {
    const frag = document.createDocumentFragment();
    frag.appendChild(document.createComment(' field:image '));
    frag.appendChild(img);
    imageCell.push(frag);
  }

  // Row 2: Text content (heading + subtitle)
  const heading = element.querySelector('.content-tile__title, h2');
  const subtitle = element.querySelector('.content-tile-subtitle, p.content-tile-subtitle');
  const textFrag = document.createDocumentFragment();
  textFrag.appendChild(document.createComment(' field:text '));
  if (heading) textFrag.appendChild(heading);
  if (subtitle) textFrag.appendChild(subtitle);

  const cells = [];
  if (imageCell.length) cells.push(imageCell);
  cells.push([textFrag]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-statement', cells });
  element.replaceWith(block);
}
