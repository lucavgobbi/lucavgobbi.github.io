export const site: {
  name: string;
  description: string;
  social: { label: string; url: string; me?: boolean }[];
} = {
  name: "Luca Gobbi",
  description: "I build software and write about what I learn along the way.",
  social: [
    { label: "GitHub", url: "https://github.com/lucavgobbi" },
    { label: "Buy me a coffee", url: "https://www.buymeacoffee.com/lucavgobbi", me: false },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/lucavgobbi/" },
  ],
};
