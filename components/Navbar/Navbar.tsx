
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import {
  ChevronDown,
  Menu,
  X,
  Phone,
  PhoneCall,
  GraduationCap,
} from "lucide-react";

import { navigation } from "@/data/navigation";
import { school } from "@/data/school";

import "./Navbar.css";

export default function Navbar() {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const navRef = useRef<HTMLElement>(null);

  // Header scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [pathname]);

  // Close menu on outside click and Escape key
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        navRef.current &&
        !navRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
        setExpanded(null);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setExpanded(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const toggleDropdown = (label: string) => {
    setExpanded((current) => (current === label ? null : label));
  };

  const closeMenu = () => {
    setOpen(false);
    setExpanded(null);
  };

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const phoneNumber = String(school.phone || "").replace(
    /[^0-9+]/g,
    ""
  );

  return (
    <header
      ref={navRef}
      className={`site-header ${scrolled ? "header-scrolled" : ""}`}
    >
      {/* TOP BAR */}
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-welcome">
            <span className="topbar-icon">
              <GraduationCap size={17} />
            </span>

            <span>
              Welcome to <strong>{school.name}</strong>
            </span>
          </div>

          <div className="topbar-contact">
            <span className="topbar-contact-label">
              Contact Us:
            </span>

            <a
              href={`tel:${phoneNumber}`}
              className="topbar-phone"
            >
              <span className="topbar-phone-icon">
                <Phone size={14} />
              </span>

              {school.phone}
            </a>
          </div>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <div className="navbar-main">
        <div className="container nav-inner">

          {/* LOGO */}
          <Link
            href="/"
            className="brand"
            onClick={closeMenu}
            aria-label="Go to homepage"
          >
            <Image
              src="/images/logo/nam.webp"
              alt="DD Public School Logo"
              width={400}
              height={120}
              priority
              className="brand-logo-image"
            />
          </Link>

          {/* DESKTOP / MOBILE NAVIGATION */}
          <nav
            className={`main-nav ${open ? "nav-open" : ""}`}
            aria-label="Main navigation"
          >
            {/* MOBILE DRAWER HEADING */}
            <div className="mobile-nav-heading">
              <div>
                <span className="mobile-heading-small">
                  EXPLORE
                </span>

                <h3>DD Public School</h3>
              </div>

              {/* ONLY ONE CLOSE BUTTON */}
              <button
                type="button"
                className="mobile-close-button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
              >
                <X size={25} />
              </button>
            </div>

            {/* NAVIGATION LINKS */}
            <div className="nav-menu">
              {navigation.map((item) => {
                const hasChildren =
                  Boolean(item.children && item.children.length > 0);

                const itemActive =
                  isActive(item.href) ||
                  Boolean(
                    item.children?.some((child) =>
                      isActive(child.href)
                    )
                  );

                const isExpanded = expanded === item.label;

                return (
                  <div
                    key={item.label}
                    className={`nav-item ${
                      itemActive ? "nav-item-active" : ""
                    } ${
                      isExpanded ? "nav-item-expanded" : ""
                    }`}
                    onMouseEnter={() => {
                      if (
                        window.innerWidth > 1050 &&
                        hasChildren
                      ) {
                        setExpanded(item.label);
                      }
                    }}
                    onMouseLeave={() => {
                      if (window.innerWidth > 1050) {
                        setExpanded(null);
                      }
                    }}
                  >
                    <div className="nav-link-row">
                      <Link
                        href={item.href}
                        className="nav-link"
                        onClick={closeMenu}
                      >
                        {item.label}
                      </Link>

                      {hasChildren && (
                        <button
                          type="button"
                          className={`dropdown-toggle ${
                            isExpanded ? "rotate-arrow" : ""
                          }`}
                          onClick={() =>
                            toggleDropdown(item.label)
                          }
                          aria-label={`Toggle ${item.label} submenu`}
                          aria-expanded={isExpanded}
                        >
                          <ChevronDown size={17} />
                        </button>
                      )}
                    </div>

                    {/* DROPDOWN */}
                    {hasChildren && (
                      <div className="dropdown">
                        <div className="dropdown-content">
                          {item.children?.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className={`dropdown-link ${
                                isActive(child.href)
                                  ? "dropdown-link-active"
                                  : ""
                              }`}
                              onClick={closeMenu}
                            >
                              <span className="dropdown-line" />

                              <span className="dropdown-link-text">
                                {child.label}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* MOBILE CONTACT */}
            <div className="mobile-nav-contact">
              <span className="mobile-contact-title">
                Have any questions?
              </span>

              <a
                href={`tel:${phoneNumber}`}
                className="mobile-contact-phone"
              >
                <PhoneCall size={17} />
                Call: {school.phone}
              </a>

              <Link
                href="/contact"
                className="mobile-contact-link"
                onClick={closeMenu}
              >
                Contact Us
              </Link>
            </div>
          </nav>

          {/* MOBILE CALL BUTTON */}
          <a
            href={`tel:${phoneNumber}`}
            className="mobile-call-button"
            aria-label="Call school"
          >
            <PhoneCall size={21} />
          </a>

          {/* HEADER MENU BUTTON
              Hidden when drawer is open.
              The drawer has its own close button. */}
          <button
            type="button"
            className={`mobile-toggle ${
              open ? "active" : ""
            }`}
            onClick={() => setOpen((current) => !current)}
            aria-label="Open navigation menu"
            aria-expanded={open}
          >
            <Menu size={26} />
          </button>
        </div>
      </div>

      {/* MOBILE OVERLAY */}
      <button
        type="button"
        className={`nav-overlay ${
          open ? "nav-overlay-active" : ""
        }`}
        onClick={closeMenu}
        aria-label="Close navigation overlay"
        tabIndex={open ? 0 : -1}
        aria-hidden={!open}
      />
    </header>
  );
}
