
const Icon = ({ name, className = "h-6 w-6" }) => {
  const common = {
    fill: "none",
    stroke: "currentColor", 
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 2.5, 
    viewBox: "0 0 24 24",
    className,
  };

  const icons = {
    search: <path d="m21 21-4.3-4.3M10.8 18a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4Z" />,
    users: <path d="M16 19c0-2.2-1.8-4-4-4s-4 1.8-4 4M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm6 7c0-1.7-1.1-3.1-2.7-3.7M6 18c0-1.7 1.1-3.1 2.7-3.7" />,
    building: <path d="M4 21h16M6 21V5c0-1.1.9-2 2-2h8c1.1 0 2 2 2 2v16M8 7h2v2H8V7Zm0 4h2v2H8v-2Zm0 4h2v2H8v-2Zm6-8h2v2h-2V7Zm0 4h2v2h-2v-2Zm0 4h2v2h-2v-2Z" />,
    chevronRight: <path d="m9 18 6-6-6-6" />,
    mail: <path d="M4 4h16v16H4V4Zm0 0 8 5 8-5M4 20V4l8 5 8-5v16H4Z" />,
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
    info: <g><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></g>,
    people: <g><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></g>,
    bulb: <g><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A5.5 5.5 0 0 0 12.5 2.5c-3 0-5.5 2.5-5.5 5.5 0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5" /><path d="M9 18h6" /><path d="M10 22h4" /></g>,
    "warning-triangle": <path d="M12 9v4m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3Z" />,
    "message-circle": <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />,
    alert: <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />,
    chat: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
    ban: <path d="M5 5l14 14M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />,
    skull: <path d="M8 16v-1a4 4 0 0 1 8 0v1l-2 2v2h-4v-2l-2-2Zm2-2h.01M14 14h.01" />,
    drop: <path d="M12 3s5 5.1 5 9a5 5 0 0 1-10 0c0-3.9 5-9 5-9Z" />,
    card: <path d="M4 7h16v10H4V7Zm0 3h16" />,
    warning: <path d="M12 9v4m0 4h.01M10.3 4.6 2.7 18a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 4.6a2 2 0 0 0-3.4 0Z" />,
    monitor: <path d="M21 16V4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h7v3H9v2h6v-2h-3v-3h7a2 2 0 0 0 2-2zM5 4h14v10H5V4z" />,
    phone: <path d="M5 2h14a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm0 2v14h14V4H5zm7 16a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />,
    controller: <path d="M6 12h4M8 10v4M15 11h.01M18 13h.01M18 4H6a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h12a4 4 0 0 0 4-4V8a4 4 0 0 0-4-4z" />,
    switch: <path d="M4 6h16M4 18h16M4 6v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z" />,
    more: <path d="M12 12h.01M19 12h.01M5 12h.01" />
  };

  return <svg {...common}>{icons[name] || icons.info}</svg>;
};
export default Icon;