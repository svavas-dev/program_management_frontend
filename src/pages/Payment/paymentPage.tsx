import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, CheckCircle, CreditCard, XCircle } from "lucide-react";
import PageTransition from "@/components/Layout/pageTransition";
import { submitPayment, getInvoiceById, PaymentPayload } from "@/services/payment.service";

const PAYMENT_METHODS = [
  { label: "Bank Transfer", value: "BANK_TRANSFER" },
  { label: "NEFT", value: "NEFT" },
  { label: "RTGS", value: "RTGS" },
  { label: "IMPS", value: "IMPS" },
  { label: "SWIFT", value: "SWIFT" },
  { label: "Cheque", value: "CHEQUE" },
  { label: "Purchase Order", value: "PURCHASE_ORDER" },
  { label: "Other", value: "OTHER" },
];

export default function PaymentPage() {
  const { invoiceId } = useParams<{ invoiceId: string }>();
  const navigate = useNavigate();

  const [invoice, setInvoice] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    paymentMethod: "BANK_TRANSFER",
    transactionReference: "",
    paymentDate: new Date().toISOString().split("T")[0],
    paymentProof: "",
  });

  useEffect(() => {
    if (!invoiceId) return;
    
    // Attempt to fetch the invoice
    // If backend doesn't support this yet, we'll gracefully handle it and just show a generic prompt
    const fetchInvoice = async () => {
      try {
        const res = await getInvoiceById(invoiceId);
        setInvoice(res.data);
      } catch (err: any) {
        console.warn("Could not fetch invoice details. Backend might not be ready yet.", err);
        // We'll proceed anyway without pre-filled invoice amount just in case.
      } finally {
        setLoading(false);
      }
    };
    fetchInvoice();
  }, [invoiceId]);

  const getReferenceLabel = (method: string) => {
    switch (method) {
      case "CHEQUE": return "Cheque Number";
      case "PURCHASE_ORDER": return "PO Number";
      case "SWIFT": return "SWIFT Code";
      case "NEFT":
      case "RTGS":
      case "IMPS":
      case "BANK_TRANSFER": return "UTR / Transaction Reference Number";
      default: return "Transaction Reference";
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!invoiceId) return;

    setSubmitting(true);
    setError(null);
    try {
      const payload: PaymentPayload = {
        invoiceId,
        amount: invoice?.grandTotal || 0, // Fallback to 0 if invoice isn't fetched
        ...formData,
      };

      await submitPayment(payload);
      setSuccess(true);
    } catch (err: any) {
      setError(err?.response?.data?.message || err.message || "Payment submission failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <div className="max-w-3xl mx-auto py-8 px-4">
        
        <button
          onClick={() => navigate("/")}
          className="flex items-center text-pbl-green-dark hover:text-pbl-green-main mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </button>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-pbl-sand-border">
          <div className="bg-pbl-green-dark p-8 text-white flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Submit Payment Details</h1>
              <p className="text-pbl-green-light">Record your payment for Invoice: {invoice?.invoiceNumber || invoiceId}</p>
            </div>
            <CreditCard className="w-12 h-12 text-pbl-sand-main opacity-80" />
          </div>

          <div className="p-8">
            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-center gap-3">
                <XCircle className="w-5 h-5 text-red-500" />
                <p className="text-sm">{error}</p>
              </div>
            )}

            {loading ? (
              <div className="py-12 text-center text-pbl-sand-dark">Loading invoice details...</div>
            ) : success ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                <CheckCircle className="w-20 h-20 text-pbl-green-main mx-auto mb-6" />
                <h2 className="text-3xl font-bold text-pbl-green-dark mb-4">Payment Recorded!</h2>
                <p className="text-pbl-sand-dark mb-6 max-w-lg mx-auto">
                  Your payment details have been successfully submitted for verification. We will process it shortly.
                </p>
                <button
                  onClick={() => navigate("/")}
                  className="bg-pbl-green-main text-white px-6 py-3 rounded-xl font-semibold hover:bg-pbl-green-dark transition-colors"
                >
                  Return to Dashboard
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {invoice && (
                  <div className="bg-pbl-sand-bg p-6 rounded-2xl border border-pbl-sand-border flex justify-between items-center mb-8">
                    <div>
                      <p className="text-sm text-pbl-sand-dark">Amount Due</p>
                      <p className="text-3xl font-bold text-pbl-green-main">
                        {invoice.currency} {invoice.grandTotal}
                      </p>
                    </div>
                    <div className="text-right hidden sm:block">
                      <p className="text-sm text-pbl-sand-dark">Invoice Date</p>
                      <p className="font-semibold text-pbl-green-dark">
                        {new Date(invoice.invoiceDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-pbl-green-dark mb-2">Payment Method</label>
                    <select
                      name="paymentMethod"
                      value={formData.paymentMethod}
                      onChange={handleInputChange}
                      className="w-full border-2 border-pbl-sand-border rounded-xl p-3 bg-white focus:outline-none focus:border-pbl-green-main transition-colors"
                    >
                      {PAYMENT_METHODS.map((method) => (
                        <option key={method.value} value={method.value}>{method.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-pbl-green-dark mb-2">Payment Date</label>
                    <input
                      type="date"
                      name="paymentDate"
                      value={formData.paymentDate}
                      onChange={handleInputChange}
                      className="w-full border-2 border-pbl-sand-border rounded-xl p-3 bg-white focus:outline-none focus:border-pbl-green-main transition-colors"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-pbl-green-dark mb-2">
                    {getReferenceLabel(formData.paymentMethod)}
                  </label>
                  <input
                    type="text"
                    name="transactionReference"
                    value={formData.transactionReference}
                    onChange={handleInputChange}
                    placeholder="e.g. UTR1234567890"
                    className="w-full border-2 border-pbl-sand-border rounded-xl p-3 bg-white focus:outline-none focus:border-pbl-green-main transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-pbl-green-dark mb-2">
                    Payment Proof (URL)
                  </label>
                  <input
                    type="url"
                    name="paymentProof"
                    value={formData.paymentProof}
                    onChange={handleInputChange}
                    placeholder="https://link-to-your-receipt-or-document.com"
                    className="w-full border-2 border-pbl-sand-border rounded-xl p-3 bg-white focus:outline-none focus:border-pbl-green-main transition-colors"
                  />
                  <p className="text-xs text-pbl-sand-dark mt-2">
                    Please provide a link to the receipt or confirmation document.
                  </p>
                </div>

                <div className="pt-6 border-t border-pbl-sand-border flex justify-end">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="bg-pbl-green-main text-white px-8 py-3 rounded-xl font-semibold hover:bg-pbl-green-dark transition-colors disabled:opacity-50"
                  >
                    {submitting ? "Submitting..." : "Submit Payment Details"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
