export default function Home() {
    return (
        <main
            style={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                gap: "20px",
                fontFamily: "Arial, sans-serif",
            }}
        >
            <h1>OAuth App</h1>

            <a
                href="/api/auth/login"
                style={{
                    padding: "12px 20px",
                    backgroundColor: "black",
                    color: "white",
                    textDecoration: "none",
                    borderRadius: "8px",
                }}
            >
                Sign in with GitHub
            </a>
        </main>
    );
}