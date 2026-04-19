"use client";

import { useEffect, useState } from "react";

type GitHubUser = {
    login: string;
    name: string | null;
    avatar_url: string;
    html_url: string;
};

export default function ProfilePage() {
    const [user, setUser] = useState<GitHubUser | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/auth/me", {
            credentials: "include",
            cache: "no-store",
        })
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Not signed in");
                }
                return res.json();
            })
            .then((data) => {
                setUser(data);
            })
            .catch(() => {
                window.location.href = "/";
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <main style={{ padding: "40px" }}>Loading profile...</main>;
    }

    if (!user) {
        return null;
    }

    return (
        <main
            style={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontFamily: "Arial, sans-serif",
            }}
        >
            <div
                style={{
                    padding: "32px",
                    border: "1px solid #ccc",
                    borderRadius: "12px",
                    textAlign: "center",
                    minWidth: "320px",
                }}
            >
                <h1>Signed In Successfully</h1>

                <img
                    src={user.avatar_url}
                    alt="Profile"
                    width={100}
                    height={100}
                    style={{ borderRadius: "50%", marginTop: "16px" }}
                />

                <p><strong>Name:</strong> {user.name ?? "No name provided"}</p>
                <p><strong>Username:</strong> {user.login}</p>

                <p>
                    <a href={user.html_url} target="_blank" rel="noreferrer">
                        View GitHub Profile
                    </a>
                </p>
            </div>
        </main>
    );
}