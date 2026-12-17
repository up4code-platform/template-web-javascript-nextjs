export default function RootLayout({ children }) {
	return (
		<html>
			<body style={{ margin: 0, height: "100vh", display: "grid", placeItems: "center" }}>{children}</body>
		</html>
	)
}
