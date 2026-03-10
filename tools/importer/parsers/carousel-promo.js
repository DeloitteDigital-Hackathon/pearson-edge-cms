/* eslint-disable */
/* global WebImporter */
/** Parser for carousel-promo. Base: carousel. Source: https://www.pearson.com/en-us.html. Generated: 2026-03-09 */
export default function parse(element, { document }) {
  // Source: .carousel-v2.carousel
  // Contains: multiple slick slides, each with eyebrow, heading, description, CTA

  const slides = element.querySelectorAll('.slick-slide .carousel__item, .carousel__item');
  const cells = [];

  slides.forEach((slide) => {
    const eyebrow = slide.querySelector('.content-tile__eyebrow, p.content-tile__eyebrow');
    const heading = slide.querySelector('.content-tile__title, h2');
    const descriptionEl = slide.querySelector('.content-tile-text');
    const cta = slide.querySelector('.content-tile-text a');

    // Col 1: slide type identifier
    const slideType = 'carousel-promo-item';

    // Col 2: image (promo cards don't have images, but library expects it - leave empty)
    // No image in Pearson promo carousel cards

    // Col 3: text content (eyebrow + heading + description + CTA)
    const contentFrag = document.createDocumentFragment();
    contentFrag.appendChild(document.createComment(' field:content_text '));
    if (eyebrow) contentFrag.appendChild(eyebrow);
    if (heading) contentFrag.appendChild(heading);
    if (descriptionEl) {
      // Get paragraphs from description, excluding the CTA link paragraph
      const paras = descriptionEl.querySelectorAll('p');
      paras.forEach((p) => {
        if (!p.querySelector('a')) {
          contentFrag.appendChild(p);
        }
      });
    }
    if (cta) {
      const ctaP = document.createElement('p');
      ctaP.appendChild(cta);
      contentFrag.appendChild(ctaP);
    }

    cells.push([slideType, '', contentFrag]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'carousel-promo', cells });
  element.replaceWith(block);
}
