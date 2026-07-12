import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface CalculatorCard {
  icon: string;
  title: string;
  description: string;
  route: string;
}

interface CalculatorGroup {
  label: string;
  hint: string;
  calculators: CalculatorCard[];
}

interface MoneyInsight {
  icon: string;
  title: string;
  body: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class Home {
  readonly insights: MoneyInsight[] = [
    {
      icon: '💥',
      title: 'One mistake can cost you lakhs',
      body: 'The wrong tenure, an uncompared interest rate, or a prepayment opportunity you never noticed — small oversights like these quietly add lakhs to what you end up repaying. A two-minute calculation catches it before you sign anything.'
    },
    {
      icon: '💰',
      title: 'One prepayment can save a fortune',
      body: 'Put an extra ₹1 lakh toward your home loan in year two, and you can save several lakhs in interest and cut years off your tenure — because it strikes the principal while the most interest is still ahead of you.'
    },
    {
      icon: '📈',
      title: 'Small, regular amounts outgrow big, late ones',
      body: 'A modest SIP started today does more work than a larger one started three years from now. Compounding rewards time far more than it rewards the size of any single investment.'
    }
  ];

  readonly groups: CalculatorGroup[] = [
    {
      label: 'Loan Calculators',
      hint: 'See the true cost of borrowing before you commit — and how to cut it down.',
      calculators: [
        {
          icon: '🏠',
          title: 'Home Loan EMI Calculator',
          description: 'EMI, full amortization schedule, prepayment planning and an AI advisor for your home loan.',
          route: '/home-loan'
        },
        {
          icon: '💳',
          title: 'Personal Loan EMI Calculator',
          description: 'Calculate EMI, total interest and the full repayment schedule for a personal loan.',
          route: '/personal-loan'
        },
        {
          icon: '🚗',
          title: 'Car Loan EMI Calculator',
          description: 'Calculate EMI, total interest and the full repayment schedule for a car loan.',
          route: '/car-loan'
        }
      ]
    },
    {
      label: 'Investment & Savings Calculators',
      hint: 'Turn small, regular amounts into long-term wealth — and plan the withdrawals too.',
      calculators: [
        {
          icon: '🏦',
          title: 'PPF Calculator',
          description: 'Estimate your Public Provident Fund maturity value and year-wise interest growth.',
          route: '/ppf'
        },
        {
          icon: '👧',
          title: 'Sukanya Samriddhi Yojana Calculator',
          description: 'Estimate the maturity value of an SSY account opened for your girl child.',
          route: '/ssy'
        },
        {
          icon: '🏦',
          title: 'FD Calculator',
          description: 'Calculate the maturity value and interest earned on a bank Fixed Deposit.',
          route: '/fd'
        },
        {
          icon: '🔁',
          title: 'RD Calculator',
          description: 'Calculate the maturity value and interest earned on a bank Recurring Deposit.',
          route: '/rd'
        },
        {
          icon: '📐',
          title: 'CAGR Calculator',
          description: 'Find the compound annual growth rate between an initial and final investment value.',
          route: '/cagr'
        },
        {
          icon: '🎈',
          title: 'Inflation Calculator',
          description: 'See the future cost of an item, or how much today\'s money will be worth after inflation.',
          route: '/inflation'
        },
        {
          icon: '🏢',
          title: 'EPF Calculator',
          description: 'Project your Employee Provident Fund balance at retirement, with employee and employer contributions.',
          route: '/epf'
        },
        {
          icon: '🧓',
          title: 'NPS Calculator',
          description: 'Project your National Pension System corpus, lumpsum withdrawal and monthly pension at retirement.',
          route: '/nps'
        },
        {
          icon: '💰',
          title: 'Lumpsum Investment Calculator',
          description: 'See how a one-time mutual fund investment grows into a maturity corpus over time.',
          route: '/lumpsum'
        },
        {
          icon: '📈',
          title: 'SIP Calculator',
          description: 'See how a monthly mutual fund SIP grows into a maturity corpus over time.',
          route: '/sip'
        },
        {
          icon: '🔄',
          title: 'STP Calculator',
          description: 'Plan a Systematic Transfer Plan between a source and destination mutual fund.',
          route: '/stp'
        },
        {
          icon: '📤',
          title: 'SWP Calculator',
          description: 'Plan a Systematic Withdrawal Plan and see how long your corpus will last.',
          route: '/swp'
        },
        {
          icon: '🔥',
          title: 'FIRE Calculator',
          description: 'Find your FIRE number, the age you can retire early, and whether your corpus lasts.',
          route: '/fire'
        }
      ]
    },
    {
      label: 'Tax & Insurance Calculators',
      hint: 'Plan your protection and tax outgo with the same rigour you plan your investments.',
      calculators: [
        {
          icon: '🛡️',
          title: 'Term Insurance Calculator',
          description: 'Find out how much life cover you need based on your income, debts and future goals.',
          route: '/term-insurance'
        },
        {
          icon: '🧾',
          title: 'Income Tax Calculator',
          description: 'Compare your tax liability under the Old and New regimes for FY 2025-26.',
          route: '/income-tax'
        },
        {
          icon: '🏙️',
          title: 'HRA Exemption Calculator',
          description: 'Calculate your House Rent Allowance tax exemption under Section 10(13A).',
          route: '/hra'
        }
      ]
    }
  ];
}
