/* eslint-disable */
/* global WebImporter */
/** Parser for hero-video. Base: hero. Source: https://www.pearson.com/en-us.html. Generated: 2026-03-09 */
export default function parse(element, { document }) {
  // Source: section.background-video--waves
  // Contains: video background, h1 heading, h4 subtitle

  // Row 1: Background image (video fallback image)
  const bgImage = element.querySelector('.background-video__fallback-image, .background-video__container img, video');
  const imageCell = [];
  if (bgImage) {
    const frag = document.createDocumentFragment();
    frag.appendChild(document.createComment(' field:image '));
    if (bgImage.tagName === 'VIDEO') {
      // Use video poster or fallback image
      const fallbackImg = element.querySelector('.background-video__fallback-image');
      if (fallbackImg) frag.appendChild(fallbackImg);
    } else {
      frag.appendChild(bgImage);
    }
    imageCell.push(frag);
  }

  // Row 2: Text content (heading + subtitle)
  const heading = element.querySelector('.content-tile__title, h1, h2');
  const subtitle = element.querySelector('.content-tile-text h4, .content-tile-text h5, .content-tile-text p');
  const textCell = [];
  const textFrag = document.createDocumentFragment();
  textFrag.appendChild(document.createComment(' field:text '));
  if (heading) textFrag.appendChild(heading);
  if (subtitle) textFrag.appendChild(subtitle);
  textCell.push(textFrag);

  const cells = [];
  if (imageCell.length) cells.push(imageCell);
  cells.push(textCell);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-video', cells });
  element.replaceWith(block);
}
