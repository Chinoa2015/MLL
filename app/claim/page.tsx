import { ClaimForm } from "@/components/form/ClaimForm";

export default function ClaimPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-navy">Start Your Refund Claim</h1>
        <p className="text-gray-500 mt-2">
          Answer a few questions and our AI will handle the rest
        </p>
      </div>
      <ClaimForm />
    </div>
  );
}
