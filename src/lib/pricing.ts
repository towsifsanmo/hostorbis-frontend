import { formatCleanNumber } from "./utils";

export interface ApiHostingPlan {
  id: number;
  name: string;
  monthly_price: string;
  yearly_price: string;
  monthly_discount?: string;
  yearly_discount?: string;
  free_domain?: string | null;
  features: string[];
  is_show_home?: boolean;
  status?: boolean;
}

export function mapHostingPlans(
  plans: ApiHostingPlan[] | undefined,
  activeTab: string,
  onlyShowHome = false,
) {
  if (!plans || plans.length === 0) return undefined;

  const isYearly = activeTab === "yearly";

  return plans
    .filter(
      (plan) =>
        plan.status !== false && (!onlyShowHome || Boolean(plan.is_show_home)),
    )
    .map((plan) => ({
      id: plan.id,
      plan: plan.name,
      amount: formatCleanNumber(
        isYearly ? plan.yearly_price : plan.monthly_price,
      ),
      discountRate: formatCleanNumber(
        isYearly ? plan.yearly_discount : plan.monthly_discount,
      ),
      feture: plan.features,
      freeDomain: Boolean(plan.free_domain && plan.free_domain !== "#"),
      period: isYearly ? "/yr" : "/mo",
    }));
}
