import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { HomeLoanCalculator } from './pages/home-loan/home-loan-calculator';
import { PersonalLoanCalculator } from './pages/personal-loan/personal-loan-calculator';
import { CarLoanCalculator } from './pages/car-loan/car-loan-calculator';
import { PpfCalculator } from './pages/ppf/ppf-calculator';
import { SsyCalculator } from './pages/ssy/ssy-calculator';
import { FdCalculator } from './pages/fd/fd-calculator';
import { RdCalculator } from './pages/rd/rd-calculator';
import { CagrCalculator } from './pages/cagr/cagr-calculator';
import { InflationCalculator } from './pages/inflation/inflation-calculator';
import { EpfCalculator } from './pages/epf/epf-calculator';
import { NpsCalculator } from './pages/nps/nps-calculator';
import { TermInsuranceCalculator } from './pages/term-insurance/term-insurance-calculator';
import { IncomeTaxCalculator } from './pages/income-tax/income-tax-calculator';
import { HraCalculator } from './pages/hra/hra-calculator';
import { SipCalculator } from './pages/sip/sip-calculator';
import { LumpsumCalculator } from './pages/lumpsum/lumpsum-calculator';
import { StpCalculator } from './pages/stp/stp-calculator';
import { SwpCalculator } from './pages/swp/swp-calculator';
import { FireCalculator } from './pages/fire/fire-calculator';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Free Financial Calculators - Loan EMI, PPF, SIP, STP, SWP & FIRE | Every Rupee Spent',
    data: {
      description: 'Free, instant calculators for loans and investments — Home Loan EMI, Personal Loan EMI, PPF, SIP, STP, SWP and FIRE — with charts, amortization schedules and prepayment insights that can save you lakhs.'
    }
  },
  {
    path: 'home-loan',
    component: HomeLoanCalculator,
    title: 'Home Loan EMI Calculator - Free Online EMI, Amortization & Prepayment Tool | Every Rupee Spent',
    data: {
      description: 'Free online home loan EMI calculator with amortization schedule, prepayment planning and an AI advisor. Instantly see your monthly EMI, total interest and interest saved with prepayments, in Indian Rupees (INR).'
    }
  },
  {
    path: 'personal-loan',
    component: PersonalLoanCalculator,
    title: 'Personal Loan EMI Calculator - Free Online EMI & Amortization Tool | Every Rupee Spent',
    data: {
      description: 'Calculate your personal loan EMI, total interest and full amortization schedule instantly with our free online personal loan calculator for India.'
    }
  },
  {
    path: 'car-loan',
    component: CarLoanCalculator,
    title: 'Car Loan EMI Calculator - Free Online EMI & Amortization Tool | Every Rupee Spent',
    data: {
      description: 'Calculate your car loan EMI, total interest and full amortization schedule instantly with our free online car loan calculator for India.'
    }
  },
  {
    path: 'ppf',
    component: PpfCalculator,
    title: 'PPF Calculator - Public Provident Fund Maturity Value | Every Rupee Spent',
    data: {
      description: 'Calculate PPF maturity value, total interest earned and year-wise growth with our free online PPF (Public Provident Fund) calculator for India.'
    }
  },
  {
    path: 'ssy',
    component: SsyCalculator,
    title: 'Sukanya Samriddhi Yojana Calculator - SSY Maturity Value | Every Rupee Spent',
    data: {
      description: 'Calculate the maturity value of a Sukanya Samriddhi Yojana (SSY) account for your girl child with our free online SSY calculator.'
    }
  },
  {
    path: 'fd',
    component: FdCalculator,
    title: 'FD Calculator - Fixed Deposit Maturity Value | Every Rupee Spent',
    data: {
      description: 'Calculate the maturity value and interest earned on a bank Fixed Deposit (FD) with our free online FD calculator, compounded quarterly.'
    }
  },
  {
    path: 'rd',
    component: RdCalculator,
    title: 'RD Calculator - Recurring Deposit Maturity Value | Every Rupee Spent',
    data: {
      description: 'Calculate the maturity value and interest earned on a bank Recurring Deposit (RD) with our free online RD calculator, compounded quarterly.'
    }
  },
  {
    path: 'cagr',
    component: CagrCalculator,
    title: 'CAGR Calculator - Compound Annual Growth Rate | Every Rupee Spent',
    data: {
      description: 'Calculate the Compound Annual Growth Rate (CAGR) of an investment from its initial value, final value and duration with our free online CAGR calculator.'
    }
  },
  {
    path: 'inflation',
    component: InflationCalculator,
    title: 'Inflation Calculator - Future Cost & Purchasing Power | Every Rupee Spent',
    data: {
      description: 'Calculate the future cost of an item or the future purchasing power of your money, adjusted for inflation, with our free online inflation calculator.'
    }
  },
  {
    path: 'epf',
    component: EpfCalculator,
    title: 'EPF Calculator - Employee Provident Fund Maturity Value | Every Rupee Spent',
    data: {
      description: 'Calculate your EPF (Employee Provident Fund) maturity value at retirement, including employee and employer contributions, with our free online EPF calculator.'
    }
  },
  {
    path: 'nps',
    component: NpsCalculator,
    title: 'NPS Calculator - National Pension System Retirement Corpus | Every Rupee Spent',
    data: {
      description: 'Calculate your National Pension System (NPS) corpus at retirement, expected lumpsum withdrawal and monthly pension with our free online NPS calculator.'
    }
  },
  {
    path: 'lumpsum',
    component: LumpsumCalculator,
    title: 'Lumpsum Investment Calculator - Mutual Fund Returns | Every Rupee Spent',
    data: {
      description: 'Calculate the maturity value and wealth gained on a one-time lumpsum mutual fund investment with our free online lumpsum calculator.'
    }
  },
  {
    path: 'sip',
    component: SipCalculator,
    title: 'SIP Calculator - Mutual Fund SIP Returns | Every Rupee Spent',
    data: {
      description: 'Calculate mutual fund SIP returns, maturity value and wealth gained with our free online SIP (Systematic Investment Plan) calculator.'
    }
  },
  {
    path: 'stp',
    component: StpCalculator,
    title: 'STP Calculator - Systematic Transfer Plan | Every Rupee Spent',
    data: {
      description: 'Calculate returns from a Systematic Transfer Plan (STP) between mutual funds with our free online STP calculator.'
    }
  },
  {
    path: 'swp',
    component: SwpCalculator,
    title: 'SWP Calculator - Systematic Withdrawal Plan | Every Rupee Spent',
    data: {
      description: 'Plan your Systematic Withdrawal Plan (SWP), see how long your corpus lasts and total withdrawals with our free online SWP calculator.'
    }
  },
  {
    path: 'fire',
    component: FireCalculator,
    title: 'FIRE Calculator - Financial Independence, Retire Early | Every Rupee Spent',
    data: {
      description: 'Find your FIRE number and the age you can retire early. Free online FIRE calculator with year-wise projections, retirement corpus longevity and a shortfall action plan.'
    }
  },
  {
    path: 'term-insurance',
    component: TermInsuranceCalculator,
    title: 'Term Insurance Calculator - How Much Life Cover Do You Need? | Every Rupee Spent',
    data: {
      description: 'Find out how much term life insurance cover you need based on your income, debts and future goals with our free online term insurance calculator.'
    }
  },
  {
    path: 'income-tax',
    component: IncomeTaxCalculator,
    title: 'Income Tax Calculator - Old vs New Regime FY 2025-26 | Every Rupee Spent',
    data: {
      description: 'Compare your income tax liability under the Old and New tax regimes for FY 2025-26 and find out which regime saves you more with our free online income tax calculator.'
    }
  },
  {
    path: 'hra',
    component: HraCalculator,
    title: 'HRA Exemption Calculator - House Rent Allowance | Every Rupee Spent',
    data: {
      description: 'Calculate your House Rent Allowance (HRA) tax exemption under Section 10(13A) with our free online HRA calculator for the Old Tax Regime.'
    }
  },
  { path: '**', redirectTo: '' }
];
