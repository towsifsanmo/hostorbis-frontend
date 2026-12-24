"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaChevronDown, FaStar, FaChevronRight, FaChevronLeft } from "react-icons/fa";
import { MdMenu, MdClose } from "react-icons/md";
import { FiArrowRight } from "react-icons/fi";

import Button from "@/components/shared/Button";
import Logo from "../logo";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";

import nav from "@/assets/navigation/nav.png";
import dom1 from "@/assets/navigation/domain1.png";
import dom2 from "@/assets/navigation/domain2.png";
import hosting from "@/assets/navigation/hosting.png";
import { usePathname } from "next/navigation";

type DropdownKey = "Domain" | "Hosting" | "Server" | "Agency";

interface SubMenuItem {
  href: string;
  title: string;
  subtitle: string;
  image: any;
}

const navItems = [
  { text: "Domain", href: "#", dropdown: true },
  { text: "Hosting", href: "#", dropdown: true },
  { text: "Server", href: "#", dropdown: true },
  { text: "Agency", href: "#", dropdown: true },
  { text: "Blogs", href: "/blogs", dropdown: false },
  { text: "About", href: "/about", dropdown: false },
  { text: "Contact", href: "/contact", dropdown: false },
];

const promoContent: Record<DropdownKey, { title: string; subtitle: string }> = {
  Domain: {
    title: "Find Your Ideal Domain",
    subtitle: "Register global TLDs & official .BD domains with fast DNS setup.",
  },
  Hosting: {
    title: "Ultra-Fast BDIX Speed",
    subtitle: "Low latency hosting powered by local BDIX connectivity.",
  },
  Server: {
    title: "High Performance VPS",
    subtitle: "Pure NVMe SSD with 99.9% guaranteed uptime.",
  },
  Agency: {
    title: "Agency Growth Program",
    subtitle: "Dedicated client management & wholesale pricing.",
  },
};

const dropdownContent: Record<DropdownKey, SubMenuItem[]> = {
  Domain: [
    {
      href: "/domain-registration",
      title: "Domain Registration",
      subtitle: "Search and register top-level domains (.com, .net, .org)",
      image: dom1,
    },
    {
      href: "/dot-bd-domain",
      title: "Dot BD Domain",
      subtitle: "Official Bangladeshi domains (.com.bd, .org.bd, .bd)",
      image: dom2,
    },
  ],
  Hosting: [
    {
      href: "/bdix-hosting",
      title: "BDIX Shared Hosting",
      subtitle: "Blazing fast local speed for websites",
      image: hosting,
    },
    {
      href: "/wordpress-hosting",
      title: "WordPress Hosting",
      subtitle: "Optimized speed, security & staging",
      image: hosting,
    },
    {
      href: "/corporate-hosting",
      title: "Corporate Web Hosting",
      subtitle: "Enterprise power, security & control",
      image: hosting,
    },
    {
      href: "/woocommerce",
      title: "WooCommerce Hosting",
      subtitle: "High performance e-commerce online stores",
      image: hosting,
    },
    {
      href: "/student-hosting",
      title: "Student Hosting",
      subtitle: "Affordable & reliable hosting for students",
      image: hosting,
    },
    {
      href: "/cpanel",
      title: "cPanel Web Hosting",
      subtitle: "Industry-standard cPanel control dashboard",
      image: hosting,
    },
    {
      href: "/site-builder",
      title: "Website Builder",
      subtitle: "Create beautiful websites fast & easy",
      image: hosting,
    },
  ],
  Server: [
    {
      href: "/bdix-vps",
      title: "BDIX VPS Server",
      subtitle: "Full root access & dedicated compute power",
      image: hosting,
    },
    {
      href: "/bdix-reseller",
      title: "BDIX Reseller Hosting",
      subtitle: "Multi-client hosting infrastructure",
      image: hosting,
    },
  ],
  Agency: [
    {
      href: "/agency",
      title: "Agency Solutions",
      subtitle: "Scale your client projects & management",
      image: dom1,
    },
    {
      href: "/agency-second",
      title: "Agency Enterprise",
      subtitle: "Dedicated account manager & bulk pricing",
      image: dom2,
    },
  ],
};

export default function Navbar() {
  const pathname = usePathname();
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [renderedItem, setRenderedItem] = useState<DropdownKey | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState<boolean>(false);
  const [activeMobileCategory, setActiveMobileCategory] = useState<DropdownKey | null>(null);

  const [highlightStyle, setHighlightStyle] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    opacity: number;
    hasTransition: boolean;
  }>({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    opacity: 0,
    hasTransition: false,
  });

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navUlRef = useRef<HTMLUListElement | null>(null);
  const itemRefs = useRef<{ [key: string]: HTMLAnchorElement | null }>({});
  const hasActiveHoverRef = useRef<boolean>(false);

  const updateHighlight = (itemText: string) => {
    const itemEl = itemRefs.current[itemText];
    const containerEl = navUlRef.current;
    if (!itemEl || !containerEl) return;

    const itemRect = itemEl.getBoundingClientRect();
    const containerRect = containerEl.getBoundingClientRect();

    const isTransitioning = hasActiveHoverRef.current;
    hasActiveHoverRef.current = true;

    setHighlightStyle({
      left: itemRect.left - containerRect.left,
      top: itemRect.top - containerRect.top,
      width: itemRect.width,
      height: itemRect.height,
      opacity: 1,
      hasTransition: isTransitioning,
    });
  };

  const handleMouseEnter = (itemText: string, hasDropdown: boolean) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    setHoveredNav(itemText);
    updateHighlight(itemText);

    if (hasDropdown && itemText in dropdownContent) {
      setActiveItem(itemText);
      setRenderedItem(itemText as DropdownKey);
    } else {
      setActiveItem(null);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (!hoveredNav) return;
    const handleResize = () => {
      updateHighlight(hoveredNav);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [hoveredNav]);

  const handleMouseLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      setActiveItem(null);
      setHoveredNav(null);
      hasActiveHoverRef.current = false;
      setHighlightStyle((prev) => ({
        ...prev,
        opacity: 0,
        hasTransition: false,
      }));
    }, 220);
  };

  const handleDropdownMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const handleDropdownItemClick = () => {
    setActiveItem(null);
    setRenderedItem(null);
    setHoveredNav(null);
    hasActiveHoverRef.current = false;
    setHighlightStyle((prev) => ({
      ...prev,
      opacity: 0,
      hasTransition: false,
    }));
  };

  const handleMobileCategorySelect = (category: string) => {
    if (category in dropdownContent) {
      setActiveMobileCategory(category as DropdownKey);
    }
  };

  const handleMobileBack = () => {
    setActiveMobileCategory(null);
  };

  const isDropdownOpen = Boolean(activeItem && activeItem in dropdownContent);

  return (
    <nav data-dropdown-open={isDropdownOpen ? "true" : undefined}>
      <div className="relative hidden lg:block w-full max-w-7xl mx-auto" onMouseLeave={handleMouseLeave}>
        <div className="max-w-[1060px] mx-auto">
          <ul ref={navUlRef} className="relative flex items-center justify-around">
            <div
              className={`absolute top-0 left-0 pointer-events-none rounded-sm bg-background-secondary ${
                highlightStyle.hasTransition
                  ? "transition-[transform,width,height,opacity] duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]"
                  : "transition-opacity duration-300 ease-out"
              }`}
              style={{
                transform: `translate3d(${highlightStyle.left}px, ${highlightStyle.top}px, 0)`,
                width: `${highlightStyle.width}px`,
                height: `${highlightStyle.height}px`,
                opacity: highlightStyle.opacity,
              }}
              aria-hidden="true"
            />

            {navItems.map((item) => {
              const isHovered = hoveredNav === item.text;
              const isDropdownActive = activeItem === item.text;
              return (
                <li key={item.text} onMouseEnter={() => handleMouseEnter(item.text, item.dropdown)} onMouseLeave={handleMouseLeave}>
                  <Link
                    ref={(el) => {
                      itemRefs.current[item.text] = el;
                    }}
                    href={item.href}
                    onClick={(e) => {
                      if (item.dropdown) {
                        e.preventDefault();
                      }
                    }}
                    className={`relative z-10 flex items-center gap-2 font-bold px-4 py-4 rounded-sm transition-colors duration-300 ease-out ${
                      isHovered || isDropdownActive ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {item.text}
                    {item.dropdown && <FaChevronDown className={`transition-transform duration-300 ${isDropdownActive ? "rotate-180 text-primary" : ""}`} />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div
          className={`absolute left-20 top-full z-50 w-[90%] transition-all duration-500 ease-in-out transform origin-top ${
            isDropdownOpen
              ? "opacity-100 translate-y-0 scale-y-100 pointer-events-auto visible"
              : "opacity-0 -translate-y-2 scale-y-95 pointer-events-none invisible"
          }`}
          onMouseEnter={handleDropdownMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className={`grid transition-all duration-500 ease-in-out origin-top ${isDropdownOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
            <div className="overflow-hidden">
              <div className="bg-background-secondary border border-border rounded-xl shadow-lg">
                <div className="px-6 py-10 pb-18">
                  <div className="flex gap-4 items-start">
                    <div className="flex-1">
                      <ul className="grid grid-cols-2 gap-4">
                        {renderedItem &&
                          dropdownContent[renderedItem]?.map((item) => (
                            <li className="border border-border rounded-md" key={item.href}>
                              <Link
                                href={item.href}
                                onClick={handleDropdownItemClick}
                                className="block rounded-md bg-background/40 px-3 py-2 transition-colors hover:bg-background"
                              >
                                <div className="flex justify-between items-center">
                                  <div className="flex items-center gap-2">
                                    <Image alt="links" className="w-12 h-12" src={item.image} />

                                    <div>
                                      <h4 className="font-semibold text-sm">{item.title}</h4>

                                      {item.subtitle && <p className="text-xs text-foreground-secondary">{item.subtitle}</p>}
                                    </div>
                                  </div>

                                  <FiArrowRight className="text-2xl" />
                                </div>
                              </Link>
                            </li>
                          ))}
                      </ul>
                    </div>
                    <div>
                      {renderedItem && (
                        <div className="block relative">
                          <Image alt="promo banner" src={nav} className="w-64 rounded-t-md object-cover" />
                          <div className="bg-primary absolute -bottom-10 w-full p-4 text-white rounded-b-md">
                            <h4 className="text-sm font-semibold">{promoContent[renderedItem]?.title || "HostOrbis Cloud"}</h4>
                            <p className="text-xs">{promoContent[renderedItem]?.subtitle || "Fast, secure and reliable web hosting solutions."}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:hidden relative flex items-center justify-between p-3">
        <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                shape="rounded"
                aria-label={isMobileOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
                className="z-50 p-1 hover:bg-background-secondary transition-colors"
              >
                {isMobileOpen ? <MdClose size={25} /> : <MdMenu size={25} />}
              </Button>
            }
          ></SheetTrigger>

          <SheetContent
            side="custom"
            showCloseButton={false}
            className="inset-0 w-full h-full p-0 overflow-hidden bg-background transform-gpu transition-all duration-300 ease-out data-starting-style:translate-x-full data-ending-style:translate-x-full sm:fixed sm:top-[58px] sm:left-3 sm:right-auto sm:bottom-auto sm:w-[380px] sm:max-w-[calc(100vw-24px)] sm:h-[490px] sm:max-h-[calc(100vh-75px)] sm:rounded-2xl sm:rounded-t-none sm:border sm:border-border sm:border-t-none sm:duration-200 sm:data-starting-style:translate-x-0 sm:data-starting-style:-translate-y-2 sm:data-starting-style:opacity-0 sm:data-ending-style:translate-x-0 sm:data-ending-style:-translate-y-2 sm:data-ending-style:opacity-0"
          >
            <div className="p-4 flex items-center justify-between border-b border-border sm:hidden">
              <Logo className="w-[100px] h-[22px]" />
              <SheetClose className="p-1 rounded-md">
                <MdClose size={22} />
              </SheetClose>
            </div>

            <div className="relative w-full h-[calc(100vh-65px)] sm:h-full overflow-x-hidden">
              <div
                className={`absolute inset-0 w-full p-5 flex flex-col justify-between transition-transform duration-300 ease-in-out overflow-y-auto ${
                  activeMobileCategory ? "-translate-x-full" : "translate-x-0"
                }`}
              >
                <div>
                  <ul className="divide-y divide-border">
                    {navItems.map((item) => (
                      <li key={item.text} className="py-3.5">
                        {item.dropdown ? (
                          <Button
                            variant="ghost"
                            onClick={() => handleMobileCategorySelect(item.text)}
                            className="w-full flex items-center justify-between text-left font-semibold text-lg text-foreground p-0 h-auto hover:bg-transparent"
                          >
                            <span>
                              {item.text}{" "}
                              <span className="text-foreground-secondary font-normal text-sm">({dropdownContent[item.text as DropdownKey]?.length || 0})</span>
                            </span>
                            <FaChevronRight className="text-xs text-foreground-secondary" />
                          </Button>
                        ) : (
                          <Link href={item.href} onClick={() => setIsMobileOpen(false)} className="block font-semibold text-lg text-foreground">
                            {item.text}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* <div className="pt-6 border-t border-border space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" className="w-full">
                      My Account
                    </Button>
                    <Button className="w-full">Cart</Button>
                  </div>
                </div> */}
              </div>

              <div
                className={`absolute inset-0 w-full p-5 overflow-y-auto transition-transform duration-300 ease-in-out ${
                  activeMobileCategory ? "translate-x-0" : "translate-x-full"
                }`}
              >
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleMobileBack}
                  className="flex items-center gap-2 font-semibold text-sm text-foreground mb-6 hover:text-primary transition-colors p-0 h-auto hover:bg-transparent"
                >
                  <FaChevronLeft className="text-xs" />
                  <span>{activeMobileCategory}</span>
                </Button>

                <h3 className="font-bold text-lg mb-4">{activeMobileCategory}</h3>

                <div className="space-y-3">
                  {activeMobileCategory &&
                    dropdownContent[activeMobileCategory]?.map((subItem) => (
                      <Link
                        key={subItem.title}
                        href={subItem.href}
                        onClick={() => {
                          setIsMobileOpen(false);
                          setActiveMobileCategory(null);
                        }}
                        className="flex items-center justify-between p-3.5 rounded-lg border border-border bg-background-secondary/50 hover:bg-background-secondary transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <Image src={subItem.image} alt={subItem.title} className="w-10 h-10 object-contain" />
                          <div>
                            <h4 className="font-semibold text-sm">{subItem.title}</h4>
                            <p className="text-xs text-foreground-secondary">{subItem.subtitle}</p>
                          </div>
                        </div>
                        <FaChevronRight className="text-xs text-foreground-secondary flex-shrink-0" />
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>

        <div className="absolute left-1/2 -translate-x-1/2">
          <Logo className="w-[90px] h-[20px] sm:w-[110px] sm:h-[22px] md:w-[120px] md:h-[24px]" />
        </div>

        <div>
          <Button size="sm" href="/signin">
            Login
          </Button>
        </div>
      </div>

      <div className="border-b lg:hidden flex border-border justify-center items-center py-2">
        <div className="flex items-center justify-center gap-1 flex-wrap text-xs sm:text-sm md:text-base">
          Excellent{" "}
          <span className="flex gap-0.5">
            <FaStar className="text-primary" />
            <FaStar className="text-primary" />
            <FaStar className="text-primary" />
            <FaStar className="text-primary" />
            <span className="inline-flex" style={{ color: "#d1d5db" }}>
              <FaStar style={{ fill: "url(#starGradient)" }} />
            </span>
            <svg width="0" height="0">
              <defs>
                <linearGradient id="starGradient">
                  <stop offset="35%" stopColor="#1355f4" />
                  <stop offset="55%" stopColor="#8b95ff" />
                  <stop offset="85%" stopColor="#d1d5db" />
                </linearGradient>
              </defs>
            </svg>
          </span>{" "}
          200+reviews on
          <Image alt="logo" src={"/logo.png"} width={70} height={20} />
        </div>
      </div>
    </nav>
  );
}
