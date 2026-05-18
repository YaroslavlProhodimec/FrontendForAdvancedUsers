import type { ISidebarItem } from '@/components/layout/sidebar/sidebar.types'

import { SIDEBAR_DATA } from '../sidebar.data'

import { MenuItem } from './MenuItem'

interface Props {
	title?: string
	menu: ISidebarItem[]
}

export function SidebarMenu({ title, menu }: Props) {
	return (
		<nav>
			{title && <div className='opacity-40 uppercase font-medium text-xs mb-3'>{title}</div>}
			<ul>
				{menu.map(menuItem => (
					<MenuItem
						item={menuItem}
						key={menuItem.label}
					/>
				))}
			</ul>
		</nav>
	)
}
