import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    const code = request.nextUrl.searchParams.get("code");

    if (!code) {
        return NextResponse.json({ error: "No code provided" }, { status: 400 });
    }

    const clientId = process.env.GITHUB_CLIENT_ID;
    const clientSecret = process.env.GITHUB_CLIENT_SECRET;

    if (!clientId || !clientSecret) {
        return NextResponse.json(
            { error: "Missing GitHub credentials" },
            { status: 500 }
        );
    }

    const tokenResponse = await fetch("https://github.com/login/oauth/access_token", {
        method: "POST",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            client_id: clientId,
            client_secret: clientSecret,
            code,
        }),
        cache: "no-store",
    });

    const tokenData = await tokenResponse.json();

    if (!tokenData.access_token) {
        return NextResponse.json(
            { error: "Failed to get access token", details: tokenData },
            { status: 400 }
        );
    }

    const response = NextResponse.redirect(new URL("/profile", request.url));

    response.cookies.set("github_access_token", tokenData.access_token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60,
    });

    return response;
}