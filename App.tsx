import React, { useState } from 'react';
import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
  BuildingLibraryIcon,
  UserIcon,
  CreditCardIcon,
  ArrowsRightLeftIcon,
  BanknotesIcon,
  ShieldCheckIcon,
  CodeBracketIcon,
  ServerIcon,
  GlobeAltIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';

// --- Diagram Components ---

const DiagramHyperPay = () => (
  <div className="bg-white p-6 rounded-xl border border-indigo-100 my-8 shadow-sm flex flex-col items-center">
    <div className="text-xs font-bold tracking-widest text-indigo-400 mb-6 uppercase">Flow: HyperPay Internal Split</div>
    <div className="w-full max-w-2xl flex flex-col items-center relative">
      
      {/* Customer */}
      <div className="flex flex-col items-center z-10">
        <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center border border-indigo-200">
          <UserIcon className="w-6 h-6 text-indigo-600" />
        </div>
        <span className="text-sm font-semibold mt-2">End Customer</span>
      </div>

      {/* Transaction Line */}
      <div className="h-16 border-l-2 border-dashed border-indigo-300 relative my-2">
        <div className="absolute top-1/2 left-4 -translate-y-1/2 bg-indigo-50 text-indigo-700 text-xs px-3 py-1 rounded-full border border-indigo-100 whitespace-nowrap">
          Single Payment
        </div>
      </div>

      {/* Gateway */}
      <div className="z-10 w-72 bg-indigo-600 text-white p-4 rounded-lg shadow-lg text-center mb-2 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-1 opacity-20"><CreditCardIcon className="w-12 h-12" /></div>
        <div className="font-bold text-sm relative z-10">Partner's HyperPay</div>
        <div className="text-xs text-indigo-200 relative z-10">Ecosystem Settlement</div>
      </div>

      {/* Split Lines */}
      <div className="w-full flex justify-between relative mt-4 gap-4">
        {/* Left Path */}
        <div className="flex-1 flex flex-col items-center">
          <div className="h-12 border-l-2 border-slate-300"></div>
          <div className="w-full bg-white p-3 rounded-lg border border-slate-200 shadow-sm text-center mt-2">
            <div className="text-xs text-slate-500 mb-1">Car Price</div>
            <div className="font-bold text-slate-800 text-sm">Partner Account</div>
            <div className="text-[10px] text-slate-400 font-mono mt-1">ID: 8a8294...</div>
          </div>
        </div>

        {/* Right Path */}
        <div className="flex-1 flex flex-col items-center">
          <div className="h-12 border-l-2 border-indigo-400"></div>
          <div className="w-full bg-indigo-50 p-3 rounded-lg border border-indigo-200 shadow-sm text-center mt-2">
            <div className="text-xs text-indigo-600 mb-1 font-semibold">Insurance Premium</div>
            <div className="font-bold text-indigo-900 text-sm">Al Etihad Account</div>
            <div className="text-[10px] text-indigo-700 font-mono mt-1">ID: 8a8299...</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const DiagramGenericGateway = () => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 my-8 shadow-sm flex flex-col items-center">
    <div className="text-xs font-bold tracking-widest text-slate-400 mb-6 uppercase">Flow: Generic Gateway (IBAN Split)</div>
    <div className="w-full max-w-2xl flex flex-col items-center relative">
      
      {/* Customer */}
      <div className="flex flex-col items-center z-10">
        <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center border border-slate-300">
          <UserIcon className="w-6 h-6 text-slate-600" />
        </div>
        <span className="text-sm font-semibold mt-2">End Customer</span>
      </div>

      {/* Transaction Line */}
      <div className="h-16 border-l-2 border-dashed border-slate-300 relative my-2">
         <div className="absolute top-1/2 left-4 -translate-y-1/2 bg-slate-50 text-slate-600 text-xs px-3 py-1 rounded-full border border-slate-200 whitespace-nowrap">
          Single Payment
        </div>
      </div>

      {/* Gateway */}
      <div className="z-10 w-72 bg-slate-800 text-white p-4 rounded-lg shadow-lg text-center mb-2 relative overflow-hidden">
         <div className="absolute top-0 right-0 p-1 opacity-20"><GlobeAltIcon className="w-12 h-12" /></div>
        <div className="font-bold text-sm relative z-10">Partner Gateway</div>
        <div className="text-xs text-slate-400 relative z-10">UrWay / PayTabs / Checkout</div>
      </div>

      {/* Split Lines */}
      <div className="w-full flex justify-between relative mt-4 gap-4">
        {/* Left Path */}
        <div className="flex-1 flex flex-col items-center">
          <div className="h-12 border-l-2 border-slate-300"></div>
          <div className="w-full bg-white p-3 rounded-lg border border-slate-200 shadow-sm text-center mt-2">
            <div className="text-xs text-slate-500 mb-1">Car Price</div>
            <div className="font-bold text-slate-800 text-sm">Partner Account</div>
            <div className="text-[10px] text-slate-400 mt-1">Internal Settlement</div>
          </div>
        </div>

        {/* Right Path */}
        <div className="flex-1 flex flex-col items-center">
          <div className="h-12 border-l-2 border-green-400 border-dashed"></div>
          <div className="w-full bg-green-50 p-3 rounded-lg border border-green-200 shadow-sm text-center mt-2">
            <div className="text-xs text-green-600 mb-1 font-semibold">Insurance Premium</div>
            <div className="font-bold text-green-900 text-sm">Al Etihad Bank</div>
            <div className="text-[10px] text-green-700 font-mono mt-1">SA60 5000... (IBAN)</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const DiagramTwoStep = () => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 my-8 shadow-sm flex flex-col items-center">
    <div className="text-xs font-bold tracking-widest text-slate-400 mb-6 uppercase">Flow Diagram: Two-Step Payment</div>
    <div className="w-full max-w-2xl flex justify-center gap-4 md:gap-12">
      
      {/* Step 1 */}
      <div className="flex-1 flex flex-col items-center relative">
        <div className="absolute -top-3 -left-3 w-6 h-6 bg-slate-800 text-white rounded-full flex items-center justify-center text-xs font-bold">1</div>
        <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center border border-slate-300">
          <UserIcon className="w-6 h-6 text-slate-600" />
        </div>
        <div className="h-12 border-l-2 border-dashed border-slate-300 my-2"></div>
        <div className="w-full bg-white p-3 rounded border border-slate-200 text-center text-sm">
            <div className="font-bold mb-1">Pay Car Price</div>
            <div className="text-xs text-slate-500">Partner Gateway</div>
        </div>
      </div>

      <div className="w-px bg-slate-200 mx-2"></div>

      {/* Step 2 */}
      <div className="flex-1 flex flex-col items-center relative opacity-90">
         <div className="absolute -top-3 -left-3 w-6 h-6 bg-amber-500 text-white rounded-full flex items-center justify-center text-xs font-bold">2</div>
        <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center border border-slate-300">
          <UserIcon className="w-6 h-6 text-slate-600" />
        </div>
        <div className="h-12 border-l-2 border-dashed border-amber-300 my-2"></div>
        <div className="w-full bg-amber-50 p-3 rounded border border-amber-200 text-center text-sm">
            <div className="font-bold mb-1 text-amber-900">Pay Premium</div>
            <div className="text-xs text-amber-700">Al Etihad Gateway</div>
        </div>
      </div>

    </div>
  </div>
);

const DiagramCollectRemit = () => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 my-8 shadow-sm flex flex-col items-center">
    <div className="text-xs font-bold tracking-widest text-slate-400 mb-6 uppercase">Flow Diagram: Collect & Remit</div>
    <div className="w-full max-w-xl flex flex-col items-center">
      {/* Customer */}
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center border border-slate-300">
          <UserIcon className="w-6 h-6 text-slate-600" />
        </div>
      </div>
      {/* Payment */}
      <div className="h-12 border-l-2 border-slate-300 my-2"></div>
      {/* Partner Holding */}
      <div className="bg-red-50 border-2 border-red-100 w-64 p-4 rounded-lg text-center relative">
        <div className="absolute -right-2 -top-2 bg-red-500 text-white p-1 rounded-full"><ExclamationTriangleIcon className="w-4 h-4"/></div>
        <div className="font-bold text-slate-800">Partner Account</div>
        <div className="text-xs text-slate-500 mt-1">Holds Total Funds</div>
        <div className="text-[10px] text-red-600 mt-2 font-medium uppercase tracking-wide">Compliance Risk</div>
      </div>
      {/* Manual Transfer */}
      <div className="h-12 border-l-2 border-dotted border-red-400 my-2"></div>
      <div className="text-xs bg-white border border-slate-200 px-2 py-1 rounded text-slate-500 -mt-8 mb-4 z-10">Manual Transfer</div>
      {/* Al Etihad */}
      <div className="bg-slate-50 px-6 py-3 rounded border border-slate-200 font-semibold text-slate-600">
        Al Etihad Bank
      </div>
    </div>
  </div>
);

const TechnicalDeepDive = () => {
  const [activeTab, setActiveTab] = useState<'hyperpay' | 'generic'>('hyperpay');

  return (
    <div className="bg-slate-900 text-slate-300 p-8 rounded-2xl my-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div className="flex items-center gap-3">
          <CodeBracketIcon className="w-6 h-6 text-indigo-400" />
          <h3 className="text-xl font-bold text-white">Technical Deep Dive: Split Configuration</h3>
        </div>
        <div className="flex bg-slate-800 rounded-lg p-1">
          <button 
            onClick={() => setActiveTab('hyperpay')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${activeTab === 'hyperpay' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            HyperPay Config
          </button>
          <button 
            onClick={() => setActiveTab('generic')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${activeTab === 'generic' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            Generic / IBAN Config
          </button>
        </div>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <p className="mb-4 text-sm leading-relaxed">
            The structure of the payment request varies slightly depending on whether the settlement is internal (HyperPay-to-HyperPay) or external (Gateway-to-IBAN).
          </p>
          
          {activeTab === 'hyperpay' ? (
             <div className="flex items-start gap-3 p-4 bg-indigo-900/30 rounded-lg border border-indigo-500/30 mt-6">
              <ServerIcon className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-1" />
              <div className="text-xs">
                <strong className="text-indigo-300 block mb-1">HyperPay Entity ID</strong>
                Since Al Etihad uses HyperPay, the split target is defined by their <code>entityId</code> within the HyperPay system. Settlement is near-instantaneous and internal.
              </div>
            </div>
          ) : (
            <div className="flex items-start gap-3 p-4 bg-slate-800/50 rounded-lg border border-slate-700 mt-6">
              <GlobeAltIcon className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
              <div className="text-xs">
                <strong className="text-green-300 block mb-1">IBAN / Bank Account</strong>
                For other gateways (e.g., UrWay), the split target is defined by Al Etihad's <code>IBAN</code>. The gateway collects the full amount and wires the premium portion externally.
              </div>
            </div>
          )}
        </div>

        <div className="bg-black/50 p-4 rounded-lg border border-slate-700 font-mono text-xs relative">
          <div className="text-slate-500 mb-2 border-b border-slate-800 pb-2 flex justify-between">
             <span>POST /v1/checkouts</span>
             <span className="text-green-500">JSON</span>
          </div>
          
          {activeTab === 'hyperpay' ? (
            <pre className="overflow-x-auto text-indigo-100">
{`{
  "amount": "105000.00",
  "currency": "SAR",
  "paymentType": "DB",
  "registrations": [
    {
      "id": "8a829417...", // Partner's Entity ID
      "amount": "100000.00"
    },
    {
      "id": "8a8299...",   // Al Etihad's Entity ID
      "amount": "5000.00"
    }
  ]
}`}
            </pre>
          ) : (
             <pre className="overflow-x-auto text-green-100">
{`{
  "amount": 105000.00,
  "currency": "SAR",
  "transfers": {
    "destinations": [
      {
        "account": "SA605000...", // Al Etihad IBAN
        "amount": 5000.00,
        "description": "Insurance Premium"
      }
    ]
  }
}`}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-600">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">R</div>
            <h1 className="font-bold text-slate-900 tracking-tight">Rommaana <span className="font-normal text-slate-400 mx-1">/</span> Docs</h1>
          </div>
          <div className="text-xs font-medium bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full">
            B2B Payment Integration
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        
        {/* Intro Section */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Partner Payment Models</h1>
          <p className="text-lg text-slate-500 leading-relaxed">
            Integration options for Rommaana's B2B Partners (e.g., Car Showrooms) selling combined products.
          </p>
        </div>

        {/* Core Requirement */}
        <div className="bg-indigo-900 text-indigo-50 rounded-2xl p-8 mb-16 shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
              <ShieldCheckIcon className="w-6 h-6 text-green-400" />
              Compliance Requirement
            </h2>
            <p className="max-w-3xl text-indigo-100 leading-relaxed">
              Insurance premiums must settle directly with Al Etihad (the insurer). The funds for the premium cannot be held or recognized as revenue by the Partner.
            </p>
          </div>
          <div className="absolute right-0 top-0 w-64 h-64 bg-indigo-800 rounded-full blur-3xl -mr-16 -mt-16 opacity-50"></div>
        </div>

        {/* Option 1: HyperPay */}
        <section className="mb-16 scroll-mt-24" id="option-1a">
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Option 1A</span>
            <h2 className="text-2xl font-bold text-slate-900">HyperPay (Unified Ecosystem)</h2>
          </div>
          
          <div className="bg-white rounded-2xl shadow-sm border border-indigo-100 overflow-hidden relative">
             <div className="absolute top-0 right-0 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">Recommended</div>
            <div className="p-8">
              {/* Compliance Badge */}
              <div className="mb-6 bg-emerald-50 border border-emerald-200 rounded-lg p-4 flex items-start gap-3">
                <ShieldCheckIcon className="w-6 h-6 text-emerald-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-emerald-900 text-sm">SAMA & IA Compliant</h4>
                  <p className="text-emerald-700 text-xs mt-1">
                    Fully complies with regulations. Premium funds settle directly to the insurer without passing through the Partner's accounts.
                  </p>
                </div>
              </div>

              <p className="text-slate-600 mb-6">
                If the Partner uses <strong>HyperPay</strong>, this is the ideal scenario. Since Al Etihad also uses HyperPay, settlement is handled internally via Entity IDs.
              </p>
              
              <div className="flex flex-wrap gap-4 text-sm mb-6">
                <div className="bg-green-50 text-green-800 px-3 py-1 rounded-full flex items-center gap-2 border border-green-100">
                  <CheckCircleIcon className="w-4 h-4" /> Instant Settlement
                </div>
                <div className="bg-green-50 text-green-800 px-3 py-1 rounded-full flex items-center gap-2 border border-green-100">
                  <CheckCircleIcon className="w-4 h-4" /> Simplified Reconciliation
                </div>
              </div>

              <DiagramHyperPay />
            </div>
          </div>
        </section>

        {/* Option 2: Generic Gateway */}
        <section className="mb-16 scroll-mt-24" id="option-1b">
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-slate-200 text-slate-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Option 1B</span>
            <h2 className="text-2xl font-bold text-slate-900">Generic Gateway (Split to IBAN)</h2>
          </div>
          
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-8">
              {/* Compliance Badge */}
              <div className="mb-6 bg-emerald-50 border border-emerald-200 rounded-lg p-4 flex items-start gap-3">
                <ShieldCheckIcon className="w-6 h-6 text-emerald-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-emerald-900 text-sm">SAMA & IA Compliant</h4>
                  <p className="text-emerald-700 text-xs mt-1">
                    Verified Compliance. The payment gateway splits the transaction at the source, wiring the premium directly to the Insurer's IBAN.
                  </p>
                </div>
              </div>

              <p className="text-slate-600 mb-6">
                If the Partner uses a different gateway (e.g., <strong>UrWay, PayTabs, Checkout.com</strong>), they can still use the "Split Payment" feature. The gateway collects funds and wires the premium to Al Etihad's IBAN.
              </p>
              
              <div className="flex flex-wrap gap-4 text-sm mb-6">
                <div className="bg-slate-100 text-slate-800 px-3 py-1 rounded-full flex items-center gap-2 border border-slate-200">
                  <GlobeAltIcon className="w-4 h-4" /> Works with most major providers
                </div>
                 <div className="bg-amber-50 text-amber-800 px-3 py-1 rounded-full flex items-center gap-2 border border-amber-100">
                  <BanknotesIcon className="w-4 h-4" /> T+2 Settlement Time
                </div>
              </div>

              <DiagramGenericGateway />
            </div>
          </div>
        </section>
        
        <TechnicalDeepDive />

        {/* Option 3: Two Step */}
        <section className="mb-16 scroll-mt-24" id="option-2">
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-slate-100 text-slate-500 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Option 2</span>
            <h2 className="text-2xl font-bold text-slate-900">Two-Step Payment</h2>
          </div>
          
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-8">
               {/* Compliance Badge */}
               <div className="mb-6 bg-teal-50 border border-teal-200 rounded-lg p-4 flex items-start gap-3">
                <ShieldCheckIcon className="w-6 h-6 text-teal-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-teal-900 text-sm">SAMA & IA Compliant</h4>
                  <p className="text-teal-700 text-xs mt-1">
                    Compliant. The customer pays the insurance premium directly to Al Etihad via a separate secure link/transaction.
                  </p>
                </div>
              </div>

               <p className="text-slate-600 mb-6">
                The customer makes two separate transactions: one for the Car (Partner Gateway) and one for Insurance (Rommaana/Al Etihad Gateway).
              </p>
              <DiagramTwoStep />
              <div className="bg-amber-50 border border-amber-100 p-4 rounded-lg text-sm text-amber-800 mt-6">
                <strong>High Friction:</strong> This option significantly increases cart abandonment rates.
              </div>
            </div>
          </div>
        </section>

        {/* Option 4: Collect & Remit */}
        <section className="mb-16 scroll-mt-24" id="option-3">
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-red-100 text-red-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Option 3</span>
            <h2 className="text-2xl font-bold text-slate-900">Collect & Remit</h2>
          </div>
          
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-8">
              {/* Compliance Badge */}
              <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                <ExclamationTriangleIcon className="w-6 h-6 text-red-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-red-900 text-sm">Regulatory Violation Risk</h4>
                  <p className="text-red-700 text-xs mt-1">
                    High risk of non-compliance with SAMA & IA regulations. Partners are generally not licensed to hold or collect insurance premiums directly.
                  </p>
                </div>
              </div>

               <p className="text-slate-600 mb-6">
                The Partner collects 100% of the funds and manually transfers the premium to Al Etihad later.
              </p>
              <DiagramCollectRemit />
               <div className="bg-red-50 border border-red-100 p-4 rounded-lg text-sm text-red-800 mt-6">
                <strong>Not Recommended:</strong> Requires the Partner to hold regulated funds, creating compliance and fiduciary risks.
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="border-t border-slate-200 py-12 bg-white mt-12">
        <div className="max-w-5xl mx-auto px-6 text-center text-slate-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Rommaana. Internal Documentation.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;