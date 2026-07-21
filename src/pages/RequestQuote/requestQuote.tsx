import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Building, User, Briefcase, Plus, Trash2, CheckCircle, ChevronRight, ChevronLeft, ArrowRight, XCircle } from "lucide-react";
import PageTransition from "@/components/Layout/pageTransition";
import { useNavigate } from "react-router-dom";
import { createEnterpriseRequest, generateInvoice, EnterpriseRequestPayload } from "@/services/enterpriseRequest.service";

const STEPS = ["Organization", "Moderator", "Commercials", "Programs", "Confirm"];

export default function RequestQuote() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [invoiceData, setInvoiceData] = useState<any>(null);

  // Form State
  const [formData, setFormData] = useState<EnterpriseRequestPayload>({
    organizationName: "",
    organizationType: "UNIVERSITY",
    registrationNumber: "",
    gstNumber: "",
    billingAddress: "",
    country: "",
    state: "",
    city: "",
    timezone: "UTC",
    moderatorName: "",
    moderatorEmail: "",
    moderatorPhone: "",
    contractDuration: 12,
    billingCycle: "ANNUAL",
    estimatedSeatCount: 0,
    accounts: [],
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "contractDuration" || name === "estimatedSeatCount" ? Number(value) : value,
    }));
  };

  const handleAccountChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const newAccounts = [...formData.accounts];
    newAccounts[index] = {
      ...newAccounts[index],
      [name]: name === "programSlots" ? Number(value) : value,
    };
    setFormData((prev) => ({ ...prev, accounts: newAccounts }));
  };

  const addAccount = () => {
    setFormData((prev) => ({
      ...prev,
      accounts: [
        ...prev.accounts,
        { programName: "", programSlots: 1, coordinatorName: "", coordinatorEmail: "", coordinatorPhone: "" },
      ],
    }));
  };

  const removeAccount = (index: number) => {
    const newAccounts = formData.accounts.filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, accounts: newAccounts }));
  };

  const nextStep = () => {
    if (currentStep < STEPS.length - 1) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const submitQuote = async () => {
    setLoading(true);
    setError(null);
    try {
      // 1. Create Request
      const requestRes = await createEnterpriseRequest(formData);
      const requestId = requestRes?.data?.id;

      if (!requestId) {
        throw new Error("Failed to retrieve request ID from response.");
      }

      // 2. Generate Invoice immediately
      const paymentTermMap: Record<string, string> = {
        "Due on receipt": "IMMEDIATE",
        "Net 15 Days": "NET_15",
        "Net 30 Days": "NET_30",
        "Net 45 Days": "NET_45",
        "Net 60 Days": "NET_60",
      };
      const selectedLabel = formData.billingCycle === "ANNUAL" ? "Net 30 Days" : "Due on receipt";

      const invoiceRes = await generateInvoice(requestId, {
        paymentTerms: paymentTermMap[selectedLabel],
        remarks: "Auto-generated upon request quote submission",
      });

      setInvoiceData(invoiceRes?.data);
      setSuccess(true);
    } catch (err: any) {
      setError(err?.response?.data?.message || err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto py-8 px-4">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-pbl-sand-border">
          {/* Header & Stepper */}
          <div className="bg-pbl-green-dark p-8 text-white">
            <h1 className="text-3xl font-bold mb-2">Request a Quote</h1>
            <p className="text-pbl-green-light mb-8">Tell us about your organization and the programs you need.</p>
            
            <div className="flex items-center justify-between relative">
              <div className="absolute left-0 top-1/2 w-full h-1 bg-white/20 -z-0 rounded" />
              {STEPS.map((step, idx) => (
                <div key={idx} className="relative z-10 flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                      currentStep >= idx ? "bg-pbl-green-main text-white ring-4 ring-pbl-green-dark" : "bg-white text-pbl-green-dark"
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <span className={`mt-2 text-xs font-semibold ${currentStep >= idx ? "text-white" : "text-white/50"}`}>
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8">
            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-center gap-3">
                <XCircle className="w-5 h-5 text-red-500" />
                <p className="text-sm">{error}</p>
              </div>
            )}

            {success ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                <CheckCircle className="w-20 h-20 text-pbl-green-main mx-auto mb-6" />
                <h2 className="text-3xl font-bold text-pbl-green-dark mb-4">Quote Submitted Successfully!</h2>
                <p className="text-pbl-sand-dark mb-6 max-w-lg mx-auto">
                  Your request has been recorded. An invoice has been automatically generated for your reference.
                </p>
                {invoiceData && (
                  <div className="bg-pbl-sand-bg p-6 rounded-2xl max-w-sm mx-auto text-left shadow-inner border border-pbl-sand-border">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <p className="text-sm text-pbl-sand-dark mb-1">Invoice Number:</p>
                        <p className="font-bold text-pbl-green-dark text-lg">{invoiceData.invoiceNumber}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-pbl-sand-dark mb-1">Status:</p>
                        <p className="font-bold text-yellow-600 uppercase text-sm">{invoiceData.status}</p>
                      </div>
                    </div>
                    
                    <div className="border-t border-pbl-sand-border pt-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-pbl-sand-dark">Subtotal</span>
                        <span className="font-semibold text-pbl-green-dark">{invoiceData.currency} {invoiceData.subtotal}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-pbl-sand-dark">Tax</span>
                        <span className="font-semibold text-pbl-green-dark">{invoiceData.currency} {invoiceData.tax}</span>
                      </div>
                      {invoiceData.discount > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-pbl-sand-dark">Discount</span>
                          <span className="font-semibold text-green-600">-{invoiceData.currency} {invoiceData.discount}</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="border-t border-pbl-sand-border mt-4 pt-4 flex justify-between items-center">
                      <span className="font-bold text-pbl-green-dark">Total Payable</span>
                      <span className="font-bold text-xl text-pbl-green-main">{invoiceData.currency} {invoiceData.grandTotal}</span>
                    </div>
                  </div>
                )}
                <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                  <button
                    onClick={() => navigate("/")}
                    className="bg-white border-2 border-pbl-green-main text-pbl-green-dark px-6 py-3 rounded-xl font-semibold hover:bg-pbl-green-main hover:text-white transition-colors"
                  >
                    Return to Dashboard
                  </button>
                  {invoiceData && (
                    <button
                      onClick={() => navigate(`/payment/${invoiceData.id}`)}
                      className="bg-pbl-green-main text-white px-6 py-3 rounded-xl font-semibold hover:bg-pbl-green-dark transition-colors"
                    >
                      Proceed to Payment
                    </button>
                  )}
                </div>
              </motion.div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Step 1: Organization Details */}
                  {currentStep === 0 && (
                    <div className="space-y-6">
                      <div className="flex items-center gap-2 text-pbl-green-dark mb-6 border-b pb-3">
                        <Building className="w-5 h-5" />
                        <h2 className="text-xl font-bold">Organization Details</h2>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-pbl-green-dark mb-2">Organization Name *</label>
                          <input required type="text" name="organizationName" value={formData.organizationName} onChange={handleInputChange} className="w-full bg-pbl-sand-bg border border-pbl-sand-border p-3 rounded-xl focus:ring-2 focus:ring-pbl-green-main focus:outline-none" placeholder="e.g. Acme University" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-pbl-green-dark mb-2">Organization Type *</label>
                          <select name="organizationType" value={formData.organizationType} onChange={handleInputChange} className="w-full bg-pbl-sand-bg border border-pbl-sand-border p-3 rounded-xl focus:ring-2 focus:ring-pbl-green-main focus:outline-none">
                            <option value="UNIVERSITY">University</option>
                            <option value="CORPORATE">Corporate</option>
                            <option value="GOVERNMENT">Government</option>
                            <option value="STARTUP">Startup</option>
                            <option value="NGO">NGO</option>
                            <option value="RESEARCH_INSTITUTE">Research Institute</option>
                            <option value="OTHER">Other</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-pbl-green-dark mb-2">Registration Number</label>
                          <input type="text" name="registrationNumber" value={formData.registrationNumber} onChange={handleInputChange} className="w-full bg-pbl-sand-bg border border-pbl-sand-border p-3 rounded-xl focus:ring-2 focus:ring-pbl-green-main focus:outline-none" placeholder="Registration No." />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-pbl-green-dark mb-2">GST Number</label>
                          <input type="text" name="gstNumber" value={formData.gstNumber} onChange={handleInputChange} className="w-full bg-pbl-sand-bg border border-pbl-sand-border p-3 rounded-xl focus:ring-2 focus:ring-pbl-green-main focus:outline-none" placeholder="GST No." />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-sm font-semibold text-pbl-green-dark mb-2">Billing Address *</label>
                          <textarea required name="billingAddress" value={formData.billingAddress} onChange={handleInputChange} rows={3} className="w-full bg-pbl-sand-bg border border-pbl-sand-border p-3 rounded-xl focus:ring-2 focus:ring-pbl-green-main focus:outline-none" placeholder="Complete address..." />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-pbl-green-dark mb-2">Country *</label>
                          <input required type="text" name="country" value={formData.country} onChange={handleInputChange} className="w-full bg-pbl-sand-bg border border-pbl-sand-border p-3 rounded-xl focus:ring-2 focus:ring-pbl-green-main focus:outline-none" placeholder="e.g. India" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-pbl-green-dark mb-2">State *</label>
                          <input required type="text" name="state" value={formData.state} onChange={handleInputChange} className="w-full bg-pbl-sand-bg border border-pbl-sand-border p-3 rounded-xl focus:ring-2 focus:ring-pbl-green-main focus:outline-none" placeholder="State" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-pbl-green-dark mb-2">City *</label>
                          <input required type="text" name="city" value={formData.city} onChange={handleInputChange} className="w-full bg-pbl-sand-bg border border-pbl-sand-border p-3 rounded-xl focus:ring-2 focus:ring-pbl-green-main focus:outline-none" placeholder="City" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-pbl-green-dark mb-2">Timezone *</label>
                          <input required type="text" name="timezone" value={formData.timezone} onChange={handleInputChange} className="w-full bg-pbl-sand-bg border border-pbl-sand-border p-3 rounded-xl focus:ring-2 focus:ring-pbl-green-main focus:outline-none" placeholder="e.g. Asia/Kolkata" />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Moderator Details */}
                  {currentStep === 1 && (
                    <div className="space-y-6">
                      <div className="flex items-center gap-2 text-pbl-green-dark mb-6 border-b pb-3">
                        <User className="w-5 h-5" />
                        <h2 className="text-xl font-bold">Moderator Details</h2>
                      </div>
                      <p className="text-sm text-pbl-sand-dark mb-6">The primary contact person for this request.</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                          <label className="block text-sm font-semibold text-pbl-green-dark mb-2">Full Name *</label>
                          <input required type="text" name="moderatorName" value={formData.moderatorName} onChange={handleInputChange} className="w-full bg-pbl-sand-bg border border-pbl-sand-border p-3 rounded-xl focus:ring-2 focus:ring-pbl-green-main focus:outline-none" placeholder="Moderator Name" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-pbl-green-dark mb-2">Email Address *</label>
                          <input required type="email" name="moderatorEmail" value={formData.moderatorEmail} onChange={handleInputChange} className="w-full bg-pbl-sand-bg border border-pbl-sand-border p-3 rounded-xl focus:ring-2 focus:ring-pbl-green-main focus:outline-none" placeholder="email@example.com" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-pbl-green-dark mb-2">Phone Number *</label>
                          <input required type="text" name="moderatorPhone" value={formData.moderatorPhone} onChange={handleInputChange} className="w-full bg-pbl-sand-bg border border-pbl-sand-border p-3 rounded-xl focus:ring-2 focus:ring-pbl-green-main focus:outline-none" placeholder="+1234567890" />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Commercial Details */}
                  {currentStep === 2 && (
                    <div className="space-y-6">
                      <div className="flex items-center gap-2 text-pbl-green-dark mb-6 border-b pb-3">
                        <Briefcase className="w-5 h-5" />
                        <h2 className="text-xl font-bold">Commercials</h2>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-pbl-green-dark mb-2">Billing Cycle *</label>
                          <select name="billingCycle" value={formData.billingCycle} onChange={handleInputChange} className="w-full bg-pbl-sand-bg border border-pbl-sand-border p-3 rounded-xl focus:ring-2 focus:ring-pbl-green-main focus:outline-none">
                            <option value="MONTHLY">Monthly</option>
                            <option value="QUARTERLY">Quarterly</option>
                            <option value="HALF_YEARLY">Half Yearly</option>
                            <option value="ANNUAL">Annual</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-pbl-green-dark mb-2">Contract Duration (Months)</label>
                          <input type="number" name="contractDuration" value={formData.contractDuration} onChange={handleInputChange} className="w-full bg-pbl-sand-bg border border-pbl-sand-border p-3 rounded-xl focus:ring-2 focus:ring-pbl-green-main focus:outline-none" placeholder="12" />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-sm font-semibold text-pbl-green-dark mb-2">Estimated Seat Count *</label>
                          <input required type="number" name="estimatedSeatCount" value={formData.estimatedSeatCount} onChange={handleInputChange} className="w-full bg-pbl-sand-bg border border-pbl-sand-border p-3 rounded-xl focus:ring-2 focus:ring-pbl-green-main focus:outline-none" placeholder="500" />
                          <p className="text-xs text-pbl-sand-dark mt-2">The total number of users expected on the platform.</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 4: Programs */}
                  {currentStep === 3 && (
                    <div className="space-y-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-3 mb-6">
                        <div className="flex items-center gap-2 text-pbl-green-dark">
                          <Briefcase className="w-5 h-5" />
                          <h2 className="text-xl font-bold">Programs & Accounts</h2>
                        </div>
                        <button
                          onClick={addAccount}
                          className="flex items-center gap-2 bg-pbl-green-light text-pbl-green-dark px-4 py-2 rounded-xl font-semibold hover:bg-pbl-green-main hover:text-white transition-colors"
                        >
                          <Plus className="w-4 h-4" /> Add Program
                        </button>
                      </div>

                      {formData.accounts.length === 0 ? (
                        <div className="text-center py-10 bg-pbl-sand-bg rounded-2xl border border-dashed border-pbl-sand-border">
                          <p className="text-pbl-sand-dark mb-4">No programs added yet.</p>
                          <button onClick={addAccount} className="bg-pbl-green-main text-white px-6 py-2 rounded-xl font-semibold">
                            Add your first program
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-6">
                          {formData.accounts.map((acc, index) => (
                            <div key={index} className="bg-white border border-pbl-sand-border rounded-2xl p-6 relative shadow-sm hover:shadow-md transition-shadow">
                              <button
                                onClick={() => removeAccount(index)}
                                className="absolute top-4 right-4 p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              >
                                <Trash2 className="w-5 h-5" />
                              </button>
                              <h3 className="font-bold text-pbl-green-dark mb-4 border-b border-pbl-sand-border/50 pb-2 inline-block">Program {index + 1}</h3>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-xs font-semibold text-pbl-green-dark mb-1">Program Name *</label>
                                  <input required type="text" name="programName" value={acc.programName} onChange={(e) => handleAccountChange(index, e)} className="w-full bg-pbl-sand-bg border border-pbl-sand-border p-2.5 rounded-lg text-sm" placeholder="e.g. IT Track" />
                                </div>
                                <div>
                                  <label className="block text-xs font-semibold text-pbl-green-dark mb-1">Slots *</label>
                                  <input required type="number" name="programSlots" value={acc.programSlots} onChange={(e) => handleAccountChange(index, e)} className="w-full bg-pbl-sand-bg border border-pbl-sand-border p-2.5 rounded-lg text-sm" />
                                </div>
                                <div>
                                  <label className="block text-xs font-semibold text-pbl-green-dark mb-1">Coordinator Name *</label>
                                  <input required type="text" name="coordinatorName" value={acc.coordinatorName} onChange={(e) => handleAccountChange(index, e)} className="w-full bg-pbl-sand-bg border border-pbl-sand-border p-2.5 rounded-lg text-sm" placeholder="Name" />
                                </div>
                                <div>
                                  <label className="block text-xs font-semibold text-pbl-green-dark mb-1">Coordinator Email *</label>
                                  <input required type="email" name="coordinatorEmail" value={acc.coordinatorEmail} onChange={(e) => handleAccountChange(index, e)} className="w-full bg-pbl-sand-bg border border-pbl-sand-border p-2.5 rounded-lg text-sm" placeholder="Email" />
                                </div>
                                <div className="md:col-span-2">
                                  <label className="block text-xs font-semibold text-pbl-green-dark mb-1">Coordinator Phone</label>
                                  <input type="text" name="coordinatorPhone" value={acc.coordinatorPhone} onChange={(e) => handleAccountChange(index, e)} className="w-full bg-pbl-sand-bg border border-pbl-sand-border p-2.5 rounded-lg text-sm" placeholder="Phone" />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Step 5: Confirmation */}
                  {currentStep === 4 && (
                    <div className="space-y-6">
                      <div className="text-center py-6 border-b border-pbl-sand-border mb-6">
                        <CheckCircle className="w-16 h-16 text-pbl-green-main mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-pbl-green-dark">Review & Submit</h2>
                        <p className="text-pbl-sand-dark max-w-lg mx-auto mt-2">
                          Please review your quote details before submitting. Upon submission, an invoice will be generated automatically based on your selected billing cycle.
                        </p>
                      </div>

                      <div className="bg-pbl-sand-bg rounded-2xl p-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                        <div>
                          <h4 className="font-bold text-pbl-green-dark mb-3 text-base">Organization</h4>
                          <p><span className="text-pbl-sand-dark">Name:</span> {formData.organizationName}</p>
                          <p><span className="text-pbl-sand-dark">Type:</span> {formData.organizationType}</p>
                          <p><span className="text-pbl-sand-dark">Location:</span> {formData.city}, {formData.country}</p>
                        </div>
                        <div>
                          <h4 className="font-bold text-pbl-green-dark mb-3 text-base">Commercials</h4>
                          <p><span className="text-pbl-sand-dark">Cycle:</span> {formData.billingCycle}</p>
                          <p><span className="text-pbl-sand-dark">Seats:</span> {formData.estimatedSeatCount}</p>
                          <p><span className="text-pbl-sand-dark">Programs:</span> {formData.accounts.length}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            )}
          </div>

          {/* Footer Controls */}
          {!success && (
            <div className="bg-gray-50 border-t border-pbl-sand-border p-6 flex justify-between items-center rounded-b-3xl">
              <button
                onClick={prevStep}
                disabled={currentStep === 0 || loading}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-colors ${
                  currentStep === 0 ? "text-gray-400 cursor-not-allowed" : "text-pbl-green-dark bg-white border border-pbl-sand-border hover:bg-pbl-sand-bg"
                }`}
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              
              {currentStep < STEPS.length - 1 ? (
                <button
                  onClick={nextStep}
                  className="flex items-center gap-2 px-6 py-3 bg-pbl-green-main text-white rounded-xl font-semibold hover:bg-pbl-green-dark transition-colors"
                >
                  Continue <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={submitQuote}
                  disabled={loading}
                  className="flex items-center gap-2 px-8 py-3 bg-pbl-green-dark text-white rounded-xl font-semibold hover:bg-black transition-colors disabled:opacity-70"
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                      Processing...
                    </div>
                  ) : (
                    <>Submit Request <ArrowRight className="w-4 h-4" /></>
                  )}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
