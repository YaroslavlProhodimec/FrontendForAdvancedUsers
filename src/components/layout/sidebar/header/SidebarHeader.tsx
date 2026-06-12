import { Menu, SquarePlay } from 'lucide-react'
import Link from 'next/link'

import { COLORS } from '@/constants/color.constants'

import { PUBLIC_PAGE } from '@/config/public-page.config'

interface Props {
	toggleSidebar: () => void
}

export function SidebarHeader({ toggleSidebar }: Props) {
	return (
		<div className='flex items-center gap-6 mb-12'>
			<button
				className='opacity-85 hover:opacity-100 '
				onClick={() => toggleSidebar()}
			>
				<Menu />
			</button>
			<Link
				href={PUBLIC_PAGE.HOME}
				className='flex items-center gap-1.5'
			>
				<span className='flex items-center gap-1 transition-opacity'>
					<SquarePlay
						color={COLORS.primary}
						size={29}
					/>
					<span className='font-medium text-xl'>Yar Video</span>
				</span>
			</Link>
		</div>
	)
}
