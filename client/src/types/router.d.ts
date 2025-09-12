import 'vue-router'

declare module 'vue-router' {
    interface RouterLinkSlotProps {
        isActive: boolean
        isExactActive: boolean
        href: string
        navigate: (e?: MouseEvent) => void
    }
}