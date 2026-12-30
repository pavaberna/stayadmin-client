export enum EPropertyCategory {
  Hotel = 'Hotel',
  Pension = 'Pension',
  Apartment = 'Apartment',
  Guesthouse = 'Guesthouse',
}

export const categoryLabels: Record<EPropertyCategory, string> = {
  [EPropertyCategory.Hotel]: 'Hotel',
  [EPropertyCategory.Pension]: 'Panzió',
  [EPropertyCategory.Apartment]: 'Apartman',
  [EPropertyCategory.Guesthouse]: 'Vendégház',
};
