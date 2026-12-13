// An enquiry is not a completed service; invite only an optional, genuine review.
export const shouldOfferReview = (inquiryType: string) =>
  ["service", "quote", "other"].includes(inquiryType);