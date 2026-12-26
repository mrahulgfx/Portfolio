import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  redirects: async () => [
    // The résumé is the PDF; temporary so a future replacement isn't cached by browsers.
    { source: "/resume", destination: "/Rahul_Mishra_Software_Engineer.pdf", permanent: false },
    { source: "/resume.html", destination: "/Rahul_Mishra_Software_Engineer.pdf", permanent: false },
    // Old direct link to the previous résumé, still in earlier job applications.
    { source: "/Rahul_Mishra_Full_Stack_Developer.pdf", destination: "/Rahul_Mishra_Software_Engineer.pdf", permanent: false },
    // WorkTrack was built and renamed Hourweft.
    { source: "/projects/worktrack", destination: "/projects/hourweft", permanent: true },
  ],
};

export default nextConfig;
