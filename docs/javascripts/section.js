// Mark every page as part of the 'talks_and_papers' section: <body data-section="talks_and_papers">,
// which switches on the style in docs/stylesheets/talks_and_papers.css.
//
// The combined website (https://richelbilderbeek.github.io/richelbilderbeek/)
// copies that stylesheet and sets the section by itself.
//
// The site uses instant navigation, which loads pages without a browser refresh,
// so the section is set again each time Zensical reports a page load.
document$.subscribe(function () {
  document.body.dataset.section = "talks_and_papers";
});
