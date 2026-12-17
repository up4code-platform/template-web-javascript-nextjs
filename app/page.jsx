"use client"
import { useState } from "react"

export default function Page() {
	const [clicks, setClicks] = useState(0)
	return (
		<div style={{ cursor: "pointer", fontSize: 32 }} onClick={() => setClicks(clicks + 1)}>
			You clicked {clicks} times
		</div>
	)
}
