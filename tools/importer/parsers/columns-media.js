/* eslint-disable */
/* global WebImporter */
/** Parser for columns-media. Base: columns. Source: https://www.pearson.com/en-us.html. Generated: 2026-03-09 */
export default function parse(element, { document }) {
  // Source: section.column-control.flex-layout--vertically-centered with .youtube-video
  // Columns blocks: NO field hints (per xwalk exception)
  // Col 1: YouTube video embed + transcript link
  // Col 2: Text content (heading + description + CTA)

  const row = element.querySelector('.row');
  const cols = row ? row.querySelectorAll(':scope > [class*="col-"]') : [];

  // Col 1: Video content
  const col1Frag = document.createDocumentFragment();
  if (cols.length > 0) {
    const videoEl = cols[0].querySelector('.youtube-video-iframe, .youtube-video');
    const videoImg = cols[0].querySelector('.youtube-video-inline-img');
    if (videoImg) {
      col1Frag.appendChild(videoImg);
    } else if (videoEl) {
      col1Frag.appendChild(videoEl);
    }
    // Include transcript link if present
    const transcript = cols[0].querySelector('.text a, a[href*="transcript"]');
    if (transcript) {
      const p = document.createElement('p');
      p.appendChild(transcript);
      col1Frag.appendChild(p);
    }
  }

  // Col 2: Text tile content
  const col2Frag = document.createDocumentFragment();
  if (cols.length > 1) {
    const heading = cols[1].querySelector('.content-tile-text h2, h2');
    const desc = cols[1].querySelector('.content-tile-text p');
    const cta = cols[1].querySelector('.content-tile-text a');
    if (heading) col2Frag.appendChild(heading);
    if (desc) col2Frag.appendChild(desc);
    if (cta) {
      const p = document.createElement('p');
      p.appendChild(cta);
      col2Frag.appendChild(p);
    }
  }

  const cells = [[col1Frag, col2Frag]];
  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-media', cells });
  element.replaceWith(block);
}
