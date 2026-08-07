import { NextResponse } from "next/server";

export const revalidate = 3600;

export async function GET() {
  try {
    const response = await fetch("https://api.github.com/users/ironbat106", {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "aryan-portfolio",
      },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return NextResponse.json({ ok: false }, { status: 200 });
    }

    const profile = await response.json();
    return NextResponse.json({
      ok: true,
      publicRepos: profile.public_repos,
      followers: profile.followers,
      following: profile.following,
      updatedAt: profile.updated_at,
    });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
