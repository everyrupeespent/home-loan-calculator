import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FormatService } from '../../format.service';
import { validateRange, validateRangeAllowZero } from '../../range-validate';
import {
  IncomeTaxCalculatorService, IncomeTaxResult, IncomeTaxInputs, AgeCategory,
  INCOME_TAX_CONSTRAINTS
} from './income-tax-calculator.service';

const OPTIONAL_FIELDS = [
  'interestIncome', 'otherIncome', 'rentalIncome', 'homeLoanInterestLetOut',
  'hraExemption', 'section80C', 'section80CCD1B', 'section80D',
  'homeLoanInterestSelfOccupied', 'section80E', 'section80G'
] as const;

@Component({
  selector: 'app-income-tax-calculator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './income-tax-calculator.html',
  styleUrls: ['./income-tax-calculator.scss']
})
export class IncomeTaxCalculator implements OnDestroy {

  readonly C = INCOME_TAX_CONSTRAINTS;
  readonly Math = Math;

  ageCategory: AgeCategory = 'below60';

  annualSalary:                  number = 1_200_000;
  interestIncome:                number = 0;
  otherIncome:                   number = 0;
  rentalIncome:                  number = 0;
  homeLoanInterestLetOut:        number = 0;

  hraExemption:                  number = 0;
  section80C:                    number = 150_000;
  section80CCD1B:                number = 0;
  section80D:                    number = 0;
  homeLoanInterestSelfOccupied:  number = 0;
  section80E:                    number = 0;
  section80G:                    number = 0;

  formErrors:    Record<string, string>  = {};
  touched:       Record<string, boolean> = {};
  showFormErrors = false;

  calculated:   boolean = false;
  result:       IncomeTaxResult | null = null;
  showBreakup:  boolean = false;

  constructor(
    public  fmt:  FormatService,
    private calc: IncomeTaxCalculatorService
  ) {}

  private validateForm(): boolean {
    const errors: Record<string, string> = {};
    const e1 = validateRange(this.annualSalary, this.C.annualSalary.min, this.C.annualSalary.max, 'Annual salary income');
    if (e1) errors['annualSalary'] = e1;

    for (const field of OPTIONAL_FIELDS) {
      const c = this.C[field];
      const err = validateRangeAllowZero(this[field], c.min, c.max, this.fieldLabel(field));
      if (err) errors[field] = err;
    }

    this.formErrors = errors;
    return Object.keys(errors).length === 0;
  }

  private fieldLabel(field: string): string {
    const labels: Record<string, string> = {
      interestIncome: 'Interest income', otherIncome: 'Other income',
      rentalIncome: 'Rental income', homeLoanInterestLetOut: 'Home loan interest (let-out)',
      hraExemption: 'HRA exemption', section80C: 'Section 80C', section80CCD1B: 'Section 80CCD(1B)',
      section80D: 'Section 80D', homeLoanInterestSelfOccupied: 'Home loan interest (self-occupied)',
      section80E: 'Section 80E', section80G: 'Section 80G'
    };
    return labels[field] ?? field;
  }

  get isFormValid(): boolean { return this.validateForm(); }

  setAgeCategory(age: AgeCategory): void {
    this.ageCategory = age;
    if (this.calculated) this.calculated = false;
  }

  onFieldChange(field: string): void {
    this.touched[field] = true;
    this.validateForm();
    if (this.calculated) this.calculated = false;
  }

  onFieldBlur(field: string): void {
    this.touched[field] = true;
    this.validateForm();
  }

  fieldError(field: string): string | null {
    return (this.touched[field] || this.showFormErrors) && this.formErrors[field]
      ? this.formErrors[field]
      : null;
  }

  hasError(field: string): boolean { return !!this.fieldError(field); }

  calculate(): void {
    this.showFormErrors = true;
    this.touched = { annualSalary: true };
    for (const field of OPTIONAL_FIELDS) this.touched[field] = true;
    if (!this.validateForm()) return;

    const inputs: IncomeTaxInputs = {
      ageCategory: this.ageCategory,
      annualSalary: this.annualSalary,
      interestIncome: this.interestIncome,
      otherIncome: this.otherIncome,
      rentalIncome: this.rentalIncome,
      homeLoanInterestLetOut: this.homeLoanInterestLetOut,
      hraExemption: this.hraExemption,
      section80C: this.section80C,
      section80CCD1B: this.section80CCD1B,
      section80D: this.section80D,
      homeLoanInterestSelfOccupied: this.homeLoanInterestSelfOccupied,
      section80E: this.section80E,
      section80G: this.section80G
    };

    this.result = this.calc.calculate(inputs);
    this.calculated = true;
  }

  toggleBreakup(): void {
    this.showBreakup = !this.showBreakup;
  }

  reset(): void {
    this.ageCategory                  = 'below60';
    this.annualSalary                 = 1_200_000;
    this.interestIncome               = 0;
    this.otherIncome                  = 0;
    this.rentalIncome                 = 0;
    this.homeLoanInterestLetOut       = 0;
    this.hraExemption                 = 0;
    this.section80C                   = 150_000;
    this.section80CCD1B               = 0;
    this.section80D                   = 0;
    this.homeLoanInterestSelfOccupied = 0;
    this.section80E                   = 0;
    this.section80G                   = 0;
    this.formErrors                   = {};
    this.touched                      = {};
    this.showFormErrors               = false;
    this.calculated                   = false;
    this.result                       = null;
    this.showBreakup                  = false;
  }

  ngOnDestroy(): void {}
}
