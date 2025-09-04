interface metaData {
    siteTitle: string
    navList: navListItem[]
}

interface navListItem {
    name: string;
    link: any;
    icon: string
}

export const metaData: metaData = {
    siteTitle: '思哲科技',
    navList: [
        {
            name: '主页',
            link: '/home',
            // icon: '🧭'
            icon: ''
        },
        {
            name: '服务内容',
            link: '/home',
            // icon: '📑'
            icon: ''

        },
        {
            name: '项目案例',
            link: '/home',
            // icon: '🔥'
            icon: ''

        },
        {
            name: '联系我们',
            link: '',
            icon: '💬'
        }
    ]
}