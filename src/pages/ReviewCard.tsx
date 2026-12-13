import { useRef } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { Copy, Download, ExternalLink, Printer } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { REVIEW_URL, REVIEW_SHARE_URL } from "@/lib/enquiryLinks";

export default function ReviewCard() {
  const qrRef = useRef<SVGSVGElement>(null);
  const downloadQr = () => {
    if (!qrRef.current) return;
    const svg = qrRef.current.cloneNode(true) as SVGSVGElement;
    svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const blob = new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "shivraj-google-review-qr.svg";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(REVIEW_SHARE_URL);
      toast.success("Review link copied");
    } catch {
      toast.error("Could not copy. Select and copy the review link below.");
    }
  };

  return (
    <main className="min-h-screen bg-shivraj-50 px-4 py-10 print:bg-white print:p-0">
      <Helmet>
        <title>Printable Google Review Card – Shivraj Enterprise</title>
        <meta name="robots" content="noindex,follow" />
      </Helmet>
      <div className="mx-auto max-w-xl">
        <div className="mb-7 print:hidden">
          <Link to="/" className="text-sm text-shivraj-700 underline">← Back to Shivraj Enterprise</Link>
          <h1 className="mt-5 text-2xl font-bold text-shivraj-900">Your Google review QR card</h1>
          <p className="mt-2 text-muted-foreground">Print for your office or save as a PDF to share with clients who have used your services.</p>
        </div>

        <section aria-label="Printable Google review card" className="overflow-hidden rounded-2xl border border-shivraj-200 bg-white text-center shadow-sm print:break-inside-avoid print:shadow-none">
          <div className="bg-shivraj-900 px-6 py-8 text-white">
            <p className="text-xl font-bold tracking-wide">SHIVRAJ ENTERPRISE</p>
            <p className="mt-2 text-sm text-shivraj-100">Industrial manpower services · Vapi</p>
          </div>
          <div className="px-5 py-8 sm:px-10">
            <h2 className="text-3xl font-bold text-shivraj-900">Your experience matters.</h2>
            <p className="mt-3 text-muted-foreground">Worked with us? Share an honest review on Google.</p>
            <div className="mx-auto my-6 w-fit rounded-xl border border-shivraj-100 bg-white p-3">
              <QRCodeSVG ref={qrRef} value={REVIEW_SHARE_URL} size={220} level="M" marginSize={4} title="Scan to review Shivraj Enterprise on Google" />
            </div>
            <p className="font-semibold text-shivraj-800">Scan with your phone camera</p>
            <p className="mt-2 text-sm text-muted-foreground">Open the link, sign in to Google, and share your experience.</p>
            <p className="mt-6 break-words text-sm text-shivraj-700">{REVIEW_SHARE_URL}</p>
            <p className="mt-6 text-xs text-muted-foreground">All honest feedback is welcome. Reviews are optional.</p>
          </div>
        </section>

        <div className="mt-6 flex flex-wrap justify-center gap-3 print:hidden">
          <Button onClick={() => window.print()}><Printer size={16} className="mr-2" />Print / Save PDF</Button>
          <Button variant="outline" onClick={downloadQr}><Download size={16} className="mr-2" />Download QR (SVG)</Button>
          <Button variant="outline" onClick={copyLink}><Copy size={16} className="mr-2" />Copy review link</Button>
          <Button asChild variant="outline"><a href={REVIEW_URL} target="_blank" rel="noopener noreferrer">Open Google Reviews<ExternalLink size={16} className="ml-2" /></a></Button>
        </div>
        <p className="mt-5 text-center text-xs text-muted-foreground print:hidden">The short link and QR code will work publicly after these changes are published.</p>
      </div>
    </main>
  );
}