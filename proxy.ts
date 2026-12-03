import { NextResponse, type NextRequest } from "next/server";

// Every "Resume" link on the site points at /resume.pdf. This serves the resume made for the page the visitor came
// from (the home-path cookie set by RememberHome), so /revops visitors get the RevOps resume, and so on.
const RESUMES: Record<string, string> = {
  "/gtm": "GTM",
  "/intern": "Intern",
  "/founding": "Founding",
  "/engineering": "Engineering",
  "/revops": "RevOps",
  "/web": "Web",
};

export function proxy(request: NextRequest) {
  const v = RESUMES[request.cookies.get("home-path")?.value ?? ""];
  if (!v) return NextResponse.next();
  return NextResponse.rewrite(new URL(`/resume/Lucas_Xie_Resume_${v}.pdf`, request.url));
}

export const config = { matcher: "/resume.pdf" };
