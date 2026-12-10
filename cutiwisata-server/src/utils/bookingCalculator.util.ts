import {
  PeakSeasonRate,
  PeakSeasonRateDate,
  PeakSeasonScope,
  PriceAdjustmentType,
} from "../generated/prisma/client";
import {
  eachDayOfInterval,
  subDays,
  isWithinInterval,
  isSameDay,
} from "date-fns";

export type RateWithDates = PeakSeasonRate & { dates: PeakSeasonRateDate[] };

export function calculatorBookingPrice(
  basePrice: number,
  checkIn: Date,
  checkOut: Date,
  rates: RateWithDates[],
) {
  const stayDates = eachDayOfInterval({
    start: checkIn,
    end: subDays(checkOut, 1),
  });
  const dailyBreakdown = stayDates.map((date) => {
    const matchedRate = findApplicableRate(date, rates);
    const finalNightPrice = applyAdjusment(basePrice, matchedRate);
    return {
      date: date.toISOString().slice(0, 10),
      basePrice,
      rateName: matchedRate?.name ?? null,
      adjustment: finalNightPrice - basePrice,
      finalNightPrice,
    };
  });

  const roomTotal = dailyBreakdown.reduce(
    (acc, item) => acc + item.finalNightPrice,
    0,
  );
  return { nights: stayDates.length, roomTotal, dailyBreakdown };
}

function findApplicableRate(date: Date, rates: RateWithDates[]) {
  return rates.find((rate) => {
    const inRange = isWithinInterval(date, {
      start: rate.startDate,
      end: rate.endDate,
    });
    if (!inRange) return false;
    if (rate.scope === PeakSeasonScope.ALL_DATES) return true;
    return rate.dates.some((d) => isSameDay(d.date, date));
  });
}

function applyAdjusment(base: number, rate?: RateWithDates): number {
  if (!rate) return base;
  const val = Number(rate.value);
  return rate.adjustmentType === PriceAdjustmentType.PERCENTAGE
    ? base + (base * val) / 100
    : base + val;
}
