# SAIL lab website

A static website for the Statistical Artificial Intelligence Lab at WPI. It is plain HTML and CSS with one small
script for the opening picture. There is no build step.

## Publish it

The COMPASS website already links to the lab at `https://sail-lab-wpi.github.io/`, so publish this folder there:

1. In the `sail-lab-wpi` GitHub account, rename the empty repository `sail-lab-wpi` to exactly `sail-lab-wpi.github.io` (Settings, then Repository name), or create a new one with that name.
2. Upload everything in this folder to the root of that repository, including `assets` and the empty `.nojekyll` file.
3. In the repository go to Settings, then Pages. Choose "Deploy from a branch", branch `main`, folder `/ (root)`.

Publish this site before the updated personal website, because three old pages there now redirect here.

## Pages

| File | What it is |
|---|---|
| `index.html` | Home: opening picture, mission, research directions, news |
| `research.html` | The four directions, with figures and questions, and applications |
| `people.html` | Principal investigator, students, former students |
| `mqp.html` | Major Qualifying Projects |
| `publications.html` | All papers, by year |
| `tools.html` | Manifold and SIGMA |
| `resources.html` | Links to the three guides below |
| `how-to-do-research.html`, `what-to-study.html` | Copied from the personal website |
| `how-to-read-a-paper.html` | Reading in three passes, with an example |
| `join.html` | For prospective students |
| `404.html` | Shown for a missing page |
| `assets/style.css` | All styling. Colors are at the top |
| `assets/sampler.js`, `assets/sail-points.js` | The opening picture |
| `assets/img/project-*.jpg` | Pictures made for the four MQPs (3D renderings, not photographs). Replace any of them under the same name |

## Common edits

- **Add a student:** in `people.html`, copy one `<div class="person">` block and change the text.
- **Add a photo:** save it in `assets/people/` and follow the comment inside that person's block.
- **Add news:** in `index.html`, copy one `<li>` line under News and put it at the top.
- **Add a paper:** in `publications.html`, copy one `<article>` block. Add it to the personal website's Papers page too.

Fonts are STIX Two Text and Montserrat, both under the SIL Open Font License.
