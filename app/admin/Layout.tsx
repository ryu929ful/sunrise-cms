import React from 'react'
import LayoutSidebar from './LayoutSidebar'

const Layout = ({
    children
}: {
    children: React.ReactNode
}) => {
    return (
        <LayoutSidebar>
            {children}
        </LayoutSidebar>
    )
}

export default Layout