/* eslint-disable */
/* global WebImporter */
/** Parser for hero-banner. Base: hero. Source: https://www.pearson.com/en-us.html. Generated: 2026-03-09 */
export default function parse(element, { document }) {
  // Source: section.column-control.bgcolor--background-dark.cc-gradient
  // Contains: background image, heading, subtitle, description, CTA

  // Row 1: Background image
  const bgImage = element.querySelector('.column-control--bg img, img[class*="bg"]');
  const imageCell = [];
  if (bgImage) {
    const frag = document.createDocumentFragment();
    frag.appendChild(document.createComment(' field:image '));
    frag.appendChild(bgImage);
    imageCell.push(frag);
  }

  // Row 2: Text content (heading + subtitle + description + CTA)
  const heading = element.querySelector('.content-tile__title, h2');
  const subtitle = element.querySelector('.content-tile-text h5, .content-tile-text h4');
  const descriptions = element.querySelectorAll('.content-tile-text p');
  const cta = element.querySelector('.content-tile-text a');

  const textFrag = document.createDocumentFragment();
  textFrag.appendChild(document.createComment(' field:text '));
  if (heading) textFrag.appendChild(heading);
  if (subtitle) textFrag.appendChild(subtitle);
  descriptions.forEach((p) => {
    if (!p.querySelector('a')) textFrag.appendChild(p);
  });
  if (cta) {
    const p = document.createElement('p');
    p.appendChild(cta);
    textFrag.appendChild(p);
  }

  const cells = [];
  if (imageCell.length) cells.push(imageCell);
  cells.push([textFrag]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-banner', cells });
  element.replaceWith(block);
}
