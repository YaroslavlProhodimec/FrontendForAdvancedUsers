import type { Metadata } from 'next'
import { Noto_Sans } from 'next/font/google'

import { Layout } from '@/components/layout/Layout'

import './globals.scss'

const notoSans = Noto_Sans({
	variable: '--font-noto-sans',
	subsets: ['latin', 'cyrillic'],
})

export const metadata: Metadata = {
	title: 'Yaromir video',
	description: 'Generated your best video.',
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html
			lang='en'
			className={`${notoSans.variable} h-full antialiased`}
		>
			<body className='min-h-full flex flex-col'>
				<Layout>{children}</Layout>
			</body>
		</html>
	)
}
