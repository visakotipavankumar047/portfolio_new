import { createLucideIcon, Mail } from "lucide-react";

// Brand icons are no longer included in the installed Lucide release.
const Instagram = createLucideIcon("Instagram", [
    ["rect", { x: 2, y: 2, width: 20, height: 20, rx: 5, key: "frame" }],
    ["circle", { cx: 12, cy: 12, r: 4, key: "lens" }],
    ["circle", { cx: 18, cy: 6, r: 0.5, fill: "currentColor", key: "flash" }],
]);

const Linkedin = createLucideIcon("Linkedin", [
    ["rect", { x: 2, y: 2, width: 20, height: 20, rx: 2, key: "frame" }],
    ["path", { d: "M7 10v7M11 17v-7m0 3a3 3 0 0 1 6 0v4", key: "letters" }],
    ["circle", { cx: 7, cy: 7, r: 0.5, fill: "currentColor", key: "dot" }],
]);

export const socials = [
    {
        id: 1,
        name: "Instagram",
        username: "@its_me_pavankumar47",
        url: "https://www.instagram.com/its_me_pavankumar47/",
        icon: Instagram,
        color: "#E1306C",
        hoverColor: "#FF4FA3",
        external: true,
        ariaLabel: "Follow me on Instagram",
    },

    {
        id: 2,
        name: "LinkedIn",
        username: "Pavan Kumar Visakoti",
        url: "https://www.linkedin.com/in/pavan-kumar-visakoti-365bb3262/",
        icon: Linkedin,
        color: "#0A66C2",
        hoverColor: "#43D9E7",
        external: true,
        ariaLabel: "Connect with me on LinkedIn",
    },

    {
        id: 3,
        name: "Gmail",
        username: "pavankumarvisakoti047@gmail.com",
        url: "mailto:pavankumarvisakoti047@gmail.com",
        icon: Mail,
        color: "#EA4335",
        hoverColor: "#FF8C42",
        external: false,
        ariaLabel: "Send me an email",
    },
];
