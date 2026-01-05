export class DateUtils {
  static addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }

  static addMonths(date: Date, months: number): Date {
    const result = new Date(date);
    result.setMonth(result.getMonth() + months);
    return result;
  }

  static addYears(date: Date, years: number): Date {
    const result = new Date(date);
    result.setFullYear(result.getFullYear() + years);
    return result;
  }

  static isExpired(date: Date): boolean {
    return new Date() > date;
  }

  static isExpiringSoon(date: Date, daysThreshold: number = 7): boolean {
    const threshold = this.addDays(new Date(), daysThreshold);
    return date <= threshold;
  }

  static daysBetween(startDate: Date, endDate: Date): number {
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  static getNextBillingDate(currentDate: Date, billingCycle: 'monthly' | 'yearly'): Date {
    switch (billingCycle) {
      case 'monthly':
        return this.addMonths(currentDate, 1);
      case 'yearly':
        return this.addYears(currentDate, 1);
      default:
        throw new Error('Invalid billing cycle');
    }
  }

  static formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  static isValidDate(date: any): boolean {
    return date instanceof Date && !isNaN(date.getTime());
  }
}