import { type PropsWithChildren, useState } from 'react'

import { cn } from '@/utils/cn'

import { Content } from './content/Content'
import { Sidebar } from './sidebar/Sidebar'

import styles from './Layout.module.scss'

export function Layout({ children }: PropsWithChildren<unknown>) {
	const [isShowedSidebar, setIsShowedSidebar] = useState(true)
	return (
		<main
			className={cn(
				'flex min-h-screen',
				isShowedSidebar ? styles.showedSidebar : styles.hiddenSidebar,
			)}
		>
			<Sidebar />
			<Content>{children}</Content>
		</main>
	)
}
