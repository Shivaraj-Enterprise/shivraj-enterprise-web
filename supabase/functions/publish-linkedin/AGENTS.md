# LinkedIn publishing rules
- LinkedIn captions for articles come from the deterministic `publish-linkedin/caption.ts` (mirrors the blog's Professional share text in `src/lib/shareSummary.ts`), not AI, so automatic posts match what the owner sees on the site; keep the two in step.
- Carousel (PDF document) posts use `publish-linkedin` action `publish_carousel`, logged under platform `linkedin_carousel`, so an article gets one link post and one carousel; Canva decks are built in chat because Canva is not reachable from backend functions.
