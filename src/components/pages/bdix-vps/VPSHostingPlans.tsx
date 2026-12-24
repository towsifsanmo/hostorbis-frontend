"use client";

import { useState } from "react";
import Image from "next/image";
import { FaWifi } from "react-icons/fa";
import { GoCpu } from "react-icons/go";
import { PiMemoryLight } from "react-icons/pi";
import { RiHardDrive3Line } from "react-icons/ri";
import Container from "../../layout/Container";
import Button from "../../shared/Button";
import SectionHeading from "../../shared/typography/SectionHeading";
import Tab from "../../shared/Tab";
import { formatCleanNumber } from "@/lib/utils";
import smallLogo from "@/assets/bdix-vps/plansLogo.png";
import curve from "@/assets/bdix-vps/curve.png";
import curvedark from "@/assets/bdix-vps/curvedark.png";

export interface VpsHostingPlan {
  id: number;
  name: string;
  monthly_price: string;
  yearly_price: string;
  cpu?: string | null;
  ram?: string | null;
  ssd_storage?: string | null;
  bandwidth?: string | null;
}

export default function VPSHostingPlans({
  plans,
}: {
  plans?: VpsHostingPlan[];
}) {
  const [activeTab, setActiveTab] = useState<string>("monthly");
  const [selectedIndex, setSelectedIndex] = useState(1);
  const [dragPrice, setDragPrice] = useState<number | null>(null);

  const apiPlans = plans && plans.length > 0 ? plans : null;
  const planCount = apiPlans ? apiPlans.length : 4;
  const MAX_PRICE = apiPlans
    ? Math.max(...apiPlans.map((plan) => Number(plan.monthly_price) || 0))
    : 4800;
  const MIN_PRICE = apiPlans
    ? Math.min(...apiPlans.map((plan) => Number(plan.monthly_price) || 0))
    : 50;

  const clampedIndex = Math.min(Math.max(selectedIndex, 0), planCount - 1);
  const currentPlan = apiPlans ? apiPlans[clampedIndex] : undefined;
  const price = currentPlan
    ? Number(currentPlan.monthly_price) || 0
    : MIN_PRICE + clampedIndex * 50;

  const getDynamicSpecs = (currentPrice: number) => {
    const ratio =
      MAX_PRICE === MIN_PRICE
        ? 0
        : (currentPrice - MIN_PRICE) / (MAX_PRICE - MIN_PRICE);

    const cpuCores = Math.max(2, Math.round(2 + ratio * 6));
    const ramGB = Math.max(4, Math.round(4 + ratio * 12));
    const storageGB = Math.max(50, Math.round(50 + ratio * 150));
    const bandwidthTB = (1 + ratio * 3).toFixed(1);

    let label = "Budget";
    if (ratio > 0.33 && ratio <= 0.66) label = "Standard";
    else if (ratio > 0.66) label = "Performance";

    return {
      label,
      cpu: `${cpuCores} Core`,
      ram: `${ramGB}GB`,
      storage: `${storageGB}GB`,
      bandwidth: `${bandwidthTB} TB`,
    };
  };

  const fallbackSpecs = getDynamicSpecs(price);
  const currentSpecs = {
    label: currentPlan?.name ?? fallbackSpecs.label,
    cpu: currentPlan?.cpu ?? fallbackSpecs.cpu,
    ram: currentPlan?.ram ?? fallbackSpecs.ram,
    storage: currentPlan?.ssd_storage ?? fallbackSpecs.storage,
    bandwidth: currentPlan?.bandwidth ?? fallbackSpecs.bandwidth,
  };

  const planPrices = (apiPlans ?? []).map(
    (plan) => Number(plan.monthly_price) || 0,
  );
  const minPoint = apiPlans ? Math.min(...planPrices) : MIN_PRICE;
  const maxPoint = apiPlans ? Math.max(...planPrices) : MAX_PRICE;
  const displayPrice = dragPrice ?? price;
  const percentage =
    maxPoint === minPoint
      ? 100
      : ((displayPrice - minPoint) / (maxPoint - minPoint)) * 100;

  const findNearestIndex = (value: number) => {
    let nearestIndex = 0;
    let nearestDistance = Infinity;
    planPrices.forEach((planPrice, index) => {
      const distance = Math.abs(planPrice - value);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });
    return nearestIndex;
  };

  const handlePriceDrag = (value: number) => {
    setDragPrice(value);
  };

  const handlePriceCommit = (value: number) => {
    if (apiPlans) {
      setSelectedIndex(findNearestIndex(value));
    } else {
      setSelectedIndex(
        Math.round((value - MIN_PRICE) / 50),
      );
    }
    setDragPrice(null);
  };

  const handleStepClick = (index: number) => {
    setSelectedIndex(index);
    setDragPrice(null);
  };

  const specsList = [
    {
      title: "Dedicated CPU",
      value: currentSpecs.cpu,
      icon: GoCpu,
    },
    {
      title: "Dedicated RAM",
      value: currentSpecs.ram,
      icon: PiMemoryLight,
    },
    {
      title: "SSD Storage",
      value: currentSpecs.storage,
      icon: RiHardDrive3Line,
    },
    {
      title: "Bandwidth",
      value: currentSpecs.bandwidth,
      icon: FaWifi,
    },
  ];

  return (
    <section className="w-full py-10 sm:py-12 md:py-14 lg:py-16">
      <Container className="my-0">
        <div className="text-center max-w-3xl mx-auto mb-6 md:mb-8">
          <SectionHeading className="mb-4">
            Secure & Reliable BDIX VPS
            Hosting Plans
          </SectionHeading>
          <div className="flex justify-center">
            <Tab activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch w-full max-w-5xl mx-auto">
          <div className="lg:col-span-6 flex flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border border-border bg-white shadow-[0_12px_40px_rgba(27,52,111,0.08)] dark:bg-background-secondary dark:shadow-black/20">
            <div className="relative overflow-hidden bg-linear-to-br from-[#eef3ff] via-[#e7edff] to-[#dce6ff] px-5 py-4 sm:px-7 sm:py-5 dark:from-[#10152f] dark:via-[#111b46] dark:to-[#192c70]">
              <div className="pointer-events-none absolute -right-10 -top-14 size-36 rounded-full border-[20px] border-white/35 dark:border-white/5" />
              <div className="pointer-events-none absolute -right-1 -top-5 size-20 rounded-full border border-primary/10 dark:border-white/10" />
              <span className="relative text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-white">
                {currentSpecs.label}
              </span>
            </div>

            <div className="space-y-5 sm:space-y-6 px-5 py-5 sm:px-7 sm:py-6">
              <div className="text-center">
                <div className="inline-flex items-baseline gap-1.5 font-extrabold tracking-tight text-primary dark:text-blue-200">
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight transition-all tabular-nums">
                    {formatCleanNumber(
                      currentPlan
                        ? activeTab === "yearly"
                          ? currentPlan.yearly_price
                          : currentPlan.monthly_price
                        : activeTab === "yearly"
                          ? price * 10
                          : price,
                    )}{" "}
                    TK
                  </span>
                  <span className="text-xs font-semibold text-slate-600 sm:text-sm dark:text-blue-100/80">
                    {activeTab === "yearly" ? "/yr" : "/mo"}
                  </span>
                </div>
              </div>

              <div className="relative w-full flex items-center h-10">
                <div className="absolute inset-x-0 h-4 sm:h-5 bg-primary/10 rounded-full overflow-hidden pointer-events-none shadow-[0_0_12px_rgba(200,205,255,0.8)] border border-border">
                  <div
                    className="h-full bg-gradient-to-r from-[#99B0F4] via-[#99B0F4] to-[#0727C1] rounded-full will-change-[width]"
                    style={{
                      width: `${percentage}%`,
                      transition: dragPrice === null ? "width 300ms ease" : "none",
                    }}
                  />
                </div>

                {apiPlans &&
                  planPrices.map((planPrice, index) => (
                    <button
                      key={apiPlans[index].id}
                      type="button"
                      aria-label={`Select ${apiPlans[index].name}`}
                      onClick={() => handleStepClick(index)}
                      className="absolute z-10 h-6 w-6 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full"
                      style={{
                        left:
                          maxPoint === minPoint
                            ? "100%"
                            : `${((planPrice - minPoint) / (maxPoint - minPoint)) * 100}%`,
                        top: "50%",
                      }}
                    >
                      <span
                        className={`absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white transition-colors ${
                          index === clampedIndex ? "bg-primary" : "bg-white/70"
                        }`}
                      />
                    </button>
                  ))}

                <div className="absolute left-[18%] w-[5px] h-16 bg-primary rounded-full z-10 pointer-events-none" />

                <div
                  className="absolute z-20 flex flex-col items-center pointer-events-none"
                  style={{
                    left: `${percentage}%`,
                    transform: "translateX(-50%)",
                    transition: dragPrice === null ? "left 300ms ease" : "none",
                  }}
                >
                  <div className="w-[5px] h-14 bg-primary absolute top-1/2 -translate-y-1/2 rounded-full" />

                  <div className="relative z-10 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-background border border-border flex items-center justify-center p-1.5">
                    <Image src={smallLogo} alt="Top Slider Handle Logo" width={24} height={24} className="w-full h-full object-contain pointer-events-none" />
                  </div>
                </div>

                <input
                  type="range"
                  min={MIN_PRICE}
                  max={MAX_PRICE}
                  step={1}
                  value={displayPrice}
                  onMouseDown={() => {}}
                  onChange={(e) => handlePriceDrag(Number(e.target.value))}
                  onPointerUp={(e) =>
                    handlePriceCommit(Number((e.target as HTMLInputElement).value))
                  }
                  onKeyUp={(e) =>
                    handlePriceCommit(Number((e.target as HTMLInputElement).value))
                  }
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-30 border-4 border-border touch-none"
                  aria-label="Select VPS Plan Price (Top Slider)"
                />
              </div>

              <div className="relative text-sm sm:text-base lg:text-lg font-bold text-primary dark:text-foreground-secondary px-1">
                <span>Basic</span>
              </div>

              <div className="relative w-full flex items-center h-10">
                <div className="absolute inset-x-0 h-4 sm:h-5 bg-primary/10 rounded-full overflow-hidden shadow-[0_0_12px_rgba(200,205,255,0.8)] border border-border pointer-events-none">
                  <div
                    className="h-full bg-linear-to-r from-[#99B0F4] via-[#99B0F4] to-[#0727C1] rounded-full will-change-[width]"
                    style={{
                      width: `${percentage}%`,
                      transition: dragPrice === null ? "width 300ms ease" : "none",
                    }}
                  />
                </div>

                {apiPlans &&
                  planPrices.map((planPrice, index) => (
                    <button
                      key={apiPlans[index].id}
                      type="button"
                      aria-label={`Select ${apiPlans[index].name}`}
                      onClick={() => handleStepClick(index)}
                      className="absolute z-10 h-6 w-6 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full"
                      style={{
                        left:
                          maxPoint === minPoint
                            ? "100%"
                            : `${((planPrice - minPoint) / (maxPoint - minPoint)) * 100}%`,
                        top: "50%",
                      }}
                    >
                      <span
                        className={`absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white transition-colors ${
                          index === clampedIndex ? "bg-primary" : "bg-white/70"
                        }`}
                      />
                    </button>
                  ))}

                <div
                  className="absolute z-20 flex flex-col items-center pointer-events-none"
                  style={{
                    left: `${percentage}%`,
                    transform: "translateX(-50%)",
                    transition: dragPrice === null ? "left 300ms ease" : "none",
                  }}
                >
                  <div className="w-[5px] h-8 bg-primary absolute top-1/2 -translate-y-1/2 rounded-full" />

                  <div className="relative z-10 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-background border border-border flex items-center justify-center p-1.5">
                    <Image
                      src={smallLogo}
                      alt="Bottom Slider Handle Logo"
                      width={24}
                      height={24}
                      className="w-full h-full object-contain pointer-events-none"
                    />
                  </div>
                </div>

                <input
                  type="range"
                  min={MIN_PRICE}
                  max={MAX_PRICE}
                  step={1}
                  value={displayPrice}
                  onChange={(e) => handlePriceDrag(Number(e.target.value))}
                  onPointerUp={(e) =>
                    handlePriceCommit(Number((e.target as HTMLInputElement).value))
                  }
                  onKeyUp={(e) =>
                    handlePriceCommit(Number((e.target as HTMLInputElement).value))
                  }
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-30 touch-none"
                  aria-label="Select VPS Plan Price (Bottom Slider)"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              {specsList.map((spec, index) => {
                const Icon = spec.icon;
                return (
                  <div
                    key={index}
                    className="relative flex min-h-[140px] sm:min-h-[160px] flex-col justify-between overflow-hidden rounded-2xl border border-border bg-white p-4 sm:p-5 shadow-[0_12px_40px_rgba(27,52,111,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_20px_50px_rgba(27,52,111,0.14)] dark:bg-background-secondary dark:shadow-black/20"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-9 h-9 sm:w-11 sm:h-11 bg-white dark:bg-background-secondary rounded-full flex items-center justify-center dark:shadow-none shadow-[0_0_12px_rgba(200,205,255,0.8)] dark:text-[#788DFF]">
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>

                      <div>
                        <Image
                          src={curve.src}
                          alt="Description"
                          width={64}
                          height={64}
                          className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 object-contain block dark:hidden"
                        />
                        <Image
                          src={curvedark.src}
                          alt="Description"
                          width={64}
                          height={64}
                          className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 object-contain hidden dark:block"
                        />
                      </div>
                    </div>

                    <div className="space-y-0.5 z-10">
                      <h3 className="text-sm sm:text-base font-bold text-primary dark:text-foreground-secondary urbanist">{spec.title}</h3>
                      <p className="text-xs sm:text-sm font-semibold text-black/50 dark:text-foreground-secondary">{spec.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="w-full flex lg:justify-center">
              <Button
                variant="primary"
                size="md"
                className="w-full sm:w-auto min-w-[160px] rounded-lg shadow-sm transition-all"
              >
                Deploy VPS
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
