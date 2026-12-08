"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Copy01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

type CopyCommandProps = {
	/** The shell command shown and copied, without the prompt sign. */
	command: string
}

type CopyButtonProps = {
	text: string
	label: string
	className: string
	prompt?: string
}

/**
 * Copies text to the clipboard, with a prompt as a fallback.
 * @param props - Component props.
 * @param props.text - Text to copy.
 * @param props.label - Accessible button label.
 * @param props.className - Button appearance.
 * @param props.prompt - Fallback prompt message.
 * @returns The copy button.
 */
export function CopyButton({ text, label, className, prompt = "Copy this text:" }: CopyButtonProps) {
	const [copied, setCopied] = React.useState(false)

	async function copy() {
		try {
			await navigator.clipboard.writeText(text)
			setCopied(true)
			window.setTimeout(() => setCopied(false), 2000)
		} catch {
			window.prompt(prompt, text)
		}
	}

	return (
		<button
			type="button"
			onClick={copy}
			aria-label={copied ? "Copied" : label}
			className={`inline-flex h-9 shrink-0 items-center gap-2 rounded-full px-3 text-xs tracking-wider uppercase transition-colors ${className}`}
		>
			<HugeiconsIcon icon={copied ? Tick02Icon : Copy01Icon} size={16} strokeWidth={1.8} />
			<span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
		</button>
	)
}

/**
 * A one-line shell command in a terminal-style box with a copy button.
 * @param props - Component props.
 * @param props.command - The command to show and copy.
 * @returns The command box.
 */
export function CopyCommand({ command }: CopyCommandProps) {
	return (
		<div className="flex w-full max-w-md items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0d1117] py-3 pr-3 pl-5 font-mono text-sm text-[#e6edf3] shadow-lg">
			<code className="truncate">
				<span aria-hidden className="mr-3 text-[#7d8590] select-none">
					$
				</span>
				{command}
			</code>
			<CopyButton
				text={command}
				label={`Copy: ${command}`}
				className="text-[#7d8590] hover:bg-white/10 hover:text-[#e6edf3]"
				prompt="Copy this command:"
			/>
		</div>
	)
}
