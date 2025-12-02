export interface TranslateLandingInterface {
    hero: {
        title: string;
        subtitle: string;
        buttonFree: string;
        buttonCall: string;
        cards: {
            title: string;
            subtitle: string;
        }[];
        titleCarousel: string;
    },
    results: {
        title: string;
        description: string;
        data: {
            id: number;
            emoji: string;
            metric: string;
            title: string;
            description: string;
            gradientFrom: string;
            gradientTo: string;
            topGlow: string;
            bottomGlow: string;
        }[];
    },
    whyAzka: {
        companyChoose: {
            title: string;
            description: string;
        }[];
        title: string;
        description: string;
        rightCard: {
            title: string;
            subtitle: string;
        }
    },
    parners: {
        successStories: {
            company: string;
            sector: string;
            title: string;
            challenge: string;
            solution: string;
            results: string[];
        }[];
    },
    promise: {
        title: string;
        description: string;
        staffing: {
            title: string;
            description: string;
            subtitle: string;
            textSub: string;
            includesTitle: string;
            includes: string[];
            button: string;
        },
        assistHiring: {
            title: string;
            description: string;
            subtitle: string;
            textSub: string;
            includesTitle: string;
            includes: string[];
            button: string;
        }
    },
    howWork: {
        title: string;
        description: string;
        pashes: {
            number: number;
            title: string;
            description: string;
            timeline: string;
            color: string;
            colorSecondary: string;
            iconPath: string;
        }[];
        closingStatement: string;
    },
    tecnologies: {
        title: string;
        description: string;
    },
    contact: {
        title: string;
        subtitle: string;
        description: string;
        button: string;
        button2: string;
        microcopy: string;
        microcopy2: string;
        microcopy3: string;
    }
}
