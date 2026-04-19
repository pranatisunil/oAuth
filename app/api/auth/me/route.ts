import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
    const cookieStore = await cookies();
    const token = cookieStore.get("github_access_token")?.value;

    if (!token) {
        return NextResponse.json({ error: "Not signed in" }, { status: 401 });
    }

    const response = await fetch("https://api.github.com/user", {
        headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/vnd.github+json",
            "User-Agent": "cs391-oauth-app",
        },
    });

    if (!response.ok) {
        const text = await response.text();
        return NextResponse.json(
            { error: "Failed to fetch user", details: text },
            { status: response.status }
        );
    }

    const user = await response.json();

    return NextResponse.json({
        login: user.login,
        name: user.name,
        avatar_url: user.avatar_url,
        html_url: user.html_url,
    });
}