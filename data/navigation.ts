export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about", children: [
    { label: "About School", href: "/about" },
    { label: "Vision & Mission", href: "/about/vision-mission" },
    { label: "Chairman's Message", href: "/about/principal-message" },
    // { label: "Management", href: "/about/management" },

    { label: "Achievements", href: "/about/achievements" }
  ]},
  { label: "Academics", href: "/academics", children: [

    // { label: "Teaching Methodology", href: "/academics/teaching-methodology" },
    // { label: "Examination System", href: "/academics/examination-system" },
    // { label: "Academic Calendar", href: "/academics/academic-calendar" }
  ]},
  { label: "Staff", href: "/staff", children: [
    { label: "Principal", href: "/staff/principal" },
    { label: "Teaching Staff", href: "/staff/teaching-staff" },
    // { label: "Administrative Staff", href: "/staff/administrative-staff" }
  ]},
  { label: "Facilities", href: "/facilities" },
  { label: "Admission", href: "/admission", children: [
    // { label: "Admission Process", href: "/admission/admission-process" },
    // { label: "Fee Structure", href: "/admission/fee-structure" },
    // { label: "Enquiry Form", href: "/admission/enquiry" }
  ]},
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" }
];
