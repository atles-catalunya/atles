# Atles de Catalunya

## Deploy to GitHub Pages

Extract the ZIP. Copy its contents into the existing Pages publishing directory, with index.html, sources.js, 404.html, .nojekyll and the numerical directories at the same level. Keep the existing CNAME for atles.es and any unrelated files. Commit the files to the branch served by Pages. No build, dependencies, server functions or API keys are needed.

## Image sources

The catalogue retains 853 records and the original 20-digit IDs. The default “With images” view uses 157 ICGC records, six Library of Congress pages, one e-rara scan and five additional Commons records. Nine other Commons records overlap the institutional sources. The Commons filter finds all 14. Their detail panels link to Commons and the original file. Previews use institutional image services when enabled. A matching Commons image is a fallback. Open the provider record if a remote service fails.

The AHCB filter includes 200 records. On public hosts 195 link to the archive without embedding scans and five use existing Commons images. The underlying catalogue collection can differ from the source of the digitized impression. Scan source and reference are shown separately. No image files are mirrored in this ZIP.

## Local review and publication

Open index.html locally with internet access or run python3 -m http.server 8000 in this directory and visit http://localhost:8000. File and loopback views load all 364 institutional previews, including 16 AHCB PDF previews. Click a PDF preview to open the archive document. Some providers may download files. The public and review modes are display settings, not access controls. All source URLs are public in sources.js.

The AHCB scans retain the earlier publication hold. After reviewing a record, add its internal copy key as a quoted string in releaseIDs at the top of sources.js to enable direct display on public hosts. Do not use the numerical public ID in this array. Keep associated source credits and rights information. The other defaults use existing ICGC public-domain or attribution metadata, Library of Congress collection statements, e-rara metadata and the prior Commons selection. This is a technical integration, not a new rights clearance or verification of physical copies.

## Maintenance

The sources.js file maps each existing copy key to a source page, provider, inventory reference and image URLs. For regional maps the original width calibrates the existing registered coordinates. Direct image links are separate from the catalogue landing pages. Keep these references separate when updating URLs. Thumbnail and full image availability can change independently. The site depends on third-party availability and the providers permitting cross-origin canvas reads for chronology. Original registration and catalogue data remain provisional.
