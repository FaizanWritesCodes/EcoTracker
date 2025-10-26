export function calculateTotalFootprint(forms, offsetForm) {
  let total = 0;

  if (forms.HomeEnergy) {
    total += Number(forms.HomeEnergy.people || 0) * Number(forms.HomeEnergy.electricity || 0) * 0.1;
  }

  if (forms.Transport) {
    total += Number(forms.Transport.distance || 0) * 0.2;
  }

  if (forms.Food) {
    total += Number(forms.Food.meatConsumption || 0) * 5;
    total += Number(forms.Food.dairyConsumption || 0) * 2;
    total += Number(forms.Food.grainsConsumption || 0) * 0.5;
  }

  if (forms.Consumption) {
    total += Number(forms.Consumption.items || 0) * 2;
  }

  if (forms.Waste) {
    total += Number(forms.Waste.wasteKg || 0) * 1.5;
  }

  if (offsetForm) {
    total -= Number(offsetForm.amount || 0) * 1; // offset effect
  }

  return total;
}