interface webConfig {
    siteTitle: string;
    navList: navListItem[];
    logoSrc: string;
    intro: string;
    intro2: string
}

interface navListItem {
    name: string;
    link: any;
    icon: string
}

export const webConfig: webConfig = {
    siteTitle: '思哲科技',
    logoSrc: '/',
    intro: '专业科技解决方案的引领者',
    intro2: '专注于为企业提供数字化转型、软件开发、云计算服务等全方位的技术解决方案',
    navList: [
        {
            name: '主页',
            link: '/',
            // icon: '🧭'
            icon: ''
        },
        {
            name: '服务内容',
            link: '/content',
            // icon: '📑'
            icon: ''

        },
        {
            name: '项目案例',
            link: '/case',
            // icon: '🔥'
            icon: ''

        },
        {
            name: '联系我们',
            link: '/contack',
            icon: '💬'
        }
    ]
}