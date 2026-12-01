import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  redirects: async () => [
    // The résumé is the PDF; temporary so a future replacement isn't cached by browsers.
    { source: "/resume", destination: "/Rahul_Mishra_Full_Stack_Developer.pdf", permanent: false },
    { source: "/resume.html", destination: "/Rahul_Mishra_Full_Stack_Developer.pdf", permanent: false },
    // WorkTrack was built and renamed Hourweft.
    { source: "/projects/worktrack", destination: "/projects/hourweft", permanent: true },
  ],
};

export default nextConfig;
