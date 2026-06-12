import { SidebarHeader } from '@/components/layout/sidebar/header/SidebarHeader'
import { SidebarMenu } from '@/components/layout/sidebar/menus/SidebarMenu'
import { MORE_SIDEBAR_DATA, SIDEBAR_DATA } from '@/components/layout/sidebar/sidebar.data'

import { SidebarSubscription } from './menus/subscriptions/SidebarSubscription'

interface Props {
	toggleSidebar: () => void
}

export function Sidebar({ toggleSidebar }: Props) {
	return (
		<aside className='p-layout border-r border-border whitespace-nowrap overflow-hidden'>
			<SidebarHeader toggleSidebar={toggleSidebar} />
			<SidebarMenu menu={SIDEBAR_DATA} />
			<SidebarSubscription />
			<SidebarMenu
				title='More from youtube'
				menu={MORE_SIDEBAR_DATA}
			/>
		</aside>
	)
}
