"use client"

import { useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Copy01Icon, Tick02Icon } from "@hugeicons/core-free-icons"
import { Button } from "@/components/ui/button"

/**
 * Display a UPI ID and let supporters copy it.
 * @param props - Component props.
 * @param props.upiId - The UPI ID to display and copy.
 * @returns The UPI ID and its copy button.
 */
export function CopyUpiId({ upiId }: { upiId: string }) {
	const [copied, setCopied] = useState(false)

	async function copy() {
		try {
			await navigator.clipboard.writeText(upiId)
			setCopied(true)
			window.setTimeout(() => setCopied(false), 2000)
		} catch {
			window.prompt("Copy this UPI ID:", upiId)
		}
	}

	return (
		<div className="space-y-2">
			<p className="text-muted-foreground text-xs font-medium">UPI ID</p>
			<div className="bg-background flex flex-wrap items-center gap-2 rounded-xl border p-1.5 pl-3">
				<code className="min-w-0 flex-1 text-sm break-all">{upiId}</code>
				<Button
					type="button"
					variant="ghost"
					size="sm"
					onClick={copy}
					aria-label={copied ? "Copied UPI ID" : "Copy UPI ID"}
				>
					<HugeiconsIcon icon={copied ? Tick02Icon : Copy01Icon} size={16} aria-hidden />
					<span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
				</Button>
			</div>
		</div>
	)
}
