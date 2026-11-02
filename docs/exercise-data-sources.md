# Exercise catalog sources

Checked against primary sources on **2026-11-01**. This is research for an equipment-capability catalog; no dataset was imported or media copied.

**Recommendation:** use a small, pinned wger import as the catalog seed, preserve each record's license and attribution, and author a separate, reviewed equipment-requirements layer for the owned gym. Use ACE pages as references when checking movement setup. A catalog's equipment tags can find candidates; they cannot establish that the complete setup is available. Start with a few dozen relevant exercise variants before expanding coverage.

## What the sources actually encode

| Source | Equipment representation | What it can establish | Important gaps |
| --- | --- | --- | --- |
| wger | Many-to-many equipment records; each equipment record has an ID and name | Multiple equipment categories per exercise | No nested AND/OR expressions, implement quantities, attachment compatibility, or numeric bench-angle constraints in the checked model. [Exercise model](https://raw.githubusercontent.com/wger-project/wger/master/wger/exercises/models/base.py), [equipment model](https://raw.githubusercontent.com/wger-project/wger/master/wger/exercises/models/equipment.py) |
| free-exercise-db | One nullable equipment string | A broad discovery category | Cannot encode even two separate equipment categories in that field. No requirement expressions or quantities; bench is absent from its equipment enum. [Schema](https://github.com/yuhonas/free-exercise-db/blob/main/schema.json) |
| ExerciseDB / AscendAPI (`exercisedb.dev`) | `equipments: string[]` | Multiple tags in principle | Published bench-press examples contain only barbell, while instructions mention a bench and rack. No quantity, angle, attachment, or requirement-expression fields in the published schemas. [V1 schema](https://docs.ascendapi.com/products/edb-v1/overview), [V2 schema](https://docs.ascendapi.com/products/edb-v2/overview) |
| ExerciseDB.io Pro | Required and optional equipment arrays, support, bench angle, assistance, taxonomy and relationships | Richer setup description than the above catalogs | The checked public example has no implement quantities or nested AND/OR requirements; no rack/attachment compatibility model was verified. [Public Pro example](https://exercisedb.io/) |
| ACE exercise library | Human-readable equipment labels and instructions | Useful setup evidence for a reviewed local rule | Not a verified machine-readable requirements catalog. Its back-squat tag says barbell, but its instructions also require a rack. [Back squat](https://www.acefitness.org/resources/everyone/exercise-library/11/back-squat/) |

The gap is observable, not hypothetical: free-exercise-db's **Alternate Incline Dumbbell Curl** is tagged only `dumbbell`, while its instructions describe an incline bench and a dumbbell in each hand. A filter matching an owned dumbbell would miss both support and quantity requirements. [Source record](https://github.com/yuhonas/free-exercise-db/blob/main/exercises/Alternate_Incline_Dumbbell_Curl.json)

## wger: strongest starting point for attribution

**Verified:** its documented REST API lives at `/api/v2/`, returns JSON, supports pagination/filtering, and permits unauthenticated reads of public exercises. The documentation lists a generated OpenAPI schema. [Official API documentation](https://wger.readthedocs.io/en/latest/api/api.html)

The checked source model separates exercises from translations. Exercise records have UUIDs, muscles, equipment and variation groups; translations contain names and descriptions. The exercise-info serializer nests translations, equipment, images and videos, with update and author-history fields. [Exercise model](https://raw.githubusercontent.com/wger-project/wger/master/wger/exercises/models/base.py), [translation model](https://raw.githubusercontent.com/wger-project/wger/master/wger/exercises/models/translation.py), [API serializers](https://raw.githubusercontent.com/wger-project/wger/master/wger/exercises/api/serializers.py)

**Rights:** application code is AGPL-3.0-or-later. The documentation describes the *initial* exercise/ingredient data as additionally CC BY-SA 3.0 and notes separately sourced images. This is not a blanket license statement for every current asset. [Official licensing statement](https://wger.readthedocs.io/en/latest/)

Current source defaults the shared content-license model to CC BY-SA 4.0 and supports title, author, original-object URL, author URL and derivative-source URL. Translations and media expose individual license metadata; resolve each license ID and preserve the applicable attribution/share-alike terms. A default does not prove a particular record's license. [License model](https://raw.githubusercontent.com/wger-project/wger/master/wger/utils/models.py), [API serializers](https://raw.githubusercontent.com/wger-project/wger/master/wger/exercises/api/serializers.py)

**Not verified:** a live dataset count, deployed API schema parity with current source, or completeness of individual equipment assignments. The website presented an Anubis challenge and the attempted exercise-info request was inaccessible through the research tool. These findings therefore establish the documented/source-code capabilities, not a successful current data import.

## free-exercise-db: simple seed, limited provenance

**Verified:** the maintainer describes 800+ public-domain exercise records, permits using JSON/images locally, links the upstream `wrkout/exercises.json` collection, and acknowledges incomplete equipment/force/mechanic values and duplicate images. It supplies individual records and a combined JSON file. [Repository README](https://github.com/yuhonas/free-exercise-db)

The root license is the Unlicense and is worded in terms of software. The README's public-domain description applies to the dataset, but the checked schema has no per-record source, creator, rights or asset-license fields. The repository's declaration is verified; the full chain of authorship/rights for every instruction and photograph was not independently established. Do not treat a root software license as an asset-level provenance audit. [License](https://github.com/yuhonas/free-exercise-db/blob/main/LICENSE.md), [schema](https://github.com/yuhonas/free-exercise-db/blob/main/schema.json)

This is easy to ingest for discovery but offers less evidence for licensing and setup review than wger. Importing all records would not remove the need for local capability rules.

## ExerciseDB: distinguish the two offerings

### ExerciseDB / AscendAPI (`exercisedb.dev`)

**Verified:** the site identifies itself as AscendAPI, previously ExerciseDB. It links a free hosted V1 service and current API documentation. The `ExerciseDB/exercisedb-api` repository carries AGPL-3.0; its inspected root contains a README and license, not a demonstrated downloadable exercise/media database. [Service site](https://exercisedb.dev/), [repository](https://github.com/ExerciseDB/exercisedb-api)

**Rights:** current caching documentation permits storage only where the customer's plan explicitly allows it, prohibits permanent media-URL storage, and directs persistent-storage/bulk-download requests to custom arrangements. A public ExerciseDB terms page reserves API text, metadata and media rights to AscendAPI and states stricter storage limits, including no persistent archive and a one-hour operational-cache limit. The exact governing plan/contract was not inspected. Neither the repository's AGPL label nor free API access establishes permission to create an offline content mirror. [Current caching policy](https://docs.ascendapi.com/guides/caching), [published API terms](https://exercisedb.notion.site/ExerciseDB-API-Terms-of-Use-226983b728ca8090bf7be79564e4b356)

### ExerciseDB.io / EDB Exercise Intelligence

**Verified:** this is a downloadable commercial data/media offering rather than the above hosted API. Its FAQ explicitly permits self-hosting or bundling purchased data and GIFs and describes a perpetual license. [FAQ](https://exercisedb.io/faq)

The public Pro bench-press example separately lists barbell, flat bench and rack, and includes a flat bench-angle classification. It also exposes confidence, reasons and review status for generated relationships. These are useful design examples; relationship scores are metadata agreement, not proof of personal suitability. [Pro example](https://exercisedb.io/), [score explanation](https://exercisedb.io/faq)

**Rights:** public terms, updated August 23, 2026, allow purchased JSON use and modification inside a licensed product, with GIFs displayed alongside exercise data. They prohibit redistributing raw data/media as a standalone library, API or competing content package. This is a content license, not an open-source grant. The purchase-specific included EULA and full dataset were not inspected. [Terms](https://exercisedb.io/terms), [FAQ](https://exercisedb.io/faq)

This has more relevant fields, but purchasing it would still leave quantity, compatibility and coverage review. It is not needed for the initial local catalog.

## ACE: reference material, not an assumed import license

**Verified:** ACE provides a browsable exercise library with body-region/equipment filters, descriptions and photos. [Library](https://www.acefitness.org/resources/everyone/exercise-library/)

Its terms grant limited personal access/display and reserve copyright in text, photographs and other material; they do not grant an open-data or bulk-republication license. Keep source URLs and locally authored requirement notes; do not copy its instruction/photo library into the app on the assumption that publicly accessible means reusable. No public bulk API or separate applicable content license was verified in this review. [Terms, sections 1 and 5](https://www.acefitness.org/legal/terms-of-use/)

## Proposed import and review boundary

This is a design recommendation inferred from the checked schemas:

1. Import a bounded wger snapshot containing relevant exercise variants and English text only where the record's license permits it. Save source URL, retrieval time, source UUID, original payload hash, upstream license/author and any transformation. Preserve source metadata separately from local edits.
2. Assign local stable IDs and keep upstream IDs as cross-references. Keep distinct setup variants distinct; a related-exercise link is not an equipment substitution rule.
3. Author explicit local `allOf`/`anyOf` requirements, quantities, support/bench settings, cable-output positions, attachments and compatibility constraints. Model the capabilities of the actual owned equipment. Do not infer a capability from its marketing category alone.
4. Give every added requirement a source and review status. Missing source data means **unknown**, not “no equipment needed.” Automated extraction can draft a rule; review determines whether it can drive an availability result.
5. Match each required role to an actual available item and count. Show **supported**, **unsupported**, or **needs confirmation**, with the matched setup or missing facts. An unrecorded item is unknown; a confirmed absence can establish a failed requirement. Keep equipment feasibility, setup readiness, load support, and personal suitability separate, as described in [the catalog design](exercise-catalog-design.md).
6. Start without imported media. Add only individually licensed assets with retained attribution when they improve exercise identification. Check instructions against references such as ACE during review, retaining citations rather than copying their library.

No checked source was verified to provide a complete, machine-evaluable model covering nested alternatives, quantities, attachment compatibility and physical setup constraints together. That local requirements layer is the essential work; switching catalogs alone does not solve it.
