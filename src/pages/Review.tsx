import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { REVIEW_URL, REVIEW_CARD_PATH } from "@/lib/enquiryLinks";

export default function Review() {
  useEffect(() => {
    window.location.replace(REVIEW_URL);
  }, []);

  return (
    <main className="min-h-screen bg-shivraj-50 flex items-center justify-center p-6">
      <Helmet>
        <title>Review Shivraj Enterprise on Google</title>
        <meta name="robots" content="noindex,follow" />
      </Helmet>
      <div className="max-w-md rounded-2xl border border-shivraj-100 bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-shivraj-900">Opening Google Reviews…</h1>
        <p className="my-5 text-muted-foreground">Thank you for sharing your honest experience with Shivraj Enterprise. If Google does not open automatically, use the button below.</p>
        <Button asChild><a href={REVIEW_URL}>Continue to Google Reviews</a></Button>
        <p className="mt-6 text-sm"><Link to={REVIEW_CARD_PATH} className="text-shivraj-700 underline">Print a review QR card</Link></p>
      </div>
    </main>
  );
}