import { CheckCircle2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { REVIEW_URL } from "@/lib/enquiryLinks";

export default function ReviewPrompt() {
  return (
    <section aria-label="Enquiry confirmation and optional review" className="mb-6 rounded-xl border border-shivraj-200 bg-shivraj-50 p-5">
      <p role="status" className="flex items-center gap-2 font-semibold text-shivraj-800"><CheckCircle2 size={18} aria-hidden="true" />Your enquiry has been received.</p>
      <p className="mt-3 text-sm text-muted-foreground">Already worked with Shivraj Enterprise? You’re welcome to share an honest review of your experience. If this is your first enquiry, please wait until you’ve used our services.</p>
      <Button asChild variant="outline" className="mt-4"><a href={REVIEW_URL} target="_blank" rel="noopener noreferrer">Leave an honest Google review<ExternalLink size={14} className="ml-2" /></a></Button>
      <p className="mt-3 text-xs text-muted-foreground">Completely optional. Your enquiry will be handled regardless of whether you leave a review.</p>
    </section>
  );
}