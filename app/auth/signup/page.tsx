"use client";
import React, { useState } from "react";
import { Card, CardContent, CardHeader } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { registerUser } from "../services/auth";
import Link from "next/link";

type Branch = {
  name: string;
  location: string;
  reviewLink: string;
  contactNo: string;
};

export default function SignupPage() {
  const [step, setStep] = useState(1);
  const [company, setCompany] = useState({
    contactName: "",
    contactEmail: "",
    contactNumber: "",
    organisationName: "",
    organisationEmail: "",
    password: "",
    confirmPassword: "",
  });
  const [branchType, setBranchType] = useState<"single" | "multiple">("single");
  const [branches, setBranches] = useState<Branch[]>([{ name: "", location: "", reviewLink: "", contactNo: "" }]);
  const [numBranches, setNumBranches] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Company form handlers
  const handleCompanyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCompany({ ...company, [e.target.name]: e.target.value });
  };

  // Branch form handlers
  const handleBranchChange = (idx: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const updated = [...branches];
    updated[idx][e.target.name as keyof Branch] = e.target.value;
    setBranches(updated);
  };

  // Step 1 validation
  const validateCompany = () => {
    if (
      !company.contactName ||
      !company.contactEmail ||
      !company.contactNumber ||
      !company.organisationName ||
      !company.password ||
      !company.confirmPassword
    ) return "All fields except Organisation Email are required.";
    if (company.password !== company.confirmPassword) return "Passwords do not match.";
    return null;
  };

  // Step 2 branch count handler
  const handleNumBranches = (n: number) => {
    setNumBranches(n);
    setBranches(Array(n).fill({ name: "", location: "", reviewLink: "", contactNo: "" }));
  };

  // Step 2 validation
  const validateBranches = () => {
    for (const b of branches) {
      if (!b.name || !b.location || !b.reviewLink || !b.contactNo) return "All branch fields are required.";
    }
    return null;
  };

  // Submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    if (step === 1) {
      const err = validateCompany();
      if (err) return setError(err);
      setStep(2);
      return;
    }
    const err = validateBranches();
    if (err) return setError(err);
    setLoading(true);
    try {
      const payload = {
        ...company,
        branches,
      };
      const res = await registerUser(payload);
      if (res.success) {
        setSuccess("Registration successful! You can now login.");
      } else {
        setError(res.message || "Registration failed");
      }
    } catch {
      setError("Registration failed");
    }
    setLoading(false);
  };

  // Professional stepper component
  const stepper = (
    <div className="flex justify-center mb-8">
      <div className="flex items-center gap-4">
        <div className="flex flex-col items-center relative">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg shadow-lg transition-all duration-500 ${
            step === 1 
              ? "bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-blue-500/25 scale-110" 
              : step > 1 
              ? "bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-green-500/25" 
              : "bg-slate-100 text-slate-400 border-2 border-slate-200"
          }`}>
            {step > 1 ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/>
              </svg>
            ) : (
              "1"
            )}
          </div>
          <span className={`text-sm mt-2 font-medium transition-colors duration-300 ${
            step === 1 ? "text-blue-600" : step > 1 ? "text-green-600" : "text-slate-500"
          }`}>
            Company Details
          </span>
        </div>
        
        <div className={`w-16 h-1 rounded-full transition-all duration-500 ${
          step > 1 ? "bg-gradient-to-r from-green-400 to-blue-500" : "bg-slate-200"
        }`} />
        
        <div className="flex flex-col items-center">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg shadow-lg transition-all duration-500 ${
            step === 2 
              ? "bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-blue-500/25 scale-110" 
              : "bg-slate-100 text-slate-400 border-2 border-slate-200"
          }`}>
            2
          </div>
          <span className={`text-sm mt-2 font-medium transition-colors duration-300 ${
            step === 2 ? "text-blue-600" : "text-slate-500"
          }`}>
            Branch Setup
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-8">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse">
              <rect width="64" height="64" fill="transparent"/>
              <circle cx="32" cy="32" r="1" fill="rgb(59 130 246 / 0.1)" className="animate-pulse"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)"/>
        </svg>
      </div>

      {/* Floating Geometric Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/6 w-32 h-32 rounded-full bg-gradient-to-r from-blue-200/30 to-indigo-200/30 blur-xl animate-float"></div>
        <div className="absolute top-2/3 right-1/6 w-24 h-24 rounded-full bg-gradient-to-r from-indigo-200/20 to-blue-200/20 blur-xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-2/3 w-16 h-16 rotate-45 bg-gradient-to-r from-blue-300/20 to-indigo-300/20 blur-lg animate-spin-slow"></div>
      </div>

      {/* Main Signup Card */}
      <Card className="w-full max-w-2xl relative z-10 bg-white/95 backdrop-blur-sm border-0 shadow-2xl shadow-blue-500/10 transition-all duration-500 hover:shadow-3xl hover:shadow-blue-500/20 animate-slide-up">
        <CardHeader className="text-center space-y-4 pb-6 pt-8">
          {/* Logo/Icon */}
          <div className="mx-auto w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25 transition-transform duration-300 hover:scale-105 animate-bounce-subtle">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/>
            </svg>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-slate-800 animate-fade-in">
              Create Account
            </h1>
            <p className="text-slate-600 text-sm font-medium animate-fade-in-delayed">
              Join us and get started with your business
            </p>
          </div>
        </CardHeader>

        <CardContent className="space-y-6 px-8 pb-8">
          {stepper}

          <form className="space-y-5" onSubmit={handleSubmit}>
            {step === 1 && (
              <div className="space-y-5 animate-slide-in-right">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative group">
                    <Input
                      name="contactName"
                      placeholder="Contact Name"
                      value={company.contactName}
                      onChange={handleCompanyChange}
                      required
                      className="h-12 bg-slate-50 border-slate-200 text-slate-800 placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 group-hover:border-blue-300 group-hover:bg-blue-50/50"
                    />
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  </div>
                  
                  <div className="relative group">
                    <Input
                      name="contactEmail"
                      type="email"
                      placeholder="Contact Email (User ID)"
                      value={company.contactEmail}
                      onChange={handleCompanyChange}
                      required
                      className="h-12 bg-slate-50 border-slate-200 text-slate-800 placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 group-hover:border-blue-300 group-hover:bg-blue-50/50"
                    />
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  </div>
                </div>

                <div className="relative group">
                  <Input
                    name="contactNumber"
                    placeholder="Contact Number"
                    value={company.contactNumber}
                    onChange={handleCompanyChange}
                    required
                    className="h-12 bg-slate-50 border-slate-200 text-slate-800 placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 group-hover:border-blue-300 group-hover:bg-blue-50/50"
                  />
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>

                <div className="relative group">
                  <Input
                    name="organisationName"
                    placeholder="Organisation Name"
                    value={company.organisationName}
                    onChange={handleCompanyChange}
                    required
                    className="h-12 bg-slate-50 border-slate-200 text-slate-800 placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 group-hover:border-blue-300 group-hover:bg-blue-50/50"
                  />
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>

                <div className="relative group">
                  <Input
                    name="organisationEmail"
                    type="email"
                    placeholder="Organisation Email (optional)"
                    value={company.organisationEmail}
                    onChange={handleCompanyChange}
                    className="h-12 bg-slate-50 border-slate-200 text-slate-800 placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 group-hover:border-blue-300 group-hover:bg-blue-50/50"
                  />
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative group">
                    <Input
                      name="password"
                      type="password"
                      placeholder="Password"
                      value={company.password}
                      onChange={handleCompanyChange}
                      required
                      className="h-12 bg-slate-50 border-slate-200 text-slate-800 placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 group-hover:border-blue-300 group-hover:bg-blue-50/50"
                    />
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  </div>

                  <div className="relative group">
                    <Input
                      name="confirmPassword"
                      type="password"
                      placeholder="Confirm Password"
                      value={company.confirmPassword}
                      onChange={handleCompanyChange}
                      required
                      className="h-12 bg-slate-50 border-slate-200 text-slate-800 placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 group-hover:border-blue-300 group-hover:bg-blue-50/50"
                    />
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span className="flex items-center justify-center gap-2">
                    Continue
                    <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                    </svg>
                  </span>
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-slide-in-left">
                <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                  <Tabs value={branchType} onValueChange={v => setBranchType(v as "single" | "multiple")} className="w-full">
                    <TabsList className="grid w-full grid-cols-2 bg-white shadow-sm">
                      <TabsTrigger value="single" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
                        Single Branch
                      </TabsTrigger>
                      <TabsTrigger value="multiple" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
                        Multiple Branches
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>

                  {branchType === "multiple" && (
                    <div className="flex items-center gap-3 mt-4">
                      <label className="text-sm font-medium text-slate-700">Number of branches:</label>
                      <Input
                        type="number"
                        min={1}
                        max={10}
                        value={numBranches}
                        onChange={e => handleNumBranches(Number(e.target.value))}
                        className="w-20 h-10 text-center bg-white border-slate-200"
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {branches.map((branch, idx) => (
                    <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4 transition-all duration-300 hover:shadow-md hover:bg-blue-50/50">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                          {idx + 1}
                        </div>
                        <h3 className="font-semibold text-slate-800">
                          Branch {idx + 1} Details
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="relative group">
                          <Input
                            name="name"
                            placeholder="Branch Name"
                            value={branch.name}
                            onChange={e => handleBranchChange(idx, e)}
                            required
                            className="h-11 bg-white border-slate-200 text-slate-800 placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all duration-300"
                          />
                        </div>
                        <div className="relative group">
                          <Input
                            name="location"
                            placeholder="Location"
                            value={branch.location}
                            onChange={e => handleBranchChange(idx, e)}
                            required
                            className="h-11 bg-white border-slate-200 text-slate-800 placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all duration-300"
                          />
                        </div>
                        <div className="relative group">
                          <Input
                            name="reviewLink"
                            placeholder="Review Link"
                            value={branch.reviewLink}
                            onChange={e => handleBranchChange(idx, e)}
                            required
                            className="h-11 bg-white border-slate-200 text-slate-800 placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all duration-300"
                          />
                        </div>
                        <div className="relative group">
                          <Input
                            name="contactNo"
                            placeholder="Contact Number"
                            value={branch.contactNo}
                            onChange={e => handleBranchChange(idx, e)}
                            required
                            className="h-11 bg-white border-slate-200 text-slate-800 placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all duration-300"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Button
                    type="button"
                    onClick={() => setStep(1)}
                    variant="outline"
                    className="flex-1 h-12 border-slate-300 text-slate-700 hover:bg-slate-50 transition-all duration-300"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
                    </svg>
                    Back
                  </Button>
                  <Button
                    type="submit"
                    className="flex-2 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:transform-none disabled:cursor-not-allowed"
                    disabled={loading}
                  >
                    {loading ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span className="animate-pulse">Creating Account...</span>
                      </div>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        Complete Registration
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
                        </svg>
                      </span>
                    )}
                  </Button>
                </div>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-sm font-medium text-center animate-shake">
                <div className="flex items-center justify-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"/>
                  </svg>
                  {error}
                </div>
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-green-700 text-sm font-medium text-center animate-bounce-subtle">
                <div className="flex items-center justify-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  {success}
                </div>
              </div>
            )}
          </form>

          {/* Login link */}
          <div className="text-center pt-4 border-t border-slate-100">
            <p className="text-slate-600 text-sm">
              Already have an account?{" "}
              <Link 
                href="/auth/login" 
                className="text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-200 hover:underline"
              >
                Sign In
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Bottom Gradient Line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(-10px); }
          50% { transform: translateY(-30px); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes slide-up {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes slide-in-right {
          from { transform: translateX(30px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slide-in-left {
          from { transform: translateX(-30px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes bounce-subtle {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-3px); }
          60% { transform: translateY(-1px); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-delayed {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-2px); }
          20%, 40%, 60%, 80% { transform: translateX(2px); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 8s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .animate-slide-up { animation: slide-up 0.6s ease-out; }
        .animate-slide-in-right { animation: slide-in-right 0.5s ease-out; }
        .animate-slide-in-left { animation: slide-in-left 0.5s ease-out; }
        .animate-bounce-subtle { animation: bounce-subtle 2s ease-in-out 0.5s; }
        .animate-fade-in { animation: fade-in 0.8s ease-out; }
        .animate-fade-in-delayed { animation: fade-in-delayed 1s ease-out 0.2s both; }
        .animate-shake { animation: shake 0.5s ease-in-out; }
        .shadow-3xl { box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.25); }
      `}</style>
    </div>
  );
}